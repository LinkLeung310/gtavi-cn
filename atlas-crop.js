(() => {
  const root=new URL('.',document.currentScript.src);
  const src=new URL('assets/atlas-streets/overview.webp',root);
  const images=new Map();
  let details;
  function imageFile(url){
    if(images.has(url))return images.get(url);
    const promise=new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=url;});
    images.set(url,promise);
    if(images.size>96)images.delete(images.keys().next().value);
    return promise;
  }
  function pin(canvas,kind){
    const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
    for(const [size,color] of [[11,'#101321'],[9,'white'],[6,kind==='pin'?'#f72d63':'#ffb539'],[2,'#171926']]){
      ctx.fillStyle=color;ctx.beginPath();ctx.arc(w/2,h/2,size,0,2*Math.PI);ctx.fill();
    }
  }
  async function street(canvas,x,y,kind){
    details ||= fetch(new URL('assets/atlas-streets/manifest.json',root)).then(r=>{if(!r.ok)throw Error();return r.json();});
    const config=await details,w=canvas.width,h=canvas.height,span=260,scale=w/span;
    const left=x-span/2,top=y-h/scale/2,bottom=top+h/scale,right=left+span;
    const level=config.levels.find(l=>l.size/l.span>=scale)||config.levels[config.levels.length-1];
    const files=[];
    for(let tx=Math.max(0,Math.floor(left/level.span));tx<=Math.min(level.columns-1,Math.floor(right/level.span));tx++)
      for(let ty=Math.max(0,Math.floor(top/level.span));ty<=Math.min(level.rows-1,Math.floor(bottom/level.span));ty++){
        const url=new URL(level.url.replace('{x}',tx).replace('{y}',ty),root).href;
        files.push(imageFile(url).then(img=>({img,x:tx,y:ty})));
      }
    const tiles=await Promise.all(files);
    if(!canvas.isConnected)return;
    const ctx=canvas.getContext('2d');ctx.fillStyle='#2f90b0';ctx.fillRect(0,0,w,h);
    for(const t of tiles)ctx.drawImage(t.img,(t.x*level.span-left)*scale,(t.y*level.span-top)*scale,level.span*scale,level.span*scale);
    pin(canvas,kind);
    canvas.dataset.streetReady='true';
  }
  let base;
  function paint(canvas,img,x,y,kind){
    if(!img.naturalWidth || !canvas.isConnected || canvas.dataset.streetReady)return;
    const ctx=canvas.getContext('2d'),sx=img.naturalWidth/5775,sy=img.naturalHeight/7900;
    const w=canvas.width,h=canvas.height;
    const span=260,scale=w/span;
    ctx.fillStyle='#30474f';ctx.fillRect(0,0,w,h);
    ctx.drawImage(img,(x-span/2)*sx,(y-h/scale/2)*sy,span*sx,h/scale*sy,0,0,w,h);
    pin(canvas,kind);
  }
  function render(canvas){
    const x=Number(canvas.dataset.x),y=Number(canvas.dataset.y),kind=canvas.dataset.kind;
    if(!base){base=new Image();base.src=src;}
    if(base.complete && base.naturalWidth)paint(canvas,base,x,y,kind);
    else{
      const overview=document.querySelector('.atlas-map-land>img');
      if(overview?.complete)paint(canvas,overview,x,y,kind);
      base.addEventListener('load',()=>paint(canvas,base,x,y,kind),{once:true});
    }
    street(canvas,x,y,kind).catch(()=>{details=null;});
  }
  window.atlasRenderCrop=render;
  const crops=document.querySelectorAll('canvas[data-atlas-crop]');
  if(!crops.length)return;
  if(!window.IntersectionObserver){crops.forEach(render);return;}
  const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){observer.unobserve(e.target);render(e.target);}},{rootMargin:'250px'});
  crops.forEach(canvas=>observer.observe(canvas));
})();
