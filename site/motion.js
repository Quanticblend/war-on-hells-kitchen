// Smooth scrolling, the moving city, glow that follows the pointer, and sections that rise into view.
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
let lenis=null;
if(!calm&&window.Lenis){lenis=new Lenis({lerp:.1,wheelMultiplier:1});const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f);
  new MutationObserver(()=>document.querySelector('dialog[open]')?lenis.stop():lenis.start()).observe(q('#reader'),{attributes:true,attributeFilter:['open']})}
window.glide=y=>(lenis?.resize(),typeof y==='number')?(lenis?lenis.scrollTo(y,{immediate:true,force:true}):scrollTo(0,y)):(lenis?lenis.scrollTo(y,{offset:-120}):y.scrollIntoView());
const layers=[['.c0',.05,2],['.c1',.13,7],['.c2',.25,15],['.c3',.4,24],['.c4',.62,44],['.m1',.19,11],['.m2',.32,19],['.m3',.5,32]].map(([s,k,x])=>[q(s),k,x]);
// the street: how far each layer travels on the way down, how much it grows as you walk, and how it leans with the pointer
const topics=q('#topics'),street=q('.street'),cam=q('.cam'),floor=[['.g0',.42,.015,1],['.g1',.62,.05,3],['.g5',.7,.07,4],['.g2',.8,.1,7],['.g6',.88,.13,9],['.g3',1,.18,13],['.g4',1.32,.34,24]].map(([s,...a])=>[q(s),...a]);
new IntersectionObserver((L,o)=>{if(L.some(e=>e.isIntersecting)){street.classList.add('on');o.disconnect()}},{rootMargin:'1400px'}).observe(topics);
function descend(){if(!topics.offsetParent)return;const r=topics.getBoundingClientRect(),H=innerHeight;if(r.top>H||r.bottom<0)return;
  const a=clamp((H*.85-r.top)/(H*1.35)),up=1-a*a*(3-2*a),T=Math.max(0,cam.offsetHeight-H),w=clamp((-r.top-H*.4)/Math.max(H*.8,r.height-H*.9));
  for(const[e,k,g,x]of floor)e.style.transform=`translate3d(${(-cx*x).toFixed(1)}px,${(up*T*k).toFixed(1)}px,0) scale(${(1+w*g).toFixed(4)})`}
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
  for(const s of all('.panel:not(#topics)'))if(s.offsetParent){const p=clamp((H-s.getBoundingClientRect().top)/(H*.62)),v=p>=1?'none':`inset(0 ${((1-p)*7).toFixed(2)}% round ${((1-p)*34).toFixed(0)}px)`;if(s.style.clipPath!==v)s.style.clipPath=v}
  for(const[h,W]of lights)if(h.offsetParent){const n=clamp((H*.86-h.getBoundingClientRect().top)/(H*.4))*(W.length+2);W.forEach((w,i)=>{const c=n>=i+2.5||n>=W.length+2?'':n>i?'now':'dim';if(w.className!==c)w.className=c})}
  if(rows.length&&rail.offsetParent){const f=H*.7-rail.getBoundingClientRect().top,a=rows[0].y,z=rows[rows.length-1].y,end=document.documentElement.scrollHeight-H-scrollY<60;over.style.strokeDashoffset=(1-(end?1:clamp((f-a)/(z-a)))).toFixed(4);
    for(const o of rows)if(!o.e.dataset.on&&(end||f>=o.y-4)){o.e.dataset.on=1;o.e.classList.remove('wait')}}
}
function tick(){
  scrolly();
  const h=q('#hero');cx+=(mx-cx)*.06;
  if(!h.hidden&&scrollY<h.offsetHeight+200)for(const[e,k,x]of layers)e.style.transform=`translate3d(${(-cx*x).toFixed(1)}px,${(scrollY*k).toFixed(1)}px,0)`;
  descend();
  if(words.length){const r=q('#abouttext').getBoundingClientRect(),end=document.documentElement.scrollHeight-innerHeight-scrollY<60,p=end?1:(innerHeight*.92-r.top)/(innerHeight*.42);words.forEach((w,i)=>w.style.opacity=p*words.length>i?1:.32)}
  requestAnimationFrame(tick)}
if(!calm){addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;const c=e.target.closest?.('.s,.strip a');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}},{passive:true});requestAnimationFrame(tick)}
const seen=new WeakSet(),io=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.replace('rv','in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -7% 0px'});
function watch(){split();lay();if(calm)return;for(const e of all('.four,.three,.one,.two,.subs,.more2,.band .w,.cols')){if(seen.has(e)||!e.offsetParent)continue;seen.add(e);if(e.getBoundingClientRect().top>innerHeight*.93){e.classList.add('rv');io.observe(e)}}}
addEventListener('drawn',()=>requestAnimationFrame(watch));requestAnimationFrame(watch);

// 3D cars that spiral around and through the title: far half of each loop behind the letters, near half in front
if(!calm){const mark=q('.mark'),name=q('#name'),back=document.createElement('canvas'),front=document.createElement('canvas');
  mark.prepend(back);mark.append(front);back.ariaHidden=front.ariaHidden='true';
  const cars=[['car-1.webp','61,255,154',0],['car-2.webp','190,150,255',.35],['car-3.webp','236,130,255',.68]].map(([src,c,o])=>{const im=new Image();im.src=src;return{im,c,o,tail:[]}}),TAU=Math.PI*2,LAP=17000,WAVES=6;
  let W=0,H=0,A=0,tw=0,th=0,cell=46,R=1;const B=back.getContext('2d'),F=front.getContext('2d');
  const fit=()=>{tw=name.offsetWidth;th=mark.offsetHeight;W=tw+112;H=th+20;R=Math.min(2.5,devicePixelRatio||1);for(const c of[back,front]){c.width=W*R;c.height=H*R}const small=innerWidth<=560;A=tw/2+(small?6:16);cell=small?42:58;cars.forEach(c=>c.tail=[])};
  new ResizeObserver(fit).observe(mark);
  const at=(u,o)=>{const a=u*TAU,w=a*WAVES/2*1+o*TAU;return{x:W/2-A*Math.cos(a),y:H/2+(th/2-7)*Math.sin(w),z:Math.cos(w),a,w}};
  const fly=t=>{if(W){for(const g of[B,F]){g.setTransform(R,0,0,R,0,0);g.clearRect(0,0,W,H)}
    for(const c of cars){const u=(t/LAP+c.o)%1,p=at(u,c.o),n=at((u+.004)%1,c.o),s=1+.2*p.z;
      c.tail.push(p);if(c.tail.length>26)c.tail.shift();
      for(let i=1;i<c.tail.length;i++){const a=c.tail[i-1],b=c.tail[i],g=b.z>0?F:B,k=i/c.tail.length;if(Math.abs(a.x-b.x)>60)continue;g.lineCap='round';
        for(const[w,o]of[[5,.12],[1.6,.75]]){g.strokeStyle=`rgba(${c.c},${(k*k*o).toFixed(3)})`;g.lineWidth=w;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}}
      if(!c.im.complete||!c.im.naturalWidth)continue;
      const yaw=Math.atan2(.32*Math.cos(p.a)-.16*Math.sin(p.w),Math.sin(p.a)),f=((Math.round(yaw/TAU*36)%36)+36)%36,g=p.z>0?F:B,w=cell*s,h=w*9/16,dx=n.x-p.x,tilt=Math.max(-.38,Math.min(.38,Math.atan2(n.y-p.y,Math.abs(dx)+.6)*.55))*(dx<0?-1:1);
      g.save();g.globalAlpha=p.z>0?1:.82;g.translate(p.x,p.y);g.rotate(tilt);g.drawImage(c.im,f%6*192,(f/6|0)*108,192,108,-w/2,-h/2,w,h);g.restore()}}
    requestAnimationFrame(fly)};requestAnimationFrame(fly)}
}
