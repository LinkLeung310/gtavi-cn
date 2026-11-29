(() => {
  const map = document.querySelector('.atlas-point-map');
  if (!map) return;
  const points = JSON.parse(map.querySelector('[data-map-data]').textContent);
  const dots = [...map.querySelectorAll('[data-point]')];
  const stage = map.querySelector('.atlas-map-stage');
  const land = map.querySelector('.atlas-map-land');
  const kind = map.querySelector('[data-map-kind]');
  const group = map.querySelector('[data-map-group]');
  const target = map.querySelector('[data-map-target]');
  const selection = map.querySelector('.atlas-map-selection');
  const count = map.querySelector('.atlas-map-count');
  const hideDone = map.querySelector('[data-hide-collected]');
  const shortcuts = [...map.querySelectorAll('[data-style-filter]')];
  const zooms = [1, 1.8, 3.2, 5];
  let level = 0;
  let current = -1;
  let street;
  let viewer;
  const done = row => row.parts?.length ? row.parts.every(p=>window.collectionProgress?.has(p.key)) : !!window.collectionProgress?.has(row.key);
  const matches = row => (!group.value || row.group === group.value) && (!hideDone.checked || !done(row));
  function sceneGallery(photos,row){
    if(!photos.length)return null;
    const section=document.createElement('section'),heading=document.createElement('h4');
    section.className='atlas-scene-gallery';heading.textContent='拾取现场';section.append(heading);
    photos.forEach((photo,index)=>{
      const figure=document.createElement('figure'),button=document.createElement('button'),img=document.createElement('img'),caption=document.createElement('figcaption');
      figure.className='atlas-target-photo';button.type='button';button.className='atlas-scene-open';
      button.setAttribute('aria-label','放大现场图 · '+photo.alt);
      img.src=photo.url;img.alt=photo.alt;img.loading='lazy';img.decoding='async';
      button.append(img);caption.append(photo.alt);
      if(photo.sourceUrl){const source=document.createElement('a');source.href=photo.sourceUrl;source.target='_blank';source.rel='noreferrer';source.textContent=photo.credit||'图片出处';caption.append(' · ',source);}
      button.addEventListener('click',()=>{
        if(viewer)viewer.remove();
        viewer=document.createElement('dialog');viewer.className='atlas-scene-viewer';viewer.setAttribute('aria-label',row.name+'的现场图');
        const close=document.createElement('button'),large=document.createElement('img'),text=document.createElement('p'),nav=document.createElement('div'),previous=document.createElement('button'),next=document.createElement('button'),count=document.createElement('span');
        close.type=previous.type=next.type='button';close.textContent='关闭';previous.textContent='上一张';next.textContent='下一张';
        close.addEventListener('click',()=>viewer.close());
        let active=index;
        const draw=()=>{const p=photos[active];large.src=p.url;large.alt=p.alt;text.textContent=p.alt;previous.disabled=active===0;next.disabled=active===photos.length-1;count.textContent=(active+1)+' / '+photos.length;};
        previous.onclick=()=>{if(active>0){active--;draw();}};
        next.onclick=()=>{if(active<photos.length-1){active++;draw();}};
        viewer.addEventListener('keydown',event=>{if(event.key==='ArrowLeft')previous.click();if(event.key==='ArrowRight')next.click();});
        viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close();});
        nav.append(previous,count,next);nav.hidden=photos.length<2;
        viewer.append(close,large,text,nav);document.body.append(viewer);draw();viewer.showModal();
      });
      figure.append(button,caption);section.append(figure);
    });
    return section;
  }
  function preview(row,p,title){
    const canvas=document.createElement('canvas');canvas.width=720;canvas.height=400;
    canvas.setAttribute('role','img');canvas.setAttribute('aria-label',title+'的街区定位图，标记在正中央');
    Object.assign(canvas.dataset,{x:p.x,y:p.y,kind:p.kind});
    queueMicrotask(()=>window.atlasRenderCrop?.(canvas));
    return canvas;
  }

  function centerOn(x, y) {
    const pointLeft = land.offsetLeft + x * land.offsetWidth;
    const pointTop = land.offsetTop + y * land.offsetHeight;
    stage.scrollTo(pointLeft - stage.clientWidth / 2, pointTop - stage.clientHeight / 2);
  }
  function zoom(to) {
    const x = (stage.scrollLeft + stage.clientWidth / 2 - land.offsetLeft) / land.offsetWidth;
    const y = (stage.scrollTop + stage.clientHeight / 2 - land.offsetTop) / land.offsetHeight;
    level = Math.min(zooms.length - 1, Math.max(0, to));
    land.style.height = (100 * zooms[level]) + '%';
    const p = points[current];
    centerOn(p ? p.x / 5775 : x, p ? p.y / 7900 : y);
    map.querySelector('[data-map-zoom="out"]').disabled = level === 0;
    map.querySelector('[data-map-zoom="in"]').disabled = level === zooms.length - 1;
  }
  function choose(i, rowIndex, recenter) {
    if(viewer){viewer.close();viewer.remove();viewer=null;}
    if (current >= 0) dots[current].classList.remove('is-current');
    current = i;
    selection.replaceChildren();
    if (i < 0) {target.value = ''; street?.highlight(null); return;}
    const p = points[i];
    dots[i].classList.add('is-current');
    if (rowIndex < 0) rowIndex = p.rows.findIndex(matches);
    const row = p.rows[rowIndex];
    if(!row)return;
    street?.highlight(p);
    target.value = i + '/' + rowIndex;
    const title = document.createElement('h3');
    title.textContent = row.label && row.label!==row.name ? row.name+' · '+row.label : row.name;
    const route = document.createElement('p'); route.textContent = (row.character ? row.character+' · ' : '')+row.location;
    const accuracy=document.createElement('small');accuracy.className='atlas-target-type';
    accuracy.textContent=p.kind==='landmark'?'附近参照 · 按路线寻找目标':'目标坐标';
    selection.append(accuracy,title);
    if(row.placeHint||row.entrance||row.floor){
      const detail=document.createElement('p');detail.className='atlas-target-detail';
      detail.textContent=[row.placeHint,row.entrance&&'入口 · '+row.entrance,row.floor&&'楼层 · '+row.floor].filter(Boolean).join('　');
      selection.append(detail);
    }
    selection.append(route);
    if(street){
      const close=document.createElement('button');close.type='button';close.className='atlas-street-focus';close.textContent=p.kind==='landmark'?'放大参照位置':'放大到建筑附近';
      close.addEventListener('click',()=>{street.closePlace();street.focusPoint(p);stage.scrollIntoView({block:'nearest'});});selection.append(close);
    }
    const gallery=sceneGallery(row.photos||[],row);
    if(gallery)selection.append(gallery);
    selection.append(preview(row,p,title.textContent));
    if(row.key && window.collectionProgress)for(const p of row.parts||[{key:row.key}]) selection.append(window.collectionProgress.button(p.key,p.label));
    p.rows.forEach((r,j) => {
      if (j !== rowIndex && !matches(r)) return;
      const guide = document.createElement('a');
      guide.href = r.url; guide.textContent = p.kind === 'landmark' ? '从此处寻找 · ' + r.name : j === rowIndex ? '查看这处的图文攻略' : '同一位置 · ' + r.name;
      selection.append(guide);
    });
    if (row.mapSource) {
      const source = document.createElement('a');
      source.href=row.mapSource; source.target='_blank'; source.rel='noreferrer';
      source.textContent='核对来源地图'; selection.append(source);
    }
    if (recenter) {if(street)street.focusPoint(p);else centerOn(p.x / 5775, p.y / 7900);}
  }
  function filter(restore=false) {
    const previous=restore && target.value;
    choose(-1,-1,false);
    target.replaceChildren(new Option('选择一个目标',''));
    let shown = 0;
    dots.forEach((dot,i) => {
      const rows = points[i].rows;
      dot.hidden = points[i].kind !== kind.value || !rows.some(matches);
      dot.dataset.done=String(rows.filter(r=>!group.value || r.group===group.value).every(done));
      if (dot.hidden) return;
      shown++;
      rows.forEach((r,j) => {
        const label=r.label && r.label !== r.name ? r.name + ' · ' + r.label : r.name;
        if (matches(r)) target.add(new Option((r.character?r.character+' · ':'')+label, i + '/' + j));
      });
    });
    count.textContent = '当前显示 ' + shown + (kind.value === 'landmark' ? ' 处参照地标' : ' 个目标位置');
    if(previous){const [i,j]=previous.split('/').map(Number);if(!dots[i].hidden && matches(points[i].rows[j]))choose(i,j,false);}
    const style = selectedStyle();
    map.querySelector('[data-map-help]').textContent = style ? '点选杂志查看房间和摆放位置。到现场后，用游戏手机的 WAiNK 扫描封面。' :
      kind.value==='landmark' ? '橙色菱形标出附近的店铺或建筑。到达后，按攻略里的文字路线寻找物品。' : '点选红点，查看物品位置和对应路线。';
    map.toggleAttribute('data-style-active',Boolean(style));
    for (const a of shortcuts) {
      const active = kind.value==='pin' && (style ? a.dataset.styleFilter===style : !group.value && !a.dataset.styleFilter);
      if (active) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current');
    }
    street?.updateResults();
  }
  function changeLayer() {
    const nearby = kind.value === 'landmark';
    const legend = map.querySelector('.atlas-map-legend');
    legend.dataset.kind = kind.value;
    legend.querySelector('strong').textContent = nearby ? '附近参照地标' : '目标位置';
    const categories = new Map();
    for (const p of points) if (p.kind === kind.value)
      for (const r of p.rows) categories.set(r.group, r.category);
    group.replaceChildren(new Option('全部类别',''));
    for (const [id,name] of categories) group.add(new Option(name,id));
    filter();
  }
  function selectedStyle() {
    return shortcuts.find(a=>a.dataset.styleFilter && group.value==='style-'+a.dataset.styleFilter)?.dataset.styleFilter || '';
  }
  function shareSelection() {
    const u=new URL(location.href);
    if(street?.placeId&&!target.value)u.searchParams.set('place',street.placeId);else u.searchParams.delete('place');
    const style=selectedStyle();
    const [i,j]=target.value.split('/').map(Number);
    const key=target.value && points[i]?.rows[j]?.styleKey;
    const record=target.value && points[i]?.rows[j];
    if(!style && record){u.searchParams.set('collect',record.mapKey || record.key);u.searchParams.set('at',points[i].x+','+points[i].y);}else{u.searchParams.delete('collect');u.searchParams.delete('at');}
    if(style) u.searchParams.set('style',style); else u.searchParams.delete('style');
    if(style && key) u.searchParams.set('item',key); else u.searchParams.delete('item');
    u.hash='map';
    history.replaceState(history.state,'',u);
  }
  function applyLocation() {
    const params=new URLSearchParams(location.search);
    const style=params.get('style'), key=params.get('item');
    kind.value='pin'; changeLayer();
    if(params.get('place')&&street){map.open=true;street.applyPlace(params.get('place'));return;}
    street?.closePlace();
    const collect=params.get('collect');
    if(collect){
      const at=params.get('at');
      const candidates=points.map((p,i)=>({p,i,j:p.rows.findIndex(r=>(r.mapKey||r.key)===collect)})).filter(c=>c.j>=0);
      const hit=candidates.find(c=>c.p.x+','+c.p.y===at)||candidates.find(c=>c.p.kind==='pin')||candidates[0];
      if(hit){map.open=true;kind.value=hit.p.kind;changeLayer();group.value=hit.p.rows[hit.j].group;filter();if(!street&&!level)zoom(1);choose(hit.i,hit.j,true);}
      return;
    }
    if (!style || !shortcuts.some(a=>a.dataset.styleFilter===style)) {street?.command('reset');return;}
    map.open=true;
    group.value='style-'+style; filter();
    if (!key) {street?.fitPoints(points.filter((p,i)=>!dots[i].hidden));return;}
    for (const [i,p] of points.entries()) {
      const j=p.rows.findIndex(r=>r.styleKey===key && matches(r));
      if (j<0 || p.kind!==kind.value) continue;
      if (!street&&!level) zoom(1);
      choose(i,j,true);
      break;
    }
  }
  for(const a of shortcuts) a.addEventListener('click',event=>{
    if(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const next=new URL(a.href);
    if(!a.dataset.styleFilter) next.searchParams.delete('style');
    if(location.href!==next.href) history.pushState(null,'',next);
    applyLocation(); map.open=true;
  });
  window.addEventListener('popstate',applyLocation);
  kind.addEventListener('change', () => { street?.closePlace();changeLayer();street?.command('reset');shareSelection(); });
  group.addEventListener('change', () => { street?.closePlace();filter();street?.fitPoints(points.filter((p,i)=>!dots[i].hidden));shareSelection(); });
  hideDone.addEventListener('change',()=>{filter(true);shareSelection();});
  document.addEventListener('collection-progress-change',()=>filter(true));
  document.addEventListener('collection-progress-ready',()=>filter(true));
  target.addEventListener('change', () => {
    street?.closePlace();
    if (!target.value) choose(-1,-1,false);
    else { const [i,j] = target.value.split('/').map(Number); choose(i,j,true); }
    shareSelection();
  });
  dots.forEach((dot,i) => dot.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); street?.closePlace();choose(i,-1,Boolean(street)); shareSelection();
  }));
  map.querySelectorAll('[data-map-zoom]').forEach(button => button.addEventListener('click', () => {
    const mode = button.dataset.mapZoom;
    if(street)street.command(mode);else zoom(mode === 'reset' ? 0 : level + (mode === 'in' ? 1 : -1));
  }));
  function followHash() { if (location.hash === '#map') map.open = true; }
  window.addEventListener('hashchange', followHash);
  for (const el of map.querySelectorAll('.atlas-map-filters,.atlas-map-toolbar')) el.hidden = false;
  map.querySelector('[data-map-zoom="out"]').disabled = true;
  street=window.AtlasStreetMap?.mount(map,points,{
    clearSelection(){choose(-1,-1,false);},
    isHidden(row){return hideDone.checked&&done(row);},
    select(i,j){
      const p=points[i],row=p.rows[j];
      if(hideDone.checked&&done(row))hideDone.checked=false;
      kind.value=p.kind;changeLayer();group.value=row.group;filter();choose(i,j,true);shareSelection();
    }
  });
  applyLocation(); followHash();
})();
