// PloverCRM FAQ page: search filter, topic sidebar highlight, open-from-link, copy link, expand all.
(()=>{
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const input=$('#faq-search'),qs=$$('.fq-q'),groups=$$('.fq-group'),empty=$('#fq-empty'),result=$('#fq-result'),
       navLinks=$$('.fq-nav a'),toggle=$('#fq-toggle');
 if(!input)return;
 const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]+/g,' ');
 const texts=new Map(qs.map(q=>[q,norm(q.textContent)]));
 const before=new Map();
 function filter(){
  const words=norm(input.value).split(' ').filter(w=>w.length>1);
  if(!words.length){
   qs.forEach(q=>{q.hidden=false;if(before.has(q))q.open=before.get(q)});before.clear();
   groups.forEach(g=>g.hidden=false);empty.hidden=true;result.hidden=true;return;
  }
  if(!before.size)qs.forEach(q=>before.set(q,q.open));
  let n=0;
  qs.forEach(q=>{const hit=words.every(w=>texts.get(q).includes(w));q.hidden=!hit;if(hit){n++;q.open=n<=3}});
  groups.forEach(g=>g.hidden=!g.querySelector('.fq-q:not([hidden])'));
  empty.hidden=n>0;result.hidden=n===0;
  result.textContent=n===1?'1 answer matches your search.':n+' answers match your search.';
  $('#fq-empty-q').textContent=input.value.trim();
 }
 input.addEventListener('input',filter);
 $('.fq-search').addEventListener('submit',e=>{e.preventDefault();const f=$('.fq-q:not([hidden])');f&&f.scrollIntoView({block:'start'})});
 $('#fq-clear')?.addEventListener('click',()=>{input.value='';filter();input.focus()});
 addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();input.focus()}});
 // open a question from the address bar
 function openHash(){const id=decodeURIComponent(location.hash.slice(1));const el=id&&document.getElementById(id);
  if(el&&el.classList.contains('fq-q')){el.open=true;requestAnimationFrame(()=>el.scrollIntoView({block:'start'}))}}
 addEventListener('hashchange',openHash);openHash();
 // copy a link to one answer
 $$('.fq-copy').forEach(b=>b.addEventListener('click',async()=>{
  const url=location.href.split('#')[0]+'#'+b.dataset.id,label=b.querySelector('span');
  try{await navigator.clipboard.writeText(url);label.textContent='Link copied'}catch(e){location.hash=b.dataset.id;label.textContent='Link in address bar'}
  setTimeout(()=>label.textContent='Copy link to this answer',2200);
 }));
 // expand or collapse every visible answer
 toggle?.addEventListener('click',()=>{const open=toggle.dataset.state!=='open';
  qs.filter(q=>!q.hidden).forEach(q=>q.open=open);toggle.dataset.state=open?'open':'';toggle.textContent=open?'Collapse all':'Expand all'});
 // highlight the topic in view
 if('IntersectionObserver'in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navLinks.forEach(a=>{
   if(a.getAttribute('href')==='#'+e.target.id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}),{rootMargin:'-30% 0px -60% 0px'});
  groups.forEach(g=>io.observe(g));
 }
})();
