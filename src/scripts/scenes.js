import {$,$$,clamp,lerp,ease,out,ramp,R,mix,still,css,box,W,H,ph,L,redraw,wake,texts,esc} from './lib.js';
import {file,sheetFile} from '../paths';

/* How each chapter moves. SCENES.screens is the ready-made one for every new project; the others were made for one project each.
   A scene gets its stage element and gives back size() and draw(p), and load() when it needs more than the pictures in its elements. p runs from 0 (first step) to the last step while the visitor scrolls. */
export const SCENES={};

/* ---------- screens: one frame that changes its shape from step to step, zooms into a part, and wipes to the next picture ---------- */
SCENES.screens=(stage,project)=>{
const frame=document.createElement('div');frame.className='shot';stage.append(frame);
const pics={};let last=null;
const titles=[...stage.querySelectorAll('.steps h3')].map(h=>h.ariaLabel||h.textContent);
const steps=project.pictures.map((s,n)=>{const src=s.image||last;last=src;if(src&&!pics[src]){const i=new Image();i.alt=titles[n];i.onload=()=>{measure();redraw()};i.onerror=()=>{i.dataset.missing='Picture not found: '+src};i.dataset.src=file(src);frame.append(i);pics[src]=i}return{img:pics[src],zoom:s.zoom||[0,0,1,1]}});
const shape=s=>s.img&&s.img.naturalWidth?s.img.naturalWidth/s.img.naturalHeight:1.6;
const fit=s=>{const{x0,aw,top,ah}=L,r=shape(s)*s.zoom[2]/s.zoom[3],w=Math.min(aw,ah*r),h=w/r;return[x0+(aw-w)*(ph?.5:r<1?.5:1),ph?top:(H-h)/2+10,w,h]};
const place=(i,[fx,fy,fw,fh],[,,w,h],r)=>{const iw=Math.max(w/fw,h/fh*r);css(i,{width:iw+'px',height:iw/r+'px',transform:`translate(${w/2-(fx+fw/2)*iw}px,${h/2-(fy+fh/2)*iw/r}px)`})};
let rects=[];const measure=()=>{rects=steps.map(fit)};
return{size:measure,draw(p){
  const n=steps.length,i=clamp(Math.floor(p),0,Math.max(0,n-2)),j=Math.min(i+1,n-1),f=n>1?R(p-i,.38,.92):0,A=steps[i],B=steps[j],r=mix(rects[i],rects[j],f);
  box(frame,r);frame.style.borderRadius=lerp(rects[i][2]<rects[i][3]*.7?30:12,rects[j][2]<rects[j][3]*.7?30:12,f)+'px';
  Object.values(pics).forEach(x=>x.style.visibility='hidden');const miss=(f<.5?A:B).img?.dataset.missing;if(miss)frame.dataset.missing=miss;else delete frame.dataset.missing;if(!A.img)return;
  if(A.img===B.img){A.img.style.visibility='visible';A.img.style.clipPath='none';place(A.img,mix(A.zoom,B.zoom,f),r,shape(A));return}
  A.img.style.visibility=f<1?'visible':'hidden';css(A.img,{clipPath:'none',zIndex:0});place(A.img,A.zoom,r,shape(A));
  if(f>0){B.img.style.visibility='visible';B.img.style.zIndex=1;place(B.img,B.zoom,r,shape(B));const bh=parseFloat(B.img.style.height),y=r[3]/2-(B.zoom[1]+B.zoom[3]/2)*bh;B.img.style.clipPath=`inset(${-y+r[3]*(1-f)}px 0 0 0)`}
}}};

/* ---------- DivePilot: one booking travels through the real app ---------- */
SCENES.booking=stage=>{
const say=texts.scenes.booking,pic=(name,alt='',more='')=>`<img data-src="${file(name)}.webp"${more} alt="${esc(alt)}">`;
const WALL=[['dp-w-calendar','dp-bookings','dp-w-course','dp-w-equipment','dp-w-guest'],['dp-w-schedule',['dp-w-register','dp-w-waiver'],'dp-w-cash','dp-trip-detail-drag'],['dp-w-boat','dp-bill','dp-departure-board','dp-booking-detail']];
stage.insertAdjacentHTML('beforeend',`<div id="wall" role="img" aria-label="${esc(say.wall)}">${WALL.map(c=>`<div>${c.map(t=>Array.isArray(t)?`<p>${t.map(x=>pic(x)).join('')}</p>`:pic(t)).join('')}</div>`).join('')}</div>
  <div id="win"><div id="cam">
    <div class="s">${pic('dp-bookings',say.list)}</div>
    <div class="s">${pic('dp-booking-detail',say.detail)}</div>
    <div class="s">${pic('dp-trip-detail-drag',say.trip)}</div>
    <div class="s">${pic('dp-departure-board',say.board)}</div>
  </div></div>
  <div id="lift"><div id="cam2">
    <div class="pop" id="pop1" style="left:280px;top:267px;width:1136px;height:56px;background-position:-280px -267px;background-size:1440px" data-back="${file('dp-bookings.webp')}"></div>
    <div class="pop" id="pop2" style="left:294px;top:392px;width:722px;height:60px;background-position:-294px -392px;background-size:1440px" data-back="${file('dp-booking-detail.webp')}"></div>
  </div></div>
  <div id="phone">${pic('dp-public-booking',say.phone)}</div>
  <div id="seat"><div>${pic('dp-seat-map-assignment',say.seats,' width="720"')}
    <b class="hole" style="left:340px;top:562px;width:240px;height:68px"></b>
    <div id="chip"><i>AB</i><span>Anna Bianchi</span></div></div></div>
  <div id="bill">${pic('dp-bill',say.bill)}</div>
  <div id="log">${pic('dp-log',say.log)}</div>`);
const wall=$('#wall'),wcol=[...wall.children];
const inset=([x,y,w,h],t,ih=900)=>`inset(${lerp(y,0,t)}px ${lerp(1440-x-w,0,t)}px ${lerp(ih-y-h,0,t)}px ${lerp(x,0,t)}px round ${lerp(8,0,t)}px)`;
const scr=$$('#cam .s'),cam=$('#cam'),ROW=[280,267,1136,56],CARD=[283,691,720,160],BOARD=[1203,109,102,38];
const CAMS=ph=>ph?[[850,330,1.9],[850,330,1.9],[640,360,1.9],[780,500,1.7],[780,500,1.7],[720,390,1.55]]:[[720,450,1],[800,390,1.16],[790,430,1.12],[760,450,1.06],[720,450,1],[720,450,1]];
/* first the wall of screens, then Anna's booking from start to end, then the bill and the dive log */
function dive(all){
  const p=clamp(all-1,-1,5),part=R(all,.32,.92);wall.style.visibility=all<.95?'visible':'hidden';
  if(all<1)wcol.forEach((c,i)=>{const up=i%2?1:-1,over=c.offsetHeight-wall.clientHeight,rest=up<0?-.12*over:-.62*over;c.style.transform=`translateY(${rest+up*clamp(all,-1,1)*over*.22+up*(part-(still?0:1-R(all,-.85-i*.05,.05)))*wall.clientHeight*(part?1.5:-1.1)*(part?1:1)}px)`});
  const end=R(all,6.3,6.85),lg=R(all,6.55,6.98);
  const c=CAMS(ph),i=clamp(Math.floor(p),0,4),f=R(p-i,.3,.95),[cx,cy,z]=mix(c[i],c[i+1],f),b=L.win[2]/1440*z,mx=Math.min(0,L.win[2]-1440*b),my=Math.min(0,L.win[3]-900*b);
  cam.style.transform=`translate(${clamp(L.win[2]/2-cx*b,mx,0)}px,${clamp(L.win[3]/2-cy*b,my,0)}px) scale(${b})`;
  $('#cam2').style.transform=cam.style.transform;
  const up=R(p,.25,.85),seatIn=R(p,3.25,3.68),seatOut=R(p,4.35,4.75),back=Math.max(seatIn*(1-seatOut),end);
  css($('#win'),{transform:`translateY(${(1-up)*(H-L.win[1]+40)}px) translateX(${ph?0:back*L.win[2]*.02}px) scale(${1-back*.07})`,filter:back>.01?`brightness(${1-back*.28})`:'none'});
  const go=R(p,.3,.95),inn=R(all,.5,.98);css($('#phone'),{transform:`translateY(${(1-inn)*(H-L.phone[1]+60)-go*(L.phone[1]+L.phone[3]+80)}px)`,visibility:go>=1||inn<=0?'hidden':'visible'});
  css($('#bill'),{transform:`translateY(${(1-end)*(H-L.bill[1]+60)}px)`,visibility:end>0?'visible':'hidden'});css($('#log'),{transform:`translateY(${(1-lg)*(H-L.log[1]+60)}px)`,visibility:lg>0?'visible':'hidden'});$('#phone img').style.transform=`translateY(${-ramp(p,-.5,.3)*2.4}%)`;
  const a=R(p,1.45,1.95),d=R(p,2.4,2.9),e=R(p,4.5,4.95);
  scr[1].style.clipPath=inset(ROW,a);scr[1].style.visibility=a>0?'visible':'hidden';
  scr[2].style.clipPath=inset(CARD,d);scr[2].style.visibility=d>0?'visible':'hidden';
  scr[3].style.clipPath=inset(BOARD,e);scr[3].style.visibility=e>0?'visible':'hidden';
  const q1=R(p,.78,1)*(1-R(p,1.45,1.5)),q2=R(p,1.86,2)*(1-R(p,2.38,2.5));
  css($('#pop1'),{opacity:q1,transform:`scale(${1+q1*.035})`});css($('#pop2'),{opacity:q2,transform:`scale(${1+q2*.05})`});
  css($('#seat'),{transform:`translateY(${(1-seatIn)*(H+60)-seatOut*(H+60)}px)`,visibility:seatIn>0&&seatOut<1?'visible':'hidden'});
  const m=R(p,3.72,3.99),r=R(p,3.66,3.92),x=lerp(344,524,m),y=lerp(566,1106,m)-Math.sin(m*Math.PI)*30,w=lerp(232,72,r),h=lerp(60,72,r);
  css($('#chip'),{left:x+'px',top:y+'px',width:w+'px',height:h+'px',borderRadius:lerp(30,10,r)+'px',transform:`scale(${1+Math.sin(m*Math.PI)*.35})`,boxShadow:`0 ${Math.sin(m*Math.PI)*24}px 40px -8px #0006`});
  css($('#chip i'),{left:lerp(8,-2,r)+'px',top:lerp(8,-2,r)+'px',width:lerp(40,72,r)+'px',height:lerp(40,72,r)+'px',borderRadius:lerp(20,9,r)+'px'});$('#chip span').style.opacity=1-ramp(r,0,.4)}
return{
  size(){const {x0,aw,top,ah}=L;
    const phh=ph?ah*1.0:H*.8,phw=phh*.475;L.phone=[ph?(W-phw)/2:x0+(aw-phw)/2,ph?top:H*.12,phw,phh];
  const sh=ph?ah:H*.84,sw=sh*720/1458;L.seat=[ph?(W-sw)/2:x0+aw-sw-aw*.12,ph?top:H*.09,sw,sh];
    const bw=ph?W:L.win[2]*.94,bh=bw*878/1520;L.bill=[ph?0:L.win[0]-L.win[2]*.02,ph?top:L.win[1]+L.win[3]*.03,bw,bh];const lh=ph?ah*.72:H*.62,lw=lh*600/1298*1.03;L.log=[W-lw-(ph?20:W*.028),ph?top+ah-lh:H*.33,lw,lh];box($('#bill'),L.bill);box($('#log'),L.log);
    box(wall,ph?[0,top-20,W,H-top-50]:[x0,0,W-x0,H]);
    box($('#win'),L.win);box($('#lift'),L.win);box($('#phone'),L.phone);box($('#seat'),L.seat);$('#seat>div').style.transform=`scale(${L.seat[2]/720}) translateY(-64px)`;
  },
  draw:dive}};

const SOURCE=texts.source;

/* ---------- typst-swiss: the page is real output, every line of type is moved on its own ---------- */
SCENES.typeset=stage=>{
const say=texts.scenes.typeset;
stage.insertAdjacentHTML('beforeend',`  <div id="src" aria-hidden="true"></div>
  <div id="strip">
    <div class="sheet" id="cv"><div id="cols"></div><div id="pbox"></div></div>
    <div class="sheet"><img data-src="${file('ts-letter-1.webp')}" alt="${esc(say.letter)}"></div>
    <div class="sheet"><img data-src="${file('ts-report-1.webp')}" alt="${esc(say.report)}"></div>
    <div class="sheet"><img data-src="${file('ts-poster-1.webp')}" alt="${esc(say.poster)}"></div>
  </div>`);
let svg=null;const PW=595.2756,PH=841.8898,src=$('#src');
$('#cv').setAttribute('role','img');$('#cv').setAttribute('aria-label',say.cv);
src.append(...SOURCE.map(t=>{const d=document.createElement('div');d.textContent=t;return d}));const srcL=[...src.children];
const GC=30.715,GG=11.34;$('#cols').innerHTML=Array.from({length:12},(_,i)=>`<i style="left:${(68.03+i*(GC+GG))/PW*100}%;width:${GC/PW*100}%"></i>`).join('');const cols=[...$('#cols').children];
let bits=[],rules=[];
/* my CV as set by typst-swiss: a big file, so it comes on its own */
const load=()=>fetch(sheetFile(texts.lang)).then(f=>f.ok?f.text():Promise.reject()).then(f=>{$('#cv').insertAdjacentHTML('beforeend',f);svg=$('#cv svg');measure();wake()}).catch(()=>{});
const measure=()=>{if(!svg)return;const r=svg.getBoundingClientRect(),k=PW/r.width;bits=[...svg.querySelectorAll('g[transform^="matrix(1 0 0 -1"]')].map(g=>{let f=g.parentNode;if(!f.dataset.f){f=document.createElementNS('http://www.w3.org/2000/svg','g');f.dataset.f=1;g.replaceWith(f);f.append(g)}f.removeAttribute('transform');const b=g.getBoundingClientRect();return{f,x:(b.left-r.left)*k,y:(b.top-r.top)*k}}).sort((a,b)=>a.y-b.y||a.x-b.x);rules=[...svg.querySelectorAll('path[stroke]')]};
const sheets=$$('.sheet');
function typeset(p){
  const k=PW/L.page[2],fly=ramp(p,1,2);
  cols.forEach((c,i)=>{const g=out(ramp(p,.35+i*.035,.8+i*.035));css(c,{transform:`scaleY(${g})`,opacity:.17*(1-R(p,2.05,2.4))})});
  rules.forEach((r,i)=>{r.style.opacity=ramp(p,1.05+i*.06,1.2+i*.06)});
  const n=bits.length,N=SOURCE.length;
  bits.forEach((b,i)=>{const u=ramp(fly,i/n*.62,i/n*.62+.36),e=ease(u),li=Math.floor(i/n*N),sx=(L.src[0]-L.page[0])*k+(ph?4:14),sy=(L.src[1]-L.page[1]+li*L.lh)*k,dx=(sx-b.x)*(1-e),dy=(sy-b.y)*(1-e);b.f.setAttribute('transform',e<1?`translate(${dx.toFixed(2)} ${dy.toFixed(2)})`:'');b.f.style.opacity=ramp(u,0,.18)});
  srcL.forEach((d,i)=>{const u=i/N*.62;d.style.opacity=(1-ramp(fly,u,u+.12))*(still?1:ramp(p,-.75+i/N*.55,-.7+i/N*.55))});
  const go=R(p,2.45,2.95)+R(p,3.4,3.9)+R(p,4.4,4.9);$('#strip').style.transform=`translateY(${-go*H*1.06}px)`}
return{
  size(){const {x0,aw,top,ah}=L;
    const pgw=ph?Math.min(W-40,ah*.707):Math.min(H*.86*.7071,aw*.6),pgh=pgw*PH/PW;L.page=[ph?(W-pgw)/2:x0+aw-pgw,ph?top:(H-pgh)/2+18,pgw,pgh];
  L.src=ph?[L.page[0]+16,top+12]:[x0+6,L.page[1]];L.lh=(ph?pgh-20:pgh)/SOURCE.length;
    box($('#strip'),L.page);
  css(src,{left:L.src[0]+'px',top:L.src[1]+'px',fontSize:Math.min(L.lh/1.42,ph?99:(L.page[0]-L.src[0]-16)/34.5)+'px',zIndex:ph?2:0});src.style.setProperty('--lh',L.lh+'px');src.style.lineHeight=L.lh+'px';
    sheets.forEach((s,i)=>s.style.top=i*(H*1.06)+'px');measure();
  },
  load,draw:typeset}};

const ROWS=[['SBB MOBILE BERN','SBB','transport',25.95],['HEADSPACE INC SANTA MONICA','Headspace','subscriptions',12.9],['UHREN BUCHER AARAU','Uhren Bucher','shopping',240],['STARBUCKS COFFEE BHF AARAU','Starbucks','restaurants',10.6],['KITAG KINO AARAU','Kino','leisure',30],['TIBITS AARAU','Tibits','restaurants',32.05],['RESTAURANT KRONE LENZBURG','Restaurant Krone','restaurants',53.55],['KITAG KINO AARAU','Kino','leisure',49.8],['SBB MOBILE BERN','SBB','transport',15.8],['STARBUCKS COFFEE BHF AARAU','Starbucks','restaurants',11.4],['ZALANDO SE BERLIN','Zalando','shopping',53.95]];

/* ---------- Rappenspalter: a card bill is cleaned, sorted and split ---------- */
SCENES.split=stage=>{
const say=texts.scenes.split;
stage.insertAdjacentHTML('beforeend',`  <div id="rows"></div>
  <div id="coin"><div class="a"><small>${esc(say.owe)}</small>CHF</div><div class="b"><small>&nbsp;</small>161</div></div>
  <div id="month"><img data-src="${file('rp-month.webp')}" alt="${esc(say.month)}"></div>
  <div id="goal"><small>${esc(say.goal)}</small>${esc(say.cook)}</div>`);
const cats=[...new Set(ROWS.map(r=>r[2]))].map(c=>({c,sum:ROWS.filter(r=>r[2]===c).reduce((a,r)=>a+Math.round(r[3]*100),0)/100})).sort((a,b)=>b.sum-a.sum),rowsEl=$('#rows');
rowsEl.innerHTML=cats.map(c=>`<div class="grp"><span>${esc(say[c.c])}</span><span>CHF ${c.sum.toFixed(2)}</span></div>`).join('')+ROWS.map(r=>`<div class="row"><div class="n"><span class="raw">${r[0]}</span><span class="ok">${r[1]}</span></div><em>${esc(say[r[2]])}</em><b>${r[3].toFixed(2)}</b></div>`).join('');
const grpE=$$('.grp'),rowE=$$('.row').map((e,i)=>({e,raw:e.querySelector('.raw'),ok:e.querySelector('.ok'),em:e.querySelector('em'),i}));
{let y=0;cats.forEach(c=>{c.y=y;y+=1.15;ROWS.forEach((r,i)=>{if(r[2]===c.c){rowE[i].to=y;y+=.8}});y+=.45});cats.h=y}
function rappen(p){
  const h=L.rows[3]/ROWS.length,u=L.rows[3]/cats.h,off=R(p,2.35,2.8);
  rowE.forEach(({e,raw,ok,em,i,to})=>{const c=ease(ramp(p,.3+i*.045,.62+i*.045)),s=ease(ramp(p,1.3+i*.03,1.72+i*.03));css(e,{top:'0',height:lerp(h,u*.8,s)+'px',transform:`translateY(${lerp(i*h,to*u,s)}px)`,paddingLeft:s*1.1+'em',zIndex:i});raw.style.transform=`translateY(${-c*110}%)`;ok.style.transform=`translateY(${(1-c)*110}%)`;em.style.opacity=c*(1-ramp(s,0,.4))});
  grpE.forEach((g,i)=>{const s=R(p,1.55+i*.05,1.9+i*.05);css(g,{top:cats[i].y*u+'px',height:u*.82+'px',opacity:s});g.style.setProperty('--b',s*cats[i].sum/cats[0].sum)});
  css(rowsEl,{transform:`translateY(${-off*(H*1.05)}px)`,visibility:off<1?'visible':'hidden'});
  const a=R(p,2.4,2.9),b=R(p,3.35,3.8),sp=R(p,2.85,3.1);$('#coin').style.visibility=a>0&&b<1?'visible':'hidden';
  $('#coin .a').style.transform=`translate(${-(1-a)*W-sp*L.coin[2]*.018}px,${-sp*L.coin[2]*.055-b*H*1.1}px)`;$('#coin .b').style.transform=`translate(${(1-a)*W+sp*L.coin[2]*.018}px,${sp*L.coin[2]*.055-b*H*1.1}px)`;
  const m=R(p,3.4,3.85);css($('#month'),{transform:`translateY(${(1-m)*H*1.1}px)`,visibility:m>0?'visible':'hidden'});$('#month img').style.transform=`translateY(${-R(p,3.95,4.05)*0}px)`;
  const g=R(p,3.78,4);css($('#goal'),{clipPath:g<1?`inset(0 ${100-g*100}% 0 0)`:'none',visibility:g>0?'visible':'hidden'})}
return{
  size(){const {x0,aw,top,ah}=L;
    const rw=ph?W-40:Math.min(aw*.86,680);L.rows=[ph?20:x0+(aw-rw)/2,ph?top-8:H*.13,rw,ph?ah+8:H*.76];
  const cd=Math.min(ph?W-50:aw*.8,H*(ph?.42:.66));L.coin=[ph?(W-cd)/2:x0+(aw-cd)/2,ph?top+20:(H-cd)/2+16,cd,cd];
  L.month=ph?[20,top,W-40,ah]:L.win;
    box(rowsEl,L.rows);box($('#coin'),L.coin);$('#coin').style.fontSize=L.coin[2]*.135+'px';box($('#month'),L.month);
  css($('#goal'),ph?{left:'34px',top:top+ah*.44+'px'}:{left:L.win[0]-34+'px',top:L.win[1]+L.win[3]*.58+'px'});
    rowsEl.style.fontSize=clamp(L.rows[3]/cats.h*.52,12,21)+'px';
  },
  draw:rappen}};

/* ---------- Tellerwoche: the seven days come in one by one, then the days a step is about stand next to the phone ---------- */
SCENES.week=stage=>{
const say=texts.scenes.week,DAYS=7,THU=3;
/* the two pictures of the week, and where each day begins in them: columns on a wide screen, bands on a phone */
const WIDE={src:'tw-week.webp',w:2040,h:1350,bar:115,cuts:[0,233,464,696,1344,1577,1808,2040]},BANDS={src:'tw-week-phone.webp',w:780,h:1688,cuts:[137,224,312,400,1224,1336,1448,1560]};
stage.insertAdjacentHTML('beforeend',`<div id="days" role="img" aria-label="${esc(say.days)}">${'<i></i>'.repeat(DAYS+2)}</div>
  <div id="plate"><div>${['portions','shopping','cooking'].map(n=>`<img data-src="${file(`tw-${n}.webp`)}" alt="${esc(say[n])}">`).join('')}</div></div>`);
const parts=[...$('#days').children],days=parts.slice(0,DAYS),bar=parts[DAYS],foot=parts[DAYS+1],phone=$('#plate'),screens=$$('#plate img');
/* the days that belong to each step; the shopping list is for today and the days after it */
const SHOWN=[[0,6],[THU,THU],[THU,6],[THU,THU]],shown=(s,i)=>i>=SHOWN[s][0]&&i<=SHOWN[s][1];
let at=[],dev=[0,0,0,0];
const cut=(e,P,[x,y,w,h])=>css(e,{width:w+'px',height:h+'px',backgroundPosition:`${-x}px ${-y}px`,backgroundSize:`${P.w}px ${P.h}px`});
const put=(e,[x,y,k])=>e.style.transform=`translate(${x}px,${y}px) scale(${k})`;
/* the picture for this window; the other one only after turning a tablet */
let asked=false;const back=()=>{if(asked)$('#days').style.setProperty('--week',`url(${file((ph?BANDS:WIDE).src)})`)};
return{
  load(){asked=true;back()},
  size(){const{x0,aw,top,ah}=L,P=ph?BANDS:WIDE;back();
    const dh=ph?ah:Math.min(H*.8,aw*.98),dw=dh*780/1688;dev=[ph?(W-dw)/2:x0+aw-dw,ph?top:(H-dh)/2+10,dw,dh];box(phone,dev);phone.style.borderRadius=dw*.115+'px';
    if(ph){const k=dw/P.w;days.forEach((e,i)=>cut(e,P,[0,P.cuts[i],P.w,P.cuts[i+1]-P.cuts[i]]));cut(bar,P,[0,0,P.w,P.cuts[0]]);cut(foot,P,[0,P.cuts[DAYS],P.w,P.h-P.cuts[DAYS]]);
      at=[0,1,2,3].map(()=>days.map((_,i)=>[dev[0],dev[1]+P.cuts[i]*k,k]));at.bar=[dev[0],dev[1],k];at.foot=[dev[0],dev[1]+P.cuts[DAYS]*k,k];return}
    const k=Math.min(aw/P.w,ah/P.h),bx=x0+aw-P.w*k,by=(H-P.h*k)/2+10,rows=P.h-P.bar,gap=clamp(aw*.035,16,40),free=aw-dw-gap;
    days.forEach((e,i)=>cut(e,P,[P.cuts[i],P.bar,P.cuts[i+1]-P.cuts[i],rows]));cut(bar,P,[0,0,P.w,P.bar]);css(foot,{width:0});at.bar=[bx,by,k];at.foot=[0,0,1];
    at=Object.assign(SHOWN.map(([a,b],s)=>days.map((_,i)=>{if(!s)return[bx+P.cuts[i]*k,by+P.bar*k,k];
      const wide=P.cuts[b+1]-P.cuts[a],q=Math.min(free/wide,dh*.94/rows);return[dev[0]-gap-(P.cuts[b+1]-P.cuts[i])*q,(H-rows*q)/2+10,q]})),{bar:at.bar,foot:at.foot});
  },
  draw(p){
    const s=clamp(Math.floor(p),0,2),covered=ph&&p>=.95;
    days.forEach((e,i)=>{
      const come=still?1:R(p,-.8+i*.05,-.48+i*.05),A=at[s][i],B=at[s+1][i],a=shown(s,i),b=shown(s+1,i),far=Math.abs(i-THU),from=(a?3-far:far)*.035,f=R(p-s,.4+from,.76+from);
      /* a day that is not needed stays where it was, or already waits where it will be needed, below the window or beside it */
      const v=mix(a||!b?A:B,b||!a?B:A,f),away=a&&b?0:a?f:b?1-f:1,side=i%2?1:-1;
      if(ph){v[0]+=side*W*(away+1-come)}else v[1]+=H*1.05*(away+1-come);
      if(a&&!b){v[2]=A[2];if(!ph)v[0]=A[0]}
      e.style.visibility=away>=1||come<=0||covered?'hidden':'visible';put(e,v)});
    const gone=R(p,.38,.66),here=still?1:R(p,-.8,-.5);
    [[bar,at.bar,-1],[foot,at.foot,1]].forEach(([e,[x,y,k],d])=>{e.style.visibility=gone<1&&here>0?'visible':'hidden';put(e,[x,y+d*(gone+1-here)*H*(ph&&d<0?0:.3),k]);e.style.opacity=(1-gone)*here});
    const up=R(p,.45,.92);css(phone,{transform:`translateY(${(1-up)*(H-dev[1]+20)}px)`,visibility:up>0?'visible':'hidden'});
    /* the phone turns its pages like the app does */
    const page=p<2?R(p,1.4,1.8):1+R(p,2.4,2.8);screens.forEach((m,i)=>{m.style.transform=`translateX(${(i-page)*100}%)`;m.style.visibility=Math.abs(i-page)<1?'visible':'hidden'});
  }}};
