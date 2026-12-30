/* ---------- looks: six filmed sets ---------- */
const N=LOOKS.length, stage=$('stage');let look=-1,timer=0;
const set=new SetStage($('setC'),{still:calm,focus:innerWidth>900?.6:.5,onframe:pins});
$('ticks').innerHTML=LOOKS.map(([,n],i)=>`<button data-i="${i}">${n}</button>`).join('');
$('szS').innerHTML=SH.map(s=>`<option${s==='42'?' selected':''}>${s}</option>`).join('');
const keys=i=>['top','pants','shoes'].map(p=>LOOKS[i][0]+'_'+p);
function panel(i){
 const ks=keys(i),sum=ks.reduce((a,k)=>a+P[k][1],0);
 $('plist').innerHTML=ks.map((k,j)=>`<li style="animation-delay:${j*60}ms"><button data-k="${k}" aria-label="${P[k][0]}, ${usd(P[k][1])}, choose a size"><img class="flag" style="${attr(pieceFlag(k))}" src="${src(k)}" alt="" width="1100" height="1000" loading="lazy"><span><b>${P[k][0]}</b><i>${usd(P[k][1])}</i></span><svg viewBox="0 0 16 16"><path d="M8 1v14M1 8h14"/></svg></button></li>`).join('');
 $('pins').innerHTML=ks.map((k,j)=>`<button class="pin" data-k="${k}" style="animation-delay:${700+j*110}ms" aria-label="Shop ${P[k][0]}"><span>${P[k][0]}, ${usd(P[k][1])}</span></button>`).join('');
 $('was').textContent=usd(sum);$('now').textContent=usd(sum*.9);
 [...$('ticks').children].forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-current',j===i)});
}
function pins(){if(look<0)return;[...$('pins').children].forEach((b,j)=>{const p=set.point(j);if(p){b.style.left=p[0]+'px';b.style.top=p[1]+'px'}})}
function go(i,cut){i=mod(i,N);if(i===look)return;look=i;const[k,n]=LOOKS[i];panel(i);$('lookName').textContent=n;cut||window.swish?.();if(!calm&&!cut)$('lookName').animate([{clipPath:'inset(0 100% 0 0)',fontStretch:'75%'},{clipPath:'inset(0 -5% 0 0)',fontStretch:'125%'}],{duration:1000,delay:150,fill:'backwards',easing:'cubic-bezier(.3,0,.1,1)'});
 $('setC').setAttribute('aria-label',`Figure wearing the ${n} look. Turn it with the arrow keys`);set.show(k,cut).then(pins);picture(setArt(LOOKS[mod(i+1,N)][0],set.isTall()))}
$('ticks').onclick=e=>{const b=e.target.closest('button');if(b){stop();go(+b.dataset.i)}};
$('prev').onclick=()=>{stop();go(look-1)};$('next').onclick=()=>{stop();go(look+1)};
function stop(){clearInterval(timer);timer=0;$('play').setAttribute('aria-pressed',false);$('play').setAttribute('aria-label','Play looks')}
$('play').onclick=()=>{if(timer)return stop();$('play').setAttribute('aria-pressed',true);$('play').setAttribute('aria-label','Pause looks');go(look+1);timer=setInterval(()=>go(look+1),4200)};
turnable(stage,()=>set,{skip:'button'});stage.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))stop()});
$('setC').parentElement.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d&&e.target.id==='setC'){e.preventDefault();e.stopPropagation();set.face(Math.round(set.fr)+d);stage.classList.add('turned')}});
$('pins').onclick=e=>{const b=e.target.closest('.pin');if(b)openP(b.dataset.k,keys(look))};
$('pins').onpointerover=e=>{const b=e.target.closest('.pin');document.querySelectorAll('#plist button').forEach(x=>x.classList.toggle('hot',b?.dataset.k===x.dataset.k))};
$('pins').onpointerout=()=>document.querySelectorAll('.hot').forEach(x=>x.classList.remove('hot'));
$('plist').onclick=e=>{const b=e.target.closest('button');if(b)openP(b.dataset.k,keys(look))};
$('plist').onpointerover=e=>{const k=e.target.closest('button')?.dataset.k;document.querySelectorAll('.pin').forEach(p=>p.classList.toggle('on',p.dataset.k===k))};
$('plist').onpointerleave=()=>document.querySelectorAll('.pin.on').forEach(p=>p.classList.remove('on'));
$('addLook').onclick=()=>{keys(look).forEach(k=>add(k,k.endsWith('shoes')?$('szS').value:$('szC').value,true));$('bag').showModal()};
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||/INPUT|SELECT/.test(e.target.tagName)||e.target===$('wheel'))return;
 const r=stage.getBoundingClientRect();if(r.bottom<200||r.top>innerHeight*.6)return;const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){stop();go(look+d)}});

/* ---------- pieces wheel ---------- */
const M=WHEEL.length;let wp=0,wg=0,cur=-1,wrun=0;
$('arc').innerHTML=WHEEL.map((k,i)=>`<div class="item"><img src="${src(k)}" alt="" draggable="false"><button data-i="${i}" aria-label="${P[k][0]}"></button></div>`).join('');
const items=[...$('arc').children];$('wheel').setAttribute('aria-valuemax',M);
function wplace(){
 const W=$('pieces').clientWidth,H=$('pieces').clientHeight,sm=W<=900;
 items.forEach((f,i)=>{const d=wrap(i-wp,M),a=Math.abs(d);
  const x=W*(sm?.5:.56)+d*W*(sm?.34:.225),y=H*(sm?.53:.47)-d*H*(sm?.17:.235)+(d>0?d*d*H*.035:0);
  const s=1/(1+a*.95)*(1-.02*a);
  f.style.transform=`translate3d(${x}px,${y}px,0) rotate(${-d*7}deg) scale(${s})`;f.style.opacity=a>3?Math.max(0,4-a):1;f.style.zIndex=20-Math.round(a*3);
  f.lastElementChild.tabIndex=a<.5?0:-1});
 const c=$('wc'),r=devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}
 const g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);
 const G=g.createLinearGradient(0,0,w,0);for(const[o,q]of[[0,'#0000'],[.18,'#777'],[.5,'#fff'],[.82,'#777'],[1,'#0000']])G.addColorStop(o,q);
 g.fillStyle=G;g.beginPath();g.roundRect(0,13,w,20,4);g.fill();g.fillStyle='#000';
 const st=Math.PI/26;for(let j=-14;j<=14;j++){const t=j*st-mod(wp*.5,st);if(Math.abs(t)>1.5)continue;g.globalAlpha=.25+.6*Math.cos(t);g.fillRect(w/2+Math.sin(t)*w/2,13,Math.max(.5,1.6*Math.cos(t)),20)}
 g.globalAlpha=1;g.fillStyle='#fff';g.fillRect(w/2-.75,2,1.5,8);
}
function wt(){const d=wg-wp;wp=Math.abs(d)<.002||calm?wg:wp+d*.12;wplace();wrun=wp===wg?0:requestAnimationFrame(wt)}
function wgo(g){wg=g;const i=mod(Math.round(wg),M);if(i!==cur){cur=i;const k=WHEEL[i];$('wName').textContent=P[k][0];$('wPrice').textContent=usd(P[k][1]);
  const fs=pieceFlag(k);setField($('piecesF'),`<i class="flag" style="${attr(fs)}"></i>`);$('pieces').style.setProperty('--on',/--on:(#\w+)/.exec(fs)[1]);
  $('wSizes').innerHTML=sizesFor(k).map(s=>`<button data-s="${s}" aria-label="Add ${P[k][0]} in ${s} to bag">${s}</button>`).join('');
  $('wheel').setAttribute('aria-valuenow',i+1);$('wheel').setAttribute('aria-valuetext',P[k][0])}
 if(!wrun)wrun=requestAnimationFrame(wt)}
let wd=null;
$('pieces').addEventListener('pointerdown',e=>{if(e.target.closest('.quick,.pinfo button'))return;wd={x:e.clientX,g:wg,m:0,w:!!e.target.closest('.wheel'),i:e.target.closest('.item button')?.dataset.i}});
addEventListener('pointermove',e=>{if(!wd)return;const dx=e.clientX-wd.x;if(Math.abs(dx)>6)wd.m=1;if(wd.m)wgo(wd.g-dx/(wd.w?70:$('pieces').clientWidth*.2))});
for(const x of['pointerup','pointercancel'])addEventListener(x,()=>{if(!wd)return;const d=wd;wd=null;if(d.m)return wgo(Math.round(wg));if(x==='pointerup'&&d.i!=null)pick(+d.i)});
const pick=i=>i===cur?openP(WHEEL[i],WHEEL):wgo(wg+wrap(i-wg,M));
$('arc').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(+e.target.dataset.i)}};
$('wheel').onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();wgo(Math.round(wg)+d)}};
$('wView').onclick=()=>openP(WHEEL[cur],WHEEL);
$('wSizes').onclick=e=>{const s=e.target.dataset.s;if(s){add(WHEEL[cur],s);toast(`${P[WHEEL[cur]][0]}, ${s}, added to bag`)}};

new ResizeObserver(wplace).observe(document.body);
wgo(0);

/* ---------- the curtain ---------- */
const veil=$('veil'),act=$('act');
const HANG=['denim','moss','garnet','cord','night'];
const NOTE={denim:['14 oz denim','shop.html?cloth=denim','See the denim'],moss:['Wool rib, 5 gauge','product.html?p=platform_top','Moss rib knit'],garnet:['Merino rib, 9 gauge','product.html?p=corner_top','Garnet knit'],cord:['Broad wale corduroy','product.html?p=platform_pants','Wide cord'],night:['Near-black denim','product.html?p=dayoff_pants','Night jean']};
let cloth=null,copyOn=calm||scrollY>40,intro=scrollY>40||calm?0:1,scrolled=0,shut=false;
$('swatches').innerHTML=HANG.map((f,i)=>`<button data-f="${f}" aria-pressed="${!i}" aria-label="${NOTE[f][0]}" style="--c:${FABRICS[f].base}"><i></i><span>${NOTE[f][0]}</span></button>`).join('');
function note(f){const n=NOTE[f];$('clothLink').href=n[1];$('clothLink').textContent=n[2];[...$('swatches').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f))}
$('swatches').onclick=e=>{const b=e.target.closest('button');if(!b)return;note(b.dataset.f);cloth?cloth.setFabric(b.dataset.f):veil.style.setProperty('--c',FABRICS[b.dataset.f].base)};note('denim');
/* the name is printed into the cloth: across on wide screens, running down on tall ones */
function print(c,w,h){const tall=h>w*1.05,L=tall?h*.655:w*.955;c.save();c.fillStyle='#fff';c.textBaseline='alphabetic';c.font='800 expanded 200px Archivo, "Helvetica Neue", Arial, sans-serif';
 const m=c.measureText('Ninefold'),k=L/m.width,cap=200*k*.70;c.font=`800 expanded ${200*k}px Archivo, "Helvetica Neue", Arial, sans-serif`;
 if(tall){c.save();c.translate(w*.5-cap*.5,h*.095);c.rotate(Math.PI/2);c.fillText('Ninefold',0,0);c.restore()}else c.fillText('Ninefold',(w-L)/2-6*k,h*.545+cap*.5);
 /* a border of the eight cloth patterns, block printed */
 const q=tall?Math.min(w*.2,h*.12):Math.min(L/8,h*.2);Object.values(PAT).forEach(([pw,ph,d],i)=>{const x=tall?(i%2?w*.95-q:w*.05):(w-L)/2+i*L/8,y=tall?h*.095+(i>>1)*(h*.655-q)/3:h*.105,W=tall?q:L/8,z=W/(pw>100?150:110);
  c.save();c.beginPath();c.rect(x,y,W,q);c.clip();c.translate(x,y);c.scale(z,z);const o=new Path2D(d);for(let a=0;a<W/z+pw;a+=pw)for(let b=-2*ph;b<q/z+ph;b+=ph){c.save();c.translate(a,b);c.fill(o,'evenodd');c.restore()}c.restore()});c.restore()}
function drape(){
 const D=innerHeight*.95;scrolled=clamp(scrollY/D);
 const d=Math.max(ease(scrolled),intro),copy=clamp(1-scrolled*3.4)*(copyOn?1:0);
 veil.style.setProperty('--copy',copy);veil.classList.toggle('thin',scrolled>.12);
 const now=scrolled>=1&&!intro&&(!cloth||calm||cloth.drawn>.97);if(scrolled>=1&&!now)requestAnimationFrame(drape);if(now!==shut){shut=now;veil.classList.toggle('open',now)}
 if(cloth){cloth.target=d;if(calm){veil.style.opacity=1-scrolled}now||document.hidden?cloth.stop():calm||cloth.start()}else if(veil.classList.contains('plain'))veil.style.transform=`translateX(${-d*101}%)`
}
async function hang(){
 try{await Promise.race([document.fonts.load('800 expanded 100px Archivo','Ninefold'),new Promise(r=>setTimeout(r,1500))])}catch{}
 try{cloth=new Cloth($('cloth'),{fabric:'denim',mood:1,print,still:calm,drawn:calm?0:Math.max(intro,ease(scrolled)),onlost(){cloth=null;veil.classList.add('plain');drape()}})}catch(e){veil.classList.add('plain');intro=0;copyOn=true;drape();return}
 veil.classList.add('hung');new ResizeObserver(()=>cloth?.resize()).observe($('cloth'));
 /* opening: the curtain is pulled across once, then hangs */
 if(intro){await window.lifted;const t0=performance.now(),T=1500;let n_=0;const f=n=>{n_++;const t=clamp((n-t0)/T);intro=1-(1-Math.pow(1-t,3));if(t>=1)intro=0;drape();if(t<1)return requestAnimationFrame(f);
  if(n_<36)cloth?.settle(); /* too few frames to show the move: hang it straight */
  const wait=()=>{if(!cloth||cloth.sway()<.3||performance.now()-t0>5000){copyOn=true;drape();setTimeout(drape,1500)}else requestAnimationFrame(wait)};wait()};requestAnimationFrame(f)}else drape();
 document.fonts.ready.then(()=>{cloth?.print();if(calm)cloth?.render()});
}
hang();onScroll(drape);document.addEventListener('visibilitychange',drape);
veil.addEventListener('pointermove',e=>{if(cloth&&!calm&&scrolled<.9)cloth.touch(e.clientX,e.clientY)});
$('openLooks').onclick=e=>{e.preventDefault();scrollTo({top:innerHeight*1.35,behavior:calm?'auto':'smooth'})};

/* ---------- the film: one unbroken camera move through the hall, scrubbed by scroll ----------
   film/wide has 72 frames, film/tall 48. While the page moves, neighbouring frames are blended; at rest one clean frame is shown. */
const fc=$('filmC'),fx=fc.getContext('2d',{alpha:false}),shots=[...act.querySelectorAll('.shot')],SPAN=[[.125,.36],[.43,.56],[.585,.675],[.69,.77],[.80,.91],[.955,2]];/* when each caption is up; the gaps leave the picture alone */let reelT=null,frames=[],FN=72,fshot=-2,fp=0,fraf=0,drawn='';
function reel(){const tall=fc.clientWidth/fc.clientHeight<.8;if(reelT===tall)return;reelT=tall;warm.forEach(b=>b.close?.());warm.clear();FN=tall?48:72;const F=frames=Array(FN).fill(null),order=[...Array(FN).keys()].sort((a,b)=>(a%8?a%4?a%2?3:2:1:0)-(b%8?b%4?b%2?3:2:1:0));let n=0;drawn='';
 const next=()=>{if(n>=FN||F!==frames)return;const i=order[n++],m=picture(`film/${tall?'tall':'wide'}/${String(i).padStart(2,'0')}.webp`);ready(m).catch(()=>0).then(()=>{if(m.naturalWidth)F[i]=m;drawn='';fraf||=requestAnimationFrame(roll);next()})};for(let k=0;k<6;k++)next()}
/* decoded copies of the frames around the current one, so drawing never waits for a picture to be unpacked */
const warm=new Map();
function heat(c){for(const[i,b]of warm)if(Math.abs(i-c)>9){b.close?.();warm.delete(i)}
 for(let d=0;d<=7;d++)for(const i of d?[c+d,c-d]:[c]){const m=frames[i];if(!m||warm.has(i)||!window.createImageBitmap)continue;const F=frames;warm.set(i,{});createImageBitmap(m).then(b=>{if(F===frames&&warm.has(i))warm.set(i,b);else b.close()}).catch(()=>{})}}
const near=i=>{for(let d=0;d<FN;d++){if(frames[i-d])return i-d;if(frames[i+d])return i+d}return-1};
function roll(){fraf=0;const r=act.getBoundingClientRect(),H=innerHeight;if(r.bottom<-50)return;
 const lead=H*.35,goal=clamp((-r.top-lead)/(r.height-H-lead));fp=calm||Math.abs(goal-fp)>.25?goal:fp+(goal-fp)*.16;const still=Math.abs(goal-fp)<.0012;if(still)fp=goal;
 const at=SPAN.findIndex(([a,b])=>goal>=a&&goal<b);if(at!==fshot){fshot=at;shots.forEach((s,i)=>{s.classList.toggle('on',i===at);s.inert=i!==at})}
 act.style.setProperty('--p',goal);act.style.setProperty('--bars',(clamp(goal*9)*clamp((1-goal)*12)).toFixed(3));
 const W=fc.clientWidth,h=fc.clientHeight,q=Math.min(devicePixelRatio||1,1.5),w=Math.round(W*q),v=Math.round(h*q);if(fc.width!==w||fc.height!==v){fc.width=w;fc.height=v;drawn=''}
 const f=fp*(FN-1),a=near(still?Math.round(f):Math.floor(f)),b=still?a:near(Math.ceil(f)),mix=still||a===b?0:Math.round((f-Math.floor(f))*20)/20,id=a+'/'+b+'/'+mix;
 if(a>=0)heat(a);if(a>=0&&id!==drawn){drawn=id;fx.imageSmoothingQuality='high';const put=(i,o)=>{const m=warm.get(i)?.width?warm.get(i):frames[i],k=Math.max(w/m.width,v/m.height);fx.globalAlpha=o;fx.drawImage(m,(w-m.width*k)/2,(v-m.height*k)/2,m.width*k,m.height*k)};put(a,1);if(mix)put(b,mix);fx.globalAlpha=1}
 if(!still)fraf=requestAnimationFrame(roll)}
onScroll(()=>{reel();fraf||=requestAnimationFrame(roll)});

/* ---------- statement: the type is cut wider as it comes up the page ---------- */
const wide=$('wide');if(!calm)onScroll(()=>{const r=wide.getBoundingClientRect(),t=clamp((innerHeight*.98-r.top)/(innerHeight*.62));wide.style.fontStretch=(62+63*ease(t)).toFixed(1)+'%'});

/* ---------- shop by cloth ---------- */
const byCloth=c=>Object.keys(P).filter(k=>M_[k][0]===c);
const FACE={denim:'gallery_pants',rib:'corner_top',cord:'platform_pants',fleece:'dayoff_top',jersey:'gallery_top',wool:'corner_pants',nylon:'train_top',leather:'platform_shoes'};
$('clothList').innerHTML=Object.entries(CLOTHS).map(([c,n])=>{const k=FACE[c],z=byCloth(c).length;return`<li><a class="flag" href="shop.html?cloth=${c}" data-late="${attr(flag(c))}"><img src="${src(k)}" alt="" loading="lazy" width="1100" height="1000"><span><b>${n}</b>${z} ${z>1?'pieces':'piece'}</span></a></li>`}).join('');

waitFor($('clothList'));

/* dust in the light of the hall. It drifts on its own and lags behind the camera, so the room has depth */
if(!calm&&matchMedia('(min-width:901px)').matches){const c=$('dust'),x=c.getContext('2d'),dot=document.createElement('canvas');dot.width=dot.height=32;const d=dot.getContext('2d'),G=d.createRadialGradient(16,16,0,16,16,16);G.addColorStop(0,'#fff');G.addColorStop(.25,'#ffe9c8aa');G.addColorStop(1,'#ffe9c800');d.fillStyle=G;d.fillRect(0,0,32,32);
 const D=Array.from({length:46},()=>({x:Math.random(),y:Math.random(),z:.25+Math.random()**2,s:Math.random()*6.3}));let run=0,odd=false;
 const float=n=>{run=0;if(!act_on||document.hidden)return;run=requestAnimationFrame(float);if(!shut||(odd=!odd))return;/* soft specks: half size and every other frame is plenty */const W=c.clientWidth>>1,H=c.clientHeight>>1;if(c.width!==W||c.height!==H){c.width=W;c.height=H}x.clearRect(0,0,W,H);for(const p of D){const t=n/1000,px=mod(p.x+Math.sin(t*.11+p.s)*.03+t*.004*p.z-fp*p.z*.5,1),py=mod(p.y-t*.006*p.z+Math.cos(t*.17+p.s)*.02+fp*p.z*.3,1),r=1+p.z*3.5;x.globalAlpha=(.10+.30*(.5+.5*Math.sin(t*.5+p.s*3)))*(1-Math.abs(px-.5)*1.1)*(p.z>.8?.45:1);x.drawImage(dot,px*W-r,py*H-r,r*2,r*2)}};
 let act_on=false;const wake=()=>{if(act_on&&!run)run=requestAnimationFrame(float)};new IntersectionObserver(([e])=>{act_on=e.isIntersecting;wake()}).observe(act);document.addEventListener('visibilitychange',wake)}

/* arriving from another page with a look in the address */
const asked=LOOKS.findIndex(l=>l[0]===new URLSearchParams(location.search).get('look'));go(Math.max(0,asked),true);
