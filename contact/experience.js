// Enlarge a picture: copy its image into the shared zoom dialog (as on the other pages).
(() => {
 const modal = document.querySelector('dialog');
 if (!modal) return;
 for (const button of document.querySelectorAll('.art')) {
  button.onclick = () => {
   const enlarged = button.querySelector('img').cloneNode(true); enlarged.loading = 'eager';
   modal.querySelector('img').replaceWith(enlarged);
   modal.showModal();
  };
 }
})();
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


// Question form: front-end checks only. It does not post anywhere until it is connected.
(() => {
 const form = document.getElementById('ct-form');
 if (!form) return;
 const status = form.querySelector('.ct-status');
 const fields = [...form.querySelectorAll('input,select,textarea')];
 const say = (msg, bad) => { status.textContent = msg; status.classList.toggle('bad', !!bad); };
 for (const f of fields) f.addEventListener('input', () => { if (f.checkValidity()) f.removeAttribute('aria-invalid'); });
 form.addEventListener('submit', e => {
  const bad = fields.filter(f => !f.checkValidity());
  for (const f of fields) f.toggleAttribute('aria-invalid', false);
  if (bad.length) {
   e.preventDefault();
   for (const f of bad) f.setAttribute('aria-invalid', 'true');
   bad[0].focus();
   say('Please fill in the fields marked with a star, and check the email address.', true);
   return;
  }
  if (form.dataset.connected !== 'true') {
   e.preventDefault();
   say('This form is not connected yet, so nothing was sent. Your answers are still here.', false);
  }
 });
})();
