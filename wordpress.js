(()=>{
 const names=['Lead details','Sales pipeline','Upcoming reminders','Mobile app'];
 const buttons=document.querySelectorAll('.steps button'),preview=document.querySelector('.screen'),modal=document.querySelector('dialog');
 const frames=[preview.querySelector('img'),...['pipeline','dashboard','mobile'].map(k=>document.querySelector('#preview-'+k).content.querySelector('img'))];
 buttons.forEach((button,index)=>button.onclick=()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  preview.querySelector('img').replaceWith(frames[index]);
  preview.querySelector('span').textContent=names[index]+' · Enlarge preview';
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)frames[index].animate([{opacity:.45},{opacity:1}],{duration:260});
 });
 for(const button of [preview,document.querySelector('.visual'),...document.querySelectorAll('.wp-phones button')]){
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
