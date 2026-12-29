// Smooth scrolling, the moving city, glow that follows the pointer, and sections that rise into view.
{
// lite: a phone or tablet. Safari closes a page that keeps too many big layers and pictures in memory, so these get one painting per scene and smaller sheets
const lite=matchMedia('(hover:none) and (pointer:coarse)').matches,Z=lite?.6:1,M=u=>lite?u.replace('.webp','-m.webp'):u;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('still'),q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
let lenis=null;
if(!calm&&!lite&&window.Lenis){lenis=new Lenis({lerp:.1,wheelMultiplier:1});const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f);
  new MutationObserver(()=>document.querySelector('dialog[open]')?lenis.stop():lenis.start()).observe(q('#reader'),{attributes:true,attributeFilter:['open']})}
window.glide=y=>(lenis?.resize(),typeof y==='number')?(lenis?lenis.scrollTo(y,{immediate:true,force:true}):scrollTo(0,y)):(lenis?lenis.scrollTo(y,{offset:-120}):y.scrollIntoView());
const layers=[['.c0',.05,2],['.c1',.13,7],['.c2',.25,15],['.c3',.4,24],['.c4',.62,44],['.m1',.19,11],['.m2',.32,19],['.m3',.5,32]].map(([s,k,x])=>[q(s),k,x]);
// the street: how far each layer travels on the way down, how much it grows as you walk, and how it leans with the pointer
const pose={y:0,w:0},topics=q('#topics'),street=q('.street'),cam=q('.cam'),floor=[['.g0',.5,.015,1],['.g1',.8,.05,3],['.g5',.84,.07,4],['.g2',.9,.1,7],['.g6',.95,.13,9],['.g3',1,.18,13],['.g4',1.32,.34,24],['.g9',1,.18,13],['.ga',.9,.1,7]].map(([s,...a])=>[q(s),...a]);
new IntersectionObserver((L,o)=>{if(L.some(e=>e.isIntersecting)){street.classList.add('on');o.disconnect()}},{rootMargin:lite?'500px':'1400px'}).observe(topics);
const cloud=[...document.querySelectorAll('.cloud>i')];
function descend(){if(!topics.offsetParent)return;const r=topics.getBoundingClientRect(),H=innerHeight;if(r.top<H*1.4&&r.top>-H)cloud.forEach((e,i)=>e.style.transform=`translate3d(${(-cx*(4+i*6)).toFixed(1)}px,${((r.top/H-.42)*H*[-.12,-.06,.04,.16,.2,.46][i]).toFixed(1)}px,0)`);if(r.top>H||r.bottom<0)return;
  const a=clamp((H*1.04-r.top)/(H*1.6)),up=1-a*a*(3-2*a),T=Math.max(0,cam.offsetHeight-H),w=clamp((-r.top-H*.4)/Math.max(H*.8,r.height-H*1.4));Object.assign(pose,{y:up*T,w});
  for(const[e,k,g,x]of floor)e.style.transform=`translate3d(${(-cx*x).toFixed(1)}px,${(up*T*k).toFixed(1)}px,0) scale(${(1+w*g).toFixed(4)})`}
const vids=q('#videos'),und=q('.below'),scam=q('.scam'),deep=[['.u0',.05,.03,2],['.u1',.205,.08,6],['.u4',.18,.1,8],['.u2',.22,.15,12],['.u3',.5,.34,24]].map(([s,...a])=>[q(s),...a]),crust=q('.crust'),pipes=q('.pipes');
new IntersectionObserver((L,o)=>{if(L.some(e=>e.isIntersecting)){und.classList.add('on');o.disconnect()}},{rootMargin:lite?'500px':'1500px'}).observe(vids);
// down the manhole: the cut ground scrolls with the page, the close pipes rush past it, and the hideout settles into place underneath
function sink(){if(!vids.offsetParent)return;const r=vids.getBoundingClientRect(),H=innerHeight;if(r.top>H*1.1||r.bottom<0)return;if(lite){const w=clamp((-r.top-H*.7)/Math.max(H*.6,r.height-H*1.7)),e=clamp((w-.12)/.8),p=innerWidth<900?Math.max(0,(scam.offsetWidth*.96-innerWidth)/2)*(1-2*e*e*(3-2*e))*.97:0;scam.style.transform=`translate3d(${p.toFixed(1)}px,0,0)`;return}crust.style.transform=`translate3d(${(-cx*13).toFixed(1)}px,0,0)`;pipes.style.transform=`translate3d(${(-cx*30).toFixed(1)}px,${(r.top*.3).toFixed(1)}px,0) scale(1.06)`;
  const a=clamp((H-r.top)/(H*2)),up=1-a*a*(3-2*a),w=clamp((-r.top-H*.7)/Math.max(H*.6,r.height-H*1.7)),pan=innerWidth<900?Math.max(0,(scam.offsetWidth*.96-innerWidth)/2)*(1-2*(e=>e*e*(3-2*e))(clamp((w-.12)/.8)))*.97:0;
  for(const[e,k,g,x]of deep)e.style.transform=`translate3d(${(pan-cx*x).toFixed(1)}px,${(up*H*k*1.3).toFixed(1)}px,0) scale(${(1+w*g).toFixed(4)})`}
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
  if(!lite)for(const s of all('.panel:not(#topics):not(#videos)'))if(s.offsetParent){const p=clamp((H-s.getBoundingClientRect().top)/(H*.62)),v=p>=1?'none':`inset(0 ${((1-p)*7).toFixed(2)}% round ${((1-p)*34).toFixed(0)}px)`;if(s.style.clipPath!==v)s.style.clipPath=v}
  for(const[h,W]of lights)if(h.offsetParent){const n=clamp((H*.86-h.getBoundingClientRect().top)/(H*.4))*(W.length+2);W.forEach((w,i)=>{const c=n>=i+2.5||n>=W.length+2?'':n>i?'now':'dim';if(w.className!==c)w.className=c})}
  if(rows.length&&rail.offsetParent){const f=H*.7-rail.getBoundingClientRect().top,a=rows[0].y,z=rows[rows.length-1].y,end=document.documentElement.scrollHeight-H-scrollY<60;over.style.strokeDashoffset=(1-(end?1:clamp((f-a)/(z-a)))).toFixed(4);
    for(const o of rows)if(!o.e.dataset.on&&(end||f>=o.y-4)){o.e.dataset.on=1;o.e.classList.remove('wait')}}
}
function tick(){
  scrolly();
  const h=q('#hero');cx+=(mx-cx)*.06;
  if(!lite&&!h.hidden&&scrollY<h.offsetHeight+200)for(const[e,k,x]of layers)e.style.transform=`translate3d(${(-cx*x).toFixed(1)}px,${(scrollY*k).toFixed(1)}px,0)`;
  if(!lite)descend();sink();
  if(words.length){const r=q('#abouttext').getBoundingClientRect(),end=document.documentElement.scrollHeight-innerHeight-scrollY<60,p=end?1:(innerHeight*.92-r.top)/(innerHeight*.42);words.forEach((w,i)=>w.style.opacity=p*words.length>i?1:.32)}
  requestAnimationFrame(tick)}
if(!calm){addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;const c=e.target.closest?.('.s,.strip a');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}},{passive:true});requestAnimationFrame(tick)}
const seen=new WeakSet(),io=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.replace('rv','in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -7% 0px'});
function watch(){split();lay();if(calm)return;for(const e of all('.four,.three,.one,.two,.subs,.more2,.band .w,.cols')){if(seen.has(e)||!e.offsetParent)continue;seen.add(e);if(e.getBoundingClientRect().top>innerHeight*.93){e.classList.add('rv');io.observe(e)}}}
// a phone also puts the home page's pictures away once you have left home
if(lite){const had=new Set();addEventListener('drawn',()=>{const h=q('main').dataset.page==='home';for(const e of[street,und])if(h){if(had.delete(e))e.classList.add('on')}else if(e.classList.contains('on')){had.add(e);e.classList.remove('on')}})}
addEventListener('drawn',()=>requestAnimationFrame(watch));requestAnimationFrame(watch);

// the header is part of the sky at the top of the page and turns to smoked glass once you scroll
{const top=q('.top'),set=()=>top.classList.toggle('stuck',scrollY>24);addEventListener('scroll',set,{passive:true});set();new ResizeObserver(()=>document.documentElement.style.setProperty('--hh',top.offsetHeight+'px')).observe(top)}





// the neon title at 24 frames a second, in hard cuts: lit for 15 seconds, sputters, goes dark, sputters, and strikes again
if(!calm&&!lite){const n=q('#name'),lit=document.createElement('span'),R=Math.random;lit.className='lit';lit.ariaHidden='true';let txt='',at=-1,until=0,q_=[],v=0,steady=false;
  const build=()=>{const t=[...n.childNodes].filter(c=>c.nodeType===3).map(c=>c.data).join('');if(t===txt&&lit.isConnected)return;txt=lit.textContent=t;n.append(lit);n.classList.add('neon')};
  // [brightness, frames it is held]. Dips get deeper and longer on the way out; flashes get longer on the way back
  const out=()=>[[.35,1],[1,3],[.15,1],[.9,2],[.5,1],[1,4+(R()*3|0)],[.05,2],[.8,1],[.2,1],[.7,2],[0,2],[.55,1],[.1,1],[.3,1]],
    back=()=>[[.5,1],[0,5+(R()*3|0)],[.7,1],[.1,2],[.45,1],[0,3],[.9,2],[.2,1],[.75,1],[.05,2],[1,3],[.4,1],[1,2],[.65,1]];
  const next=()=>{if(!q_.length)q_=[...back(),[1,24*15,1],...out(),[0,30+(R()*8|0)]];let h;[v,h,steady]=q_.shift();until+=h};
  const step=t=>{requestAnimationFrame(step);const f=Math.floor(t*24/1000);if(document.hidden||f===at)return;if(at<0||f-at>48)until=f;at=f;build();while(f>=until)next();lit.style.opacity=steady?(.965+R()*.035).toFixed(3):v};requestAnimationFrame(step)}



// a silhouette on the skyline, filmed rather than flipped: every 1/24 s one new drawing, already smeared by its own movement
if(!calm||lite){const FOX={"loop":[0,36],"in":[[1539.0,760.0,0.0],[1539.0,758.7,0.0],[1539.0,756.2,0.0],[1539.0,752.3,0.0],[1539.0,748.1,0.0],[1539.0,744.9,0.0],[1539.0,743.1,0.0],[1539.0,742.0,0.0],[1539.0,740.2,0.0],[1539.0,736.9,0.01],[1539.0,732.6,0.02],[1539.0,728.8,0.03],[1539.0,726.4,0.05],[1539.0,725.1,0.05],[1539.0,723.8,0.06],[1539.0,721.2,0.07],[1539.0,717.3,0.1],[1539.0,713.1,0.12],[1539.0,709.9,0.15],[1539.0,708.2,0.16],[1539.0,707.1,0.17],[1539.0,705.2,0.18],[1539.0,701.9,0.21],[1539.0,697.6,0.25],[1539.0,693.8,0.29],[1539.0,691.4,0.31],[1539.0,690.2,0.32],[1539.0,688.8,0.33],[1539.0,686.2,0.36],[1539.0,682.2,0.4],[1539.0,678.1,0.44],[1539.0,674.9,0.47],[1539.0,673.3,0.49],[1539.0,672.2,0.5],[1539.0,670.2,0.52],[1539.0,666.8,0.56],[1539.0,662.6,0.6],[1539.0,658.8,0.64],[1539.0,656.5,0.66],[1539.0,655.3,0.67],[1539.0,653.9,0.69],[1539.0,651.2,0.71],[1539.0,647.2,0.75],[1539.0,643.0,0.79],[1539.0,640.0,0.81],[1539.0,638.4,0.83],[1539.0,637.2,0.84],[1539.0,635.3,0.85],[1539.0,631.8,0.88],[1539.0,627.5,0.91],[1539.0,623.8,0.93],[1539.0,621.6,0.94],[1539.0,620.4,0.95],[1539.0,619.0,0.95],[1539.0,616.2,0.97],[1539.0,612.2,0.98],[1539.0,608.0,0.99],[1539.0,605.0,1.0],[1539.0,603.4,1.0],[1539.0,602.3,1.0],[1539.0,600.3,1.0],[1539.0,596.8,1.0],[1539.0,592.5,1.0],[1539.0,588.8,1.0],[1539.0,586.6,1.0],[1539.0,585.5,1.0],[1539.0,584.0,1.0],[1539.0,581.2,1.0],[1539.0,577.1,1.0],[1539.0,573.0,1.0],[1539.0,570.1,1.0],[1539.0,568.5,1.0],[1539.0,567.4,1.0],[1539.0,565.3,1.0],[1539.0,561.7,1.0],[1539.0,557.5,1.0],[1539.0,553.9,1.0],[1539.0,551.7,1.0],[1539.0,550.6,1.0],[1539.0,549.1,1.0],[1539.0,546.2,1.0],[1536.6,542.1,1.0],[1531.0,538.0,1.0],[1526.9,535.1,1.0],[1525.1,533.6,1.0],[1524.0,532.5,1.0],[1523.0,530.3,1.0],[1523.0,526.7,1.0],[1523.0,522.4,1.0],[1523.0,518.9,1.0],[1523.0,516.8,1.0],[1523.0,515.6,1.0],[1523.0,514.1,1.0],[1523.0,511.2,1.0],[1523.0,507.1,1.0],[1523.0,503.0,1.0],[1523.0,500.2,1.0],[1523.0,498.7,1.0],[1523.0,497.5,1.0],[1523.0,495.3,1.0],[1523.0,491.7,1.0],[1523.0,487.4,1.0],[1523.0,483.9,1.0],[1523.0,481.9,1.0],[1523.0,480.7,1.0],[1523.0,479.2,1.0],[1523.0,476.2,1.0],[1523.0,472.0,1.0],[1523.0,468.0,1.0],[1523.0,465.2,1.0],[1523.0,463.8,1.0],[1523.0,462.7,1.0],[1523.1,460.9,1.0],[1523.1,457.7,1.0],[1523.0,453.4,1.0],[1522.6,448.2,1.0],[1521.7,442.4,1.0],[1520.3,436.3,1.0],[1518.3,430.3,1.0],[1515.6,424.6,1.0],[1512.3,419.6,1.0],[1508.3,415.4,1.0],[1504.0,412.2,1.0],[1499.3,410.2,1.0],[1494.4,409.2,1.0],[1489.6,409.3,1.0],[1485.1,410.1,1.0],[1481.0,411.5,1.0],[1477.5,413.1,1.0],[1474.9,414.6,1.0],[1473.4,415.6,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0]],"out":[[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1473.0,415.9,1.0],[1470.0,407.7,1.0],[1466.2,398.4,1.0],[1462.5,390.0,1.0],[1458.7,382.7,1.0],[1455.0,376.3,1.0],[1451.2,370.8,1.0],[1447.5,366.4,1.0],[1443.7,362.9,1.0],[1440.0,360.4,1.0],[1436.2,358.8,1.0],[1432.5,358.3,1.0],[1428.7,358.7,1.0],[1425.0,360.0,1.0],[1421.2,362.4,1.0],[1417.5,365.7,1.0],[1413.7,370.0,1.0],[1410.0,375.3,1.0],[1406.2,381.5,1.0],[1402.5,388.7,1.0],[1398.7,396.9,1.0],[1395.0,406.0,1.0],[1391.2,416.2,1.0],[1387.5,427.3,1.0],[1383.7,439.3,1.0],[1380.0,452.4,1.0],[1376.2,466.4,1.0],[1372.5,481.4,1.0],[1368.7,497.3,1.0],[1365.0,514.3,1.0],[1361.2,532.2,1.0],[1357.5,551.0,1.0],[1353.7,570.9,1.0],[1350.0,591.7,1.0],[1346.2,613.5,0.96],[1342.5,636.3,0.85],[1338.7,660.0,0.7],[1335.0,684.7,0.51],[1331.2,710.4,0.31],[1327.5,737.0,0.13],[1323.7,764.7,0.02],[1320.0,793.3,0.0],[1316.2,822.8,0.0]],"a":36,"b":175,"rest":[1473.0,415.9]},hero=q('#hero'),FPS=24;
  const stage=(sel,px,units)=>{if(lite)return{on:null,c:{style:{}}};const c=q(sel);c.width=c.height=px;c.style.width=units/24+'%';return{c,g:c.getContext('2d'),px,u:units,last:-1,on:null}};
  const A=stage('#act-fox',136,78),fi=new Image();fi.src=M('fox-act.webp');
  const show=(s,on)=>{if(s.on!==on){s.on=on;s.c.style.visibility=on?'visible':'hidden'}};
  let now=null;const place=(s,im,cols,i,x,y,o=1,z=1)=>{if(lite){now=[i,x,y,o,Math.round(136*Z)];return}if(!im.complete||!im.naturalWidth)return show(s,false);s.g.clearRect(0,0,s.px,s.px);s.g.globalAlpha=o;const d=s.px*z,p=(s.px-d)/2;const e=Math.round(s.px*Z);s.g.drawImage(im,i%cols*e,(i/cols|0)*e,e,e,p,p,d,d);s.c.style.transform=`translate3d(${((x-s.u/2)/s.u*100).toFixed(2)}%,${((y-s.u/2)/s.u*100).toFixed(2)}%,0)`;show(s,true)};
  const clock=(sel,delay,cycle)=>{const a=q(sel)?.getAnimations()[0];if(!a||a.currentTime==null)return-1;const t=a.currentTime/1000-delay;return t<0?-1:t%cycle};
  const fox=t=>{const a=1.5,n=FOX.in.length,b=a+n/FPS,c=41.6;let k=Math.floor((t-a)*FPS);if(k<0)return show(A,false);if(k<n){const[x,y,o]=FOX.in[k];return place(A,fi,12,FOX.a+k,x,y,o)}
    if(t<c){const L=FOX.loop[1],s=Math.round((c-b)*FPS)%L;return place(A,fi,12,((Math.floor((t-b)*FPS)-s)%L+L)%L,...FOX.rest)}
    k=Math.floor((t-c)*FPS);if(k<FOX.out.length){const[x,y,o]=FOX.out[k];return place(A,fi,12,FOX.b+k,x,y,o)}show(A,false)};
  // on a phone the whole sky is one canvas, drawn back to front: sky, the call light, the skyline, the fox, the towers in front of him, mist
  let paint=0;if(lite){const c=document.createElement('canvas'),g=c.getContext('2d',{alpha:false}),im=n=>Object.assign(new Image(),{src:n}),sky=im('m-sky.jpg'),line=im('m-skyline.webp'),sig=im('m-signal.webp'),tow=im('m-tower.webp'),mist=[im('m-mist-1.webp'),im('m-mist-2.webp')],ez=u=>u<.5?2*u*u:1-2*(1-u)*(1-u),kf=(u,...k)=>{let i=1;while(i<k.length-1&&k[i][0]<u)i++;const[a,x]=k[i-1],[b,y]=k[i];return x+(y-x)*ez(clamp((u-a)/(b-a||1)))};c.className='onesky';q('.city').replaceChildren(c);
    const put=(I,...a)=>I.complete&&I.naturalWidth&&g.drawImage(I,...a);
    paint=(t,F)=>{const w=hero.clientWidth,h=hero.clientHeight,r=Math.min(1.6,devicePixelRatio||1);if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}
      const B=Math.max(w,h*2)*1.03,x=w/2-B/2-(w<h?w*.17:0),y=h-B/2,u=B/2400;g.setTransform(r,0,0,r,0,0);g.globalAlpha=1;g.fillStyle='#07060d';g.fillRect(0,0,w,h);put(sky,x,y,B,B/2);
      if(t>=0){const p=t%64/64,o=kf(p,[0,0],[.14,1],[.72,1],[.86,0],[1,0]);if(o>.01){const ro=kf(p,[0,-7],[.17,-4.5],[.33,-7],[.5,-4.5],[.66,-7],[.86,-4.5],[1,-4.5])*Math.PI/180,z=t/10.7%2,sc=.8+.05*ez(z>1?2-z:z);g.save();g.globalAlpha=o;g.translate(x+1500*u,y+1130*u);g.rotate(ro);g.scale(sc,sc);g.translate((1400-1500)*u,(215-1130)*u);g.scale(.72,.72);put(sig,(1080-1400)*u,(-40-215)*u,660*u,1180*u);g.restore()}}
      put(line,x,y,B,B/2);if(F){g.globalAlpha=F[3];put(fi,F[0]%12*F[4],(F[0]/12|0)*F[4],F[4],F[4],x+(F[1]-39)*u,y+(F[2]-39)*u,78*u,78*u);g.globalAlpha=1;put(tow,x+B*.56,y+B*.13,B*.14,B*.25)}
      if(t>=0)for(const[i,Y,H,o,d,b,s]of[[0,.55,.24,.62,75,11,-1],[1,.69,.21,.55,55,14,1],[1,.84,.18,.40,38,9,-1]]){const W=B*1.2,X=((s*t/d)%1+1)%1*W;g.globalAlpha=o*(.8+.2*Math.cos(t/b*3.14));for(let k=X-W;k<w;k+=W)put(mist[i],k,h*Y,W+1,h*H)}};
    let n=0;for(const I of[sky,line,tow,sig,...mist])I.onload=()=>paint(12)}
  let f=-1;const film=()=>{if(!calm)requestAnimationFrame(film);if(!hero.offsetParent&&hero.hidden||scrollY>hero.offsetHeight||document.hidden)return;const tf=lite?performance.now()/1000%64:clock('.beam',2,64),n=Math.floor((tf+99)*FPS);if(n===f)return;f=n;now=null;fox(tf);if(lite)paint(performance.now()/1000,now)};requestAnimationFrame(film)}

// on the Comics tab the older takes sit above the shop, so the shop always closes the page
{const f=q('#feed'),low=q('.tp-low'),tp=q('#tp'),STORE={comics:q('.shop.ms'),games:q('.shop.gs'),cards:q('.shop.tcg'),movies:q('.shop.cine'),shows:q('.shop.vid')},put=()=>{const c=!!STORE[q('main').dataset.page];if(c&&f.parentElement!==low)low.append(f);else if(!c&&f.parentElement===low)tp.after(f)};const hot=q('#tp-hotw'),fit=()=>{for(const[k,sh]of Object.entries(STORE)){const on=q('main').dataset.page===k&&!hot.hidden;sh.classList.toggle('deep',on);sh.style.top=on?Math.round(hot.getBoundingClientRect().top-low.getBoundingClientRect().top-34)+'px':''}};addEventListener('drawn',()=>{put();fit()});new ResizeObserver(fit).observe(low);put();fit()}
}
