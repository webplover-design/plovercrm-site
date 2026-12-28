(() => {
"use strict";
const $ = (q,root=document) => root.querySelector(q);
const $$ = (q,root=document) => [...root.querySelectorAll(q)];
for (const d of $$('.wf-dialog')){
  $('.wf-close',d).onclick=()=>d.close();
  d.onclick=event=>{
    if(event.target===d && !d.querySelector(':hover')) {
      const r=d.getBoundingClientRect();
      if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)d.close();
    }
  };
}
// Original PloverCRM captures, loaded on demand only.
const shots=[
 ['022','Lead details'],['018','Changing a lead stage'],['013','Callback reminders'],['015','Activity timeline'],
 ['016','Logging a conversation'],['006','Message templates'],['026','Matching leads'],['030','Lead search'],
 ['037','Advanced search'],['024','Add a lead'],['039','Mobile dashboard'],['032','Lead lists'],
 ['035','Lead growth'],['004','Pipeline stages'],['005','Lead actions'],['008','App appearance']
];
const gallery=$('#wf-gallery'),galleryImg=$('[data-slide]',gallery);
let current=0;
function show(index){
  current=(index+shots.length)%shots.length;
  const [id,label]=shots[current];
  galleryImg.src=id==='022'?'/wp-tour/ui/mobile-lead.jpeg':'/integrations/wpforms/screens/'+id+'.jpeg';
  galleryImg.alt='PloverCRM mobile: '+label;
  $('#gallery-title').textContent=label;
  $('.wf-pagination span',gallery).textContent=(current+1)+' of '+shots.length;
}
$('.wf-preview').onclick=()=>{show(0);gallery.showModal()};
for(const b of $$('[data-step]',gallery)) b.onclick=()=>show(current+Number(b.dataset.step));
gallery.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1));
 }
};
let start;
const photo=$('.wf-photo');
photo.onpointerdown=e=>{
  if(!e.isPrimary || e.button!==0)return;
  start=e.clientX;photo.setPointerCapture(e.pointerId);
};
photo.onpointercancel=()=>start=null;
photo.onpointerup=e=>{
 if(start!=null&&Math.abs(e.clientX-start)>40)show(current+(e.clientX<start?1:-1));
 start=null;
};
})();

// Journey timeline: fill the line and show the steps once the section is in view.
(() => {
 const list = document.querySelector('.hj-journey');
 if (!list || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 list.classList.add('hj-wait');
 const seen = new IntersectionObserver(found => {
  if (found.some(e => e.isIntersecting)) { list.classList.remove('hj-wait'); seen.disconnect(); }
 }, { threshold: .25 });
 seen.observe(list);
})();
