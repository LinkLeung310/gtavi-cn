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
  const shortcuts = [...map.querySelectorAll('[data-style-filter]')];
  const zooms = [1, 1.8, 3.2, 5];
  let level = 0;
  let current = -1;
  const matches = row => !group.value || row.group === group.value;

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
    if (current >= 0) dots[current].classList.remove('is-current');
    current = i;
    selection.replaceChildren();
    if (i < 0) {target.value = ''; return;}
    const p = points[i];
    dots[i].classList.add('is-current');
    if (rowIndex < 0) rowIndex = p.rows.findIndex(matches);
    const row = p.rows[rowIndex];
    target.value = i + '/' + rowIndex;
    const title = document.createElement('h3');
    title.textContent = p.kind === 'landmark' ? row.label : row.name;
    const link = document.createElement('a');
    link.href = row.img; link.target = '_blank'; link.rel = 'noreferrer';
    const image = document.createElement('img');
    image.src = row.img; image.alt = title.textContent + '的局部定位图，点击放大'; image.width = 960; image.height = 600;
    link.append(image);
    const route = document.createElement('p'); route.textContent = (row.character ? row.character+' · ' : '')+row.location;
    selection.append(title,link,route);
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
    if (recenter) centerOn(p.x / 5775, p.y / 7900);
  }
  function filter() {
    choose(-1,-1,false);
    target.replaceChildren(new Option('选择一个目标',''));
    let shown = 0;
    dots.forEach((dot,i) => {
      const rows = points[i].rows;
      dot.hidden = points[i].kind !== kind.value || !rows.some(matches);
      if (dot.hidden) return;
      shown++;
      rows.forEach((r,j) => {
        const label=r.label && r.label !== r.name ? r.name + ' · ' + r.label : r.name;
        if (matches(r)) target.add(new Option((r.character?r.character+' · ':'')+label, i + '/' + j));
      });
    });
    count.textContent = '当前显示 ' + shown + (kind.value === 'landmark' ? ' 处参照地标' : ' 个目标位置');
    const style = selectedStyle();
    map.querySelector('[data-map-help]').textContent = style ? '点选杂志查看房间和摆放位置。到现场后，用游戏手机的 WAiNK 扫描封面。' :
      kind.value==='landmark' ? '橙色菱形标出附近的店铺或建筑。到达后，按攻略里的文字路线寻找物品。' : '点选红点，查看物品位置和对应路线。';
    map.toggleAttribute('data-style-active',Boolean(style));
    for (const a of shortcuts) {
      const active = kind.value==='pin' && (style ? a.dataset.styleFilter===style : !group.value && !a.dataset.styleFilter);
      if (active) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current');
    }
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
    const style=selectedStyle();
    if (!style && !u.searchParams.has('style') && !u.searchParams.has('item')) return;
    const [i,j]=target.value.split('/').map(Number);
    const key=target.value && points[i]?.rows[j]?.styleKey;
    if(style) u.searchParams.set('style',style); else u.searchParams.delete('style');
    if(style && key) u.searchParams.set('item',key); else u.searchParams.delete('item');
    u.hash='map';
    history.replaceState(history.state,'',u);
  }
  function applyLocation() {
    const params=new URLSearchParams(location.search);
    const style=params.get('style'), key=params.get('item');
    kind.value='pin'; changeLayer();
    if (!style || !shortcuts.some(a=>a.dataset.styleFilter===style)) return;
    map.open=true;
    group.value='style-'+style; filter();
    if (!key) return;
    for (const [i,p] of points.entries()) {
      const j=p.rows.findIndex(r=>r.styleKey===key && matches(r));
      if (j<0 || p.kind!==kind.value) continue;
      if (!level) zoom(1);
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
  kind.addEventListener('change', () => { changeLayer(); shareSelection(); });
  group.addEventListener('change', () => { filter(); shareSelection(); });
  target.addEventListener('change', () => {
    if (!target.value) choose(-1,-1,false);
    else { const [i,j] = target.value.split('/').map(Number); choose(i,j,true); }
    shareSelection();
  });
  dots.forEach((dot,i) => dot.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); choose(i,-1,false); shareSelection();
  }));
  map.querySelectorAll('[data-map-zoom]').forEach(button => button.addEventListener('click', () => {
    const mode = button.dataset.mapZoom;
    zoom(mode === 'reset' ? 0 : level + (mode === 'in' ? 1 : -1));
  }));
  function followHash() { if (location.hash === '#map') map.open = true; }
  window.addEventListener('hashchange', followHash);
  for (const el of map.querySelectorAll('.atlas-map-filters,.atlas-map-toolbar')) el.hidden = false;
  map.querySelector('[data-map-zoom="out"]').disabled = true;
  applyLocation(); followHash();
})();
