const mast=document.querySelector('.mast'),menu=mast.querySelector('button'),zoom=document.querySelector('dialog');
function toggle(open){mast.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggle(!mast.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
document.addEventListener('click',e=>{if(!mast.contains(e.target)||e.target.closest('a'))toggle(false)});
document.querySelector('.visual').onclick=()=>zoom.showModal();
zoom.onclick=()=>zoom.close();
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');io.unobserve(e.target)}}));
 document.querySelectorAll('main>section h2,.step-card,.integration-card,.endcap').forEach(el=>io.observe(el))
}
