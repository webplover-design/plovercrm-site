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
