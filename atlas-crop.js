(() => {
  const src=new URL('assets/atlas-pins/detail-base.webp',document.currentScript.src);
  let base;
  function paint(canvas,img,x,y,kind){
    if(!img.naturalWidth || !canvas.isConnected)return;
    const ctx=canvas.getContext('2d'),sx=img.naturalWidth/5775,sy=img.naturalHeight/7900;
    const w=canvas.width,h=canvas.height;
    ctx.fillStyle='#30474f';ctx.fillRect(0,0,w,h);
    ctx.drawImage(img,(x-w/2)*sx,(y-h/2)*sy,w*sx,h*sy,0,0,w,h);
    for(const [size,color] of [[11,'#101321'],[9,'white'],[6,kind==='pin'?'#f72d63':'#ffb539'],[2,'#171926']]){
      ctx.fillStyle=color;ctx.beginPath();ctx.arc(w/2,h/2,size,0,2*Math.PI);ctx.fill();
    }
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
  }
  window.atlasRenderCrop=render;
  const crops=document.querySelectorAll('canvas[data-atlas-crop]');
  if(!crops.length)return;
  if(!window.IntersectionObserver){crops.forEach(render);return;}
  const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){observer.unobserve(e.target);render(e.target);}},{rootMargin:'250px'});
  crops.forEach(canvas=>observer.observe(canvas));
})();
