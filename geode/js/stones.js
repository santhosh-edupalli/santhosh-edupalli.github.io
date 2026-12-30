/* The three stones, and the state every part of the page shares. */
const $=s=>document.querySelector(s), root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
/* c: closed ground, o: flood, oi: text on flood. Crystal: n main points (small ones are added), reach = how far the flight inside travels, len/wid ranges, sides, tint = its glow, soak = colour light takes on for each step travelled inside, bend = refractive index for red, yellow and violet light (measured values for the mineral), natural = colour zoning, veils, growth lines, cloudy base. */
const STONES=[
 {name:'Amethyst',place:'Artigas, Uruguay',c:'#e9b71c',o:'#3b1370',deep:'#17042f',oi:'#ffffff',seed:3,rock:['#2b2624','#75655a'],stain:'#6e3a1c',skin:[1,.15,1,.8],bands:['#d8d2dc','#8f7fae','#efeaf2','#6b4b9c'],base:'#d9c4ff',tip:'#6a1fd0',tint:'#bd7ce2',soak:'#cd8bd9',bend:[1.542,1.544,1.554],dens:2.5,gain:2.1,natural:[1,.5,1,.2],sides:6,flat:1,shoulder:.66,n:520,len:[.13,.4],wid:[.04,.115],
  open:'Amethyst is quartz, coloured by traces of iron and natural radiation.',
  about:'Quartz that formed in old basalt lava. Traces of iron and natural radiation turned it violet. It is hard, 7 on the Mohs scale, but strong sunlight can fade it over time.'},
 {name:'Celestine',reach:.5,bold:2,place:'Sakoany, Madagascar',c:'#f08a78',o:'#0b558f',deep:'#04233f',oi:'#ffffff',seed:11,rock:['#6a5b46','#c0ab88'],stain:'#a8672f',skin:[.25,.45,.75,1],bands:['#e3ddd0','#8fb4c9','#f2efe6','#5f93b3'],base:'#eaf7ff',tip:'#4fa8e0',tint:'#8ccaf0',soak:'#a3cfe6',bend:[1.619,1.624,1.633],dens:3.2,gain:1.4,natural:[.35,.5,.22,.12],sides:4,flat:.55,shoulder:.74,n:340,len:[.17,.42],wid:[.06,.15],
  open:'Celestine is strontium sulphate, and soft enough to scratch with a coin.',
  about:'Strontium sulphate, in chunky sky-blue blocks. It is heavy for its size but soft, around 3 on the Mohs scale, so dust it with a dry brush and keep it away from harder stones.'},
 {name:'Quartz',place:'Keokuk, Iowa',c:'#5f95cf',o:'#ffffff',deep:'#c3cdd8',oi:'#1d1812',seed:23,rock:['#54483a','#b19b78'],stain:'#94602f',skin:[.1,1.25,.3,.35],bands:['#e9dcc2','#b39b78','#f3ecdf','#98a2ab'],base:'#ffffff',tip:'#aebfca',tint:'#dfe8ee',soak:'#e6eaec',bend:[1.542,1.544,1.554],dens:3,gain:1.05,natural:[.2,.75,1,.4],sides:6,flat:1,shoulder:.7,n:760,len:[.1,.32],wid:[.028,.075],
  open:'Clear quartz, from beds about 340 million years old.',
  about:'Clear, tightly packed points from sedimentary beds about 340 million years old. The geode is the state rock of Iowa. At 7 on the Mohs scale, it is the easiest of the three to live with.'}];
/* bold: extra light on its set, for a stone that swallows it. em: width of the name in its own type size. mohs: hardness out of 10. dense: weight against the same volume of water. */
Object.assign(STONES[0],{em:6,mohs:7,dense:'2.65',keep:'Keep it out of strong sun.'});
Object.assign(STONES[1],{em:5.85,mohs:3.25,range:'3 to 3.5',dense:'3.97',keep:'Dust it with a dry brush.'});
Object.assign(STONES[2],{em:4.7,mohs:7,dense:'2.65',keep:'Happy almost anywhere.'});
let cur=0;
const opened=new Set(); /* stones this visitor has broken open */
/* What the scene tells the rest of the page. page.js and sound.js listen; the scene never needs to know who does. */
const cue=(type,detail={})=>document.dispatchEvent(new CustomEvent('vug:'+type,{detail}));

$('.pick').innerHTML=STONES.map((s,i)=>`<button id="pick${i}" aria-pressed="${!i}">${s.name}</button>`).join('');
$('.rows').innerHTML=STONES.map((s,i)=>`<div class="row" style="--k:${s.c}"><div class="set"><canvas id="shot${i}" width="800" height="800" role="img" aria-label="Half of an opened ${s.name.toLowerCase()} geode"></canvas><div class="words"><h3>${s.name}</h3><small><span>From </span>${s.place}</small><p>${s.about}</p><button id="show${i}">Hold the ${s.name.toLowerCase()}</button></div></div></div>`).join('');

let rebuild=()=>{}, near=false, p=0, holding=false, latched=false, auto=0, justOpened=false;
function words(){
 const s=STONES[cur],wall=$('.poster');
 if(wall.dataset.name!==s.name){wall.dataset.name=s.name;wall.innerHTML=[...s.name].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('');wall.style.setProperty('--em',s.em)}
 $('#title').innerHTML=latched?`<span class="sr">${s.name}. </span>From ${s.place}`:'It looks like a rock.';
 $('#line').textContent=latched?s.open+' Drag to turn it.':'Press and hold until it gives. Nobody has seen the inside of this one.';
 $('#hold span').textContent=latched?'Close it up':'Hold to open';
 $('#zoom').hidden=!latched;$('#zoom').textContent=near?'Step back':'Look closer';
}
let swap=()=>false;
/* Bring a stone up to the light at the top of the page. */
let again=-1; /* a stone to open by itself once it has arrived */
function visit(i,open){if(!(open&&i===cur))choose(i);again=open&&!(i===cur&&latched)?i:-1;$('#top').scrollIntoView();$('#hold').focus({preventScroll:true})}
const press=i=>STONES.forEach((_,j)=>$('#pick'+j).setAttribute('aria-pressed',j===i));
/* Pick a stone. The 3D scene may first play the old one out; it then calls place(). */
function choose(i){press(i);if(!swap(i))place(i)}
function place(i){
 root.style.setProperty('--was',latched?STONES[cur].o:STONES[cur].c);
 cur=i;const s=STONES[i];p=0;near=false;latched=false;holding=false;auto=0;
 for(const k of['c','o','oi'])root.style.setProperty('--'+k,s[k]);root.style.setProperty('--glow',s.o==='#ffffff'?'#ffffff':s.tint);root.style.setProperty('--wall',s.o==='#ffffff'?s.c:s.tint);root.style.setProperty('--deep',s.deep);root.style.setProperty('--bar',s.o==='#ffffff'?'#3f6fa6':s.o);
 press(i);words();rebuild();cue('pick',{i});
}
STONES.forEach((_,i)=>{
 $('#pick'+i).onclick=()=>{again=-1;choose(i)};
 $('#show'+i).onclick=()=>visit(i);
});
