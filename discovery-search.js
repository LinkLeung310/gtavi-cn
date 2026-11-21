const label = document.getElementById('field-search-label');
const search = label.querySelector('input');
const entries = [...document.querySelectorAll('[data-entry]')];
const count = document.getElementById('field-count');
const empty = document.getElementById('field-empty');
const pager = document.getElementById('field-pager');
const pageSize = 12;
const normalize = value => value.normalize('NFKC').toLowerCase().trim();
let current = Number(new URLSearchParams(location.search).get('page')) || 1;
search.value = new URLSearchParams(location.search).get('q') || '';

function filterEntries() {
  const words = normalize(search.value).split(/\s+/).filter(Boolean);
  const matches = entries.filter(entry => words.every(w => normalize(entry.dataset.terms).includes(w)));
  const numPages = Math.ceil(matches.length / pageSize);
  current = Math.max(1,Math.min(numPages || 1,Math.floor(current)));
  const visible = new Set(matches.slice((current-1)*pageSize,current*pageSize));
  for (const entry of entries) entry.hidden = !visible.has(entry);
  count.textContent = (words.length ? '找到 '+matches.length+' 篇，共 '+entries.length+' 篇' : '共 '+entries.length+' 篇彩蛋攻略') +
    (numPages > 1 ? ' · 第 '+current+' / '+numPages+' 页':'');
  empty.hidden = matches.length !== 0;
  pager.replaceChildren();
  if(numPages>1) for(let n=1;n<=numPages;n++){
    const b=document.createElement('button');
    b.type='button';b.textContent=String(n);b.setAttribute('aria-label','第 '+n+' 页');
    if(n===current)b.setAttribute('aria-current','page');
    b.addEventListener('click',()=>{current=n;filterEntries();label.scrollIntoView({block:'start'});});
    pager.append(b);
  }
  const url=new URL(location.href);
  if(current>1)url.searchParams.set('page',String(current));else url.searchParams.delete('page');
  if(search.value)url.searchParams.set('q',search.value);else url.searchParams.delete('q');
  history.replaceState(null,'',url);
}
label.hidden = false;
search.addEventListener('input',()=>{current=1;filterEntries();});
filterEntries();
