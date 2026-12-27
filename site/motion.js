// Smooth scrolling, the moving city, glow that follows the pointer, and sections that rise into view.
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
let lenis=null;
if(!calm&&window.Lenis){lenis=new Lenis({lerp:.1,wheelMultiplier:1});const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f);
  new MutationObserver(()=>document.querySelector('dialog[open]')?lenis.stop():lenis.start()).observe(q('#reader'),{attributes:true,attributeFilter:['open']})}
window.glide=y=>(lenis?.resize(),typeof y==='number')?(lenis?lenis.scrollTo(y,{immediate:true,force:true}):scrollTo(0,y)):(lenis?lenis.scrollTo(y,{offset:-120}):y.scrollIntoView());
const layers=[['.c0',.05,2],['.c1',.13,7],['.c2',.25,15],['.c3',.4,24],['.c4',.62,44],['.f3',.4,24],['.f2',.25,15],['.m1',.19,11],['.m2',.32,19],['.m3',.5,32]].map(([s,k,x])=>[q(s),k,x]);
// the street: how far each layer travels on the way down, how much it grows as you walk, and how it leans with the pointer
const pose={y:0,w:0},topics=q('#topics'),street=q('.street'),cam=q('.cam'),floor=[['.g0',.5,.015,1],['.g1',.8,.05,3],['.g5',.84,.07,4],['.g2',.9,.1,7],['.g6',.95,.13,9],['.g3',1,.18,13],['.g4',1.32,.34,24],['.g7',.5,.12,16],['.g8',.9,.08,7],['.g9',1,.18,13],['.ga',.9,.1,7]].map(([s,...a])=>[q(s),...a]);
new IntersectionObserver((L,o)=>{if(L.some(e=>e.isIntersecting)){street.classList.add('on');o.disconnect()}},{rootMargin:'1400px'}).observe(topics);
const cloud=[...document.querySelectorAll('.cloud i')];
function descend(){if(!topics.offsetParent)return;const r=topics.getBoundingClientRect(),H=innerHeight;if(r.top<H*1.4&&r.top>-H)cloud.forEach((e,i)=>e.style.transform=`translate3d(${(-cx*(6+i*9)).toFixed(1)}px,${((r.top/H-.5)*H*[-.1,.06,.2][i]).toFixed(1)}px,0)`);if(r.top>H||r.bottom<0)return;
  const a=clamp((H-r.top)/(H*.96)),up=1-a*a*(3-2*a),T=Math.max(0,cam.offsetHeight-H),w=clamp(-r.top/Math.max(H*.8,r.height-H));Object.assign(pose,{y:up*T,w});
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

// Park Row's traffic, live in 3D: every car holds one lane and one height and flies dead straight. Then the wet road
if(!calm){const three=document.createElement('canvas'),wet=document.createElement('canvas');three.className='cars';wet.className='wet';q('.g3').append(wet);q('.g4').before(three);
  // the street is painted in layers; a car belongs to whichever one it is passing through, and slides from one to the next
  const NODE=[[11,1,.18,13],[21,.9,.1,7],[42,.8,.05,3]],lie=z=>{let a=NODE[0],b=a,f=0;if(z>=42)a=b=NODE[2];else if(z>11){const i=z>21?1:0;a=NODE[i];b=NODE[i+1];f=Math.log(z/a[0])/Math.log(b[0]/a[0])}return[1,2,3].map(i=>a[i]+(b[i]-a[i])*f)};
  // which model, lane, height, direction, speed in metres a second, seconds between passes, first pass
  const RUN=[[0,2.5,3.5,1,7,44,1],[1,-2.6,3.8,-1,7,48,-10],[2,2.5,3.5,1,7.6,44,23],[3,-2.6,3.7,-1,7.6,48,14]],now=RUN.map(()=>({z:0,X:0}));
  let on=0,park=null,cw=0,was=0,hits=[];const small=innerWidth<700,rnd=Math.random;
  new IntersectionObserver((L,o)=>{if(L.some(e=>e.isIntersecting)){o.disconnect();const s=document.createElement('script');s.src='cars3d.js';im.src='fox-walk.webp';for(const[i]of KERB)i.src='street-kerb-'+i.n+'.webp';s.onload=()=>{try{park=ParkCars(three);cw=0}catch{three.remove()}};document.head.append(s)}},{rootMargin:'900px'}).observe(topics);
  new IntersectionObserver(L=>{on=L[L.length-1].isIntersecting},{rootMargin:'60px'}).observe(topics);
  const PUD=[{"d":"M1601 2487Q1607 2495 1595 2501Q1584 2507 1567 2514Q1550 2520 1517 2522Q1485 2525 1454 2521Q1423 2517 1395 2511Q1368 2504 1375 2495Q1382 2486 1413 2482Q1443 2478 1463 2469Q1483 2461 1520 2463Q1556 2466 1576 2473Q1596 2480 1601 2487z","x":1503,"y":2495,"rx":147,"ry":36,"z":7.6,"X":2.3,"c":"#ffb7e6","c2":"#4dffb0"},{"d":"M863 2566Q885 2576 874 2589Q862 2601 834 2612Q805 2623 756 2626Q707 2628 681 2615Q656 2602 600 2597Q543 2593 564 2578Q584 2563 615 2555Q646 2547 675 2533Q704 2519 743 2531Q783 2543 812 2549Q841 2555 863 2566z","x":732,"y":2576,"rx":178,"ry":52,"z":6.3,"X":-2.95,"c":"#dbcbff","c2":"#ffc46b"},{"d":"M1172 2355Q1187 2359 1183 2363Q1179 2368 1155 2371Q1132 2374 1103 2373Q1075 2373 1053 2371Q1031 2369 1024 2366Q1018 2362 1016 2359Q1014 2355 1021 2351Q1029 2348 1051 2345Q1073 2342 1099 2344Q1124 2346 1141 2349Q1157 2351 1172 2355z","x":1088,"y":2359,"rx":108,"ry":17,"z":11.6,"X":-1.3,"c":"#afffdb","c2":"#ff5fc8"},{"d":"M1990 2640Q2013 2650 2016 2667Q2020 2683 1980 2693Q1939 2702 1897 2695Q1854 2688 1821 2685Q1788 2683 1770 2672Q1752 2662 1727 2648Q1702 2634 1744 2626Q1786 2618 1818 2610Q1849 2602 1884 2607Q1920 2613 1943 2621Q1967 2629 1990 2640z","x":1870,"y":2650,"rx":174,"ry":59,"z":5.45,"X":3.65,"c":"#ffe4bc","c2":"#ff5fc8"},{"d":"M1393 2673Q1405 2683 1392 2692Q1379 2701 1355 2706Q1332 2710 1307 2716Q1281 2722 1260 2714Q1239 2707 1229 2699Q1220 2691 1199 2680Q1178 2670 1210 2665Q1241 2659 1260 2648Q1279 2637 1316 2638Q1353 2639 1367 2651Q1381 2663 1393 2673z","x":1297,"y":2683,"rx":120,"ry":43,"z":5.15,"X":0.5,"c":"#c0edff","c2":"#b08bff"}].map(p=>({...p,path:new Path2D(p.d),rings:[],next:0,wash:0})),Q=wet.getContext('2d');
  // the mascot: 24 drawings of his walk. He comes down the left pavement past the shops, behind the lamps and parked cars, and goes by you
  const fox={z:0,X:0},im=new Image(),pic=document.createElement('canvas'),F=pic.getContext('2d');pic.width=512;pic.height=412;now.push(fox);
  const KERB=[['c',27],['b',18.5],['a',8.8]].map(([n,z])=>[Object.assign(new Image(),{n}),z,{"a": [424, 1785, 919, 2537], "b": [846, 1918, 1076, 2289], "c": [956, 1975, 1009, 2213]}[n]]);
  const walk=(t,S)=>{const every=30,last=23,k=((t-1.5)%every+every)%every/last;fox.z=0;if(k>=1||!im.naturalWidth)return;
    const z=27.5-22.2*k,X=-7.5,[lk,lg]=lie(z),near=1+pose.w*.18,gs=(1+pose.w*lg)/near,u=cam.offsetWidth/2400,step=t/.98*24,i=(step%24+24)%24|0;fox.z=z;fox.X=X;
    F.globalCompositeOperation='copy';F.globalAlpha=1;F.drawImage(im,i%6*512,(i/6|0)*412,512,412,0,0,512,412);F.globalCompositeOperation='source-atop';F.fillStyle='#8a3f86';F.globalAlpha=clamp((z-8)/44);F.fillRect(0,0,512,412);
    const warm=Math.exp(-(((z-10.8)/1.7)**2))+Math.exp(-(((z-18.5)/2.4)**2));if(warm>.03){const g=F.createLinearGradient(0,0,0,300);g.addColorStop(0,'#ffcb7a');g.addColorStop(1,'#ffcb7a00');F.globalAlpha=warm*.14;F.fillStyle=g;F.fillRect(0,0,512,412)}
    const h=2534/z*gs,w=h*512/412*.93,gx=1200+(1000*X/z)*gs,gy=2100+2840/z*gs+(lk-1)*pose.y/u,x=gx-w*.586,y=gy-h*.915,o=clamp(k*9);
    // his shadow, then whatever stands in front of him is cut out of the picture, so the painted street shows through untouched
    F.globalCompositeOperation='destination-over';F.globalAlpha=.7;F.save();F.translate(300,377);F.scale(1,.17);const g=F.createRadialGradient(0,0,0,0,0,165);g.addColorStop(0,'#030008');g.addColorStop(.5,'#030008b0');g.addColorStop(1,'#03000800');F.fillStyle=g;F.fillRect(-170,-200,340,400);F.restore();
    F.globalCompositeOperation='destination-out';F.globalAlpha=1;for(const[n,zo,[a,b,c,d]]of KERB)if(z>zo&&n.complete&&n.naturalWidth){const[ok,og]=zo<13?[1,.18]:[.9,.1],q=(1+pose.w*og)/near,sy=(ok-1)*pose.y/u;F.drawImage(n,(1200+(a-1200)*q-x)/w*512,(2100+(b-2100)*q+sy-y)/h*412,(c-a)*q/w*512,(d-b)*q/h*412)}
    if(z<8.8){Q.save();Q.globalAlpha=.11;Q.translate(0,gy*2-h*.03);Q.scale(1,-1);Q.drawImage(pic,x,y+h*.03,w,h);Q.restore()}
    Q.save();Q.globalAlpha=o;Q.shadowColor='#0b0318';Q.shadowBlur=w*S*.035;Q.drawImage(pic,x,y,w,h);Q.restore()};
  const run=t=>{requestAnimationFrame(run);if(!on||!topics.offsetParent||document.hidden)return;t/=1000;const dt=Math.max(0,Math.min(.05,t-was));was=t;
    const w2=Math.round(cam.offsetWidth),h2=Math.round(w2*700/2400);
    if(cw!==w2){cw=w2;const r=Math.min(1.5,devicePixelRatio||1);wet.width=w2*r;wet.height=h2*r;park?.size(w2,w2*1400/2400,r)}
    if(park){RUN.forEach(([m,X,h,dir,v,every,first],i)=>{const k=t-first,s=((k%every)+every)%every*v,far=150,z=dir>0?s-5:far-s,vis=z>-5&&z<far;now[i].z=vis?z:0;now[i].X=X;const[lk,lg,lx]=lie(z),gz=1+pose.w*lg,u=w2/2400;park.put(m,vis,X,h,z/gz,dir,Math.sin(t*.9+i)*.018,-cx*lx/u,pose.y*lk/u,Math.max(1,z/14)**.42,clamp((far-z)/35))});park.draw()}
    const S=wet.width/2400;Q.setTransform(1,0,0,1,0,0);Q.clearRect(0,0,wet.width,wet.height);Q.setTransform(S,0,0,S,0,-2100*S);Q.lineCap='butt';
    // drops landing: short flat dashes, the same mark the windows are painted with
    for(let i=small?1:2;i--;){const z=4.4+19*rnd()**1.6,X=(rnd()*2-1)*Math.min(8.6,1.15*z);hits.push({x:1200+1000*X/z,y:2100+3000/z,s:7/z,t:0,c:X<-3?'#e0b483':X>3?'#dc8cc8':'#a796d8'})}
    hits=hits.filter(h=>{h.t+=dt/.3;if(h.t>=1)return false;const l=h.s*(5+15*h.t);Q.globalAlpha=.55*(1-h.t);Q.fillStyle=h.c;Q.fillRect(h.x-l,h.y,l*2,2.6*h.s);return true});
    for(const p of PUD){for(const c of now){const by=c.z>0&&Math.abs(c.z-p.z)<1.6&&Math.abs(c.X-p.X)<2.2;if(by&&p.by!==c){p.by=c;p.wash=1;for(let i=0;i<3;i++)p.rings.push({x:p.x,y:p.y,m:1.5,t:-i*.2,big:1})}else if(!by&&p.by===c)p.by=0}
      p.wash=Math.max(0,p.wash-dt*.5);if(t>p.next){p.next=t+.22+rnd()*.42;const a=rnd()*6.283,k=Math.sqrt(rnd())*.75;p.rings.push({x:p.x+Math.cos(a)*k*p.rx,y:p.y+Math.sin(a)*k*p.ry,m:.3+rnd()*.26,t:0})}
      Q.save();Q.clip(p.path);const flat=p.ry/p.rx,amp=1+p.wash*3;
      for(let i=0;i<8;i++){const y=p.y-p.ry+(i+.5)*p.ry/4,o=Math.sin(t*1.9+i*1.9+p.x)*p.rx*.03*amp,a=p.x+(i%3-1)*p.rx*.34+o,w=p.rx*(.1+.06*(i%4));Q.globalAlpha=.16+.08*Math.sin(t*2.2+i*2.3);Q.fillStyle=i%2?p.c:p.c2;Q.fillRect(a-w,y,w*2,p.ry*.06)}
      // rings as two brushed arcs, near side and far side, never a full outline
      p.rings=p.rings.filter(r=>{r.t+=dt/(r.big?1.7:1.15);if(r.t<0)return true;if(r.t>=1)return false;const R=p.rx*r.m*(1-(1-r.t)**2);Q.strokeStyle=p.c;for(const[a,b,o,w]of[[.12,.88,.5,.085],[1.2,1.8,.28,.05]]){Q.globalAlpha=o*(1-r.t)*(r.big?1:.85);Q.lineWidth=p.ry*w*(1.25-r.t*.6);Q.beginPath();Q.ellipse(r.x,r.y,R,R*flat,0,a*Math.PI,b*Math.PI);Q.stroke()}return true});Q.restore()}
    walk(t,S)};
  requestAnimationFrame(run)}
}
