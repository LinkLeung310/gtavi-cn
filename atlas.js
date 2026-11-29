(() => {
  document.addEventListener('click', event => {
    const button=event.target.closest('button[data-bili]');
    if (!button) return;
    const frame=document.createElement('iframe');
    frame.src=button.dataset.bili;
    frame.title=button.dataset.title || 'Bilibili 实机视频';
    frame.allow='fullscreen; picture-in-picture';
    frame.allowFullscreen=true;
    frame.referrerPolicy='strict-origin-when-cross-origin';
    button.replaceWith(frame);
  });

  const box=document.querySelector('[data-atlas-search]');
  if (!box) return;
  const field=box.querySelector('input');
  const info=box.querySelector('[data-match-count]');
  const list=box.querySelector('[data-matches]');
  const nav=box.querySelector('[data-result-nav]');
  const browse=document.querySelector('[data-atlas-browse]');
  const params=new URLSearchParams(location.search);
  let queryPage=1,ready,rows;
  const normalize=s=>s.normalize('NFKC').replaceAll('文身','纹身').toLowerCase().trim();

  function pageButton(label,number) {
    const b=document.createElement('button');
    b.type='button'; b.textContent=label;
    b.addEventListener('click',()=>{queryPage=number;draw();box.scrollIntoView({block:'start'});});
    nav.append(b);
  }
  async function draw() {
    const q=normalize(field.value);
    list.replaceChildren();nav.replaceChildren();info.textContent='';
    browse.hidden=Boolean(q);
    if (!q) return;
    try {
      ready ||= fetch('/gtavi-cn/atlas-search.json?v=progress-1').then(r=>{if(!r.ok)throw Error();return r.json();});
      rows ||= await ready;
    } catch {
      ready=undefined;browse.hidden=false;info.textContent='搜索索引暂时无法加载，可从下方分类查找。';return;
    }
    if (q!==normalize(field.value)) return;
    list.replaceChildren();nav.replaceChildren();
    const words=q.split(/\s+/);
    const found=rows.filter(o=>(!box.dataset.scope || o.g===box.dataset.scope) &&
      words.every(w=>normalize([o.c,o.n,o.r,o.l,o.x].join(' ')).includes(w)));
    const rank = row => words.reduce((score,word)=>score + (normalize(row.n).includes(word)?3:0) + (normalize(row.l).includes(word)?1:0),0);
    found.sort((a,b)=>rank(b)-rank(a));
    const pages=Math.ceil(found.length/18);
    queryPage=Math.max(1,Math.min(queryPage,pages || 1));
    info.textContent=found.length?'找到 '+found.length+' 条'+(pages>1?'，第 '+queryPage+' / '+pages+' 页':''):'没有找到匹配的位置。可以试试地图上的英文地名。';
    for(const item of found.slice((queryPage-1)*18,queryPage*18)) {
      const li=document.createElement('li'),a=document.createElement('a'),title=document.createElement('strong'),location=document.createElement('span');
      a.href=item.u;title.textContent=item.n;location.textContent=item.c+' · '+item.l;
      a.append(title,location);li.append(a);list.append(li);
      if(item.k && window.collectionProgress) for(const p of item.parts||[{key:item.k}]) li.append(window.collectionProgress.button(p.key,p.label));
    }
    if(queryPage>1)pageButton('上一页',queryPage-1);
    if(queryPage<pages)pageButton('下一页',queryPage+1);
  }
  box.hidden=false;
  field.value=params.get('q') || '';
  field.addEventListener('input',()=>{queryPage=1;draw();});
  draw();
})();
