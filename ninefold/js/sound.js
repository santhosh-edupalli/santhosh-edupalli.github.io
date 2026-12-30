/* ---------- sound: off until asked for. Nothing is downloaded, the cloth is made from filtered noise ---------- */
{
let ctx=null,out,rustle,band,on=false,speed=0,lastY=scrollY,lastT=0,px=0,py=0;
const buttons=document.querySelectorAll('[data-sound]');
function build(){ctx=new(window.AudioContext||window.webkitAudioContext)();out=ctx.createGain();out.gain.value=0;out.connect(ctx.destination);
 const n=ctx.sampleRate*3,b=ctx.createBuffer(1,n,ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
 const noise=()=>{const s=ctx.createBufferSource();s.buffer=b;s.loop=true;s.start();return s};
 /* cloth moving: louder and brighter the faster it goes */
 band=ctx.createBiquadFilter();band.type='bandpass';band.frequency.value=700;band.Q.value=.6;rustle=ctx.createGain();rustle.gain.value=0;noise().connect(band).connect(rustle).connect(out);
 /* the room: a very low, very quiet hum of air */
 const low=ctx.createBiquadFilter();low.type='lowpass';low.frequency.value=140;const room=ctx.createGain();room.gain.value=.10;noise().connect(low).connect(room).connect(out);
 (function tick(){setTimeout(tick,50);if(!on)return;speed*=.82;const t=ctx.currentTime,v=Math.min(1,speed);rustle.gain.setTargetAtTime(v*.16,t,.06);band.frequency.setTargetAtTime(500+v*1900,t,.08)})()}
/* one soft fall of cloth, for a change of look */
window.swish=()=>{if(on)speed=Math.max(speed,1.3)};
const turn=v=>{if(v&&!ctx){try{build()}catch{toast('This browser cannot play the sound');return}}on=v;if(ctx){v&&ctx.resume();out.gain.setTargetAtTime(v?1:0,ctx.currentTime,.15)}
 buttons.forEach(b=>{b.setAttribute('aria-pressed',v);b.lastElementChild.textContent=v?'on':'off'})}
buttons.forEach(b=>{b.hidden=false;b.onclick=()=>turn(!on)});
addEventListener('scroll',()=>{const n=performance.now(),d=Math.abs(scrollY-lastY)/Math.max(16,n-lastT);lastY=scrollY;lastT=n;speed=Math.max(speed,d*.22)},{passive:true});
$('veil').addEventListener('pointermove',e=>{speed=Math.max(speed,Math.hypot(e.clientX-px,e.clientY-py)*.012);px=e.clientX;py=e.clientY});
document.addEventListener('visibilitychange',()=>{if(ctx)document.hidden?ctx.suspend():on&&ctx.resume()});
}
