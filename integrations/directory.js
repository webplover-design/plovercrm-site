(()=>{const modal=document.querySelector('dialog');for(const button of document.querySelectorAll('.visual,.art,.wp-phones button')){
  button.onclick=()=>{
   const enlarged=button.querySelector('img').cloneNode(true); enlarged.loading='eager'; if(button.closest('.wp-phones')) enlarged.className='device';
   modal.querySelector('img').replaceWith(enlarged);
   modal.showModal();
  }
 }
})();
(()=>{
 const select=document.getElementById('topics');
 select.onchange=()=>{
  const heading=document.getElementById(select.value);
  if(!heading)return;
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:'start',behavior:'instant'});
  select.selectedIndex=0;
 };
})();
const filters=[...document.querySelectorAll('.tools button')],query=document.querySelector('.tools input'),cards=[...document.querySelectorAll('.catalog a')];
let group=0;
function render(){
 const term=query.value.trim().toLowerCase().replace(/\s/g,'');
 cards.forEach(card=>card.hidden=!!((group&&card.dataset.group!=group)||!card.textContent.toLowerCase().replace(/\s/g,'').includes(term)));
 document.querySelector('#empty').hidden=cards.some(a=>!a.hidden);
}
filters.forEach((btn,i)=>btn.onclick=()=>{group=i;filters.forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));render()});
query.oninput=render;
