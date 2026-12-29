import {$,clamp,still,redraw,wake} from './lib.js';

/* Links inside the page. The part on the screen slides away and the chosen one slides in right behind it, as if they were neighbours:
   the chapters in between are skipped, so their animations do not run past. The browser moves two pictures of the page (view transitions);
   an older browser goes there at once. */
const opening=$('#top'),root=document.documentElement;
const topOf=hash=>{const e=hash==='#projects'?opening:document.getElementById(hash.slice(1));if(!e)return null;
  const y=hash==='#projects'?(opening.offsetHeight-innerHeight)*.9:e.getBoundingClientRect().top+scrollY;return clamp(y,0,root.scrollHeight-innerHeight)};
let turn=0;
/* draw paints the page at its new place, without easing */
export const jumps=draw=>{
  const land=y=>{scrollTo({top:y,behavior:'instant'});redraw();draw(.016)};
  const go=hash=>{const y=topOf(hash),far=Math.abs(y-scrollY),end=opening.offsetHeight-innerHeight;
    /* close by, and inside the opening, normal scrolling shows more */
    if(far<innerHeight*.9||(y<=end&&scrollY<=end)){scrollTo({top:y,behavior:still?'instant':'smooth'});return}
    if(still||!document.startViewTransition){land(y);return}
    const mine=++turn,down=y>scrollY;root.dataset.slide=down?'down':'up';
    /* the photo travels by itself, except from or to the opening, where it is as large as the window */
    root.classList.toggle('carry',scrollY>end&&y>end);
    const move=document.startViewTransition(()=>land(y));move.ready.catch(()=>{});
    move.finished.catch(()=>{}).finally(()=>{if(mine===turn){delete root.dataset.slide;root.classList.remove('carry');wake()}})};
  document.addEventListener('click',ev=>{const a=ev.target.closest?.('a[href^="#"]');
    if(!a||ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
    const hash=a.getAttribute('href');if(topOf(hash)===null)return;ev.preventDefault();
    if(location.hash!==hash)history.pushState(null,'',hash);
    /* the bars of the CV lead to an entry further down the same part: there, scrolling is right */
    if(a.closest('.lane'))document.getElementById(hash.slice(1)).scrollIntoView({behavior:still?'instant':'smooth'});else go(hash);
    /* the keyboard goes on from the new place */
    const e=hash==='#projects'?$('#index'):document.getElementById(hash.slice(1));e.tabIndex=-1;e.focus({preventScroll:true})});
  /* back and forward: the browser puts the page where it was, and it is drawn there at once */
  addEventListener('popstate',()=>{redraw();requestAnimationFrame(redraw)});
  /* an address with #projects, when the page opens */
  if(location.hash==='#projects')land(topOf('#projects'));
};
