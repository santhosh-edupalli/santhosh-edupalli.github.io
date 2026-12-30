/* The page around the 3D: the top bar, the pressure ring, fracture edges, the scratch test and the closing tray. */
{
const SECTIONS=[['stones','Stones'],['test','Hardness'],['form','How they form'],['choose','Choosing']];
const bar=$('.bar-top'),sheet=$('#sheet'),hero=$('#top'),clamp1=x=>Math.min(1,Math.max(0,x));

/* ---- Navigation ---- */
const links=SECTIONS.map(([id,name])=>`<a href="#${id}">${name}</a>`).join('');
$('.links').innerHTML=links;$('#sheet nav').innerHTML=links;
/* The menu carries the three stones too, each as this visitor left it: shut, or open. */
const shelf=$('.shelf');shelf.innerHTML=STONES.map((s,i)=>`<button data-i="${i}" style="--k:${s.c}"><canvas width="400" height="300" aria-hidden="true"></canvas><b>${s.name}</b><span class="sr"></span></button>`).join('');
function stock(){[...shelf.children].forEach((b,i)=>{const seen=opened.has(i),from=$((seen?'#kept':'#shut')+i),x=b.firstChild.getContext('2d');b.classList.toggle('done',seen);b.lastChild.textContent=seen?', opened':', still shut';
 if(!from||!from.parentElement.classList.contains(seen?'real':'stood'))return;x.clearRect(0,0,400,300);seen?x.drawImage(from,100,0,760,570,0,0,400,300):x.drawImage(from,0,0,400,300);b.classList.add('drawn')})}
shelf.onclick=e=>{const b=e.target.closest('button');if(!b)return;sheet.close();const i=+b.dataset.i;visit(i,opened.has(i))};
document.addEventListener('vug:drawn',()=>{if(sheet.open)stock()});
$('#menu').onclick=()=>{sheet.showModal();stock();cue('menu')};
$('#sheet nav').onclick=e=>{if(e.target.closest('a'))sheet.close()};
/* What is behind the bar decides its colour. */
const grounds=[['#top',null],['#stones','#ffffff'],...STONES.map((s,i)=>[`.row:nth-child(${i+1})`,s.c]),['#test','shut'],['#form','flood'],['#choose','shut'],['#vug','dark']].map(([s,tone])=>({el:$(s),id:$(s).closest('section').id,tone}));
let lastY=scrollY,queued=false;
function survey(){
 queued=false;
 const mid=bar.offsetHeight/2,y=scrollY;let here=grounds[0];
 for(const g of grounds)if(g.el.getBoundingClientRect().top<=mid)here=g;
 const s=STONES[cur],lit=hero.classList.contains('lit')||hero.classList.contains('dim');
 const dark=here.tone==='dark';
 const ink=here.tone===null?(hero.classList.contains('dim')&&!hero.classList.contains('lit')?'#fff':lit?s.oi:''):here.tone==='flood'?s.oi:dark?'#fff':'';
 bar.classList.toggle('light',ink==='#fff'||ink==='#ffffff');
 bar.classList.toggle('off',here.tone!==null);
 bar.style.setProperty('--under',here.tone==='shut'?s.c:here.tone==='flood'?s.o:dark?'#060509':here.tone);
 /* Out of the way going down, back as soon as the visitor turns round. */
 if(Math.abs(y-lastY)>6){bar.classList.toggle('away',y>lastY&&y>90);lastY=y}
 first.style.translate=`0 ${(100*(1-clamp1(y/180))).toFixed(1)}%`; /* below the fold until the visitor starts down */
 for(const a of document.querySelectorAll('.links a')){
  const b=$(a.hash).getBoundingClientRect(),on=here.id===a.hash.slice(1);
  on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');
  if(on)a.style.setProperty('--done',clamp1((mid-b.top)/Math.max(1,b.height-innerHeight*.5)).toFixed(3));
 }
}
const look=()=>{if(!queued){queued=true;requestAnimationFrame(survey)}};
addEventListener('scroll',look,{passive:true});addEventListener('resize',look);
new MutationObserver(look).observe(hero,{attributes:true,attributeFilter:['class']});

/* ---- Pressure ring ---- */
const ring=$('.ring'),word=ring.querySelector('span'),stage=$('#stage');
if(matchMedia('(hover:hover)').matches){
 const label=()=>{word.textContent=latched?'Drag':'Hold';ring.classList.toggle('press',holding)};
 stage.addEventListener('pointermove',e=>{ring.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;ring.classList.add('on');label()});
 stage.addEventListener('pointerleave',()=>ring.classList.remove('on'));addEventListener('scroll',()=>ring.classList.remove('on'),{passive:true});addEventListener('pointerup',()=>setTimeout(label));
 for(const n of['open','close','pick'])document.addEventListener('vug:'+n,()=>{ring.style.setProperty('--p',0);label()});
 document.addEventListener('vug:strain',e=>{ring.style.setProperty('--p',e.detail.p>=.36&&e.detail.p>e.detail.was?0:clamp1(e.detail.p/.36).toFixed(3));label()});
}

/* ---- Buttons lean a little toward the mouse ---- */
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)for(const b of document.querySelectorAll('#hold,#zoom,.row button,#sound')){
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${((e.clientX-r.left-r.width/2)*.08).toFixed(1)}px ${((e.clientY-r.top-r.height/2)*.18).toFixed(1)}px`});
 b.addEventListener('pointerleave',()=>b.style.translate='');
}

/* ---- Fracture edges ----
   One jagged line, repeated a little lower each time in the colours of agate, then filled with the ground it belongs to. */
function crack(seed){let n=seed;const rnd=()=>(n=(n*16807)%2147483647)/2147483647,pts=[];let x=0,y=.5;
 while(x<1000){pts.push([x,y]);x+=8+rnd()*46;y=Math.min(.92,Math.max(.08,y+(rnd()-.5)*.62))}
 pts.push([1000,y]);return pts}
const edges=[];
function edge(section,up,seed,fill){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 1000 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');svg.setAttribute('class','crack '+(up?'up':'down'));
 const pts=crack(seed),wave=k=>pts.map(([x,y],i)=>{const d=k*(5.5+3*Math.sin(i*1.7+seed));return[x,up?y*62+d:100-(y*62+d)]});
 const area=k=>'M'+wave(k).map(q=>q.map(v=>v.toFixed(1)).join()).join('L')+(up?'L1000,101L0,101Z':'L1000,-1L0,-1Z');
 svg.innerHTML=[0,1,2,3,4].map(k=>`<path d="${area(k)}"/>`).join('');section.prepend(svg);edges.push({svg,fill});
}
const paint=()=>{const b=STONES[cur].bands;for(const{svg,fill}of edges)[...svg.children].forEach((q,k)=>q.style.fill=k===4?fill:b[k])};
edge($('#stones'),true,4111,'#fff');const first=edges[0].svg;edge($('#test'),true,977,'var(--c)');edge($('#form'),false,2503,'var(--c)');edge($('#choose'),true,7331,'var(--c)');edge($('#vug'),true,5179,'#000');
document.addEventListener('vug:pick',()=>{paint();$('meta[name=theme-color]').content=STONES[cur].c});paint();

/* ---- Scratch test ---- */
const TOOLS=[['A fingernail',2.5],['A copper coin',3.5],['A steel knife',5.5],['Sandpaper',9]],hard=$('#hard'),scale=$('.scale');
$('.tools').innerHTML=TOOLS.map(([n,v])=>`<button data-v="${v}">${n}</button>`).join('');
$('.ticks').innerHTML=Array.from({length:11},(_,i)=>`<span>${i}</span>`).join('');
/* A seeded walk down the slab gives its broken end: long facets with the odd small chip. */
const dice=seed=>{let n=seed;return()=>(n=(n*16807)%2147483647)/2147483647};
function snap(seed){const r=dice(seed),out=[];let y=0,x=1;while(y<100){out.push([x,y]);const chip=r()<.3;y+=chip?2+r()*3:7+r()*13;x=Math.min(2.4,Math.max(.1,x+(r()-.5)*(chip?1:2.6)))}out.push([x,100]);return out}
/* The crystal stops short of two rims of agate, all cut from the same line. */
const broken=(seed,back)=>'polygon(0 0,'+snap(seed).map(([x,y],i)=>`calc(100% - ${(x+back*(1+.45*Math.sin(i*2.1+seed))).toFixed(2)}rem) ${y.toFixed(1)}%`).join()+',0 100%)';
/* A scratch wanders and chatters; two hairlines run beside the deep one. */
function groove(seed,mid,rough){const r=dice(seed);let d='M0,'+mid;for(let x=1.5;x<=102;x+=1.5)d+=`L${x},${(mid+Math.sin(x*.05+seed)*5+(r()-.5)*rough).toFixed(1)}`;return d}
$('.lanes').innerHTML=STONES.map((s,i)=>`<div class="lane" style="--m:${s.mohs/10};--k:${s.c};--b0:${s.bands[0]};--b1:${s.bands[1]};--b2:${s.bands[2]};--b3:${s.bands[3]}"><div class="about"><h3>${s.name}</h3><p>${s.dense} times as heavy as water. ${s.keep}</p><b><span class="sr">Hardness </span>${s.range||s.mohs}</b></div><div class="track">
 <i class="rim" style="background:${s.bands[3]};clip-path:${broken(31+i*17,0)}"></i><i class="rim" style="background:${s.bands[2]};clip-path:${broken(31+i*17,.34)}"></i>
 <div class="fill" style="clip-path:${broken(31+i*17,.8)}"><canvas id="slab${i}" aria-hidden="true"></canvas><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${[[0,0],[0,2],[13,1],[-9,1]].map(([o,w])=>`<path class="g${w}" d="${groove(77+i*9+o*(w===1),50+i*3-3+o+(w===2?2.2:0),w===1?2:4.5)}"/>`).join('')}</svg></div></div></div>`).join('');
/* A lamp follows the pointer across the slabs. */
const fills=[...document.querySelectorAll('.track .fill')];
scale.addEventListener('pointermove',e=>{for(const f of fills){const r=f.getBoundingClientRect();f.style.setProperty('--lx',(e.clientX-r.left).toFixed(0)+'px');f.style.setProperty('--ly',(e.clientY-r.top).toFixed(0)+'px')}},{passive:true});
let cuts=-1;
const list=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+' and '+a.at(-1);
function scratch(){
 const v=+hard.value,tool=TOOLS.find(t=>t[1]===v),name=tool?tool[0]:'Something this hard',hit=STONES.filter(s=>s.mohs<v).map(s=>s.name.toLowerCase());
 scale.style.setProperty('--v',v/10);
 document.querySelectorAll('.lane').forEach((l,i)=>l.classList.toggle('cut',STONES[i].mohs<v));
 document.querySelectorAll('.tools button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===v));
 if(cuts>=0&&hit.length>cuts)cue('scratch',{n:hit.length});cuts=hit.length;
 const say=!hit.length?`${name} won’t mark any of them.`:hit.length===3?`${name} scratches all three.`:`${name} scratches the ${list(hit)}. The others don’t notice.`;
 $('.verdict').textContent=say;hard.setAttribute('aria-valuetext',`${v}. ${say}`);
}
hard.addEventListener('input',scratch);
$('.tools').onclick=e=>{const b=e.target.closest('button');if(b){hard.value=b.dataset.v;scratch()}};
scratch();

/* ---- The four tests: only offered once there is a 3D stone to do them to ---- */
const TESTS=[['Weigh it','Light for its size, so there is a hollow inside.'],['Shake it','A faint rattle. A crystal has come loose.'],['Turn it','Lumpy all the way round. A good sign.'],['Squeeze it','Even pressure all round, so it parts cleanly.']],hint=$('.hint');
hint.textContent=calm.matches?'Pick a test to try on this stone.':'Move across the stone to see inside.';
document.addEventListener('vug:ready',()=>{
 document.querySelectorAll('#choose dl>div').forEach((d,i)=>{const dd=document.createElement('dd');dd.className='do';dd.innerHTML=`<button><span>${TESTS[i][0]}</span></button>`;d.append(dd);
  dd.firstChild.onclick=()=>{rested();if(!calm.matches)d.classList.add('on');const mute=i===1&&$('#sound').getAttribute('aria-pressed')!=='true'&&!$('#sound').hidden;
   hint.textContent=TESTS[i][1]+(mute?' Turn the sound on to hear it.':'');if(mute)$('.bar-top').classList.remove('away');cue('try',{i})}});
});
const rested=()=>document.querySelectorAll('#choose .on').forEach(d=>d.classList.remove('on'));
document.addEventListener('vug:tried',rested);

/* ---- The tray at the end remembers what this visitor has opened ---- */
$('.tray').innerHTML=STONES.map((s,i)=>`<button data-i="${i}" style="--k:${s.c};--f:${s.o};--fi:${s.oi}"><canvas class="shut" id="shut${i}" aria-hidden="true"></canvas><canvas class="kept" id="kept${i}" aria-hidden="true"></canvas><b>${s.name}</b><span></span></button>`).join('');
const tray=()=>document.querySelectorAll('.tray button').forEach((b,i)=>{const d=opened.has(i);b.classList.toggle('done',d);b.lastElementChild.textContent=d?'You opened this one. See it again':'Still shut. Hold it open'});
$('.tray').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;visit(i,opened.has(i))};
document.addEventListener('vug:open',e=>{opened.add(e.detail.i);tray();navigator.vibrate?.(calm.matches?0:[18,40,60])});
tray();survey();
}
