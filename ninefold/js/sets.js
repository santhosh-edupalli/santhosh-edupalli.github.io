/* ---------- the six sets ----------
   Each look was filmed on its own 3D set. A set is one wide and one tall picture, and 24 pictures of the
   figure turning under the same lights. GEO says where the figure stands in the wide frame (half-height units, y up);
   the tall frame is the same view, 1.5 times wider, moved by sh. p: where the top, trousers and shoes are. */
const GEO={"studio":{"c":[-0.1762,-0.0724],"k":0.8585,"sh":[0.1175,0.0082],"p":[[-0.1857,0.1488],[-0.186,-0.3432],[-0.1863,-0.7957]]},"gallery":{"c":[-0.0454,-0.1288],"k":0.812,"sh":[0.0303,0.0459],"p":[[-0.0396,0.0807],[-0.0398,-0.3847],[-0.0399,-0.8145]]},"platform":{"c":[0.0304,-0.1148],"k":0.8203,"sh":[-0.0203,0.0365],"p":[[0.0197,0.0971],[0.0197,-0.3736],[0.0198,-0.8081]]},"train":{"c":[0.0312,-0.1346],"k":0.8467,"sh":[-0.0208,0.0497],"p":[[0.0475,0.0839],[0.0476,-0.4027],[0.0478,-0.8523]]},"corner":{"c":[-0.4631,-0.1081],"k":0.8859,"sh":[0.3087,0.032],"p":[[-0.4788,0.1202],[-0.4799,-0.389],[-0.481,-0.8579]]},"dayoff":{"c":[-0.0909,-0.1594],"k":0.8204,"sh":[0.0606,0.0663],"p":[[-0.0781,0.0549],[-0.0788,-0.4152],[-0.0794,-0.8532]]}};
const TALL=1/1.5, TURNS=24;
const setArt=(k,tall)=>`sets/${tall?'tall':'wide'}_${k}.webp`, turnArt=(k,i)=>`sets/turn/${k}_${String(i).padStart(2,'0')}.webp`;
const tallPoint=(k,j)=>{const{p,sh}=GEO[k];return[p[j][0]*TALL+sh[0],p[j][1]*TALL+sh[1]]};
const picture=u=>{const m=new Image;m.decoding='async';m.src=u;return m};
const ready=m=>m.complete?(m.naturalWidth?Promise.resolve(m):Promise.reject()):new Promise((y,n)=>{m.onload=()=>y(m);m.onerror=n});

const SET_V=`#version 300 es
out vec2 q;void main(){q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(q*2.-1.,0,1);q.y=1.-q.y;}`;
const SET_F=`#version 300 es
precision highp float;in vec2 q;out vec4 o;
uniform sampler2D kA,pA,kB,pB;uniform vec4 fA,fB,gA,gB;uniform float asp,t,time;uniform vec2 ptr;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float gr(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
/* f: picture offset and size on screen. g: figure centre, half height, how much of the turning figure to show */
vec3 view(sampler2D k,sampler2D p,vec4 f,vec4 g,vec2 s){
 vec2 u=(s-f.xy)*f.zw;
 /* the camera drifts: the figure holds still and the place slides behind it, more with distance from the figure */
 vec2 r=vec2((u.x*2.-1.)*asp,1.-2.*u.y)-g.xy;r.y-=clamp(r.y,-g.z*.8,g.z*.6);r.x=max(abs(r.x)-g.z*.2,0.);float far=smoothstep(.0,1.3,length(r));vec2 v=u-ptr*vec2(.016,.010)*far;
 vec3 c=texture(k,v).rgb;vec2 e=vec2((v.x*2.-1.)*asp,1.-2.*v.y);vec2 l=(e-g.xy)/g.z;l.x/=552./944.;
 float m=g.w*smoothstep(1.,.86,abs(l.x))*smoothstep(1.,.95,abs(l.y));c=mix(c,texture(p,vec2(l.x*.5+.5,.5-l.y*.5)).rgb,m);
 float a=n(e*1.7+vec2(time*.05,-time*.02))*.6+n(e*3.9-vec2(time*.07,time*.03))*.4;c*=1.+(a-.5)*.20*smoothstep(.0,.5,far);return c;}
void main(){vec3 c;
 if(t>=1.)c=view(kB,pB,fB,gB,q);
 else{float i=floor(q.x*9.),x=fract(q.x*9.),e=clamp(t*1.7-i*.0875,0.,1.);e=e*e*(3.-2.*e);
  vec3 b=view(kB,pB,fB,gB,q+vec2((1.-e)*.03,0)),a=view(kA,pA,fA,gA,q+vec2(e*.05,0));
  b*=mix(.25,1.,smoothstep(0.,.30,e-x+.02+e*.3));a*=1.-.75*smoothstep(.35,0.,x-e)*step(.001,e);c=mix(b,a,smoothstep(e-.012,e+.012,x+.0001*(1.-e)));if(e<=0.)c=a;}
 vec2 w=q-.5;c*=1.-.62*smoothstep(.30,.95,length(w*vec2(1.1,1.)));c*=1.-.45*smoothstep(.62,1.,q.y);
 c+=(gr(gl_FragCoord.xy+floor(fract(time*.37)*613.)*vec2(7.,13.))-.5)*.034;o=vec4(c,1);}`;

class SetStage{
 constructor(canvas,{still=false,focus=.5,onframe}={}){Object.assign(this,{c:canvas,still,focus,onframe});this.a=this.b=null;this.t=1;this.ptr=[0,0];this.aim=[0,0];this.fr=0;this.on=false;this.raf=0;
  const g=this.g=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
  try{if(!g)throw 0;this.init()}catch{this.g=null;this.x=canvas.getContext('2d')}
  if(!this.g&&!this.x){const n=canvas.cloneNode();canvas.replaceWith(n);this.c=n;this.x=n.getContext('2d')}
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(this.raf);this.raf=0;const n=canvas.cloneNode();canvas.replaceWith(n);this.c=n;this.g=null;this.x=n.getContext('2d');this.resize()});
  new ResizeObserver(()=>this.resize()).observe(canvas.parentElement);
  new IntersectionObserver(([e])=>{this.on=e.isIntersecting;if(this.on){this.loadTurn();this.wake()}},{rootMargin:'80px'}).observe(canvas.parentElement)}
 init(){const g=this.g,p=this.p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,SET_V],[g.FRAGMENT_SHADER,SET_F]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));g.attachShader(p,x)}
  g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));g.useProgram(p);this.u={};for(const k of['kA','pA','kB','pB','fA','fB','gA','gB','asp','t','time','ptr'])this.u[k]=g.getUniformLocation(p,k);['kA','pA','kB','pB'].forEach((k,i)=>g.uniform1i(this.u[k],i));g.bindVertexArray(g.createVertexArray())}
 tex(m){const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);
  m?this.put(t,m):g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([0,105,0,255]));return t}
 /* opened straight from a folder, some browsers will not hand local pictures to WebGL: the plain canvas takes over */
 put(t,m){const g=this.g;g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,m)}
 plain(){if(!this.g)return;this.g=null;const n=this.c.cloneNode();this.c.replaceWith(n);this.c=n;this.x=n.getContext('2d')}
 async show(k,cut=false){this.want=k;const tall=this.tall=this.isTall(),key=picture(setArt(k,tall));
  try{await ready(key);await key.decode?.()}catch{return}if(this.want!==k)return;
  const n={k,tall,key,geo:this.geo(k,tall),show:0,turn:null};
  if(this.g)try{n.kt=this.tex(key);n.pt=this.tex(null)}catch{this.plain()}
  const old=this.a;this.a=this.b||n;this.b=n;this.t=cut||this.still||this.a===n?1:0;this.fr=0;this.vel=0;if(this.g&&old&&old!==this.a&&old!==n)for(const x of['kt','pt'])this.g.deleteTexture(old[x]);
  this.t0=performance.now();this.loadTurn();this.resize();this.wake()}
 isTall(){return this.c.clientWidth/this.c.clientHeight<.82}
 geo(k,tall){const{c,k:h,sh}=GEO[k];return tall?[c[0]*TALL+sh[0],c[1]*TALL+sh[1],h*TALL]:[...c,h]}
 fit(s){const W=this.c.clientWidth,H=this.c.clientHeight,A=s.tall?900/1600:16/9,o=1.05,h=Math.max(H,W/A)*o,w=h*A,fx=(s.geo[0]/A+1)/2;
  const x=Math.min(-W*.012,Math.max(W*1.012-w,W*this.focus-fx*w)),y=(H-h)*(s.tall?.62:.7);return{x,y,w,h,A}}
 /* a place on the figure, in pixels of the stage. j: 0 top, 1 trousers, 2 shoes */
 point(j){const s=this.b;if(!s)return null;const f=this.fit(s),p=s.tall?tallPoint(s.k,j):GEO[s.k].p[j];return[f.x+(p[0]/f.A+1)/2*f.w,f.y+(1-p[1])/2*f.h]}
 loadTurn(){const s=this.b;if(!s||s.turn||!this.on)return;s.turn=Array.from({length:TURNS},(_,i)=>picture(turnArt(s.k,i)));ready(s.turn[0]).then(()=>{s.ok=true;this.wake()}).catch(()=>s.turn=null)}
 face(f){this.fr=f;this.wake()}
 frame(){return mod(Math.round(this.fr),TURNS)}
 push(v){this.vel=v;this.wake()}
 resize(){const c=this.c,d=Math.min(devicePixelRatio||1,1.5),W=Math.round(c.clientWidth*d),H=Math.round(c.clientHeight*d);if(!W)return;if(c.width!==W||c.height!==H){c.width=W;c.height=H}
  if(this.b&&this.b.tall!==this.isTall()){const k=this.b.k;this.b.tall=this.isTall();this.show(k,true)}this.draw();this.onframe?.()}
 wake(){if(!this.raf&&(this.on||this.t<1))this.raf=requestAnimationFrame(n=>this.tick(n))}
 tick(n){this.raf=0;if(this.t<1)this.t=Math.min(1,(n-this.t0)/1150);
  if(this.vel){this.fr+=this.vel;this.vel*=.93;if(Math.abs(this.vel)<.02)this.vel=0}
  if(!this.still)for(const i of[0,1])this.ptr[i]+=(this.aim[i]+(i?Math.sin(n/5300)*.18:Math.sin(n/4100)*.35)-this.ptr[i])*.05;
  this.draw(n);if(this.on&&(this.g&&!this.still||this.t<1||this.vel))this.wake()}
 draw(n=0){const s=this.b,a=this.a;if(!s)return;const i=this.frame(),m=s.turn?.[i],fresh=s.ok&&m?.complete&&m.naturalWidth;
  if(!this.g)return this.flat(s,fresh?m:null);const g=this.g,u=this.u;
  try{if(fresh&&s.up!==i){this.put(s.pt,m);s.up=i;s.show=1}}catch{this.plain();return this.resize()}
  g.viewport(0,0,this.c.width,this.c.height);[a.kt,a.pt,s.kt,s.pt].forEach((t,j)=>{g.activeTexture(g.TEXTURE0+j);g.bindTexture(g.TEXTURE_2D,t)});
  const W=this.c.clientWidth,H=this.c.clientHeight,F=x=>{const f=this.fit(x);return[f.x/W,f.y/H,W/f.w,H/f.h]};g.uniform4f(u.fA,...F(a));g.uniform4f(u.fB,...F(s));g.uniform4f(u.gA,...a.geo,a.show);g.uniform4f(u.gB,...s.geo,s.show);
  g.uniform1f(u.asp,s.tall?900/1600:16/9);g.uniform1f(u.t,this.t);g.uniform1f(u.time,this.still?0:n/1000);g.uniform2f(u.ptr,...this.ptr);g.drawArrays(g.TRIANGLES,0,3)}
 flat(s,m){const x=this.x,d=this.c.width/Math.max(1,this.c.clientWidth),f=this.fit(s);x.setTransform(d,0,0,d,0,0);x.imageSmoothingQuality='high';x.drawImage(s.key,f.x,f.y,f.w,f.h);
  if(m){const[cx,cy,k]=s.geo,h=k*f.h,w=h*552/944,o=this.pad??=document.createElement('canvas');o.width=552;o.height=944;const p=o.getContext('2d');p.drawImage(m,0,0);p.globalCompositeOperation='destination-in';let G=p.createLinearGradient(0,0,552,0);G.addColorStop(0,'#0000');G.addColorStop(.08,'#000');G.addColorStop(.92,'#000');G.addColorStop(1,'#0000');p.fillStyle=G;p.fillRect(0,0,552,944);
   x.drawImage(o,f.x+(cx/f.A+1)/2*f.w-w/2,f.y+(1-cy)/2*f.h-h/2,w,h)}
  const V=x.createLinearGradient(0,0,0,this.c.clientHeight);V.addColorStop(.6,'#0000');V.addColorStop(1,'#0009');x.fillStyle=V;x.fillRect(0,0,this.c.clientWidth,this.c.clientHeight)}
}
/* drag, throw and arrow keys, shared by the home page and the product page */
function turnable(box,stage,{skip}={}){let d=null;
 box.addEventListener('pointerdown',e=>{if(skip&&e.target.closest(skip))return;d={x:e.clientX,f:stage().fr,v:0,l:e.clientX};stage().vel=0});
 addEventListener('pointermove',e=>{if(!d)return;d.v=(e.clientX-d.l)/20;d.l=e.clientX;stage().face(d.f+(e.clientX-d.x)/20);if(Math.abs(e.clientX-d.x)>12)box.classList.add('turned')});
 for(const x of['pointerup','pointercancel'])addEventListener(x,()=>{if(!d)return;const v=d.v;d=null;calm?stage().face(Math.round(stage().fr)):stage().push(Math.max(-.45,Math.min(.45,v*.45)))});
 box.addEventListener('pointermove',e=>{if(calm||e.pointerType!=='mouse')return;const r=box.getBoundingClientRect();stage().aim=[(e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1]});
 box.addEventListener('pointerleave',()=>stage().aim=[0,0]);
}
