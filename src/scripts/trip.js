import {SCENES} from './scenes.js';
import {clamp,lerp,ramp,R,css,box,esc,W,H,ph,L,texts} from './lib.js';
import {file} from '../paths';

/* The world trip: a flat map that follows the route. Country outlines: ECharts 4.9 world map (Apache 2.0), in public/world.json. */
SCENES.map=(stage,trip)=>{
const map=document.createElement('canvas'),list=document.createElement('p'),g=map.getContext('2d');map.id='map';map.setAttribute('aria-hidden','true');list.id='stops';
const named=texts.countries,names=trip.stops.filter(s=>s[3]!=='home').map(s=>s[0]);
list.innerHTML=names.map(n=>`<span>${esc(named[n])}</span>`).join(' ');stage.append(map,list);const words=[...list.children];
const Y=la=>-71.62*Math.log(Math.tan(Math.PI/4+.4*la*Math.PI/180)),stops=trip.stops.map(([n,lo,la,k])=>({n,x:lo,y:Y(la),k}));
/* the way around: a leg longer than half the world leaves on one side and comes back on the other */
const legs=stops.slice(1).map((b,i)=>{const a=stops[i];let d=b.x-a.x;if(Math.abs(d)>180)d-=360*Math.sign(d);const x2=a.x+d,len=Math.hypot(d,b.y-a.y);return{a,x2,y2:b.y,cx:(a.x+x2)/2,cy:(a.y+b.y)/2-Math.min(len*.22,26),wrap:x2!==b.x?-360*Math.sign(d):0}});
const at=(l,t)=>[(1-t)**2*l.a.x+2*t*(1-t)*l.cx+t*t*l.x2,(1-t)**2*l.a.y+2*t*(1-t)*l.cy+t*t*l.y2];
let shapes=[],box0=[0,0,1,1],d=1,lastP=0;
const read=countries=>{const dec=(s,o)=>{const r=[];let[px,py]=o;for(let i=0;i<s.length;i+=2){let x=s.charCodeAt(i)-64,y=s.charCodeAt(i+1)-64;x=(x>>1)^-(x&1);y=(y>>1)^-(y&1);px+=x;py+=y;r.push([px/1024,py/1024])}return r};
  shapes=countries.map(f=>{const path=new Path2D(),ring=(s,o)=>{(typeof s==='string'?dec(s,o):s).forEach(([x,y],i)=>path[i?'lineTo':'moveTo'](x,Y(clamp(y,-60,84))));path.closePath()};f.shape.forEach((c,i)=>typeof c==='string'?ring(c,f.from[i]):c.forEach((e,k)=>ring(e,f.from?.[i][k])));return{path,i:stops.findIndex(s=>s.n===f.name)}});draw(lastP)};
const load=()=>fetch(file('world.json')).then(r=>r.json()).then(read).catch(()=>{});
const ends=trip.views.map(s=>stops.findLastIndex(x=>x.n===s.until));
function draw(p){lastP=p;
  const n=trip.views.length,i=clamp(Math.floor(p),0,n-2),f=R(p-i,.12,.96),A=trip.views[i].view,B=trip.views[i+1].view,far=Math.abs(A[0]-B[0])>90&&Math.max(A[2],B[2])<200;
  const[,,w,h]=box0,scale=ph?1.0:1;let span=Math.exp(lerp(Math.log(A[2]),Math.log(B[2]),f));if(far)span+=Math.sin(f*Math.PI)*150;
  const k=Math.min(w/span,h/(span*.5))*scale,mx=lerp(A[0],B[0],f),my=lerp(Y(A[1]),Y(B[1]),f),pos=lerp(ends[i],ends[i+1],ramp(p-i,.12,.96))+(p<0?0:0);
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,map.width,map.height);const T=[k*d,0,0,k*d,(w/2-mx*k)*d,(h/2-my*k)*d];g.setTransform(...T);
  const came=s=>clamp((pos-stops.findIndex(x=>x.n===s.n))*3+1);
  g.lineJoin='round';
  for(const s of shapes){g.fillStyle='#d5f0f4';g.fill(s.path);if(s.i>=0){const st=stops[s.i],v=st.k==='home'?0:came(st);if(v>0){g.globalAlpha=v;g.fillStyle=st.k==='es'?'#ff7a5c':'#0f4756';g.fill(s.path);g.globalAlpha=1}}g.strokeStyle='#a9dfe6';g.lineWidth=.9/k;g.stroke(s.path)}
  g.strokeStyle='#0c2b36';g.lineWidth=2.2/k;g.lineCap='round';
  legs.forEach((l,j)=>{const t=clamp(pos-j);if(t<=0)return;for(const o of l.wrap?[0,l.wrap]:[0]){g.beginPath();for(let q=0;q<=24;q++){const[x,y]=at(l,t*q/24);g[q?'lineTo':'moveTo'](x+o,y)}g.stroke()}});
  /* dots keep their size, only the current place has its name */
  g.setTransform(d,0,0,d,0,0);const px=s=>[(s.x-mx)*k+w/2,(s.y-my)*k+h/2],cur=Math.round(pos);
  stops.forEach((s,j)=>{if(pos<j-.1)return;const[x,y]=px(s);g.beginPath();g.arc(x,y,j===cur?7:4,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=j===cur?3:2;g.stroke()});
  const tag=(s,o)=>{if(o<=0)return;const[x,y]=px(s);g.globalAlpha=o;g.font=`700 ${ph?16:20}px "Schibsted Grotesk",sans-serif`;const tw=g.measureText(named[s.n]).width+22,hh=ph?30:36,lx=clamp(x+14,6,w-tw-6),ly=y-hh-10;g.fillStyle='#0c2b36';g.fillRect(lx,ly,tw,hh);g.fillStyle='#fff';g.textBaseline='middle';g.fillText(named[s.n],lx+11,ly+hh/2+1);g.globalAlpha=1};
  if(stops[cur])tag(stops[cur],1-ramp(Math.abs(pos-cur),.32,.5));
  words.forEach((e,j)=>e.classList.toggle('on',pos>=stops.findIndex(s=>s.n===names[j])-.3));
}
return{size(){const{x0}=L;box0=ph?[0,250,W,H-250-150]:[x0-30,0,W-x0+30,H-(H*.13)];d=Math.min(devicePixelRatio||1,2);map.width=box0[2]*d;map.height=box0[3]*d;box(map,box0);css(list,ph?{left:'20px',right:'20px',bottom:'52px'}:{left:x0+'px',right:'4vw',bottom:'5vh'})},load,draw}};
