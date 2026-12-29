import {PROJECTS,PORTRAITS,PORTRAIT_END,PORTRAIT_HELLO} from '../data/projects';
import {CV,TRIP} from '../data/profile';
import {COLORS} from '../data/colors';
import {file} from '../paths';
import {$,$$,clamp,lerp,ease,out,ramp,R,mix,still,css,split,rise,W,H,ph,L,setSize,first,redraw,drawn,fill,awake,wake,rest,onWake} from './lib.js';
import {SCENES} from './scenes.js';
import './trip.js';
import {cvPage} from './cv-page.js';
import {arrived,toPlace,open} from './language.js';
import {jumps} from './jump.js';

document.documentElement.classList.add('js');
/* The page itself: gives each chapter its animation, moves the portrait and runs everything while scrolling. */

const PARTS=[...PROJECTS,TRIP].map((p,i)=>({...p,c:COLORS[p.color],portrait:PORTRAITS[p.portrait]?p.portrait:i%PORTRAITS.length})),N=PROJECTS.length;
const chapters=PARTS.map(pr=>{const el=document.getElementById(pr.id),st=[...el.querySelectorAll('.steps>div')].map(d=>({d,w:split(d.querySelector('h3')),p:d.querySelector('p')}));return{pr,el,n:st.length,p:0,st,tk:[...el.querySelectorAll('.ticks i')],scene:(SCENES[pr.scene]||SCENES.screens)(el.querySelector('.stage'),pr)}});
const says=(c,p)=>{c.st.forEach((s,i)=>{const a=i===0?1:ramp(p,i-.42,i-.12),b=i===c.n-1?0:ramp(p,i+.42,i+.6),on=a>0&&b<1;s.d.classList.toggle('on',on);if(on){rise(s.w,a*(1-b));s.p.style.setProperty('--o',ramp(a,.5,1)*(1-ramp(b,0,.6)))}});c.tk.forEach((t,i)=>{t.classList.toggle('on',p>i-.5);t.style.setProperty('--f',p>i-.5?1:0)})};

/* ---------- the portrait: drawn in upright strips, so one picture can change into another through a colour filter ---------- */
const face=$('#face'),cv=$('#face canvas'),ctx=cv.getContext('2d');
const shots=PORTRAITS.map(()=>{const i=new Image();i.onload=()=>{painted='';wake()};return i}),toned={},there=i=>shots[i].naturalWidth?i:0;
const toneOf=(i,c)=>{const k=i+c;if(!toned[k]){const im=shots[i],o=document.createElement('canvas'),x=o.getContext('2d'),[d,l]=COLORS[c].duo;o.width=ph?1000:1400;o.height=Math.round(o.width*im.naturalHeight/im.naturalWidth);const full=(m,f)=>{x.globalCompositeOperation=m;x.fillStyle=f;x.fillRect(0,0,o.width,o.height)};x.drawImage(im,0,0,o.width,o.height);full('saturation','#808080');full('multiply',l);full('screen',d);toned[k]=o}return toned[k]};
/* the filters take a moment to calculate, so it is done ahead, one at a time and never while something moves */
const ahead=()=>{const all=[...PORTRAITS.map((_,k)=>[(k+1)%PORTRAITS.length,PROJECTS[(k+1)%N].color]),[0,PROJECTS[0].color],...chapters.map(c=>[c.pr.portrait,c.pr.color]),[CV.portrait,'sky'],[PORTRAITS[PORTRAIT_END]?PORTRAIT_END:0,'sky']];
  const next=()=>{while(all.length&&(toned[all[0].join('')]||!shots[all[0][0]].naturalWidth))all.shift();if(!all.length)return;if(!moving&&performance.now()-scrolled>300)toneOf(...all.shift());setTimeout(next,80)};next()};
/* the photo always covers its frame with the face in the middle, and comes closer when the frame is small */
const crop=(k,w,h)=>{const p=PORTRAITS[k],im=shots[k],r=im.naturalWidth/im.naturalHeight||1.78,ih=Math.max(h*Math.max(1,.64/p.size),w/r)*1.03*(1+.45*(1-ramp(w,44,300))),iw=ih*r;return[clamp(w*lerp(.5,.655,ramp(w/h,.95,1.5))-p.x*iw,w-iw,0),clamp(h*.43-p.y*ih,h-ih,0),iw,ih]};
let now=0,layers=[],shown='0',painted='',dpr=1;
/* a layer slides in strip by strip; pick(strip) says which portrait and which colour filter */
const layer=(pick,start,dur,spread)=>layers.push({pick,start,dur,spread});
const show=(i,c,stay)=>{if(!shots[i].naturalWidth)return;const key=i+(stay?c:'');if(key===shown)return;shown=key;if(still){layers=[];layer(()=>[i,stay?c:''],-9,.1,0);painted='';return}if(c)layer(()=>[i,c],now,.55,.4);if(!stay)layer(()=>[i,''],now+(c?.3:0),.6,.45)};
function paint(w,h){
  const n=w<190?4:ph?8:12,done=l=>now>=l.start+l.dur+l.spread;while(layers.length>1&&done(layers[1]))layers.shift();
  const key=[w.toFixed(1),h.toFixed(1),shown].join();if(layers.length===1&&done(layers[0])&&painted===key)return;painted=layers.length===1&&done(layers[0])?key:'';
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w+1,h+1);
  const put=([i,c],dy=0)=>{if(!shots[i].naturalWidth)return;const im=c?toneOf(i,c):shots[i];const[x,y,iw,ih]=crop(i,w,h);ctx.drawImage(im,x,y+dy,iw,ih)};
  const whole=layers.length&&done(layers[0])&&!layers[0].mixed;if(whole)put(layers[0].pick(0));
  for(let k=0;k<n;k++){const x=Math.round(k*w/n*dpr)/dpr,x2=Math.round((k+1)*w/n*dpr)/dpr;
    layers.forEach((l,j)=>{if(!j&&whole)return;const u=ease((now-l.start-l.spread*k/(n-1))/l.dur);if(u<=0)return;const v=h*u,up=k%2;ctx.save();ctx.beginPath();ctx.rect(x,up?0:h-v,x2-x,v);ctx.clip();put(l.pick(k),(up?-1:1)*(1-u)*h*.12);ctx.restore()})}
}
/* the opening: strips of all portraits in the project colours, then the real photo, then the name */
const OPEN=2.9;let intro=still||arrived||scrollY>40||location.hash?OPEN:0,ready=false,auto=0,autoAt=0,hover=null;
const start=()=>{if(ready)return;ready=true;if(intro>=OPEN){layer(()=>[0,''],-9,.1,0);return}
  const tone=k=>PROJECTS[k%N].color,P=PORTRAITS.length;
  [[0,0],[.62,1],[1.2,2]].forEach(([t,s])=>{const pick=k=>[there((k*(P>2?2:1)+s+(k>>1))%P),tone(k+s)];for(let k=0;k<12;k++){const[i,c]=pick(k);if(shots[i].naturalWidth)toneOf(i,c)}layer(pick,t,.6,.5);layers.at(-1).mixed=true});layer(()=>[0,''],1.8,.75,.45)};
/* the first portrait comes alone, so that the opening can start early; the others get a moment more, and are left out of it when they take longer */
const get=i=>{shots[i].src=file(PORTRAITS[i].src);return shots[i].decode().catch(()=>{})},one=get(0),decoded=shots.map((_,i)=>i?one.then(()=>get(i)):one),wait=t=>new Promise(r=>setTimeout(r,t));
const seen=decoded[0].then(()=>intro<OPEN&&Promise.race([Promise.all(decoded),wait(600)])).then(start);setTimeout(start,2500);
/* the pictures of a chapter come when it is close, or when someone points at its link; the rest one chapter after the other, once the portraits are there */
const load=c=>c.asked??=Promise.all([fill(c.el),c.scene.load?.()]).then(wake);
Promise.all(decoded).then(async()=>{ahead();if(navigator.connection?.saveData)return;for(const c of chapters)await load(c)});
$$('a[href^="#"]').forEach(a=>{const c=chapters.find(x=>'#'+x.pr.id===a.hash);if(c)['pointerenter','focus'].forEach(e=>a.addEventListener(e,()=>load(c)))});
const lis=$$('#index li');lis.forEach((l,i)=>{const on=()=>{hover={i:PARTS[i].portrait,c:PARTS[i].color,stay:true};wake()},off=()=>{hover=null;wake()};l.onmouseenter=on;l.onmouseleave=off;l.addEventListener('focusin',on);l.addEventListener('focusout',off)});
const hello=$('.go a');let wave=false;hello.onmouseenter=()=>{wave=true;wake()};hello.onmouseleave=()=>{wave=false;wake()};
const cvc=chapters.find(c=>c.pr.scene==='typeset');let pimg;if(cvc){pimg=new Image();pimg.alt='';pimg.src=file(PORTRAITS[cvc.pr.portrait].src);$('#pbox').append(pimg)}

/* ---------- layout ---------- */
const h1=split($('h1')),sub=$('#sub'),idx=$('#index'),idxP=split($('#index>p')),hd=$('header');
/* the height comes from the opening (100svh), not from the window: on phones that one changes while the address bar slides away */
const room=()=>[document.documentElement.clientWidth,$('#open').offsetHeight];
const size=()=>{setSize(...room());
  const x0=ph?20:Math.max(W*.33,W*.04+300),aw=W-x0-(ph?20:W*.04),top=ph?270:H*.13,ah=ph?H-top-70:H*.78,ww=ph?W:Math.min(aw,ah*1.6),wh=ph?Math.min(ah,W*.98):ww/1.6;
  Object.assign(L,{x0,aw,top,ah,win:ph?[0,top,W,wh]:[x0+(aw-ww),(H-wh)/2+10,ww,wh]});
  dpr=Math.min(devicePixelRatio||1,2,Math.sqrt(4.5e6/(W*H)));const ch=ph?H*.7:H;cv.width=W*dpr;cv.height=ch*dpr;css(cv,{width:W+'px',height:ch+'px'});painted='';
  chapters.forEach(c=>c.scene.size())};

/* ---------- one loop for everything ---------- */
/* a step can skip moments of its animation: they pass by on the way to the next stop */
const moment=(at,p)=>{const i=clamp(Math.floor(p),0,at.length-2);return p<0?p:lerp(at[i],at[i+1],p-i)};
const prog=c=>{const r=c.el.getBoundingClientRect(),len=r.height-H;return clamp(-r.top/len*(c.n-1+.5)-.15,-1,c.n-1)+(r.top>0?-r.top/H*.8+.15:0)};
const rel=e=>{const r=e.getBoundingClientRect();return[r.left,r.top,r.width,r.height]};
let q=0,moving=false,scrolled=0,go={s:0,ci:0,e:0,cv:0};
function draw(dt){let moves=false;rest();const eases=(a,b)=>{if(Math.abs(a-b)>1e-4)moves=true};
  const tr=$('#top').getBoundingClientRect(),qt=clamp(-tr.top/(tr.height-H),0,1),k=first||still?1:1-Math.exp(-dt*9);const qe=still?Math.round(qt*1.4)/1.4:qt;q=lerp(q,qe,k);eases(q,qe);
  if(ready){const fast=intro<OPEN&&qt>.01?4:1;now+=dt*fast;if(intro<OPEN)intro=Math.min(OPEN,now)}
  const a=R(q,.04,.42),leave=clamp((H-tr.bottom)/H),av=ph?36:44,avR=[ph?20:W*.04,(ph?60:72)/2-av/2,av,av],hi=ramp(intro,2,OPEN);
  rise(h1,hi*(1-ramp(q,.03,.22)));$('h1').style.visibility=q>.24||hi<=0?'hidden':'visible';const so=ramp(intro,2.4,OPEN)*(1-ramp(q,.02,.12));css(sub,{opacity:so,visibility:so>0?'visible':'hidden'});
  css(idx,{visibility:q>.2?'visible':'hidden',opacity:1-ramp(leave,.12,.4)});$('#open').style.zIndex=leave>0?1:22;rise(idxP,ramp(q,.24,.46));idx.style.pointerEvents=q>.4?'auto':'none';
  lis.forEach((l,i)=>{const w=.195/N,g=out(ramp(q,.4+i*w,.57+i*w));l.style.setProperty('--g',g);l.style.opacity=g>0?1:0;l.style.clipPath=`inset(0 calc(${(1-g)*100}% - 22px) 0 -22px)`});
  let active=null,under=null;
  for(const c of chapters){const t=prog(c),r=c.el.getBoundingClientRect(),near=r.top<H*1.2&&r.bottom>-H*.2;if(r.top<H*2&&r.bottom>-H)load(c);if(r.top<H*.5&&r.bottom>H*.5)active=c;if(r.top<36&&r.bottom>36)under=c;const pe=still?Math.round(t):t;c.p=lerp(c.p,pe,near?k:1);eases(c.p,pe);const p=still?Math.round(c.p*1000)/1000:c.p;c.sp=c.pr.at?moment(c.pr.at,p):p;if(near||first){c.scene.draw(c.sp);says(c,Math.max(0,p))}}
  /* where the photo is right now. Its way is eased too, because fingers and wheels scroll in little steps */
  const kt=first||still?1:1-Math.exp(-dt*16),way=(n,v)=>{const x=lerp(go[n],v,kt);go[n]=Math.abs(x-v)<1e-3?v:x;if(go[n]!==v)moves=true;return go[n]};
  $('#top').style.setProperty('--sky',ph?1-a:0);let f=mix([0,0,W,ph?H*.655:H],rel($('#frame0')),a),rad=0;const s=way('s',ease(clamp(leave*1.5)));if(tr.bottom<H*1.001||s>0){f=mix(f,avR,s);rad=s}
  const tp=cvc?cvc.sp??-9:-9,cvIn=tp>2.3?go.cv=1:way('cv',R(tp,1.4,1.98)),inCv=tp>=1.98&&cvIn===1;if(cvc){const pb=$('#pbox');pb.style.visibility=inCv?'visible':'hidden';if(inCv){const[x,y,w,h]=crop(cvc.pr.portrait,pb.clientWidth,pb.clientHeight);css(pimg,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})}if(cvIn>0&&!inCv){f=mix(avR,rel(pb),cvIn);rad=1-cvIn}}
  face.style.opacity=!inCv||tp>2.7?1:ramp(tp,2.45,2.7);
  const cr=$('#frame2').getBoundingClientRect(),ci=way('ci',ease(clamp((H*.96-cr.top)/(H*.42)))*ease(clamp((cr.bottom-96)/(cr.height*.7))));if(ci>0){f=mix(avR,[cr.left,cr.top,cr.width,cr.height],ci);rad=1-ci}
  const er=$('#contact').getBoundingClientRect(),e=way('e',ease(clamp((H*.9-er.top)/(H*.75))));if(e>0){f=mix(avR,rel($('#frame1')),e);rad=1-e}
  /* at rest in a frame it belongs to the page, so the browser scrolls both together */
  const held=ci===1||e===1;css(face,{position:held?'absolute':'fixed',transform:`translate(${f[0]}px,${f[1]+(held?scrollY:0)}px)`,width:f[2]+'px',height:f[3]+'px',borderRadius:rad*f[2]/2+'px'});face.classList.toggle('small',f[2]<190);face.classList.toggle('framed',a>.2||e>.05||ci>.05);
  /* which portrait: one round at the top, then the project's own */
  if(ready&&intro>=OPEN&&!document.documentElement.dataset.slide){if(!autoAt)autoAt=now;if(!still&&q<.02&&auto<PORTRAITS.length&&now-autoAt>3.2){auto++;autoAt=now}
    if(e>.3)wave&&PORTRAITS[PORTRAIT_HELLO]?show(PORTRAIT_HELLO,'coral'):show(PORTRAITS[PORTRAIT_END]?PORTRAIT_END:0,'sky');else if(ci>.3)show(CV.portrait,'sky');else if(active)show(active.pr.portrait,active.pr.color);else if(hover&&q>.4)show(hover.i,hover.c,true);else show(q<.02?auto%PORTRAITS.length:0,PROJECTS[auto%N].color)}
  paint(f[2],f[3]);
  css(hd,{opacity:Math.min(ramp(intro,2,2.5),1-ramp(-er.top,10,90)),visibility:er.top<-90?'hidden':'visible'});hd.style.setProperty('--h',under?under.pr.c.t:'var(--ink)');hd.style.setProperty('--hg',under?under.pr.c.g:'#fff');hd.style.setProperty('--in',Math.max(s*(1-e)*(1-ci),0)*(1-cvIn*(1-ramp(tp,2.45,2.7)))*(av+12)+'px');
  const vr=$('#cv-section').getBoundingClientRect();hd.classList.toggle('solid',vr.top<40&&vr.bottom>60);face.style.zIndex=vr.top<40&&vr.bottom>60&&ci<.4&&e<.4?24:20;cvPage.draw();
  /* go on while something eases, the photo changes or the opening runs */
  if(moves||!ready||intro<OPEN||painted===''||(!still&&q<.02&&auto<PORTRAITS.length))wake();moving=moves||painted===''||!ready||intro<OPEN;drawn()}
let last=0,runs=false;const loop=n=>{draw(Math.min(.05,Math.max(0,n-last)/1000));last=n;if(awake)requestAnimationFrame(loop);else runs=false},run=()=>{if(runs)return;runs=true;last=performance.now()-16;requestAnimationFrame(loop)};
addEventListener('scroll',()=>{scrolled=performance.now();wake()},{passive:true});
addEventListener('resize',()=>{const[w,h]=room();if(w===W&&h===H){wake();return}size();redraw()});
size();draw(0);
if(location.hash&&document.getElementById(location.hash.slice(1)))document.getElementById(location.hash.slice(1)).scrollIntoView({behavior:'instant'});jumps(draw);
/* after a language switch: the same place, and the curtain opens once photo, font and CV are there */
if(arrived){toPlace();size();redraw();draw(.016)}
document.documentElement.classList.remove('wait');onWake(run);run();
const fonts=document.fonts.ready.then(()=>{size();redraw()});
Promise.race([Promise.all([seen,fonts,...chapters.map(c=>c.asked)]),new Promise(r=>setTimeout(r,1500))]).then(()=>{toPlace();open()});
