import {$$,still,texts} from './lib.js';

/* The language switch. Each language has its own address; a curtain of coloured strips closes here and opens there, at the same place of the page. */
const curtain=document.querySelector('#curtain'),box=document.querySelector('.lang'),KEY='turn';
const strips=()=>[...curtain.children].filter(e=>e.offsetWidth);
const move=(from,to,easing)=>Promise.all(strips().map((e,i)=>e.animate([{transform:`translateY(${from*(i%2?-1:1)}%)`},{transform:`translateY(${to*(i%2?-1:1)}%)`}],{duration:380,delay:i*16,easing,fill:'both'}).finished));
const clear=()=>{curtain.classList.remove('up');document.documentElement.classList.remove('arrive');curtain.getAnimations({subtree:true}).forEach(a=>a.cancel())};

/* the place: the last part that has begun, and how far it is from the top. The parts are the same in every language. */
const parts=()=>$$('section,article,.cv-know');
const place=()=>{const all=parts(),i=all.findLastIndex(e=>e.getBoundingClientRect().top<=innerHeight*.4);return{i,y:all[i]?.getBoundingClientRect().top??0}};
let came=null;try{came=JSON.parse(sessionStorage.getItem(KEY));sessionStorage.removeItem(KEY)}catch{}
export const arrived=!!came;
/* called twice: at once, and again when the font is there, because lines can break differently then. Without a curtain a visitor may have scrolled in between. */
let left=null;
export const toPlace=()=>{const e=came&&parts()[came.i];if(!e||(left!==null&&!came.curtain&&Math.abs(scrollY-left)>2))return;scrollBy({top:e.getBoundingClientRect().top-came.y,behavior:'instant'});left=scrollY};
export const open=()=>{if(came?.curtain)requestAnimationFrame(()=>requestAnimationFrame(()=>move(0,-101,'cubic-bezier(.6,0,.3,1)').catch(()=>{}).finally(clear)));else clear()};

let going=false;
const fetchFirst=a=>{if(a.dataset.asked||a.ariaCurrent)return;a.dataset.asked=1;const l=document.createElement('link');l.rel='prefetch';l.href=a.href;document.head.append(l)};
$$('.lang a').forEach(a=>{
  a.addEventListener('pointerenter',()=>fetchFirst(a));a.addEventListener('focus',()=>fetchFirst(a));
  a.addEventListener('click',ev=>{
    if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;ev.preventDefault();if(going||a.ariaCurrent)return;going=true;fetchFirst(a);
    try{localStorage.setItem('lang',a.lang)}catch{}
    const go=()=>{try{sessionStorage.setItem(KEY,JSON.stringify({...place(),curtain:!still}))}catch{}location.href=a.href};
    if(still){go();return}
    box.classList.add('moves');box.dataset.on=a.lang;curtain.classList.add('up');move(101,0,'cubic-bezier(.6,0,.2,1)').then(go,go)});
});
/* the back button can bring this page back as it was left, with the curtain closed */
addEventListener('pageshow',ev=>{if(ev.persisted){going=false;clear();box.classList.remove('moves');box.dataset.on=texts.lang}});
