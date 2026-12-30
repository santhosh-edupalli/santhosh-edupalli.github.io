/* shop grid: filters live in the address, so any view can be linked or bookmarked */
const q=new URLSearchParams(location.search), f={type:KINDS[q.get('type')]?q.get('type'):'',cloth:CLOTHS[q.get('cloth')]?q.get('cloth'):'',sort:['up','down'].includes(q.get('sort'))?q.get('sort'):'',saved:q.get('saved')==='1'?'1':''};
const every=Object.keys(P), hit=(k,t=f.type,c=f.cloth)=>(!f.saved||saved.includes(k))&&(!t||kindOf(k)===t)&&(!c||M_[k][0]===c);
const heart='<svg viewBox="0 0 16 20" aria-hidden="true"><path d="M2 1.5h12v17l-6-4.6-6 4.6z"/></svg>';
$('fCloth').innerHTML=Object.entries(CLOTHS).map(([c,n],i)=>`<button data-c="${c}" aria-pressed="false"><i class="flag" style="${attr(flag(c,{small:true}))}"></i>${n}</button>`).join('');
const ORDER=['train_top','platform_pants','corner_top','gallery_shoes','studio_top','studio_pants','dayoff_top','gallery_pants','platform_top','train_shoes','corner_pants','gallery_top','dayoff_pants','platform_shoes','train_pants','studio_shoes','corner_shoes','dayoff_shoes'];
/* the worn view is a crop of the look's own set, centred on the piece */
const ZOOM={top:1.9,pants:1.6,shoes:3.4};
function worn(k){const l=lookOf(k)[0],t=kindOf(k),z=ZOOM[t],[x,y]=tallPoint(l,['top','pants','shoes'].indexOf(t)),W=z,H=z*16/9,at=(f,s,b)=>clamp((f*s-b/2)/(s-b))*100;return[setArt(l,true),z*100+'% auto',at((x/(9/16)+1)/2,W,1)+'% '+at((1-y)/2,H,1.25)+'%']}
const tile=k=>{const[n,p]=P[k],[c,,t]=M_[k];return`<li class="tile" ><a href="product.html?p=${k}"><span class="pic flag" style="${attr(pieceFlag(k))}"><img src="${src(k)}" alt="" width="1100" height="1000" loading="lazy"><i data-w="${k}"></i></span><b>${n}</b><span class="tp">${usd(p)}</span><span class="tc">${CLOTHS[c]}</span></a><button class="keep" data-keep="${k}" aria-pressed="${saved.includes(k)}" aria-label="Save ${n}">${heart}</button><div class="qs" role="group" aria-label="Add ${n} to bag">${sizesFor(k).map(s=>`<button data-k="${k}" data-s="${s}" aria-label="Add size ${s}">${s}</button>`).join('')}</div></li>`};
const lookTile=i=>{const[k,n]=LOOKS[i];return`<li class="tile lk" ><a href="index.html?look=${k}#looks"><span class="lpic"><img src="${setArt(k,true)}" alt="" width="900" height="1600" loading="lazy"></span><b>${n}</b><span class="tc">See the full look</span></a></li>`};
function render(){
 const ks=ORDER.filter(k=>hit(k));if(f.sort)ks.sort((a,b)=>(P[a][1]-P[b][1])*(f.sort==='up'?1:-1));
 let h=ks.map(tile);if(ks.length===18&&!f.sort&&!f.saved){h.splice(2,0,lookTile(1));h.splice(9,0,lookTile(4));h.splice(16,0,lookTile(5))}
 $('grid').innerHTML=h.join('');$('none').hidden=!!ks.length;$('noneP').textContent=f.saved&&!saved.length?'Nothing saved yet. Press the ribbon on any piece and it will wait here, in this browser.':f.saved?'None of your saved pieces match these filters.':'No pieces match both filters.';$('count').textContent=ks.length+(ks.length===1?' piece':' pieces');
 $('shopT').textContent=f.saved?'Saved':f.cloth&&f.type?`${KINDS[f.type]} in ${CLOTHS[f.cloth].toLowerCase()}`:f.cloth?CLOTHS[f.cloth]:f.type?KINDS[f.type]:'All pieces';document.title=$('shopT').textContent+', Ninefold';
 $('types').innerHTML=[['','All'],...Object.entries(KINDS)].map(([t,n])=>`<button data-t="${t}" aria-pressed="${t===f.type}">${n} <span>${every.filter(k=>hit(k,t)).length}</span></button>`).join('')+`<button data-saved aria-pressed="${!!f.saved}">Saved <span>${saved.length}</span></button>`;
 [...$('fCloth').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===f.cloth));$('fSort').value=f.sort;
}
function set_(o){Object.assign(f,o);const u=new URLSearchParams(Object.entries(f).filter(([,v])=>v)).toString();history.replaceState(null,'',u?'?'+u:location.pathname);
 render();if(!calm)$('grid').animate([{opacity:.2},{opacity:1}],{duration:260,easing:'ease-out'})}
$('types').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('saved'in b.dataset){set_({saved:f.saved?'':'1'});$('types').querySelector('[data-saved]').focus({preventScroll:true});return}set_({type:b.dataset.t});$('types').querySelector(`[data-t="${b.dataset.t}"]`).focus({preventScroll:true})};
$('fCloth').onclick=e=>{const b=e.target.closest('button');if(b)set_({cloth:b.dataset.c===f.cloth?'':b.dataset.c})};$('fSort').onchange=e=>set_({sort:e.target.value});$('reset').onclick=()=>set_({type:'',cloth:'',saved:''});
/* the worn view loads only when someone looks for it */
$('grid').addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const i=e.target.closest('.tile')?.querySelector('i[data-w]');if(i&&!i.style.backgroundImage){[i.style.backgroundImage,i.style.backgroundSize,i.style.backgroundPosition]=worn(i.dataset.w).map((v,n)=>n?v:`url(${v})`)}});
$('grid').addEventListener('click',e=>{const s=e.target.closest('.keep');if(s){s.setAttribute('aria-pressed',save(s.dataset.keep));if(f.saved){render();($('grid').querySelector('.keep')||$('reset')).focus({preventScroll:true})}else $('types').querySelector('[data-saved] span').textContent=saved.length;return}const b=e.target.closest('.qs button');if(b){add(b.dataset.k,b.dataset.s);toast(`${P[b.dataset.k][0]}, ${b.dataset.s}, added to bag`)}});
render();
