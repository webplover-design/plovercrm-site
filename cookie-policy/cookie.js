// Cookie policy page: mobile menu (same behaviour as brand.js) and contents highlight. No cookies are set by this script.
{
const mast=document.querySelector('.mast'),menu=mast&&mast.querySelector('button');
if(menu){
 const toggle=open=>{mast.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))};
 menu.addEventListener('click',()=>toggle(!mast.classList.contains('open')));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
 document.addEventListener('click',e=>{if(!mast.contains(e.target)||e.target.closest('a'))toggle(false)});
}
const links=[...document.querySelectorAll('.cp-toc a')];
if('IntersectionObserver' in window&&links.length){
 const mark=id=>links.forEach(a=>a.getAttribute('href')==='#'+id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 const tocObserver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)mark(e.target.id)}),{rootMargin:'-20% 0px -70% 0px'});
 document.querySelectorAll('.cp-text section').forEach(s=>tocObserver.observe(s));
}
}
