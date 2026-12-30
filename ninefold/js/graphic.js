/* ---------- the graphic system: every cloth has a two-colour pattern ----------
   GC: [dark, light] per cloth. PAT: [tile width, tile height, path], one fill, tiles in both directions. */
const GC={denim:['#2149c9','#a9c6ff'],rib:['#0b5f41','#9fe0b0'],cord:['#7c3010','#ffabc6'],fleece:['#075f6c','#8fe0db'],jersey:['#e5432a','#ffc5b3'],wool:['#1f1f26','#ddd6c6'],nylon:['#161616','#ffcf1f'],leather:['#3d2ca3','#c6bdfa']};
const PAT={
 denim:[48,48,[0,1,2,3].map(j=>[0,1].map(i=>{const x=((i-j+8)%4)*12;return`M${x} ${j*12}h12v12h-12z`}).join('')).join('')],
 rib:[60,20,'M0 0L14 12L28 0V11L14 23L0 11ZM38 0h12v20h-12z'],
 cord:[44,44,'M0 0h24v44h-24zM32 0h4v44h-4z'],
 fleece:[60,60,'M30 8a22 22 0 1 0 .01 0zM30 19a11 11 0 1 1-.01 0zM-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0zM54 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0z'],
 jersey:[48,22,'M0 19a12 9 0 0 1 24 0a12 9 0 0 0 24 0v-11a12 9 0 0 1-24 0a12 9 0 0 0-24 0z'],
 wool:[64,28,'M0 0L32 32V46L0 14ZM32 46L64 14V28L32 60Z'],
 nylon:[132,84,'M22 3h88a18 18 0 0 1 0 36h-88a18 18 0 0 1 0-36zM-44 45h88a18 18 0 0 1 0 36h-88a18 18 0 0 1 0-36zM88 45h88a18 18 0 0 1 0 36h-88a18 18 0 0 1 0-36z'],
 leather:[44,40,'M0 40L22 0L44 40Z']};
/* every cloth was hung, lit and filmed twice: with its pattern at full strength, and quiet for behind a garment */
const clothArt=(c,loud,small)=>`cloth/${c}${small?'_s':loud?'_full':''}.webp`;
/* inline style for a .flag. t: pattern strength, above .5 is the full one. small: the light file, for swatches */
function flag(c,{t=1,small=false}={}){return`--on:#fff;color:#fff;background:${GC[c][0]} url(${clothArt(c,t>.5,small)}) 50% 50%/cover`}
/* pictures of cloth far down a page wait in data-late until they are nearly in view */
const late=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;late.unobserve(e.target);e.target.style.cssText+=';'+e.target.dataset.late}),{rootMargin:'700px 0px'});
const waitFor=box=>box.querySelectorAll('[data-late]').forEach(e=>late.observe(e));
const attr=s=>s.replace(/"/g,'&quot;');
const pieceFlag=(k,o={})=>flag(M_[k][0],{t:.2,...o});
/* swap a backdrop: the new one opens in nine pleats over the old one */
function setField(box,html){const n=document.createElement('div');n.className='fl';n.innerHTML=html;const first=!box.children.length;if(first)n.style.animation='none';box.append(n);
 while(box.children.length>3)box.firstChild.remove();if(!first)setTimeout(()=>{while(n.parentNode===box&&n.previousSibling)n.previousSibling.remove()},matchMedia("(prefers-reduced-motion:reduce)").matches?0:800)}
/* care symbols */
const TUB='M4 12l5 26h30l5-26M4 14c4 4 8 4 12 0s8-4 12 0 8 4 12 0l4-2';
const SYM={cold:['Wash cold',TUB,'20'],warm:['Wash at 30 degrees',TUB,'30'],gentle:['Gentle wash',TUB+'M10 44h28'],hand:['Wash by hand',TUB+'M17 34l3-10 3 6 3-8 3 8 3-4-1 8z'],nowash:['Do not wash',TUB+'M6 6l36 36M42 6L6 42'],line:['Hang to dry','M6 6h36v36H6zM6 6c6 14 30 14 36 0'],flat:['Dry flat','M6 6h36v36H6zM14 24h20'],notumble:['Do not tumble dry','M6 6h36v36H6zM24 10a14 14 0 1 0 .01 0zM4 4l40 40M44 4L4 44'],iron:['Press through a cloth','M4 38c2-14 10-18 20-18h12l-2-9H16M36 20l6 18H4'],dry:['Dry clean','M24 5a19 19 0 1 0 .01 0z','P']};
const CSYM={denim:['cold','line'],rib:['hand','flat'],cord:['cold','line'],fleece:['warm','notumble'],jersey:['warm','flat','line'],wool:['dry','iron'],nylon:['gentle'],leather:['nowash']};
const symbols=c=>`<span class="syms">${CSYM[c].map(k=>{const[n,d,t]=SYM[k];return`<svg viewBox="0 0 48 48" role="img" aria-label="${n}"><title>${n}</title><path d="${d}"/>${t?`<text x="24" y="33" text-anchor="middle">${t}</text>`:''}</svg>`}).join('')}</span>`;
/* the name has eight letters and the shop has eight cloths */
document.querySelectorAll('.word').forEach(w=>{const n=document.createElement('nav');n.className='word';n.setAttribute('aria-label','Shop by cloth');
 n.innerHTML=Object.entries(CLOTHS).map(([c,t],i)=>`<a class="flag" href="shop.html?cloth=${c}" data-late="${attr(flag(c,{small:true}))}"><b aria-hidden="true">${'Ninefold'[i]}</b><span>${t}</span></a>`).join('');w.replaceWith(n);waitFor(n)});
