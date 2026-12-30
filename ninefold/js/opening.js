/* ---------- opening: nine cloths come up as the page really loads, then fold away to show the curtain ----------
   Once per visit, never with reduced motion, and any key, click or scroll ends it at once.
   index.html decides whether it runs (html.raising) so nothing flashes first. */
window.lifted=(()=>{const root=document.documentElement,box=$('opening');
 if(!root.classList.contains('raising')){box.remove();return Promise.resolve()}
 try{sessionStorage.setItem('ninefold-opened','1')}catch{}
 const strips=[...Object.keys(CLOTHS)];strips.splice(4,0,'plain');
 box.querySelector('.ostrips').innerHTML=strips.map((c,i)=>`<i style="--i:${i};--d:${Math.abs(i-4)};background-image:url(cloth/${c}_s.webp)"></i>`).join('');
 const until=(ok,ms=60)=>new Promise(r=>{const t=setInterval(()=>{if(ok()){clearInterval(t);r()}},ms)});
 const jobs=[document.fonts.ready,until(()=>$('veil').matches('.hung,.plain')),...strips.map(c=>{const m=new Image;m.src=`cloth/${c}_s.webp`;return m.decode().catch(()=>0)})];
 let done=0,over=false,shown=0,last=0;jobs.forEach(j=>j.then(()=>done++));
 return new Promise(res=>{const t0=performance.now(),LEAST=1500,MOST=4000;
  const end=()=>{if(over)return;over=true;box.style.setProperty('--p',1);box.classList.add('away');root.classList.remove('raising');setTimeout(res,260);setTimeout(()=>box.remove(),1100);for(const e of WAKE)removeEventListener(e,end)};
  const WAKE=['pointerdown','keydown','wheel','touchmove'];for(const e of WAKE)addEventListener(e,end,{passive:true});
  /* the bar is the loading: it can only be as far along as the files are */
  (function step(){if(over)return;const n=performance.now()-t0,dt=n-last;last=n;const goal=Math.min(done/jobs.length,n/LEAST);shown+=(goal-shown)*(1-Math.exp(-dt/90));box.style.setProperty('--p',shown.toFixed(3));
   if(n>MOST||shown>.985)return end();requestAnimationFrame(step)})()})})();
