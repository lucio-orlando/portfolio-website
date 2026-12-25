import {CV} from '../data/profile';
import {$,ramp,out,split,rise,still,H} from './lib.js';

/* The digital CV: a timeline to scale that stays on screen, and the entries that light up their bar while they are read. */
export const cvPage=(()=>{
const root=$('#cv-section'),all=CV.groups.flatMap(g=>g.entries);
/* year.month as a point in time, and where it is on the timeline */
const num=v=>Math.floor(v)+(Math.round((v%1)*100)-1)/12,today=new Date(),nowT=today.getFullYear()+today.getMonth()/12;
const y0=Math.floor(Math.min(...all.map(e=>num(e.from)))),y1=Math.ceil(Math.max(nowT,...all.map(e=>e.to?num(e.to):0))),X=t=>(t-y0)/(y1-y0)*100;
root.querySelector('.years').innerHTML=Array.from({length:y1-y0},(_,i)=>`<span style="left:${X(y0+i)}%">${y0+i}</span>`).join('');
root.querySelector('.now').style.left=X(nowT)+'%';
root.querySelectorAll('.lane a').forEach(a=>{const e=all[+a.hash.slice(4)];a.style.left=X(num(e.from))+'%';a.style.width=X((e.to?num(e.to):nowT)+1/12)-X(num(e.from))+'%'});
const arts=[...root.querySelectorAll('article')].map(e=>({e,w:split(e.querySelector('h4')),bar:root.querySelector(`.lane a[href="#${e.id}"]`)})),tl=root.querySelector('.tl'),bars=arts.map(a=>a.bar),bigs=[...root.querySelectorAll('.big,.langs dt')].map(e=>({e,w:e.matches('.big')?[...e.children].map(s=>{const i=document.createElement('span');i.textContent=s.textContent;s.textContent='';s.className='w';s.append(i);return i}):split(e)}));
return{draw(){const r=root.getBoundingClientRect();if(r.top>H||r.bottom<0)return;
  const tr=tl.getBoundingClientRect(),come=still?1:ramp(H*.98-tr.top,0,H*.5);
  bars.forEach(b=>b.style.setProperty('--g',out(come*1.7-X(num(all[+b.hash.slice(4)].from))/100*.7)));
  let act=null;const stuck=tr.top<=2;const line=tr.bottom+H*.16;arts.forEach(a=>{const q=a.e.getBoundingClientRect();if(stuck&&q.top<line&&q.bottom>tr.bottom)act=a;rise(a.w,still?1:ramp(H-q.top,H*.03,H*.2))});
  tl.classList.toggle('reading',!!act);arts.forEach(a=>{a.bar.classList.toggle('on',a===act);a.e.classList.toggle('on',a===act)});
  bigs.forEach(b=>rise(b.w,still?1:ramp(H-b.e.getBoundingClientRect().top,H*.03,H*.3)))}}
})();
