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
// headings light up one word at a time
const lights=calm?[]:all('.light').map(h=>{const W=h.textContent.trim().split(/\s+/).map(w=>{const s=document.createElement('span');s.textContent=w;s.className='dim';return s});h.replaceChildren(...W.flatMap((w,i)=>i?[' ',w]:[w]));return[h,W]});
// the line bends through every topic icon and draws itself as you scroll
const rail=q('#rail'),over=q('#rail-s .over'),under=q('#rail-s .under');let rows=[],shape='';
function lay(){if(!rail.offsetParent)return;const b=rail.getBoundingClientRect();rows=all('.tt').map(e=>{const n=e.firstElementChild;return{e,y:e.offsetTop+n.offsetTop+n.offsetHeight/2,x:n.offsetLeft+n.offsetWidth/2}});if(!rows.length)return;
  const d=rows.map((o,i)=>{if(!i)return`M${o.x} ${o.y}`;const a=rows[i-1],h=(o.y-a.y),k=i%2?-18:22;return`C${a.x+k} ${a.y+h*.35} ${o.x+k} ${o.y-h*.35} ${o.x} ${o.y}`}).join('');if(d!==shape){shape=d;over.setAttribute('d',d);under.setAttribute('d',d)}
  if(!calm)rows.forEach(o=>{if(!o.e.dataset.on)o.e.classList.add('wait')})}
new ResizeObserver(lay).observe(rail);
const clamp=v=>Math.max(0,Math.min(1,v));
function scrolly(){
  const H=innerHeight;
  for(const s of all('.panel'))if(s.offsetParent){const p=clamp((H-s.getBoundingClientRect().top)/(H*.62)),v=p>=1?'none':`inset(0 ${((1-p)*7).toFixed(2)}% round ${((1-p)*34).toFixed(0)}px)`;if(s.style.clipPath!==v)s.style.clipPath=v}
  for(const[h,W]of lights)if(h.offsetParent){const n=clamp((H*.86-h.getBoundingClientRect().top)/(H*.4))*(W.length+2);W.forEach((w,i)=>{const c=n>=i+2.5||n>=W.length+2?'':n>i?'now':'dim';if(w.className!==c)w.className=c})}
  if(rows.length&&rail.offsetParent){const f=H*.7-rail.getBoundingClientRect().top,a=rows[0].y,z=rows[rows.length-1].y,end=document.documentElement.scrollHeight-H-scrollY<60;over.style.strokeDashoffset=(1-(end?1:clamp((f-a)/(z-a)))).toFixed(4);
    for(const o of rows)if(!o.e.dataset.on&&(end||f>=o.y-4)){o.e.dataset.on=1;o.e.classList.remove('wait')}}
}
function tick(){
  scrolly();
  const h=q('#hero');cx+=(mx-cx)*.06;
  if(!h.hidden&&scrollY<h.offsetHeight+200)for(const[e,k,x]of layers)e.style.transform=`translate3d(${(-cx*x).toFixed(1)}px,${(scrollY*k).toFixed(1)}px,0)`;
  if(words.length){const r=q('#abouttext').getBoundingClientRect(),end=document.documentElement.scrollHeight-innerHeight-scrollY<60,p=end?1:(innerHeight*.92-r.top)/(innerHeight*.42);words.forEach((w,i)=>w.style.opacity=p*words.length>i?1:.32)}
  requestAnimationFrame(tick)}
if(!calm){addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;const c=e.target.closest?.('.s,.strip a');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}},{passive:true});requestAnimationFrame(tick)}
const seen=new WeakSet(),io=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.replace('rv','in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -7% 0px'});
function watch(){split();lay();if(calm)return;for(const e of all('.four,.three,.one,.two,.subs,.more2,.band .w,.cols')){if(seen.has(e)||!e.offsetParent)continue;seen.add(e);if(e.getBoundingClientRect().top>innerHeight*.93){e.classList.add('rv');io.observe(e)}}}
addEventListener('drawn',()=>requestAnimationFrame(watch));requestAnimationFrame(watch);
}
