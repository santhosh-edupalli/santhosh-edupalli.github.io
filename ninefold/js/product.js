const pk_=new URLSearchParams(location.search).get('p'), pkey=Object.hasOwn(P,pk_)?pk_:'train_top';
if(pk_&&pk_!==pkey)location.replace('404.html?piece');
const [pn,pp,pdsc,pfab,pfit]=P[pkey], [pc_,psw,ptint]=M_[pkey], [lk,ln]=lookOf(pkey);
document.title=pn+', Ninefold';document.querySelector('meta[name=description]').content=pdsc;
$('pstage').style.cssText=pieceFlag(pkey,{s:3,t:.24});$('pImg').src=src(pkey);$('pImg').alt=pn;$('pName').textContent=pn;$('pPrice').textContent=usd(pp);$('pDesc').textContent=pdsc;
$('pBack').href='shop.html?type='+kindOf(pkey);$('pBack').textContent='All '+KINDS[kindOf(pkey)].toLowerCase();
$('pSl').textContent=kindOf(pkey)==='shoes'?'Shoe size (EU)':'Size';let chosen='';
$('pSizes').innerHTML=sizesFor(pkey).map(s=>`<button data-s="${s}" aria-pressed="false">${s}</button>`).join('');
function choose(s){chosen=s;[...$('pSizes').children].forEach(b=>{b.classList.toggle('on',b.dataset.s===s);b.setAttribute('aria-pressed',b.dataset.s===s)});$('pAdd').disabled=false;$('pAdd').textContent='Add to bag';$('pStick').querySelector('button').textContent='Add '+s+' to bag'}
$('pSizes').onclick=e=>{const s=e.target.dataset.s;if(s)choose(s)};
$('pAdd').onclick=()=>{add(pkey,chosen);$('bag').showModal()};
/* a size worked out in the size guide is chosen already, and the page says why */
if(sizesFor(pkey).includes(mySize[kindOf(pkey)])){choose(mySize[kindOf(pkey)]);$('pFit').hidden=false;$('pFit').textContent=`${chosen} is the size you worked out from your measurements.`}
const kept=()=>{const on=saved.includes(pkey);$('pSave').setAttribute('aria-pressed',on);$('pSave').textContent=on?'Saved':'Save'};kept();$('pSave').onclick=()=>{save(pkey);kept()};
/* once the button has scrolled away on a phone, a small one stays at the foot of the screen */
$('pStick').querySelector('b').textContent=pn;$('pStick').querySelector('em').textContent=usd(pp);
new IntersectionObserver(([e])=>{$('pStick').hidden=e.isIntersecting||e.boundingClientRect.top>0}).observe($('pAdd'));
$('pStick').querySelector('button').onclick=()=>{if(chosen)return $('pAdd').onclick();$('pSizes').scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});$('pSizes').firstElementChild.focus({preventScroll:true})};
$('pFolds').innerHTML=[['Fabric and fit',`${pfab}. ${pfit}.`],['Care',symbols(pc_)+CARE[pc_]],['Delivery and returns',`Free over ${usd(FREE)}, otherwise ${usd(SHIP)}. Arrives in 3 to 5 days. 30 days to send it back, unworn, with the tags on.`]].map(([t,b],i)=>`<details${i?'':' open'}><summary>${t}</summary><p>${b}</p></details>`).join('');

/* on the body: the look in its own set, all the way round */
let body_=null;
function told(){const i=body_.frame();$('pBody').setAttribute('aria-valuenow',i+1);$('pBody').setAttribute('aria-valuetext',i*15+' degrees')}
function view(mode){const body=mode==='body',near=mode==='close';$('tPiece').setAttribute('aria-pressed',mode==='piece');$('tClose').setAttribute('aria-pressed',near);closer(near);$('tBody').setAttribute('aria-pressed',body);$('pBody').hidden=!body;$('pHint').hidden=mode==='piece';$('pHint').textContent=near?'Move to look around':'Drag to turn';$('pstage').classList.toggle('body',body);
 if(body&&!body_){body_=new SetStage($('pTurn'),{still:calm});body_.show(lk,true);turnable($('pBody'),()=>body_);$('pBody').setAttribute('aria-label',`Turn the figure wearing the ${ln} look`)}}
$('tPiece').onclick=()=>view('piece');$('tBody').onclick=()=>view('body');$('tClose').onclick=()=>view($('tClose').getAttribute('aria-pressed')==='true'?'piece':'close');

/* up close: a sharper picture, moved by the pointer, a finger or the arrow keys */
let nearBy=[.5,.38],big=null,drag=null;const im=$('pImg'),stageP=$('pstage');
function aim(x,y){nearBy=[clamp(x),clamp(y)];im.style.transformOrigin=nearBy.map(v=>(v*100).toFixed(2)+'%').join(' ')}
function closer(on){stageP.classList.toggle('near',on);if(!on)return;aim(...nearBy);if(!big){big=new Image;big.src=`img/zoom/${pkey}.webp`;big.decode().then(()=>im.src=big.src).catch(()=>big=null)}}
const nearOn=()=>stageP.classList.contains('near');
stageP.addEventListener('pointermove',e=>{if(!nearOn())return;const r=stageP.getBoundingClientRect();if(e.pointerType==='mouse')aim((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);else if(drag)aim(drag.a-(e.clientX-drag.x)/r.width*.8,drag.b-(e.clientY-drag.y)/r.height*.8)});
stageP.addEventListener('pointerdown',e=>{if(nearOn()&&e.pointerType!=='mouse'&&!e.target.closest('button'))drag={x:e.clientX,y:e.clientY,a:nearBy[0],b:nearBy[1]}});for(const x of['pointerup','pointercancel'])addEventListener(x,()=>drag=null);
im.onclick=e=>{const r=stageP.getBoundingClientRect(),go=!nearOn();if(go)nearBy=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];view(go?'close':'piece')};
$('tClose').onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d&&nearOn()){e.preventDefault();aim(nearBy[0]+d[0]*.1,nearBy[1]+d[1]*.1)}else if(e.key==='Escape')view('piece')};
$('pBody').addEventListener('pointerdown',()=>$('pHint').hidden=true);
$('pBody').onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();body_.face(Math.round(body_.fr)+d);told()}};

if(psw){$('pCloth').hidden=false;$('pcName').textContent=pfab;hangCloth($('pc'),$('pCloth'),{fabric:psw,folds:7,mood:1})}

/* the rest of the look */
$('wFig').src=`sets/close_${lk}.webp`;$('wFig').alt=`Figure wearing the ${ln} look`;$('withP').textContent=`It is part of the ${ln} look. Take all three and it is 10% less.`;$('withA').href=`index.html?look=${lk}#looks`;
$('withL').innerHTML=['top','pants','shoes'].map(t=>lk+'_'+t).filter(k=>k!==pkey).map(k=>`<li class="tile" ><a href="product.html?p=${k}"><span class="pic flag" style="${attr(pieceFlag(k))}"><img src="${src(k)}" alt="" loading="lazy" width="1100" height="1000"></span><b>${P[k][0]}</b><span class="tp">${usd(P[k][1])}</span></a></li>`).join('');
