/* Small helpers and the few values all modules share. */
/* the few texts the scripts need, in the language of this page */
export const texts=JSON.parse(document.querySelector('#texts').textContent);
export const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>{t=clamp(t);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},out=t=>1-(1-clamp(t))**3,ramp=(x,a,b)=>clamp((x-a)/(b-a)),R=(x,a,b)=>ease(ramp(x,a,b));
export const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t)),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
export const css=(e,o)=>Object.assign(e.style,o),box=(e,[x,y,w,h])=>css(e,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
export const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* headlines come up word by word */
export const split=e=>{const walk=nd=>[...nd.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const o=document.createElement('span'),i=document.createElement('span');o.className='w';i.textContent=t;o.append(i);f.append(o)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)});if(!e.ariaLabel)e.setAttribute('aria-label',e.textContent);walk(e);return[...e.querySelectorAll('.w>span')]};
export const rise=(ws,v)=>ws.forEach((w,i)=>w.style.setProperty('--v',out(v*(1+ws.length*.16)-i*.16)));
/* the size of the window; ph is true on phones; L holds the places the scenes share */
export let W=0,H=0,ph=false;export const L={};
export const setSize=(w,h)=>{W=w;H=h;ph=w<=820};
/* Pictures come chapter by chapter, see main.js: a scene writes data-src instead of src, and data-back for a background. */
export const fill=el=>{const all=[...el.querySelectorAll('[data-src]')];el.querySelectorAll('[data-back]').forEach(e=>{e.style.backgroundImage=`url(${e.dataset.back})`;delete e.dataset.back});
  return Promise.all(all.map(i=>{i.src=i.dataset.src;delete i.dataset.src;return i.decode().catch(()=>{})}))};
/* the next frame is drawn without easing */
export let first=true;export const redraw=()=>{first=true;wake()},drawn=()=>{first=false};
/* when nothing moves, nothing is drawn: wake starts it again. onWake is told so, that is the loop in main.js */
export let awake=true;let told=()=>{};export const wake=()=>{awake=true;told()},rest=()=>{awake=false},onWake=f=>{told=f};
