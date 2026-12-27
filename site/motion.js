// Smooth scrolling, the moving city, glow that follows the pointer, and sections that rise into view.
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
let lenis=null;
if(!calm&&window.Lenis){lenis=new Lenis({lerp:.1,wheelMultiplier:1});const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f);
  new MutationObserver(()=>document.querySelector('dialog[open]')?lenis.stop():lenis.start()).observe(q('#reader'),{attributes:true,attributeFilter:['open']})}
window.glide=y=>(lenis?.resize(),typeof y==='number')?(lenis?lenis.scrollTo(y,{immediate:true,force:true}):scrollTo(0,y)):(lenis?lenis.scrollTo(y,{offset:-120}):y.scrollIntoView());
const layers=[['.c0',.05,3],['.c1',.14,7],['.c2',.26,14],['.c3',.4,24]].map(([s,k,x])=>[q(s),k,x]);
let mx=0,cx=0,words=[],last='';
function split(){const p=q('#abouttext'),t=p.textContent;if(calm||t===last&&words.length)return;last=t;
  p.replaceChildren(...t.split(/(\s+)/).map(w=>{if(!w.trim())return document.createTextNode(w);const s=document.createElement('span');s.textContent=w;return s}));words=[...p.children]}
function tick(){
  const h=q('#hero');cx+=(mx-cx)*.06;
  if(!h.hidden&&scrollY<h.offsetHeight+200)for(const[e,k,x]of layers)e.style.transform=`translate3d(${(-cx*x).toFixed(1)}px,${(scrollY*k).toFixed(1)}px,0)`;
  if(words.length){const r=q('#abouttext').getBoundingClientRect(),end=document.documentElement.scrollHeight-innerHeight-scrollY<60,p=end?1:(innerHeight*.92-r.top)/(innerHeight*.42);words.forEach((w,i)=>w.style.opacity=p*words.length>i?1:.32)}
  requestAnimationFrame(tick)}
if(!calm){addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;const c=e.target.closest?.('.s,.strip a');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}},{passive:true});requestAnimationFrame(tick)}
const seen=new WeakSet(),io=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.replace('rv','in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -7% 0px'});
function watch(){split();if(calm)return;for(const e of all('.four,.three,.one,.two,.subs,.more2,.band .w,.cols')){if(seen.has(e)||!e.offsetParent)continue;seen.add(e);if(e.getBoundingClientRect().top>innerHeight*.93){e.classList.add('rv');io.observe(e)}}}
addEventListener('drawn',()=>requestAnimationFrame(watch));requestAnimationFrame(watch);
}
