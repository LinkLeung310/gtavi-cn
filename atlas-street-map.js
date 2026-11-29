(() => {
  'use strict';
  const root=new URL('.',document.currentScript.src);
  const W=5775,H=7900,MAX=96;
  const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
  const norm=t=>String(t||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('文身','纹身').replace(/[^\p{Letter}\p{Number}]+/gu,' ').trim();
  const compact=t=>norm(t).replace(/ /g,'');
  const resetButton=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);return b;};
  const sourceLink=(title,url)=>{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noreferrer';a.textContent=title;return a;};
  const validUrl=url=>{try{return /^https?:$/.test(new URL(url).protocol);}catch{return false;}};
  function isRegion(p){return /region|county|city|state|district|neigh|town|borough|island|water|area|州|县|区|城市|镇/.test(String(p.kind).toLowerCase());}
  function placeScale(p){return /region|county|state|大区|县/.test(p.kind)?2.5:isRegion(p)?8:p.positionType==='label'?22:40;}

  function mount(map,points,actions) {
    const $=s=>map.querySelector(s),stage=$('.atlas-map-stage'),land=$('.atlas-map-land');
    const tiles=$('.atlas-street-tiles'),names=$('.atlas-street-labels'),panel=$('[data-street-search]');
    if(!tiles||!names||!panel)return null;
    const input=$('#atlas-where'),results=$('[data-street-results]'),placeCard=$('[data-street-place]'),status=$('[data-street-status]');
    const toggle=$('[data-street-names]'),credit=$('[data-street-credit]');
    const labels=new Map(),paintedLabels=new Map(),tileNodes=new Map(),sources=new Map();
    const finder=[];
    for(const [i,p] of points.entries())for(const [j,r] of p.rows.entries()){
      finder.push({i,j,text:compact([r.name,r.label,r.category,r.location,r.character,(r.aliases||[]).join(' ')].filter(Boolean).join(' ')),name:compact([r.name,r.label].join(' '))});
    }
    let manifest=null,labelState='idle',manifestState='idle',sourceFetch=null,requestedPlace='',activePlace=null,selectedPoint=null;
    let zoom=1,fit=0,frame=0,searchPage=1;
    let suppressClickUntil=0,lastFocus=null;
    const pointers=new Map();
    let gesture=null;

    function measure(){
      if(!stage.clientWidth||!stage.clientHeight)return false;
      fit=Math.min(stage.clientWidth/W,stage.clientHeight/H);
      land.style.width=W*fit*zoom+'px';land.style.height=H*fit*zoom+'px';
      return true;
    }
    function scrollCenter(x,y,at){
      const rect=land.getBoundingClientRect(),s=stage.getBoundingClientRect();
      stage.scrollLeft+=rect.left+x/W*rect.width-(at?at.x:s.left+stage.clientWidth/2);
      stage.scrollTop+=rect.top+y/H*rect.height-(at?at.y:s.top+stage.clientHeight/2);
    }
    function worldAt(screen){
      const b=land.getBoundingClientRect();
      return {x:clamp((screen.x-b.left)/b.width,0,1)*W,y:clamp((screen.y-b.top)/b.height,0,1)*H};
    }
    function centerScreen(){const s=stage.getBoundingClientRect();return{x:s.left+stage.clientWidth/2,y:s.top+stage.clientHeight/2};}
    function focus(x,y,scale,at){
      if(!map.open)map.open=true;
      zoom=clamp(scale,1,MAX);
      if(measure()){
        scrollCenter(x,y,at);
        map.dataset.streetZoom=zoom<3?'overview':zoom<17?'district':'building';
        $('[data-street-scale]').value=Number(zoom.toFixed(1))+'×';
        $('[data-map-zoom="out"]').disabled=zoom<=1.001;
        $('[data-map-zoom="in"]').disabled=zoom>=MAX-.001;
        schedule();
      }else lastFocus={x,y,scale,at};
    }
    function zoomAt(scale,screen){
      screen=screen||centerScreen();
      const target=worldAt(screen);
      focus(target.x,target.y,scale,screen);
    }
    function bounds(){
      const s=stage.getBoundingClientRect(),b=land.getBoundingClientRect();
      return {left:clamp((s.left-b.left)/b.width,0,1)*W,right:clamp((s.left+stage.clientWidth-b.left)/b.width,0,1)*W,
        top:clamp((s.top-b.top)/b.height,0,1)*H,bottom:clamp((s.top+stage.clientHeight-b.top)/b.height,0,1)*H,
        x:b.left-s.left,y:b.top-s.top,factor:b.width/W};
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(map.open&&land.offsetWidth)draw();});}
    function note(t){status.hidden=!t;if(status.textContent!==t)status.textContent=t;}
    function chooseLevel(){
      if(zoom<3||!manifest)return null;
      const wanted=fit*zoom*Math.min(2,devicePixelRatio||1);
      return manifest.levels.find(level=>level.size/level.span>=wanted)||manifest.levels.at(-1);
    }
    function tileKey(level,x,y){return level.id+'/'+x+'/'+y;}
    function urls(level,x,y){
      const template=level.url.replaceAll('{x}',String(x)).replaceAll('{y}',String(y)).replaceAll('{z}',String(level.id));
      return new URL(template.replace(/^\//,''),root).href;
    }
    function paintTiles(b){
      const level=chooseLevel();
      if(!level){
        if(tileNodes.size){tiles.replaceChildren();tileNodes.clear();}
        note(zoom>=3?(manifestState==='failed'?'街区图层暂时无法加载，当前显示全境底图。':'正在加载街区图层…'):'');
        return;
      }
      const wanted=new Set(),span=level.span;
      const x0=clamp(Math.floor(b.left/span),0,level.columns-1),x1=clamp(Math.floor(b.right/span),0,level.columns-1);
      const y0=clamp(Math.floor(b.top/span),0,level.rows-1),y1=clamp(Math.floor(b.bottom/span),0,level.rows-1);
      let loaded=0,failed=0;
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        const key=tileKey(level,x,y);wanted.add(key);
        let img=tileNodes.get(key);
        if(!img){
          img=new Image();img.alt='';img.draggable=false;img.decoding='async';
          img.style.left=x*span/W*100+'%';img.style.top=y*span/H*100+'%';
          img.style.width=span/W*100+'%';img.style.height=span/H*100+'%';
          img.onload=()=>{img.dataset.state='ready';schedule();};img.onerror=()=>{img.dataset.state='error';schedule();};
          tileNodes.set(key,img);tiles.append(img);img.src=urls(level,x,y);
        }
        if(img.dataset.state==='ready')loaded++;if(img.dataset.state==='error')failed++;
      }
      // Keep already decoded lower resolution tiles beneath their replacements.
      for(const [key,img] of tileNodes)if(!wanted.has(key)){
        const otherLevel=!key.startsWith(level.id+'/');
        if(otherLevel&&img.dataset.state==='ready'&&loaded+failed<wanted.size&&tileNodes.size<45){img.style.zIndex='0';continue;}
        img.remove();tileNodes.delete(key);
      }else img.style.zIndex='1';
      note(failed?'部分街区瓦片加载失败，缺失部分显示全境底图。':loaded===0?'正在加载街区图…':'');
    }
    function minimum(p){
      if(Number.isFinite(p.minZoom))return p.minZoom;
      return /region|county|state|大区|县/.test(p.kind)?1:isRegion(p)?2.5:10;
    }
    function paintNames(b){
      const need=new Set(),boxes=[];
      if(toggle.checked||activePlace){
        const chosen=selectedPoint&&{x:b.x+selectedPoint.x*b.factor,y:b.y+selectedPoint.y*b.factor};
        if(chosen)boxes.push([chosen.x-12,chosen.y-12,chosen.x+12,chosen.y+12]);
        const all=[];
        for(const p of labels.values()){
          if(p!==activePlace&&(!toggle.checked||zoom<minimum(p)))continue;
          if(p.x<b.left||p.x>b.right||p.y<b.top||p.y>b.bottom)continue;
          all.push(p);
        }
        all.sort((a,c)=>(c===activePlace)-(a===activePlace)||(minimum(a)-minimum(c))||String(a.id).localeCompare(String(c.id)));
        for(const p of all){
          const x=b.x+p.x*b.factor,y=b.y+p.y*b.factor;
          const width=Math.min(170,Array.from(p.zh||p.en).reduce((n,c)=>n+(/[\u3000-\u9fff]/.test(c)?14:8),14));
          const left=x+8+width>stage.clientWidth?x-width-5:x+5;
          const upper=y>18?y-15:y+4;
          const box=[left-2,upper-1,left+width+2,upper+22];
          if(p!==activePlace&&boxes.some(q=>q[0]<box[2]&&q[2]>box[0]&&q[1]<box[3]&&q[3]>box[1]))continue;
          boxes.push(box);need.add(p.id);
          let el=paintedLabels.get(p.id);
          if(!el){
            el=resetButton(p.zh||p.en,()=>choosePlace(p,true));el.tabIndex=-1;el.title=[p.zh,p.en].filter(Boolean).join(' / ');
            el.className='atlas-street-name';el.dataset.place=p.id;
            el.style.left=p.x/W*100+'%';el.style.top=p.y/H*100+'%';names.append(el);paintedLabels.set(p.id,el);
          }
          el.classList.toggle('is-focused',p===activePlace);
          el.style.transform='translate('+Math.round(left-x)+'px,'+Math.round(upper-y)+'px)';
        }
      }
      for(const [id,el] of paintedLabels)if(!need.has(id)){el.remove();paintedLabels.delete(id);}
    }
    function draw(){const b=bounds();paintTiles(b);paintNames(b);}
    function closePlace(){
      requestedPlace='';activePlace=null;placeCard.hidden=true;placeCard.replaceChildren();schedule();
    }
    function nearbyCollectibles(place){
      const found=[];
      for(const f of finder){
        const point=points[f.i],row=point.rows[f.j];
        if(point.kind!=='pin'||actions.isHidden(row))continue;
        const distance=Math.hypot(place.x-point.x,place.y-point.y);
        if(distance>66)continue;
        const text=compact([row.location,row.placeHint,row.label].filter(Boolean).join(' '));
        const mentioned=place.words.some(word=>word.length>=2&&text.includes(word));
        if(mentioned||distance<=35)found.push({f,row,mentioned,distance});
      }
      found.sort((a,b)=>Number(b.mentioned)-Number(a.mentioned)||a.distance-b.distance);
      const seen=new Set();
      return found.filter(hit=>{
        const key=hit.row.key||hit.row.mapKey||hit.row.url;
        if(seen.has(key))return false;
        seen.add(key);return true;
      });
    }
    function refreshPlaceLinks(){
      const container=placeCard.querySelector('.atlas-place-items');
      if(!container||!activePlace)return;
      container.replaceChildren();
      const related=nearbyCollectibles(activePlace);
      const named=related.filter(hit=>hit.mentioned);
      const items=(named.length?named:related).slice(0,4);
      if(!items.length)return;
      const heading=document.createElement('span');heading.textContent=named.length?'路线提及此地点':'附近收集点 · 具体建筑见各条路线';
      container.append(heading);
      for(const {row,f} of items)container.append(resetButton(row.name,()=>{closePlace();actions.select(f.i,f.j);}));
    }
    function choosePlace(p,updateUrl){
      activePlace=p;requestedPlace='';actions.clearSelection();
      const heading=document.createElement('strong');heading.textContent=p.zh||p.en;
      const type=isRegion(p)?'区域地名':({scan:'地标扫描位置',shop:'店铺位置',label:'地图文字标注位置'})[p.positionType]||'地点参照';
      const subtitle=document.createElement('span');subtitle.textContent=[p.en===heading.textContent?'':p.en,type,p.verified?'官网简中名称':'中文参考译名'].filter(Boolean).join(' · ');
      const source=sources.get(p.source),positionSource=sources.get(p.coordinateSource);
      placeCard.replaceChildren(heading,subtitle);
      if(source&&validUrl(source.url))placeCard.append(sourceLink(source.title||'名称出处',source.url));
      const coords=p.coordinateUrl||positionSource?.url;
      if(validUrl(coords)&&coords!==source?.url)placeCard.append(sourceLink('坐标出处',coords));
      const close=resetButton('关闭地点',()=>{closePlace();const u=new URL(location.href);u.searchParams.delete('place');history.replaceState(history.state,'',u);});
      placeCard.append(close);placeCard.hidden=false;
      if(!isRegion(p)){const related=document.createElement('div');related.className='atlas-place-items';placeCard.append(related);refreshPlaceLinks();}
      clearSearch();focus(p.x,p.y,placeScale(p));
      if(updateUrl){
        const u=new URL(location.href);for(const q of ['collect','style','at','item'])u.searchParams.delete(q);
        u.searchParams.set('place',p.id);u.hash='map';history.replaceState(history.state,'',u);
      }
    }
    function clearSearch(){input.value='';results.replaceChildren();$('[data-street-clear]').hidden=true;searchPage=1;}
    function search(){
      const q=compact(input.value);
      results.replaceChildren();$('[data-street-clear]').hidden=!q;if(!q)return;
      const found=[];
      for(const p of labels.values()){
        const rank=p.words.some(w=>w===q)?0:p.words.some(w=>w.startsWith(q))?2:p.words.some(w=>w.includes(q))?4:99;
        if(rank<99)found.push({rank,title:[p.zh,p.en!==p.zh?p.en:''].filter(Boolean).join(' / '),kind:isRegion(p)?'地名':'地点',choose:()=>choosePlace(p,true)});
      }
      for(const f of finder){
        if(!f.text.includes(q))continue;
        const row=points[f.i].rows[f.j];
        if(actions.isHidden(row))continue;
        found.push({rank:f.name.includes(q)?3:5,title:row.name+(row.label&&row.label!==row.name?' · '+row.label:''),kind:'收集品',
          choose:()=>{closePlace();clearSearch();actions.select(f.i,f.j);}});
      }
      found.sort((a,b)=>a.rank-b.rank);
      const max=Math.max(1,Math.ceil(found.length/8));searchPage=clamp(searchPage,1,max);
      const summary=document.createElement('p');summary.className='atlas-search-count';summary.setAttribute('role','status');
      summary.textContent=found.length?'找到 '+found.length+' 项'+(max>1?' · '+searchPage+' / '+max+' 页':''):labelState==='idle'?'正在加载地名…':labelState==='failed'?'地名资料暂时无法加载，当前可搜索收集品。':'没有匹配的地点或收集品。';
      results.append(summary);
      if(found.length){
        const list=document.createElement('ul');
        for(const item of found.slice((searchPage-1)*8,searchPage*8)){
          const li=document.createElement('li'),btn=resetButton(item.title,item.choose),tag=document.createElement('small');
          tag.textContent=item.kind;btn.prepend(tag);li.append(btn);list.append(li);
        }
        results.append(list);
        if(searchPage>1)results.append(resetButton('上一页',()=>{searchPage--;search();}));
        if(searchPage<max)results.append(resetButton('下一页',()=>{searchPage++;search();}));
      }
    }
    function startData(){
      if(sourceFetch)return sourceFetch;
      async function json(path){const r=await fetch(new URL(path,root));if(!r.ok)throw Error(String(r.status));return r.json();}
      sourceFetch=Promise.all([
        json('atlas-place-labels.json').then(data=>{
          for(const source of data.sources||[])sources.set(source.id,source);
          for(const p of data.labels||[])if(p.id&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&(p.zh||p.en)){
            p.words=[p.zh,p.en,...(p.aliases||[])].filter(Boolean).map(compact);labels.set(p.id,p);
          }
          labelState='ready';
          if(requestedPlace&&labels.has(requestedPlace))choosePlace(labels.get(requestedPlace),false);
        }).catch(()=>{labelState='failed';}),
        json('assets/atlas-streets/manifest.json').then(data=>{
          if(data.world?.width!==W||data.world?.height!==H||!Array.isArray(data.levels))throw Error();
          data.levels=data.levels.filter(l=>l.span>0&&l.size>0&&l.columns>0&&l.rows>0&&typeof l.url==='string').sort((a,b)=>a.size/a.span-b.size/b.span);
          if(!data.levels.length)throw Error();
          manifest=data;manifestState='ready';
          if(validUrl(data.sourceUrl))credit.append(' · 街区图 ',sourceLink(data.sourceName||'地图出处',data.sourceUrl));
          if(validUrl(data.licenseUrl))credit.append(' · ',sourceLink(data.licenseName||'地图许可',data.licenseUrl));
          if(data.changes)credit.append(' · '+data.changes);
        }).catch(()=>{manifestState='failed';})
      ]).finally(()=>{search();schedule();});
      return sourceFetch;
    }
    function applyPlace(id){if(!id){closePlace();return;}requestedPlace=id;if(labels.has(id))choosePlace(labels.get(id),false);else startData();}
    stage.addEventListener('scroll',schedule,{passive:true});
    stage.addEventListener('dblclick',e=>{if(e.target.closest('a,button'))return;zoomAt(zoom*2,{x:e.clientX,y:e.clientY});});
    stage.addEventListener('wheel',e=>{
      if(!e.ctrlKey&&document.activeElement!==stage)return;
      if(!e.deltaY)return;e.preventDefault();zoomAt(zoom*Math.exp(-clamp(e.deltaY,-120,120)*.006),{x:e.clientX,y:e.clientY});
    },{passive:false});
    stage.addEventListener('keydown',e=>{
      if(e.target!==stage)return;
      if(['+','=','-','0'].includes(e.key)){e.preventDefault();if(e.key==='0')focus(W/2,H/2,1);else zoomAt(zoom*(e.key==='-'?.61:1.65));}
    });
    const pxy=e=>({x:e.clientX,y:e.clientY});
    function gestureStart(){
      const a=Array.from(pointers.values());
      if(a.length>=2){const mid={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};
        gesture={pinch:true,zoom,world:worldAt(mid),distance:Math.max(2,Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)),moved:true};}
      else if(a.length)gesture={start:a[0],left:stage.scrollLeft,top:stage.scrollTop,moved:false};else gesture=null;
    }
    stage.addEventListener('pointerdown',e=>{if(e.button!==0)return;pointers.set(e.pointerId,pxy(e));gestureStart();});
    stage.addEventListener('pointermove',e=>{
      if(!pointers.has(e.pointerId)||!gesture)return;pointers.set(e.pointerId,pxy(e));
      const a=Array.from(pointers.values());
      if(gesture.pinch&&a.length>=2){
        const mid={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2},distance=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
        focus(gesture.world.x,gesture.world.y,gesture.zoom*distance/gesture.distance,mid);
      }else if(!gesture.pinch){
        const dx=a[0].x-gesture.start.x,dy=a[0].y-gesture.start.y;
        gesture.moved=gesture.moved||Math.hypot(dx,dy)>5;if(!gesture.moved)return;
        stage.scrollLeft=gesture.left-dx;stage.scrollTop=gesture.top-dy;
      }
      if(gesture.moved&&!stage.hasPointerCapture(e.pointerId))stage.setPointerCapture(e.pointerId);
    });
    function stopPointer(e){if(!pointers.has(e.pointerId))return;if(gesture?.moved)suppressClickUntil=performance.now()+180;pointers.delete(e.pointerId);gestureStart();}
    for(const evt of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(evt,stopPointer);
    stage.addEventListener('pointerleave',e=>{if(!stage.hasPointerCapture(e.pointerId))stopPointer(e);});
    stage.addEventListener('click',e=>{if(performance.now()<suppressClickUntil){e.preventDefault();e.stopImmediatePropagation();}},true);
    map.addEventListener('toggle',()=>{if(map.open){measure();startData();schedule();}});
    let rw=0,rh=0;
    function sized(){
      if(rw===stage.clientWidth&&rh===stage.clientHeight)return;
      const prev=fit&&land.offsetWidth?worldAt(centerScreen()):{x:W/2,y:H/2};
      rw=stage.clientWidth;rh=stage.clientHeight;
      if(!rw||!rh||!measure())return;
      if(lastFocus){const f=lastFocus;lastFocus=null;focus(f.x,f.y,f.scale,f.at);}
      else{scrollCenter(prev.x,prev.y);schedule();}
    }
    if(window.ResizeObserver)new ResizeObserver(sized).observe(stage);else window.addEventListener('resize',sized);
    window.addEventListener('online',()=>{
      for(const [key,img] of tileNodes)if(img.dataset.state==='error'){img.remove();tileNodes.delete(key);}
      if(labelState==='failed'||manifestState==='failed'){sourceFetch=null;credit.replaceChildren();startData();}
      schedule();
    });
    input.addEventListener('input',()=>{searchPage=1;startData();search();});$('[data-street-clear]').addEventListener('click',()=>{clearSearch();input.focus();});
    toggle.addEventListener('change',schedule);
    $('[data-street-route]').addEventListener('click',()=>$('.atlas-map-selection').scrollIntoView({block:'start',behavior:'smooth'}));
    const overview=land.querySelector('img[data-fallback]');
    if(overview){const fallback=()=>{if(overview.dataset.fallback){overview.src=overview.dataset.fallback;delete overview.dataset.fallback;}};overview.addEventListener('error',fallback,{once:true});if(overview.complete&&!overview.naturalWidth)fallback();}
    stage.classList.add('atlas-street-interactive');map.dataset.streetZoom='overview';panel.hidden=false;sized();
    if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting)){startData();observer.disconnect();}},{rootMargin:'350px'});observer.observe(map);}else startData();
    return {
      command(mode){if(mode==='reset'){focus(W/2,H/2,1);return;}zoomAt(zoom*(mode==='in'?1.8:1/1.8));},
      focusPoint(p,close=true){if(!p)return;focus(p.x,p.y,close?Math.max(zoom,p.kind==='pin'?32:16):zoom);},
      fitPoints(list){
        if(!list.length)return;
        if(list.length===1){focus(list[0].x,list[0].y,list[0].kind==='pin'?32:16);return;}
        let l=W,t=H,r=0,b=0;
        for(const p of list){l=Math.min(l,p.x);r=Math.max(r,p.x);t=Math.min(t,p.y);b=Math.max(b,p.y);}
        if(!fit)measure();
        const next=Math.min((stage.clientWidth-36)/Math.max(1,r-l),(stage.clientHeight-36)/Math.max(1,b-t))/fit;
        focus((l+r)/2,(t+b)/2,Math.min(42,next));
      },
      updateResults(){if(input.value)search();if(activePlace)refreshPlaceLinks();},
      highlight(p){selectedPoint=p;$('[data-street-route]').hidden=!p;schedule();},closePlace,applyPlace,
      get placeId(){return activePlace?.id||requestedPlace;},
      get zoom(){return zoom;}
    };
  }
  window.AtlasStreetMap={mount};
})();
