const cards=[...document.querySelectorAll('.story')];
const filters=[...document.querySelectorAll('.filter')];
const search=document.querySelector('#search');
const empty=document.querySelector('#empty-state');
let active='all';
function update(){
  const term=search.value.trim().toLocaleLowerCase();
  let visible=0;
  for(const card of cards){
    const kindMatch=active==='all'||card.dataset.kind===active;
    const searchMatch=!term||`${card.dataset.search} ${card.textContent}`.toLocaleLowerCase().includes(term);
    const show=kindMatch&&searchMatch;
    card.hidden=!show;
    if(show)visible++;
  }
  empty.hidden=visible!==0;
}
for(const button of filters){
  const kind=button.dataset.filter;
  const count=kind==='all'?cards.length:cards.filter(card=>card.dataset.kind===kind).length;
  const badge=button.querySelector('small');
  if(badge)badge.textContent=String(count).padStart(2,'0');
}
filters.forEach(button=>button.addEventListener('click',()=>{
  active=button.dataset.filter;
  filters.forEach(item=>item.classList.toggle('active',item===button));
  update();
}));
search.addEventListener('input',update);
update();
