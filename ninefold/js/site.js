/* shared by every page: helpers, bag, menu, quick view */
const $=i=>document.getElementById(i), usd=n=>'$'+(n%1?n.toFixed(2):n);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const CL=['XS','S','M','L','XL'], SH=['39','40','41','42','43','44','45','46'];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), ease=t=>t*t*(3-2*t);
const src=k=>`img/${k}.webp`, sizesFor=k=>k.endsWith('shoes')?SH:CL;
const wrap=(d,n)=>((d+n/2)%n+n)%n-n/2, mod=(a,n)=>((a%n)+n)%n;

/* ---------- bag ---------- */
let bag=[];try{bag=JSON.parse(localStorage.getItem('ninefold-bag')||'[]').filter(l=>P[l.k])}catch{}
const cost=l=>P[l.k][1]*(l.off?.9:1);
let tt;const toast=m=>{$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),2200)};
function add(k,s,off=false){const l=bag.find(l=>l.k===k&&l.s===s&&!!l.off===off);l?l.q++:bag.push({k,s,q:1,off});draw()}
function draw(){
 try{localStorage.setItem('ninefold-bag',JSON.stringify(bag))}catch{}
 $('bagN').textContent=bag.reduce((a,l)=>a+l.q,0);
 $('bagList').innerHTML=bag.length?bag.map((l,i)=>`<li><img class="flag" style="${attr(pieceFlag(l.k,{s:.7}))}" src="${src(l.k)}" alt=""><div><a href="product.html?p=${l.k}"><b>${P[l.k][0]}</b></a><br><span>Size ${l.s}${l.off?', full look price':''}</span><br>${usd(cost(l)*l.q)}</div><div class="qty"><button data-i="${i}" data-d="-1" aria-label="Remove one ${P[l.k][0]}">−</button><em>${l.q}</em><button data-i="${i}" data-d="1" aria-label="Add one ${P[l.k][0]}">+</button></div></li>`).join(''):'<li class="none">Nothing here yet. <a href="shop.html">See all pieces</a></li>';
 const t=bag.reduce((a,l)=>a+cost(l)*l.q,0);$('bfoot').hidden=!bag.length;$('sub').textContent=usd(t);
 $('ship').textContent=t>=FREE?'Delivery is free.':`Delivery is ${usd(SHIP)}. Spend ${usd(FREE-t)} more and it is free.`;$('coMsg').textContent='';
 $('meter').style.setProperty('--m',clamp(t/FREE));
}

/* ---------- saved pieces: kept in this browser only ---------- */
let saved=[];try{saved=JSON.parse(localStorage.getItem('ninefold-saved')||'[]').filter(k=>P[k])}catch{}
function save(k){const on=!saved.includes(k);saved=on?[...saved,k]:saved.filter(x=>x!==k);try{localStorage.setItem('ninefold-saved',JSON.stringify(saved))}catch{}toast(on?`${P[k][0]} saved`:`${P[k][0]} removed from saved`);return on}
/* sizes worked out on the help page: {top, pants, shoes} */
let mySize={};try{mySize=JSON.parse(localStorage.getItem('ninefold-size')||'{}')||{}}catch{}
$('bagList').onclick=e=>{const b=e.target.closest('button');if(!b)return;const l=bag[b.dataset.i];l.q+=+b.dataset.d;if(l.q<1)bag.splice(b.dataset.i,1);draw()};
$('bagOpen').onclick=()=>$('bag').showModal();$('bagClose').onclick=()=>$('bag').close();
$('bag').onclick=e=>{if(e.target===$('bag'))$('bag').close()};
$('checkout').onclick=()=>$('coMsg').textContent='This is a concept store. Payment is not connected, so no order was placed.';
draw();


/* ---------- menu, for narrow screens ---------- */
$('menuOpen').onclick=()=>$('menu').showModal();$('menuClose').onclick=()=>$('menu').close();
$('menu').onclick=e=>{if(e.target.closest('a'))$('menu').close()};

/* a piece tapped in any grid keeps its picture through the page change */
document.addEventListener('click',e=>{const im=e.target.closest('a[href^="product.html"]')?.querySelector('img');if(!im)return;document.querySelectorAll('[style*="view-transition-name"]').forEach(x=>x.style.viewTransitionName='');im.style.viewTransitionName='piece'});
addEventListener('pageshow',e=>{if(e.persisted){document.querySelectorAll('[style*="view-transition-name"]').forEach(x=>x.style.viewTransitionName='');try{bag=JSON.parse(localStorage.getItem('ninefold-bag')||'[]').filter(l=>P[l.k])}catch{}draw()}});

/* a picture that will not load leaves its cloth showing, and says so where it is the main thing */
const lostPic=m=>{if(m.closest('.lostpic'))return;m.classList.add('lostpic');const b=m.closest('#pstage,.pd figure');if(b)b.dataset.lost='The picture did not load. Check your connection and try again.'};
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')lostPic(e.target)},true);
document.addEventListener('load',e=>{if(e.target.tagName==='IMG'&&e.target.classList.contains('lostpic')){e.target.classList.remove('lostpic');const b=e.target.closest('[data-lost]');if(b)delete b.dataset.lost}},true);

/* main buttons lean a few pixels toward a mouse, as if pulled by a thread */
if(!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches){let el=null;const let_go=()=>{if(el)el.style.translate='';el=null};
 document.addEventListener('pointermove',e=>{const b=e.target.closest?.('.pale,.arrow,.round');if(b!==el)let_go();if(!b)return;el=b;const r=b.getBoundingClientRect(),k=b.matches('.pale')?.16:.28;b.style.translate=`${((e.clientX-r.left-r.width/2)*k).toFixed(1)}px ${((e.clientY-r.top-r.height/2)*k).toFixed(1)}px`},{passive:true});document.documentElement.addEventListener('pointerleave',let_go)}

/* one scroll reader for the page: fn runs once per frame while anything scrolls */
const onScroll=fn=>{let q=0;const f=()=>{q=0;fn()};addEventListener('scroll',()=>{q||=requestAnimationFrame(f)},{passive:true});addEventListener('resize',f);f()};

/* the header is see-through over a picture and solid black over anything else */
{const over=document.querySelectorAll('.hall,.stage,.ahero,.shero,.lost');onScroll(()=>document.documentElement.classList.toggle('overpic',[...over].some(x=>{const r=x.getBoundingClientRect();return r.top<=20&&r.bottom>=60})))}

/* ---------- product view ---------- */
if($('pd')){
var openP;let set=WHEEL,pk='',ps='';
openP=(k,list)=>{set=list;show(k,1);if(!$('pd').open)$('pd').showModal()}
function show(k,dir){pk=k;ps='';const[n,p,d,m,f]=P[k],im=$('pdImg');im.src=src(k);im.alt=n;im.parentElement.className='flag';im.parentElement.style.cssText=pieceFlag(k,{s:2.4,t:.22});im.style.setProperty('--from',dir*70+'px');im.classList.remove('sw');void im.offsetWidth;im.classList.add('sw');
 $('pdName').textContent=n;$('pdPrice').textContent=usd(p);$('pdDesc').textContent=d;$('pdSl').textContent=k.endsWith('shoes')?'Shoe size (EU)':'Size';
 $('pdSpec').innerHTML=`<dt>Fabric</dt><dd>${m}</dd><dt>Fit</dt><dd>${f}</dd>`;
 $('pdSizes').innerHTML=sizesFor(k).map(s=>`<button data-s="${s}" aria-pressed="false">${s}</button>`).join('');$('pdAdd').disabled=true;$('pdAdd').textContent='Select a size';
 $('pdThumbs').innerHTML=set.map(q=>`<button data-k="${q}" class="${q===k?'on':''}" aria-label="${P[q][0]}"><img src="${src(q)}" alt=""></button>`).join('');
 $('pdMore').href='product.html?p='+k;$('pdN').textContent=`${set.indexOf(k)+1} of ${set.length}`}
const stepP=d=>show(set[mod(set.indexOf(pk)+d,set.length)],d);
$('pdPrev').onclick=()=>stepP(-1);$('pdNext').onclick=()=>stepP(1);
$('pdThumbs').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.k,set.indexOf(b.dataset.k)<set.indexOf(pk)?-1:1)};
$('pdSizes').onclick=e=>{const s=e.target.dataset.s;if(!s)return;ps=s;[...$('pdSizes').children].forEach(b=>{b.classList.toggle('on',b.dataset.s===s);b.setAttribute('aria-pressed',b.dataset.s===s)});$('pdAdd').disabled=false;$('pdAdd').textContent='Add to bag'};
$('pdAdd').onclick=()=>{add(pk,ps);$('pd').close();toast(`${P[pk][0]}, ${ps}, added to bag`)};
$('pdClose').onclick=()=>$('pd').close();
$('pd').onkeydown=e=>{if(e.key==='ArrowRight')stepP(1);if(e.key==='ArrowLeft')stepP(-1)};
}

/* a length of cloth inside a section; runs only while it is on screen */
function hangCloth(canvas,box,opts){
 let c=null;const plain=()=>{box.classList.add('plain');box.style.setProperty('--c',FABRICS[opts.fabric].base)};
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)return c?.stop();if(!c){try{c=new Cloth(canvas,{...opts,still:calm,onlost:plain});new ResizeObserver(()=>c.resize()).observe(canvas)}catch{plain();return}}calm||c.start()},{rootMargin:'120px'}).observe(box);
 box.addEventListener('pointermove',e=>c&&!calm&&c.touch(e.clientX,e.clientY));
}
