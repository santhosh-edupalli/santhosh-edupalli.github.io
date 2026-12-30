/* ---------- search: pieces, looks, cloths and help, from data.js. Opens with the button or the / key ---------- */
{
const TOPICS=[['Size guide','help.html#sizes','size sizes measure measurement chest waist hip inches cm fit'],['Find my size','help.html#fit','size finder calculator what size am i'],['Delivery','help.html#delivery','shipping ship cost price free days arrive post'],['Returns','help.html#returns','refund exchange swap send back 30 days'],['Care','help.html#care','wash washing clean dry iron laundry'],['About','about.html','about how we make it company cloth weight'],['Saved pieces','shop.html?saved=1','saved favourites wishlist']];
/* other words people use for the same thing */
const ALSO={denim:'jeans denim',rib:'jumper sweater knitwear pullover',cord:'corduroys cords',fleece:'sweat jersey',jersey:'t-shirt tshirt cotton',wool:'trousers smart suit flannel',nylon:'puffer coat jacket down winter warm',leather:'trainers sneakers lace-up'};
const KIND={top:'top',pants:'trousers pants bottoms',shoes:'shoes footwear'};
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const index=[
 ...Object.keys(P).map(k=>({t:P[k][0],s:usd(P[k][1])+', '+CLOTHS[M_[k][0]].toLowerCase(),u:'product.html?p='+k,g:'Pieces',k,x:[P[k][2],P[k][3],P[k][4],CLOTHS[M_[k][0]],ALSO[M_[k][0]],KIND[kindOf(k)],lookOf(k)[1]].join(' ')})),
 ...LOOKS.map(([k,n])=>({t:n,s:'Full look',u:`index.html?look=${k}#looks`,g:'Looks',l:k,x:'look outfit '+['top','pants','shoes'].map(p=>P[k+'_'+p][0]).join(' ')})),
 ...Object.entries(CLOTHS).map(([c,n])=>({t:n,s:'Cloth',u:'shop.html?cloth='+c,g:'Cloths',c,x:'cloth fabric '+ALSO[c]})),
 ...TOPICS.map(([t,u,x])=>({t,s:'Page',u,g:'Help',x}))
].map(e=>({...e,a:fold(e.t),b:fold(e.x)}));
/* every word must match the start of a word; a match in the name counts for more */
function look_up(q){const w=fold(q).split(' ').filter(Boolean);if(!w.length)return[];
 return index.map(e=>{let n=0;for(const x of w){const i=(' '+e.a).indexOf(' '+x);if(i>=0)n+=i?6:9;else if((' '+e.b).includes(' '+x))n+=2;else return null}return{e,n}}).filter(Boolean).sort((a,b)=>b.n-a.n).slice(0,9).map(r=>r.e)}
const d=document.createElement('dialog');d.id='find';d.className='find';d.setAttribute('aria-label','Search');
d.innerHTML=`<form role="search"><label class="vh" for="findQ">Search the shop</label><input id="findQ" type="search" placeholder="Search" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" enterkeyhint="search"><button type="button" class="link" id="findClose">Close</button></form><p id="findN" class="fcount" role="status"></p><ul id="findL" class="flist"></ul>`;
document.body.append(d);
const q=$('findQ'),list=$('findL');
const art=e=>e.k?`<img class="flag" style="${attr(pieceFlag(e.k))}" src="${src(e.k)}" alt="" width="110" height="100">`:e.l?`<img src="sets/tall_${e.l}.webp" alt="" width="110" height="100">`:e.c?`<i class="flag" style="${attr(flag(e.c,{small:true}))}"></i>`:'<i class="fpage"></i>';
const START=['train_top','corner_top','gallery_pants'];
function results(){const v=q.value.trim(),r=v?look_up(v):START.map(k=>index.find(e=>e.k===k)).concat(index.find(e=>e.u.endsWith('#fit')));
 $('findN').textContent=!v?'Try a piece, a cloth, or a question such as “returns”.':r.length?`${r.length===9?'Best 9 results':r.length===1?'1 result':r.length+' results'}`:`Nothing matches “${v}”. Try a cloth such as denim, or a type such as shoes.`;
 list.innerHTML=(r.length?r:index.filter(e=>e.c).slice(0,4)).map(e=>`<li><a href="${e.u}">${art(e)}<b>${e.t}</b><span>${e.s}</span></a></li>`).join('')}
q.oninput=results;
d.querySelector('form').onsubmit=e=>{e.preventDefault();if(q.value.trim()&&look_up(q.value).length)list.querySelector('a').click()};
d.onkeydown=e=>{const a=[...list.querySelectorAll('a')],i=a.indexOf(document.activeElement);if(e.key==='ArrowDown'){e.preventDefault();a[Math.min(i+1,a.length-1)]?.focus()}else if(e.key==='ArrowUp'&&i>=0){e.preventDefault();i?a[i-1].focus():q.focus()}};
d.onclick=e=>{if(e.target===d||e.target.closest('a'))d.close()};$('findClose').onclick=()=>d.close();
const open=()=>{if(document.querySelector('dialog[open]'))return;q.value='';results();d.showModal();q.focus()};
document.querySelectorAll('[data-find]').forEach(b=>b.onclick=()=>{$('menu').close();open()});
addEventListener('keydown',e=>{if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();open()}});
}
