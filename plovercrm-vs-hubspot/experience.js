(() => {
"use strict";
const examples = [
 [
  "cf7",
  "Contact Form 7",
  "Request a quote",
  "Quote requests from your Contact Form 7 form arrive as leads, with every answer kept on the record.",
  "Website forms",
  "Quote",
  "Maya Lewis",
  "Bathroom remodel quote",
  "Bathroom remodel",
  "Call Maya and book a site visit for next week."
 ],
 [
  "wpforms",
  "WPForms",
  "Book a consultation",
  "Consultation requests from WPForms go to the right teammate, with the date the visitor picked.",
  "Website forms",
  "Consultation",
  "Ethan Brooks",
  "Kitchen consultation",
  "Next Tuesday morning",
  "Confirm Ethan’s Tuesday slot and send directions."
 ],
 [
  "meta",
  "Meta lead ads",
  "Instant form",
  "Leads from Facebook and Instagram instant forms land next to your website enquiries.",
  "Meta ads",
  "Spring offer",
  "Chloe Ward",
  "Spring offer enquiry",
  "Spring remodel offer",
  "Call Chloe today while the ad is still fresh in her mind."
 ],
 [
  "gads",
  "Google Ads lead form",
  "Free estimate",
  "Lead form ads on Google Search and YouTube send their leads straight into your pipeline.",
  "Google ads",
  "Estimate",
  "Noah Bennett",
  "Free estimate request",
  "Search · Remodeling",
  "Call Noah and book the free estimate."
 ],
 [
  "hook",
  "Webhook",
  "Landing page",
  "Landing pages, booking tools and scripts can post leads to a PloverCRM webhook endpoint.",
  "Landing pages",
  "Webhook",
  "Lily Grant",
  "Deck build enquiry",
  "New deck",
  "Send Lily a few deck ideas and suggest a call."
 ],
 [
  "import",
  "HubSpot export",
  "contacts.csv",
  "Contacts you export from HubSpot as a CSV file come in through Import leads.",
  "From HubSpot",
  "Imported",
  "Owen Price",
  "Past client from HubSpot",
  "Price Dental",
  "Call Owen and ask about the second office he mentioned."
 ]
];
const leadSources = ["Contact Form 7", "WPForms", "Meta lead ads", "Google Ads lead form", "a webhook", "a HubSpot export"];
const $ = (q,root=document) => root.querySelector(q);
const $$ = (q,root=document) => [...root.querySelectorAll(q)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const small=matchMedia('(max-width: 760px)');
const help=$('#board-help');
const stageNames=['New','Contacted','Qualified','Won'];
const track=$('.wf-track'), tabs=$('.wf-tabs'), status=$('.wf-announcement');
const reset=$('#wf-reset'),undo=$('#wf-undo');
const arrow='<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
const grip='<svg class="wf-grip" aria-hidden="true" width="15" height="19" viewBox="0 0 15 19" fill="currentColor">'+[4,9.6].map(x=>[4,9.5,15].map(y=>'<circle cx="'+x+'" cy="'+y+'" r="1.45"/>').join('')).join('')+'</svg>';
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
// This board runs on sample records only. Nothing is sent to WordPress.
const original=[
 {id:'maya',name:'Maya Lewis',form:'Website',note:'Bathroom remodel quote',tag:'Website forms',stage:0},
 {id:'priya',name:'Priya Shah',form:'Meta',note:'Kitchen refit enquiry',tag:'Meta ads',stage:0},
 {id:'omar',name:'Omar Haddad',form:'Google',note:'Site visit booked',tag:'Google ads',stage:1},
 {id:'lena',name:'Lena Fischer',form:'Import',note:'Remodel quote sent',tag:'From HubSpot',stage:2},
 {id:'james',name:'James Carter',form:'Website',note:'Loft conversion signed',tag:'Website forms',stage:3}
];
const shortForms=["CF7", "WPForms", "Meta", "Google", "Webhook", "Import"];
const entries=examples.map(([type,title,caption,copy,list,tag,name,note],i)=>({id:type,name,note,tag:list,form:shortForms[i],stage:0}));
let leads=original.slice(),history=[],active=0;
const lanes=stageNames.map((name,i)=>{
 const lane=document.createElement('section');
 const tab=document.createElement('button');
 lane.setAttribute('aria-label',name);
 lane.className='wf-lane';
 lane.dataset.stage=tab.dataset.stage=i;
 lane.innerHTML='<h3><i></i>'+name+'<span></span></h3><div class="wf-stack"></div>';
 tab.type='button';tab.textContent=name;
 tab.onclick=()=>setActive(i);
 tabs.append(tab);track.append(lane);
 return lane;
});
const stacks=lanes.map(l=>$('.wf-stack',l));
function setActive(n){
 active=Math.max(0,Math.min(n,3));
 lanes.forEach((lane,i)=>{
   lane.classList.toggle('wf-active',active===i);
   tabs.children[i].setAttribute('aria-pressed',String(i===active));
 });
}
function instruction(){
 help.textContent=small.matches?'Tap a sample lead to advance it, or swipe left or right to change stages.':
 'Click a sample lead to move it forward, or drag it to any stage.';
}
instruction();
small.addEventListener('change',instruction);
const byId=id=>leads.find(l=>l.id===id);
const buttons=new Map();
function createLead(lead){
 const b=document.createElement('button');
 b.dataset.id=lead.id;b.type='button';b.className='wf-lead';
 b.innerHTML='<span class="wf-person"><b></b><strong></strong>'+grip+'</span><span class="wf-desc"></span><span class="wf-lead-end"><span class="wf-tag"></span><span class="wf-to">'+arrow+'</span></span>';
 $('.wf-person b',b).textContent=lead.name.split(' ').map(s=>s[0]).join('');
 $('.wf-person strong',b).textContent=lead.name;
 $('.wf-desc',b).textContent=lead.form+' · '+lead.note;
 $('.wf-tag',b).textContent=lead.tag;
 b.setAttribute('aria-describedby','board-help');
 b.onclick=e=>{
   if(drag || (e.detail && performance.now() < suppressUntil))return;
   const curr=byId(lead.id).stage;
   move(lead.id,curr===3?2:curr+1);
 };
 b.onkeydown=e=>{
   if(e.key==='Escape' && drag){stopDrag();return}
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)||drag)return;
   e.preventDefault();
   const at=byId(lead.id).stage;
   move(lead.id,({ArrowLeft:at-1,ArrowRight:at+1,Home:0,End:3})[e.key]);
 };
 b.onpointerdown=beginDrag;
 b.onpointermove=handleDrag;
 b.onpointerup=endDrag;
 b.onpointercancel=b.onlostpointercapture=()=>{if(drag?.button===b)stopDrag()};
 buttons.set(lead.id,b);
 return b;
}
function render(id,animate=true){
 const previous=new Map();
 if(animate&&!reduce.matches) for(const b of buttons.values()){
   if(b.isConnected && b.offsetWidth) previous.set(b,b.getBoundingClientRect());
 }
 for(const [key,b] of buttons) if(!byId(key))b.remove();
 lanes.forEach((lane,i)=>{
   const group=leads.filter(lead=>lead.stage===i);
   $('h3 span',lane).textContent=group.length;
   tabs.children[i].setAttribute('aria-label',stageNames[i]+': '+group.length);
   const stack=stacks[i];
   stack.querySelector('.wf-empty')?.remove();
   group.forEach((lead,j)=>{
     const b=buttons.get(lead.id)||createLead(lead);
     if(stack.children[j]!==b)stack.insertBefore(b,stack.children[j]||null);
     const label=i===3?'Reopen as Qualified':'Move to '+stageNames[i+1];
     b.setAttribute('aria-label',lead.name+', '+stageNames[i]+'. '+label);
     b.title=label;
     $('.wf-to',b).setAttribute('data-next',i===3?'Reopen':stageNames[i+1]);
   });
   if(!group.length){
     const empty=document.createElement('div');empty.className='wf-empty';
     empty.textContent=small.matches?'No leads in this stage':'Drop a lead here';stack.append(empty);
   }
 });
 undo.disabled=history.length===0;
 const target=byId(id);
 setActive(target?target.stage:active);
 for(const [b,rect] of previous){
   if(!b.isConnected||!b.offsetWidth)continue;
   const r=b.getBoundingClientRect(),dx=rect.left-r.left,dy=rect.top-r.top;
   if(Math.abs(dx)+Math.abs(dy)>1)b.animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'none'}],{duration:310,easing:'cubic-bezier(.2,.74,.2,1)'});
 }
 if(target){
    const b=buttons.get(id);
    b.focus({preventScroll:true});
    if(!reduce.matches)b.animate([{boxShadow:'0 0 0 3px #11955078'},{boxShadow:'0 0 0 0 #11955000'}],{duration:860});
 }
}
function saveStep(id){
 history.push({leads,active,id});
 if(history.length>50)history.shift();
}
function move(id,to){
 const lead=byId(id);
 if(!lead||to<0||to>3||lead.stage===to)return;
 saveStep(id);
 leads=[{...lead,stage:to},...leads.filter(x=>x.id!==id)];
 render(id);
 status.textContent=lead.name+' moved to '+stageNames[to]+'.';
}
undo.onclick=()=>{
 const state=history.pop();if(!state)return;
 leads=state.leads;active=state.active;
 render(state.id);
 if(!byId(state.id))reset.focus({preventScroll:true});
 status.textContent='Last change undone.';
};
reset.onclick=()=>{
 leads=original.slice();history=[];active=0;render();
 status.textContent='Sample pipeline reset.';
};
// Click or keyboard activation advances a lead. With a pointer, a drag can
// land on any column. At phone widths horizontal motion is a one-stage swipe.
let drag=null,suppressUntil=0;
function beginDrag(e){
 if(!e.isPrimary||e.button!==0||drag)return;
 const button=e.currentTarget;
 drag={pointer:e.pointerId,button,id:button.dataset.id,x:e.clientX,y:e.clientY,start:button.getBoundingClientRect(),mobile:small.matches};
 button.setPointerCapture(e.pointerId);
}
function handleDrag(e){
 if(!drag||drag.pointer!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.ghost){
  if(drag.mobile?Math.abs(dx)<10:Math.hypot(dx,dy)<7)return;
  const ghost=drag.ghost=drag.button.cloneNode(true);
  ghost.classList.add('wf-dragging');
  ghost.setAttribute('aria-hidden','true');ghost.tabIndex=-1;
  ghost.style.width=drag.start.width+'px';
  document.body.append(ghost);
  drag.button.classList.add('wf-held');track.classList.add('wf-drag-on');
 }
 drag.ghost.style.transform='translate3d('+(drag.start.left+dx)+'px,'+(drag.start.top+(drag.mobile?0:dy))+'px,0) rotate(-3deg)';
 if(drag.mobile){
   drag.to=active+(Math.abs(dx)>35?Math.sign(dx):0);
   [...tabs.children].forEach((t,i)=>t.classList.toggle('wf-target',i===drag.to&&i!==active));
 }else{
   drag.to=lanes.findIndex(l=>{
     const r=l.getBoundingClientRect();
     return e.clientX>=r.left-6 && e.clientX<=r.right+6 && e.clientY>=r.top-8&&e.clientY<=r.bottom+8;
   });
   lanes.forEach((l,i)=>l.classList.toggle('wf-target',i===drag.to));
 }
}
function stopDrag(){
 if(!drag)return;
 const d=drag;drag=null;
 if(d.ghost){
   d.ghost.remove();d.button.classList.remove('wf-held');
   suppressUntil=performance.now()+180;
   track.classList.remove('wf-drag-on');
   for(const lane of [...lanes,...tabs.children])lane.classList.remove('wf-target');
 }
 if(d.button.hasPointerCapture(d.pointer))d.button.releasePointerCapture(d.pointer);
}
function endDrag(e){
 if(!drag || drag.pointer!==e.pointerId)return;
 const d=drag;
 if(d.ghost)handleDrag(e);
 stopDrag();
 if(d.ghost)move(d.id,d.to);
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')stopDrag()});
window.addEventListener('blur',stopDrag);
small.addEventListener('change',()=>{stopDrag();render(null,false)});
render(null,false);
// Try a sample form, then take that same record through the pipeline.
const detail=$('#wf-detail'), use=$('#wf-use');
const fieldNames=["Service", "Preferred date", "Ad", "Campaign", "Project", "Company name"];
const snippets=[
 "<label>Name [text* your-name]</label>\n<label>Email [email* your-email]</label>\n<label>Service [text service]</label>\n[submit \"Request a quote\"]",
 "Name (required)\nEmail (required)\nPreferred date\nSubmit: Book a consultation",
 "full_name: Chloe Ward\nemail: chloe.ward@example.com\nphone_number: +1 555 0148\nad_name: Spring remodel offer",
 "FULL_NAME: Noah Bennett\nEMAIL: noah.bennett@example.com\nPHONE_NUMBER: +1 555 0166",
 "{\n  \"name\": \"Lily Grant\",\n  \"email\": \"lily.grant@example.com\",\n  \"project\": \"New deck\"\n}",
 "Name,Email,Company Name\nOwen Price,owen.price@example.com,Price Dental\nAnna Cole,anna.cole@example.com,Cole Studio"
];
let example=0;
for(const button of $$('[data-template]')){
 button.onclick=()=>{
   example=Number(button.dataset.template);
   const [,title,,,list,tag,name,note,answer,follow]=examples[example];
   $('#form-name').textContent=title;
   $('#wf-detail .wf-dialog-head small').textContent='Sample lead from '+leadSources[example];
   const dl=$('#wf-answers');dl.replaceChildren();
   $('#cf-tags').open=false;
   $('#cf-tags code').textContent=snippets[example];
   for(const [label,value] of [['Name',name],['Email',name.toLowerCase().replaceAll(' ','.')+'@example.com'],['Request',note],...(example===2?[['Phone','+1 202 555 0176']]:[]),[fieldNames[example],answer]]){
     const key=document.createElement('dt'),val=document.createElement('dd');
     key.textContent=label;val.textContent=value;dl.append(key,val);
   }
   $('.wf-result strong').textContent=list+' · '+tag+'';
   $('.wf-result p').textContent=follow;
   use.textContent=byId(entries[example].id)?'Find in sample pipeline':'Add to sample pipeline';
   detail.showModal();detail.scrollTop=0;
 };
}
use.onclick=()=>{
 detail.close();
 const lead=entries[example];
 if(!byId(lead.id)){
   saveStep(lead.id);
   leads=[lead,...leads];
 }
 render(lead.id);
 status.textContent=lead.name+' is in '+stageNames[byId(lead.id).stage]+'.';
 buttons.get(lead.id).scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'center',inline:'nearest'});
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
