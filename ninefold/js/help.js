/* body measurements in cm: size, chest, waist, hip, inside leg */
const BODY=[['XS','84 to 90','68 to 74','86 to 92',79],['S','90 to 96','74 to 80','92 to 98',80],['M','96 to 102','80 to 86','98 to 104',81],['L','102 to 109','86 to 93','104 to 111',82],['XL','109 to 117','93 to 101','111 to 118',83]];
const FOOT=[[39,24.5],[40,25],[41,26],[42,26.5],[43,27.5],[44,28],[45,29],[46,29.5]];
const conv=(v,u)=>u==='cm'?String(v):String(v).replace(/[\d.]+/g,n=>(Math.round(n/2.54*2)/2).toString());
function tables(u){const row=(r,h)=>`<tr>${r.map((c,i)=>i&&!h?`<td>${c}</td>`:`<th scope="${h?'col':'row'}">${c}</th>`).join('')}</tr>`;
 $('tC').innerHTML=`<thead>${row(['Size','Chest','Waist','Hip','Inside leg'],1)}</thead><tbody>${BODY.map(r=>row([r[0],...r.slice(1).map(v=>conv(v,u))])).join('')}</tbody>`;
 $('tS').innerHTML=`<thead>${row(['EU size',...FOOT.map(f=>f[0])],1)}</thead><tbody>${row(['Foot length',...FOOT.map(f=>u==='cm'?f[1]:(f[1]/2.54).toFixed(1))])}</tbody>`;
 document.querySelectorAll('[data-u]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.u===u));setUnit(u)}
/* ---------- find my size: from the same two tables ---------- */
let unit='cm';const LIM={chest:[60,160],waist:[45,150],hip:[60,165],foot:[20,34]},NAME={chest:'Chest',waist:'Waist',hip:'Hip',foot:'Foot length'},FIELDS=[...$('fitF').querySelectorAll('input')];
function setUnit(u){document.querySelectorAll('[data-unit]').forEach(e=>e.textContent=u==='cm'?'cm':'inches');if(u!==unit){for(const i of FIELDS){const v=parseFloat(i.value.replace(',','.'));if(v)i.value=u==='in'?(v/2.54).toFixed(1):Math.round(v*2.54*2)/2}unit=u;$('fitOut').textContent=''}}
const top_=r=>parseFloat(r.split(' to ')[1]),low_=r=>parseFloat(r);
/* the smallest size whose range reaches the measurement; -1 below the range, 5 above it */
const rank=(v,col)=>v<low_(BODY[0][col])-4?-1:(i=>i<0?5:i)(BODY.findIndex(r=>v<=top_(r[col])));
function check(i){const e=$(i.id+'e'),raw=i.value.trim().replace(',','.'),[a,b]=LIM[i.name].map(n=>unit==='cm'?n:Math.round(n/2.54));let msg='',v=null;
 if(raw){v=Number(raw);if(!Number.isFinite(v))msg='Use a number, such as '+(unit==='cm'?{chest:98,waist:82,hip:100,foot:27}[i.name]:{chest:39,waist:32,hip:39,foot:10.5}[i.name])+'.';else if(v<a||v>b)msg=`${NAME[i.name]} should be between ${a} and ${b} ${unit==='cm'?'cm':'inches'}.`}
 e.textContent=msg;i.setAttribute('aria-invalid',!!msg);return msg?NaN:v===null?null:unit==='cm'?v:v*2.54}
FIELDS.forEach(i=>i.onblur=()=>i.value.trim()&&check(i));FIELDS.forEach(i=>i.oninput=()=>{if(i.getAttribute('aria-invalid')==='true')check(i)});
$('fitF').onsubmit=e=>{e.preventDefault();const m={};for(const i of FIELDS)m[i.name]=check(i);const bad=FIELDS.find(i=>Number.isNaN(m[i.name])),out=$('fitOut');
 if(bad){out.textContent='';bad.focus();return}if(FIELDS.every(i=>m[i.name]===null)){out.innerHTML='<p>Fill in at least one measurement first.</p>';FIELDS[0].focus();return}
 const got={},rows=[],say=(n,k,r)=>{const ok=r>=0&&r<5;if(ok)got[k]=BODY[r][0];rows.push([n,ok?BODY[r][0]:r<0?'Below XS':'Above XL',k,ok])};
 if(m.chest!==null)say('Tops','top',rank(m.chest,1));
 const legs=[m.waist!==null?rank(m.waist,2):null,m.hip!==null?rank(m.hip,3):null].filter(x=>x!==null);if(legs.length)say('Trousers','pants',Math.max(...legs));
 if(m.foot!==null){const f=FOOT.find(x=>m.foot<=x[1]+.2),ok=f&&m.foot>=FOOT[0][1]-1;if(ok)got.shoes=String(f[0]);rows.push(['Shoes',ok?f[0]:f?'Below 39':'Above 46','shoes',ok])}
 out.innerHTML=`<div class="fitrows">${rows.map(([n,s,k,ok])=>`<div class="${ok?'':'none'}"><span>${n}</span><b>${s}</b>${ok?`<a class="link" href="shop.html?type=${k}">Shop ${n.toLowerCase()}</a>`:'<span>We do not make this size.</span>'}</div>`).join('')}</div>${Object.keys(got).length?'<p>We will choose these for you on each product page. They are kept in this browser only. <button class="link" id="fitClear">Forget them</button></p>':''}`;
 mySize={...mySize,...got};try{localStorage.setItem('ninefold-size',JSON.stringify(mySize))}catch{}
 if($('fitClear'))$('fitClear').onclick=()=>{mySize={};try{localStorage.removeItem('ninefold-size')}catch{}out.innerHTML='<p>Forgotten.</p>'}};
/* the tapes, drawn over the figure. x and y are where the body is in the picture, worked out from the camera that took it */
$('tapes').innerHTML=[['Chest',375,309,79],['Waist',375,419,58],['Hip',375,510,76]].map(([t,x,y,r])=>`<path class="tape" d="M${x-r} ${y-4}q${r} 26 ${2*r} 0"/><path class="lead" d="M${x+r+4} ${y}H560"/><text x="570" y="${y+8}">${t}</text>`).join('')+'<path class="tape" d="M375 552V908"/><path class="lead" d="M379 740H560"/><text x="570" y="748">Inside leg</text>';
document.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>tables(b.dataset.u));tables('cm');
$('careL').innerHTML=Object.entries(CARE).map(([c,t],i)=>`<article><div class="flag" style="${attr(flag(c))}">${symbols(c)}</div><h3>${CLOTHS[c]}</h3><p>${t}</p></article>`).join('');
$('days').innerHTML=[1,2,3,4,5].map(d=>`<i class="${d>2?'in':''}">${d}</i>`).join('');$('month').innerHTML=Array.from({length:30},(_,i)=>`<i>${i+1}</i>`).join('');
if(location.hash)document.querySelector(location.hash)?.scrollIntoView({behavior:'auto'});
