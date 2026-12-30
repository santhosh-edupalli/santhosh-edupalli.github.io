/* Sound, made on the spot from noise and sine waves. Off until the visitor asks for it. */
{
const btn=$('#sound'),Ctx=window.AudioContext||window.webkitAudioContext;let ac=null,out,hiss,on=false,strain,low,grit;
if(!Ctx)btn.hidden=true;
function build(){
 ac=new Ctx();out=ac.createGain();out.gain.value=0;const soft=ac.createDynamicsCompressor();out.connect(soft).connect(ac.destination);
 hiss=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 /* Pressure: a low hum and grinding stone, silent until the stone is held. */
 strain=ac.createGain();strain.gain.value=0;strain.connect(out);
 low=ac.createOscillator();low.frequency.value=38;const lg=ac.createGain();lg.gain.value=.5;low.connect(lg).connect(strain);low.start();
 const n=ac.createBufferSource();n.buffer=hiss;n.loop=true;grit=ac.createBiquadFilter();grit.type='bandpass';grit.frequency.value=180;grit.Q.value=1.4;n.connect(grit).connect(strain);n.start();
}
function hit(at,len,type,freq,vol,q=1){const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=hiss;f.type=type;f.frequency.value=freq;f.Q.value=q;
 g.gain.setValueAtTime(vol,at);g.gain.exponentialRampToValueAtTime(.0001,at+len);n.connect(f).connect(g).connect(out);n.start(at,Math.random());n.stop(at+len)}
function ring(at,freq,vol,len){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=freq;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.006);g.gain.exponentialRampToValueAtTime(.0001,at+len);o.connect(g).connect(out);o.start(at);o.stop(at+len)}
/* Each stone rings on its own notes, sparse and high, like glass being set down. */
const NOTES=[[659,988,1319,1976,2637],[523,784,1175,1568,2349],[784,1175,1760,2349,3520]];
btn.onclick=async()=>{
 on=!on;btn.setAttribute('aria-pressed',on);btn.lastElementChild.textContent=on?'on':'off';
 try{if(on){if(!ac)build();await ac.resume();out.gain.setTargetAtTime(.8,ac.currentTime,.05);ring(ac.currentTime+.03,NOTES[cur][1],.10,1.2)}
  else if(ac)out.gain.setTargetAtTime(0,ac.currentTime,.05)}
 catch(e){on=false;btn.setAttribute('aria-pressed',false);btn.lastElementChild.textContent='off'}
};
const when=(n,f)=>document.addEventListener('vug:'+n,e=>{if(on&&ac)f(ac.currentTime,e.detail)});
let crackle=0,rest=0;
when('strain',(t,{p,was})=>{
 const k=p>was&&p<.36?p/.36:0;strain.gain.setTargetAtTime(k*k*.55,t,.05);grit.frequency.setTargetAtTime(160+k*520,t,.08);low.frequency.setTargetAtTime(34+k*22,t,.1);
 /* Small cracks, closer together as it gives. */
 if(k>.15&&t>crackle){crackle=t+.03+Math.random()*(.34-.28*k);hit(t,.03+.03*Math.random(),'highpass',1800+Math.random()*3000,.10+.25*k)}
 clearTimeout(rest);rest=setTimeout(()=>strain.gain.setTargetAtTime(0,ac.currentTime,.08),140);
});
when('break',t=>{
 strain.gain.setTargetAtTime(0,t,.02);hit(t,.5,'lowpass',420,1);hit(t,.14,'highpass',1400,.7);
 const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(32,t+.5);g.gain.setValueAtTime(.9,t);g.gain.exponentialRampToValueAtTime(.0001,t+.8);o.connect(g).connect(out);o.start(t);o.stop(t+.8);
 for(let i=0;i<9;i++)hit(t+.12+Math.random()*.9,.04,'bandpass',900+Math.random()*2600,.18,3); /* chips landing */
 for(let i=0;i<14;i++){const n=NOTES[cur];ring(t+.25+i*.11+Math.random()*.08,n[Math.random()*n.length|0]*(Math.random()<.3?2:1),.05*(1-i/18),1.6+Math.random())}
});
when('scratch',(t,{n})=>{for(let i=0;i<n;i++){hit(t+i*.07,.34,'bandpass',2600-i*500,.34,5);hit(t+i*.07,.2,'highpass',5200,.12)}});
/* The four tests: a loose crystal inside, stone rolling on stone, the chain biting and giving, and the drop. */
when('try',(t,{i})=>{
 if(i===1)for(let k=0;k<15;k++){const a=t+.16+k*.082+Math.random()*.03,v=.09+.16*Math.sin(Math.PI*k/14);hit(a,.045,'bandpass',2300+Math.random()*2200,v*1.6,4);ring(a,1900+Math.random()*1500,v*.12,.09)}
 if(i===2)for(let k=0;k<20;k++)hit(t+.3+k*.235+Math.random()*.08,.3,'lowpass',240+Math.random()*180,.22);
 if(i===3){for(let k=0;k<13;k++)hit(t+1.3*Math.sqrt(k/13),.05,'highpass',1700+k*180,.08+.02*k);hit(t+1.36,.4,'lowpass',420,.8);hit(t+1.36,.12,'highpass',1500,.5);for(let k=0;k<7;k++)ring(t+1.5+k*.12,NOTES[cur][k%5],.05*(1-k/9),1.6)}
});
when('land',t=>{hit(t,.28,'lowpass',170,1);hit(t,.05,'bandpass',900,.3);hit(t+.13,.14,'lowpass',200,.35)});
when('close',t=>{hit(t+.55,.16,'lowpass',300,.8);hit(t+.55,.05,'bandpass',1200,.3)});
when('pick',t=>ring(t,NOTES[cur][0],.07,.9));
document.addEventListener('visibilitychange',()=>{if(ac&&on)document.hidden?ac.suspend():ac.resume()});
}
