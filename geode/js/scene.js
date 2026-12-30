/* Everything drawn in 3D: the stone at the top, the three on their sets, the growing geode, the scan and the closing letters.
   One renderer draws them all, whichever is on screen. If it can't start, plain() leaves a readable page.
   Setting up is slow, so start() hands control back at each yield and the page can answer in between.
   Every yield comes before the first listener below, so nothing can call in half-built. */
function* start(){
 const T=THREE, stage=$('#stage'), btn=$('#hold');
 const R=new T.WebGLRenderer({antialias:false,alpha:true,powerPreference:'high-performance'});
 if(!R.capabilities.isWebGL2)throw new Error('WebGL 2 is needed');
 const small=Math.min(screen.width,screen.height)<700;
 R.setPixelRatio(1);R.setClearColor(0,0);
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 R.domElement.setAttribute('aria-hidden','true');
 const cam=new T.PerspectiveCamera(30,1,.1,50);cam.position.z=10;
 const col=h=>new T.Color(h).convertSRGBToLinear();
 const hash=(x,y,z)=>{const n=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return n-Math.floor(n)};
 const mix=(a,b,t)=>a+(b-a)*t, clamp=t=>Math.min(1,Math.max(0,t)), sm=t=>t*t*(3-2*t), q5=t=>t*t*t*(t*(t*6-15)+10);
 function noise(x,y,z){x+=.37;y+=4.61;z+=2.23;const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),u=q5(x-i),v=q5(y-j),w=q5(z-k),h=(a,b,c)=>hash(i+a,j+b,k+c);
  return mix(mix(mix(h(0,0,0),h(1,0,0),u),mix(h(0,1,0),h(1,1,0),u),v),mix(mix(h(0,0,1),h(1,0,1),u),mix(h(0,1,1),h(1,1,1),u),v),w)*2-1}

 /* ---- Studio: softboxes that exist only as reflections and refractions ---- */
 const room=new T.Scene();room.background=new T.Color(.05,.05,.065);
 const panel=(x,y,z,w,h,b,tint='#ffffff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:col(tint).multiplyScalar(b),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);room.add(m)};
 panel(-5,6,5,4,3,11,'#fff3e2');panel(6,2,5,.9,7,9,'#e6f0ff');panel(4.4,3,6,.35,6,7);panel(0,-6,3,6,1.4,1.6);panel(-7,-1,2,.8,5,5);panel(2,7,-2,5,1,6);panel(-2,1,-7,3,3,1.6);panel(5,-3,-5,2,2,3);
 for(let i=0;i<9;i++){const a=i*2.4,y=hash(i,3,2)*7-2.5;panel(Math.cos(a)*6,y,Math.sin(a)*5+2,.25+hash(i,1,2)*.7,1+hash(i,2,2)*2.6,3+hash(i,4,2)*6,i%3===0?'#ffe2c4':i%3===1?'#d6e6ff':'#ffffff')}
 const env=new T.PMREMGenerator(R).fromScene(room,.015).texture;
 const cubeRT=new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,format:T.RGBAFormat,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 new T.CubeCamera(.1,30,cubeRT).update(R,room);

 yield R;
 function lights(sc){
  sc.environment=env;
  const sun=new T.DirectionalLight('#fff0da',2.7);sun.position.set(-3.6,5.4,6.5);sun.castShadow=true;
  sun.shadow.mapSize.setScalar(small?1024:2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.022;sun.shadow.radius=3;
  Object.assign(sun.shadow.camera,{left:-3.6,right:3.6,top:3.6,bottom:-3.6,near:1,far:18});
  const rim=new T.DirectionalLight('#cfe0ff',1.5);rim.position.set(6,1.5,-1.5);
  const low=new T.DirectionalLight('#ffd9b8',.35);low.position.set(1,-6,3);
  sc.add(sun,rim,low);return sun;
 }
 const scene=new T.Scene(), sun=lights(scene), rim=scene.children.filter(o=>o.isDirectionalLight)[1];

 /* ---- Shaders ---- */
 const NOISE=`
 float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.07+vec3(1.7,9.2,3.1);a*=.5;}return s;}`;

 /* Four channels of noise in a small 3D texture: one read replaces four slow calculations. */
 const grain=(()=>{const n=64,d=new Uint16Array(n*n*n*4);let k=9871;for(let i=0;i<d.length;i++){k=(Math.imul(k,1664525)+1013904223)>>>0;d[i]=T.DataUtils.toHalfFloat(k/4294967296)}
  const t=new T.DataTexture3D(d,n,n,n);t.format=T.RGBAFormat;t.type=T.HalfFloatType;t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;return t})();

 /* Broken stone, worked out once and kept as a repeating block of 3D texture.
    r: scooped flakes that meet in sharp ridges, g: rounded knobs, b: gas bubbles, a: distance to a fracture. */
 yield R;
 const stoneTex=(()=>{
  const n=small?96:128,rt=new T.WebGLRenderTarget(n,n,{depthBuffer:false}),tex=new T.DataTexture3D(null,n,n,n);
  Object.assign(tex,{format:T.RGBAFormat,type:T.HalfFloatType,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,wrapR:T.RepeatWrapping,generateMipmaps:false});rt.texture=tex;rt.depth=n;
  const m=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{grain:{value:grain},z:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
   precision highp sampler3D;uniform sampler3D grain;uniform float z;varying vec2 v;
   vec4 cell(vec3 i,float n,float k){return texelFetch(grain,ivec3(mod(i,n)+k)&63,0);}
   vec3 wave(vec3 p,float n,float k){p*=n;vec3 i=floor(p),f=p-i;f=f*f*f*(f*(f*6.-15.)+10.);vec3 s=vec3(0.);
    for(int c=0;c<8;c++){vec3 g=vec3(c&1,(c>>1)&1,c>>2),w=mix(1.-f,f,g);s+=cell(i+g,n,k).xyz*w.x*w.y*w.z;}return s-.5;}
   /* Each flake is a shallow, tilted bowl; the lowest bowl wins, which leaves ridges between them. */
   float flakes(vec3 p,float n,float k){p*=n;vec3 i=floor(p),f=p-i;float h=9.;
    for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 g=vec3(x,y,z);vec4 c=cell(i+g,n,k);vec3 d=f-g-c.xyz,t=cell(i+g,n,k+21.).xyz-.5;h=min(h,dot(d,d)*.85+dot(d,t)*.9+c.w*.35);}
    return h;}
   float knobs(vec3 p,float n,float k){p*=n;vec3 i=floor(p),f=p-i;float h=0.;
    for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 g=vec3(x,y,z);vec4 c=cell(i+g,n,k);vec3 d=f-g-c.xyz;h=max(h,sqrt(max(0.,1.-dot(d,d)*1.5))*(.6+.4*c.w));}
    return h;}
   float holes(vec3 p,float n,float k){p*=n;vec3 i=floor(p),f=p-i;float h=0.;
    for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 g=vec3(x,y,z);vec4 c=cell(i+g,n,k);vec3 d=(f-g-c.xyz)*vec3(1.,1.25,1.);float q=.12+.36*c.w*c.w;h=max(h,sqrt(max(0.,1.-dot(d,d)/(q*q)))*q*2.2);}
    return h;}
   float split(vec3 p,float n,float k){p*=n;vec3 i=floor(p),f=p-i;float a=9.,b=9.;
    for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 g=vec3(x,y,z),d=f-g-cell(i+g,n,k).xyz;float q=dot(d,d);if(q<a){b=a;a=q;}else b=min(b,q);}
    return sqrt(b)-sqrt(a);}
   void main(){vec3 p=vec3(v,z),w=wave(p,6.,3.)*.045+wave(p,15.,9.)*.016;
    float a=flakes(p+w,4.,1.),b=flakes(p+w,9.,17.),c=flakes(p+w*.5,21.,33.);
    gl_FragColor=vec4(a*.56+b*.29+c*.15,knobs(p+w*.6,5.,7.)*.7+knobs(p+w*.4,13.,29.)*.3,max(holes(p+w*.3,8.,11.),holes(p,17.,37.)*.6),split(p+w,3.,45.));}`});
  const sc=new T.Scene(),c=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2),m);q.frustumCulled=false;sc.add(q);
  for(let i=0;i<n;i++){m.uniforms.z.value=(i+.5)/n;R.setRenderTarget(rt,i);R.render(sc,c)}
  R.setRenderTarget(null);
  const gl=R.getContext();R.state.bindTexture(gl.TEXTURE_3D,R.properties.get(tex).__webglTexture);gl.generateMipmap(gl.TEXTURE_3D);R.state.unbindTexture();
  m.dispose();q.geometry.dispose();return tex})();

 yield R;
 /* Rock and agate. Relief comes from real height samples, so it can also shade its own hollows. */
 function rockMat(s,chip,lined=1,u={}){
  const split=u.split||{value:0},grow=u.grow||{value:1},host=u.host||{value:.045},scan=u.scan||{value:new T.Vector2()},thru=u.thru||{value:0};
  const m=new T.MeshStandardMaterial({roughness:.9,metalness:0,envMapIntensity:.42,side:T.DoubleSide});
  m.customProgramCacheKey=()=>chip?'shard':u.scan?'scan':'rock';
  m.onBeforeCompile=h=>{
   Object.assign(h.uniforms,{grain:{value:grain},stoneT:{value:stoneTex},rkA:{value:col(s.rock[0])},rkB:{value:col(s.rock[1])},stain:{value:col(s.stain)},skin:{value:new T.Vector4(...s.skin)},tip:{value:col(s.tip)},bn:{value:s.bands.map(col)},sd:{value:s.seed},lined:{value:lined},split,grow,host,scan,thru,ember:{value:col(s.tint).lerp(col(s.base),.35)}});
   h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nattribute float aT;uniform float grow;varying float vT;varying vec3 vO,vNo;'+(chip?'varying mat3 vM;':''))
    .replace('#include <begin_vertex>','#include <begin_vertex>\nvT=aT;{float e=.13*(1.-grow);transformed+=normalize(position)*e*min(aT,1.);if(aT<1.5)vT=aT*(1.-e/.22);}vO=transformed;vNo=normal;'+(chip?'vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vM=mat3(instanceMatrix[0].xyz/sc.x,instanceMatrix[1].xyz/sc.y,instanceMatrix[2].xyz/sc.z);vO=position*sc+float(gl_InstanceID)*.37;':''));
   h.fragmentShader=h.fragmentShader.replace('#include <common>',`#include <common>
    precision highp sampler3D;uniform sampler3D grain,stoneT;uniform mat3 normalMatrix;uniform float split,grow,host,thru;uniform vec2 scan;uniform vec3 ember;
    ${chip?'varying mat3 vM;\n#define NM (normalMatrix*vM)':'#define NM normalMatrix'}

    uniform vec3 rkA,rkB,stain,tip,bn[4];uniform vec4 skin;uniform float sd,lined;varying float vT;varying vec3 vO,vNo;
    vec4 tx(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*f*(f*(f*6.-15.)+10.);return textureLod(grain,(i+f+.5)/64.,0.);}
    float bil(float n){return min(1.,abs(n*2.-1.)*1.5);}
    const mat3 TURN=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6);
    float lodAt(float k){return log2(max(length(fwidth(vO))*k*${small?'96.':'128.'},1.));}
    /* Broad forms: flakes, knobs, open fractures. */
    float mid(vec3 p,float l){vec4 c=textureLod(stoneT,p*.62,l);
     return c.r*.21*(.35+.65*skin.z)+c.g*.13*skin.y-(1.-smoothstep(0.,.07,c.a))*.022*skin.w;}
    /* Fine forms: the same breakage at a smaller size, gas bubbles, grit. */
    float fin(vec3 p,float l,float l2){vec3 q=TURN*p;vec4 c=textureLod(stoneT,q*2.3,l),d=textureLod(stoneT,q.zxy*8.1,l2);
     return c.r*.040+c.g*.010*skin.y-c.b*.030*skin.x+d.r*.0075-d.b*.0035;}
    /* Distance to the nearest fracture between blocks. */
    float vein(vec3 p){vec3 i=floor(p),f=p-i;float a=9.,b=9.;
     for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 g=vec3(x,y,z),o=texelFetch(grain,ivec3(i+g)&63,0).xyz;vec3 v=g+o-f;float d=dot(v,v);if(d<a){b=a;a=d;}else b=min(b,d);}
     return sqrt(b)-sqrt(a);}
    /* Agate: uneven bands laid down one after another. */
    vec3 band(float u,float fw){
     vec4 w=tx(vec3(u*8.,sd+.5,.5)),f=tx(vec3(u*30.,sd+.5,3.5)),g=tx(vec3(u*95.,sd+.5,7.5));
     vec3 c=mix(bn[0],bn[1],smoothstep(.36,.62,w.x));
     c=mix(c,bn[2],smoothstep(.52,.7,w.y)*.8);
     c=mix(c,bn[3],smoothstep(.58,.74,f.x)*.75*(1.-smoothstep(.02,.05,fw)));
     c*=mix(1.,.72+.5*g.x,1.-smoothstep(.004,.014,fw));
     return c;}`)
   .replace('#include <color_fragment>',`
    vec3 P=vO+sd,No=normalize(vNo),bump=vec3(0.);
    float cut=0.;
    ${u.scan?'':'#if 0'}                                            /* discarding pixels is slow, so only the scan has this */
    if(scan.y>.5){float q=vO.z-scan.x+(tx(P*3.).x-.5)*.12+(tx(P*17.).y-.5)*.035;if(q<0.)discard;cut=1.-smoothstep(.006,.016,q);}
    ${u.scan?'':'#endif'}
    float hot=0.,foot=length(fwidth(vO)),gloss=0.,lit=1.;vec3 through=vec3(0.);float rock=vT>1.5?1.-smoothstep(.02,.22,grow+.12*(tx(P*7.).x-.5)):1.-smoothstep(host-.01,host+.015,vT+.05*(tx(P*9.).x-.5));if(lined<.5)rock=1.;
    vec3 C=vec3(0.);float rough=.9;
    if(rock>0.){
     float la=lodAt(.62),lb=lodAt(2.3),lc=lodAt(8.1),e=max(.0016,foot*.7),em=max(.0085,foot);
     float hMid=mid(P,la),hFin=fin(P,lb,lc);
     bump=(vec3(mid(P+vec3(em,0,0),la),mid(P+vec3(0,em,0),la),mid(P+vec3(0,0,em),la))-hMid)/em+(vec3(fin(P+vec3(e,0,0),lb,lc),fin(P+vec3(0,e,0),lb,lc),fin(P+vec3(0,0,e),lb,lc))-hFin)/e;
     /* Compare with a blurred copy: ridges stand above it and wear pale, hollows sit below it and hold dirt. */
     float worn=(hMid-mid(P,la+3.5))*14.+(hFin-fin(P,lb+3.,lc+3.))*26.;
     vec4 a=tx(P*2.3),b=tx(P*11.),c=tx(P*33.),d=tx(P*83.);
     float tone=a.y*.45+b.x*.3+c.y*.25;
     vec3 stone=mix(rkA,rkB,smoothstep(.28,.7,tone));
     stone=mix(stone,stain,smoothstep(.52,.80,a.w*.62+b.w*.38-worn*.10)*.7);
     stone=mix(stone,rkB*1.35,smoothstep(.72,.9,d.y)*.4);       /* pale mineral grains */
     stone=mix(stone,rkA*.4,smoothstep(.74,.9,d.z)*.5);          /* dark grains */
     stone=mix(stone,rkB*1.25+.03,smoothstep(.15,.9,worn)*.45);
     stone*=mix(.26,1.1,smoothstep(-.95,.25,worn))*(.8+.34*d.x);
     #if NUM_DIR_LIGHTS > 0
     vec3 Ld=normalize(directionalLights[0].direction*NM);float ndl=max(dot(Ld,No),.0),occ=0.;
     for(int i=1;i<=4;i++){float q=.011*float(i*i)*.55+.008;occ=max(occ,(mid(P+Ld*q,la+float(i)*.4)-hMid-ndl*q*.55)/(q*.5+.006));}
     lit=1.-.62*clamp(occ,0.,1.);
     #endif
     float fleck=smoothstep(.86,.95,d.w)*(1.-smoothstep(.004,.012,foot));
     if(split>0.){                                                /* cracks run outward from the split */
      vec4 kb=tx(P*4.);vec3 kp=P+(tx(P*11.).xyz-.5)*.10+(tx(P*31.).xyz-.5)*.028;
      float away=abs(vO.x)+.22*(kb.z-.5),dist=1.;
      float reach=1.-smoothstep(split*.95-.22,split*.95,away);
      if(reach>0.)dist=min(vein(kp*2.6),vein(kp*5.4+3.)*.9+.05*smoothstep(.35,.6,kb.y));
      dist*=clamp(4.2/max(fwidth(dist)/max(foot,1e-5),.5),1.,7.);          /* keep the crack an even width where it bends */
      hot=(1.-smoothstep(.0,.030+foot*2.,dist))*reach;
      stone*=1.-.85*(1.-smoothstep(.015,.075,dist))*reach;
      hot*=(1.-smoothstep(.05,.7,away)*.85)*(.35+.9*kb.x);
     }
     C=stone*.56*lit;rough=mix(.92,.34,fleck);
    }
    if(rock<1.){
     float u=clamp(vT,0.,1.),wob=.085*(tx(vec3(P.yz*2.4,sd)).x-.45)+.03*(tx(vec3(P.yz*6.5,sd)).y-.5)+.008*bil(tx(vec3(P.yz*19.,sd)).z);
     float uu=u+wob,fw=fwidth(vT)+.0005;
     vec3 Vd=normalize(normalize(vViewPosition)*NM);
     float par=-dot(Vd.yz/max(abs(Vd.x),.35),normalize(vO.yz+1e-4))*-4.5;
     vec3 top=band(uu,fw),deep=band(uu+par*.02+.02,fw),deeper=band(uu+par*.05+.05,fw*1.5);
     vec3 ag=top*.5+deep*.3+deeper*.2;
     ag=pow(ag,vec3(1.9))*mix(vec3(1.),bn[3]*1.6+.25,smoothstep(.45,.75,tx(vec3(P.yz*1.7,uu*3.+sd)).z)*.55);
     float cloud=tx(P*13.).x*.6+tx(P*37.).y*.4;
     ag*=.8+.35*cloud;
     {/* Agate is bundles of fine fibres growing inward: some clear and dark, some milky. */
      float an=atan(vO.z,vO.y);vec2 ring=vec2(cos(an),sin(an));
      float fib=tx(vec3(ring*34.,uu*3.+sd)).x*.55+tx(vec3(ring*88.,uu*5.+sd)).y*.45*(1.-smoothstep(.006,.02,foot))+.22*smoothstep(.006,.02,foot);
      float clear=smoothstep(.40,.72,tx(vec3(ring*2.3,uu*13.+sd)).z*.7+tx(vec3(ring*7.,uu*21.)).x*.3);
      ag*=.70+.50*fib;ag=mix(ag,ag*mix(tip,vec3(1.),.35)*.62,clear*.75);
      ag*=mix(.72,1.12,smoothstep(.1,.55,uu));}
     float sugar=smoothstep(.80,.93,uu);                           /* coarse quartz next to the hollow */
     vec4 sg=tx(P*48.);
     ag=mix(ag,mix(bn[2],tip,.45)*(.45+.8*sg.x),sugar*.8);
     ag=mix(rkA*.6,ag,smoothstep(.05,.17,uu-host+.045));                     /* weathered rind */
     ag*=.44;
     vec3 stoneC=C,stoneB=bump;
     bump=mix(vec3(tx(P*48.).x-.5,sg.y-.5,sg.z-.5)*.9*sugar+(tx(P*6.).xyz-.5)*.14+(tx(P*21.).xyz-.5)*.10*(1.-smoothstep(.01,.03,foot)),bump,rock);
     gloss=1.-rock;
     if(thru>0.&&vT<1.5){float q=smoothstep(.12,1.,uu);through=ag*(ember*2.2+.25)*(.12+.88*q*q)*(.4+.6*cloud)*thru*(1.-rock);}
     C=mix(ag,C,rock);rough=mix(mix(.37+.16*cloud,.52,sugar),rough,rock);
     if(vT>1.5){float layer=smoothstep(.35,.65,tx(vec3(grow*9.,sd,2.5)).x);vec3 wall=grow<1.?mix(mix(bn[0],bn[1],layer),tip,.25)*.34:(lined<1.5?mix(bn[2],tip,.45)*.3:tip*.2);
      C=mix(wall,stoneC*1.15,rock)*(grow<1.?mix(.45,1.,smoothstep(.95,.35,abs(vO.x))):1.);rough=mix(grow<1.?.2:.5,.8,rock);bump=mix(grow<1.?(tx(P*7.).xyz-.5)*.5+(tx(P*19.).xyz-.5)*.35:(tx(P*30.).xyz-.5)*.8+(tx(P*70.).xyz-.5)*.5,stoneB,rock);}
    }else if(vT>1.5)C*=.6;
    diffuseColor.rgb=C;`)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=rough;')
   .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=ember*hot*split*3.2+through+vec3(.9,.88,.84)*cut;')
   .replace('#include <normal_fragment_maps>',`
    {vec3 bv=NM*bump;bv-=normal*dot(bv,normal);float bl=length(bv);bv*=min(1.,2.2/max(bl,1e-4));normal=normalize(normal-bv*.85);}`);
  };
  return m;
 }

 /* Crystal: light is refracted in at the surface, followed through the real shape of the crystal,
    bounced off its inner faces, split by colour on the way out, and tinted by the distance travelled. */
 function crystalMat(s,uni){
  const P=planes(s),[nR,nY,nB]=s.bend.map(v=>v.toFixed(3)),f0=((s.bend[1]-1)/(s.bend[1]+1))**2,F0=f0.toFixed(4)+'+'+(1-f0).toFixed(4),m=new T.MeshStandardMaterial({flatShading:true,roughness:.06,metalness:0,envMapIntensity:.6,color:col(s.tip).lerp(col(s.base),.25)});
  m.customProgramCacheKey=()=>'crystal'+s.name;
  m.onBeforeCompile=h=>{
   Object.assign(h.uniforms,{glow:{value:0},night:{value:0},torch:{value:new T.Vector4(0,0,0,1)},swing:{value:new T.Vector2()}},uni,{room:{value:cubeRT.texture},tint:{value:col(s.soak)},pale:{value:col(s.base)},dens:{value:s.dens},grain:{value:grain},nat:{value:new T.Vector4(...s.natural)},pl:{value:P.map(p=>new T.Vector4(...p))}});
   h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aR;varying vec2 vR;varying vec3 vL,vW,vS,vX,vY,vZ,vA;')
    .replace('#include <begin_vertex>',`#include <begin_vertex>
     mat4 MI=modelMatrix*instanceMatrix;vR=aR;vL=position;vW=(MI*vec4(position,1.)).xyz;
     vS=vec3(length(MI[0].xyz),length(MI[1].xyz),length(MI[2].xyz));vX=MI[0].xyz/vS.x;vY=MI[1].xyz/vS.y;vZ=MI[2].xyz/vS.z;
     vA=normalize(mat3(modelMatrix)*vec3(-sign(instanceMatrix[3].x),0.,0.));`);
   h.fragmentShader=h.fragmentShader.replace('#include <common>',`#include <common>
    #define NP ${P.length}
    #define NS ${s.sides}
    precision highp sampler3D;uniform sampler3D grain;uniform vec4 nat;
    uniform samplerCube room;uniform vec3 tint,pale;uniform float glow,dens,night;uniform vec2 swing;uniform vec4 torch;uniform vec4 pl[NP];
    varying vec2 vR;varying vec3 vL,vW,vS,vX,vY,vZ,vA;${NOISE}
    vec4 tx(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(grain,(i+f+.5)/64.,0.);}
    /* How strongly coloured the crystal is at a point. Colour was laid down in shells parallel to the tip,
       so it deepens towards the point and shows faint phantoms of earlier, smaller tips. */
    float zone(vec3 p,float seed){float e=9.;for(int i=NS;i<NP-1;i++)e=min(e,pl[i].w-dot(pl[i].xyz,p));
     float shells=tx(vec3(e*17.,seed*50.,2.)).x*.65+tx(vec3(e*46.,seed*50.,8.)).y*.35;
     return mix(mix(.55,1.35,p.y),mix(.22,2.9,smoothstep(.85,.02,e+.1*(1.-p.y)))*(.6+.8*shells),nat.x);}
    vec3 toW(vec3 d){return vX*d.x+vY*d.y+vZ*d.z;}
    /* What an escaping ray sees: the studio through the opening, or the tinted cavity behind. */
    vec3 look(vec3 d,float lod){float open=smoothstep(-.35,.55,dot(d,vA));vec3 rA=reflect(d,vA);d.xz=vec2(d.x*(1.+swing.y)-d.z*swing.x,d.x*swing.x+d.z*(1.+swing.y));return min(textureCubeLodEXT(room,d,lod).rgb,vec3(9.))*mix(.08,1.,open)+tint*(min(textureCubeLodEXT(room,rA,2.).rgb,vec3(4.))*.42+.05)*(1.-open);}`)
   .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`
    vec3 V=normalize(vW-cameraPosition),Nw=inverseTransformDirection(normal,viewMatrix);
    float H=clamp(vL.y,0.,1.);
    vec3 n=vec3(dot(vX,Nw),dot(vY,Nw),dot(vZ,Nw)),d=vec3(dot(vX,V),dot(vY,V),dot(vZ,V));
    float side=1.-smoothstep(.25,.5,n.y);
    /* Fine growth lines run across the long faces; fade them out before they get thinner than a pixel. */
    float lw=fwidth(vL.y),fa=floor(atan(n.z,n.x)*1.9+.5);
    float ridge=(tx(vec3(vL.y*24.,vR.x*50.+fa*3.,1.)).x-.5)*.05*(1.-smoothstep(.01,.04,lw))+(tx(vec3(vL.y*85.,vR.x*50.+fa*3.,5.)).y-.5)*.075*(1.-smoothstep(.003,.012,lw));
    vec4 und=tx(vL*vec3(5.,4.,5.)+vR.x*30.);
    n=normalize(n+vec3(0.,ridge*side*nat.z,0.)+(und.xyz-.5)*.016);
    float nv=clamp(-dot(n,d),0.,1.),fr=${F0}*pow(1.-nv,5.);
    vec3 o=vL,q=refract(d,n,1./${nY}),light=vec3(0.);
    float thr=1.,trip=0.;vec3 mist=vec3(0.);float haze=0.;
    float size=(vS.x+vS.z)*.5;
    for(int b=0;b<4;b++){
     vec3 u=q/vS;float t=1e3;vec4 hit=vec4(0.,1.,0.,0.);
     for(int i=0;i<NP;i++){float f=dot(pl[i].xyz,u);if(f>1e-4){float k=(pl[i].w-dot(pl[i].xyz,o))/f;if(k>1e-4&&k<t){t=k;hit=pl[i];}}}
     if(t>9e2)break;
     if(b==0){                                                     /* veils and healed cracks, sampled along the first path */
      for(int j=0;j<5;j++){vec3 w=o+u*t*(float(j)+.35)/5.;vec4 c1=tx(w*vec3(2.6,2.,2.6)+vR.x*60.),c2=tx(w*vec3(9.,7.,9.)+vR.x*40.+c1.xyz*1.5);
       float sheet=smoothstep(.62,1.,1.-abs(c1.x+c2.x*.16-.58)*2.4)*smoothstep(.6,.86,c1.y)*(.25+.9*c2.y*c2.z);
       float cloud=smoothstep(.62,.0,w.y+.25*(c1.z-.5))*(.35+.9*c2.z)*nat.w;
       haze+=(sheet*.75*nat.y+cloud*.42)*(1.-haze);}
     }
     vec3 mp=o+u*t*.5;
     o+=u*t;trip+=t*zone(mp,vR.x)*(.7+.6*vR.x);
     vec3 k=pow(tint,vec3(min(trip*dens,7.)));
     if(hit.y<-.5){light+=thr*k*mix(tint,pale,.6)*(.26+.34*vn(vec3(o.xz*1.6,vR.x*40.)))*(1.25-.6*dot(o.xz,o.xz));thr=0.;break;}
     vec3 m=normalize(hit.xyz/vS);
     vec3 e=refract(q,-m,${nY});
     if(dot(e,e)>.01){
      vec3 eR=refract(q,-m,${nR}),eB=refract(q,-m,${nB});
      if(dot(eB,eB)<.01)eB=e;
      float F=${F0}*pow(1.-clamp(dot(e,m),0.,1.),5.);
      vec3 c=vec3(look(toW(eR),.6).r,look(toW(e),.6).g,look(toW(eB),.6).b);
      light+=thr*(1.-F)*k*c;thr*=F;
     }
     q=reflect(q,m);
     if(thr<.03)break;
    }
    light+=thr*pow(tint,vec3(min(trip*dens,7.)))*.22;
    float lum=.35+.65*max(0.,dot(vA,normalize(vec3(-.35,.55,.75))));
    light=mix(light,mix(pale,tint,.3)*lum*mix(.5,.75,H),clamp(haze,0.,.8));
    float ao=(.22+.78*smoothstep(0.,.6,H))*vR.y;
    vec3 rf=reflect(d,n);vec3 mir=look(toW(rf),.3+2.2*smoothstep(.6,.8,und.w)); /* some patches are slightly frosted */
    vec3 outc=(light*(1.-fr)*s_gain+outgoingLight*.24)*ao+mir*(fr*1.5+.02)*(.4+.6*ao);
    outc*=mix(1.,dot(outc,vec3(.3,.59,.11))*2.2,.4);               /* contrast by brightness, so hues stay true */
    outc+=tint*glow*(.2+.6*H);
    if(night>0.){                                                  /* in the dark, one light moves between the crystals */
     vec3 tl=torch.xyz-vW;float td=length(tl),li=exp(-td*td/(torch.w*torch.w)),face=.45+.55*max(0.,dot(Nw,tl/max(td,.001)));
     vec3 lit=outc*(.075+li*(1.1+1.5*face))+mix(tint*tint,pale,.18)*li*li*(.03+.42*H*H*H)*(.4+fr);
     float air=1.-exp(-max(0.,length(vW-cameraPosition)-.9)*.55);lit=mix(lit,tint*tint*tint*(.012+.34*li),air*.5);
     outc=mix(outc,lit,night);}
    gl_FragColor=vec4(outc,1.);`.replace('s_gain',(s.gain||1.5).toFixed(2)));
  };
  return m;
 }

 /* ---- Geometry ---- */
 function planes(s){
  const n=s.sides,q=Math.cos(Math.PI/n),out=[],h=(i,k)=>hash(i,k,s.seed);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;out.push([Math.cos(a),0,Math.sin(a),q*(.9+.16*h(i,1))])}
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,v=new T.Vector3(Math.cos(a)*(1-s.shoulder),q,Math.sin(a)*(1-s.shoulder)).normalize();out.push([v.x,v.y,v.z,v.y*(i%2?.985:.93+.05*h(i,2))])}
  out.push([0,-1,0,0]);return out;
 }
 const point=s=>solid(planes(s));
 function solid(P){
  const pos=[];
  for(const p of P){
   const n=new T.Vector3(p[0],p[1],p[2]),u=new T.Vector3(Math.abs(n.y)>.9?1:0,Math.abs(n.y)>.9?0:1,0).cross(n).normalize(),v=n.clone().cross(u),c=n.clone().multiplyScalar(p[3]);
   let poly=[[-3,-3],[3,-3],[3,3],[-3,3]].map(([x,y])=>c.clone().addScaledVector(u,x).addScaledVector(v,y));
   for(const o of P){if(o===p)continue;const d=w=>o[0]*w.x+o[1]*w.y+o[2]*w.z-o[3],next=[];
    poly.forEach((A,i)=>{const B=poly[(i+1)%poly.length],da=d(A),db=d(B);if(da<=0)next.push(A);if(da*db<0)next.push(A.clone().lerp(B,da/(da-db)))});poly=next}
   for(let i=1;i<poly.length-1;i++)for(const w of[poly[0],poly[i],poly[i+1]])pos.push(w.x,w.y,w.z);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();return g;
 }
 function shell(side,s,uni,stage=2){
  const fineMesh=uni.main&&!small,A=small?64:fineMesh?130:84,B=small?150:fineMesh?310:200,RIM=16,IN=20,pos=[],tt=[],idx=[],o=s.seed*7.3;
  const outer=(x,y,z)=>{const r=1-Math.abs(noise(x*2.3+o,y*2.3,z*2.3));return .97+.11*noise(x*1.3+o,y*1.3,z*1.3)+(.055+.03*s.skin[2])*(r*r-.4)+.034*noise(x*6+o,y*6,z*6)+.03*s.skin[1]*(Math.abs(noise(x*7,y*7+o,z*7))*2-.5)+.013*noise(x*15,y*15+o,z*15)};
  const inner=(x,y,z)=>.75+.06*noise(x*2+o,y*2+9,z*2);
  let rows=0;
  const row=(a,kind,t)=>{for(let j=0;j<=B;j++){
    const b=(j%B)/B*Math.PI*2,x=side*Math.cos(a),y=Math.sin(a)*Math.cos(b),z=Math.sin(a)*Math.sin(b),ro=outer(x,y,z),ri=inner(x,y,z),r=kind===0?ro:kind===1?mix(ro,ri,t):ri;
    const jag=Math.pow(Math.sin(a),14)*(.05*noise(y*5+o,z*5,3)+.006*noise(y*17+o,z*17,7));
    pos.push(x*r+jag,y*r*.94,z*r);tt.push(kind===0?0:kind===1?t:2)}rows++};
  for(let i=0;i<=A;i++)row(i/A*Math.PI/2,0,0);
  for(let i=0;i<=RIM;i++)row(Math.PI/2,1,i/RIM);
  for(let i=IN;i>=0;i--)row(i/IN*Math.PI/2,2,0);
  for(let i=0;i<rows-1;i++){if(i===A||i===A+RIM+1)continue;for(let j=0;j<B;j++){const a=i*(B+1)+j,b=a+B+1;side<0?idx.push(a,a+1,b,b,a+1,b+1):idx.push(a,b,a+1,b,b+1,a+1)}}
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('aT',new T.Float32BufferAttribute(tt,1));g.setIndex(idx);g.computeVertexNormals();
  const na=g.attributes.normal,v1=new T.Vector3(),v2=new T.Vector3(); /* close the seam and the pole */
  for(let i=0;i<rows;i++){const a=i*(B+1),b=a+B;v1.fromBufferAttribute(na,a).add(v2.fromBufferAttribute(na,b)).normalize();na.setXYZ(a,v1.x,v1.y,v1.z);na.setXYZ(b,v1.x,v1.y,v1.z)}
  v1.set(0,0,0);for(let j=0;j<B;j++)v1.add(v2.fromBufferAttribute(na,j));v1.normalize();for(let j=0;j<=B;j++)na.setXYZ(j,v1.x,v1.y,v1.z);
  const body=new T.Mesh(g,rockMat(s,false,stage,uni));body.castShadow=body.receiveShadow=true;
  if(uni.grow){ /* the shadow has to follow the changing wall */
   const d=body.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
   d.onBeforeCompile=h=>{h.uniforms.grow=uni.grow;h.vertexShader=h.vertexShader.replace('#include <common>','#include <common>\nattribute float aT;uniform float grow;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=normalize(position)*.13*(1.-grow)*min(aT,1.);')};
  }

  if(stage<2)return[body];
  const druse=small?900:1500,N=s.n+druse,cg=point(s),im=new T.InstancedMesh(cg,crystalMat(s,uni),N),d=new T.Object3D(),up=new T.Vector3(0,1,0),v=new T.Vector3(),ar=new Float32Array(N*2);
  let q=s.seed*100+(side>0?1:2);const rnd=()=>hash(q++,1.7,s.seed);
  for(let i=0;i<N;i++){
   const fill=i>=s.n,ct=i<9?.38+.5*rnd():fill&&i%5===0?1-.12*rnd():rnd()*.985+.015,b=rnd()*Math.PI*2,st=Math.sqrt(1-ct*ct),x=side*ct,y=st*Math.cos(b),z=st*Math.sin(b),r=inner(x,y,z)+.025,lean=fill?.9:.6;
   d.position.set(x*r,y*r*.94,z*r);
   v.set(-x+(rnd()-.5)*lean+side*(1-ct)*.3,-y+(rnd()-.5)*lean,-z+(rnd()-.5)*lean).normalize();
   d.quaternion.setFromUnitVectors(up,v);d.rotateY(rnd()*6.28);
   const giant=i<9?1.45:1,big=Math.pow(rnd(),fill?1:2.4)*(i<9?0:1)+(i<9?1:0),w=giant*(fill?mix(.014,.034,big):mix(s.wid[0],s.wid[1],big)),l=giant*(fill?mix(.05,.12,big):mix(s.len[0],s.len[1],big)*(.8+.4*rnd()));
   d.scale.set(w,l,w*s.flat*mix(.8,1.1,rnd()));d.updateMatrix();im.setMatrixAt(i,d.matrix);
   ar[i*2]=rnd();ar[i*2+1]=(1-.45*ct)*(fill?.6:1);
  }
  cg.setAttribute('aR',new T.InstancedBufferAttribute(ar,2));
  im.castShadow=im.receiveShadow=true;im.frustumCulled=false;
  /* Depth first, so hidden crystal faces never run the expensive shader. */
  const pre=new T.InstancedMesh(cg,new T.MeshBasicMaterial({colorWrite:false,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2}),N);
  pre.instanceMatrix=im.instanceMatrix;pre.frustumCulled=false;pre.renderOrder=-1;
  im.userData={base:im.instanceMatrix.array.slice(),wait:Float32Array.from({length:N},(_,i)=>(i<s.n?.14+.4*hash(i,4,s.seed):.3*hash(i,4,s.seed)))};
  return[body,pre,im];
 }

 yield R;
 /* ---- The stone, its shadow, the light inside, chips and glitter ---- */
 const G=new T.Group(),L=new T.Group(),Q=new T.Group();G.add(L,Q);scene.add(G);
 const uni={glow:{value:0},split:{value:0},thru:{value:0},swing:{value:new T.Vector2()}};Object.defineProperty(uni,'main',{value:true});
 const blob=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);for(let i=0;i<=10;i++){const t=i/10;g.addColorStop(t,`rgba(255,255,255,${Math.pow(1-t,2.2)})`)}x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
 const shade=[0,1].map(()=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:blob,color:0,transparent:true,opacity:.5,depthWrite:false}));m.renderOrder=-2;scene.add(m);return m});
 const core=new T.Sprite(new T.SpriteMaterial({map:blob,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));G.add(core);
 const lamp=new T.PointLight('#fff',0,5,2);lamp.position.set(0,0,1.7);G.add(lamp);

 /* Shards: broken from the shell, so they carry its skin on one side and agate on the fresh faces. */
 const shard=(()=>{const P=[];for(let i=0;i<11;i++){const y=1-2*(i+.5)/11,a=i*2.4+hash(i,1,5),q=Math.sqrt(1-y*y);P.push([Math.cos(a)*q,y,Math.sin(a)*q,.5+.45*hash(i,2,5)])}
  const g=solid(P),n=g.attributes.normal,q=g.attributes.position,t=[];for(let i=0;i<n.count;i++)t.push(n.getY(i)>.15?0:.12+.8*clamp(.5-q.getY(i)*.6));
  g.setAttribute('aT',new T.Float32BufferAttribute(t,1));return g})();
 const CH=calm.matches?0:small?80:130,chips=new T.InstancedMesh(shard,new T.MeshStandardMaterial(),Math.max(1,CH)),cd=[];chips.castShadow=true;chips.frustumCulled=false;chips.visible=false;scene.add(chips);
 for(let i=0;i<CH;i++){const a=hash(i,1,1)*6.28,big=Math.pow(hash(i,5,1),4),sp=(.7+hash(i,2,1)*3.1)*(1-.45*big);cd.push({x:(hash(i,3,1)-.5)*.12,y:Math.cos(a)*.93,z:Math.sin(a)*.93,vx:(hash(i,4,1)-.5)*4.4*(1-.4*big),vy:Math.cos(a)*sp+1.3,vz:Math.sin(a)*sp*.9+.5,r:.011+.085*big,w:(hash(i,6,1)-.5)*(18-11*big),a:.45+.35*hash(i,7,1),b:.8+.6*hash(i,8,1)})}
 /* Dust knocked loose by the break. */
 const PN=calm.matches?0:small?34:60,puff=new T.Points(new T.BufferGeometry(),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{b:{value:0},k:{value:1},px:{value:600},c:{value:new T.Color()},h:{value:new T.Color()}},
  vertexShader:'attribute vec4 q;uniform float b,k,px;varying float a,g;varying float s;void main(){float e=1.-exp(-2.6*b);vec3 d=vec3((q.y-.5)*1.5,cos(q.x)*(.35+q.z*.8),sin(q.x)*(.3+q.z*.7));vec3 p=vec3(0.,cos(q.x)*.86,sin(q.x)*.86)+d*e+vec3(0.,.12*b-.09*b*b,0.);vec4 m=modelViewMatrix*vec4(p*k,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(px*(.10+.34*e*(.5+q.w))/-m.z*k*3.2,420.);a=smoothstep(0.,.05,b)*pow(max(0.,1.-b/1.9),2.)*(.16+.26*q.z);g=exp(-5.*b);s=q.w*40.;}',
  fragmentShader:'uniform vec3 c,h;varying float a,g,s;void main(){vec2 p=gl_PointCoord*2.-1.;float an=atan(p.y,p.x),d=length(p)*1.32*(1.+.13*sin(an*3.+s)+.09*sin(an*5.-s*2.));float f=smoothstep(1.,.05,d);gl_FragColor=vec4(mix(c*(.7-.35*p.y),h*2.2,g*.7),a*f);}'}));
 {const v=[],q=[];for(let i=0;i<Math.max(1,PN);i++){v.push(0,0,0);q.push(hash(i,1,8)*6.283,hash(i,2,8),hash(i,3,8),hash(i,4,8))}puff.geometry.setAttribute('position',new T.Float32BufferAttribute(v,3));puff.geometry.setAttribute('q',new T.Float32BufferAttribute(q,4))}
 puff.frustumCulled=false;puff.visible=false;puff.renderOrder=5;scene.add(puff);
 let burst=-1;const dd=new T.Object3D();

 const DN=small?90:170,dp=[],ds=[];for(let i=0;i<DN;i++){dp.push((hash(i,1,9)-.5)*5.2,(hash(i,2,9)-.5)*3.2,(hash(i,3,9)-.3)*2.4);ds.push(hash(i,4,9))}
 const dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(dp,3));dg.setAttribute('s',new T.Float32BufferAttribute(ds,1));
 const dust=new T.Points(dg,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0},o:{value:0},px:{value:1},c:{value:new T.Color()}},
  vertexShader:'attribute float s;uniform float t,px;varying float a;void main(){vec3 p=position+vec3(sin(t*.21+s*40.)*.16,mod(t*.05*(s+.4)+s*3.,.6)-.3,cos(t*.17+s*30.)*.16);a=pow(.5+.5*sin(t*(.6+s*1.8)+s*90.),4.);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=px*(1.5+s*3.);}',
  fragmentShader:'uniform vec3 c;uniform float o;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*2.5,o*a*smoothstep(1.,0.,d));}'}));
 dust.frustumCulled=false;scene.add(dust);

 /* Light thrown onto the backdrop by the open crystals. */
 const caus=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},o:{value:0},c:{value:new T.Color()},e:{value:new T.Vector2()}},
  vertexShader:'varying vec2 v;void main(){v=(uv-.5)*12.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;uniform float t,o;uniform vec3 c;uniform vec2 e;
   float web(vec2 q){vec2 i=q;float a=1.;for(int n=0;n<4;n++){float k=t*(1.-3.5/float(n+1));i=q+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));a+=1./length(vec2(q.x/(sin(i.x+k)/.005),q.y/(cos(i.y+k)/.005)));}a=1.17-pow(a/4.,1.4);return pow(abs(a),8.);}
   void main(){float d=min(length((v-e)*vec2(1.,1.1)),length((v+e)*vec2(1.,1.1)));float m=smoothstep(3.6,.9,d);
    float w=clamp(web(v*1.5-250.),0.,1.4);gl_FragColor=vec4(c,clamp(w*m*o*1.1+m*o*.05,0.,.75));}`}));
 /* The paper the first stone stands on. The page paints the colour; this only lays the stone's real shadow over it, and the light from its cracks. */
 const bounce=scene.children.filter(o=>o.isDirectionalLight)[2];
 const deckU={smap:{value:null},smat:{value:new T.Matrix4()},c:{value:new T.Color()},tone:{value:new T.Color()},fall:{value:0},g:{value:0},sh:{value:0},wd:{value:0},r:{value:1}};
 const deck=new T.Mesh(new T.PlaneGeometry(40,16),new T.ShaderMaterial({uniforms:deckU,transparent:true,depthWrite:false,vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader:`#include <packing>
   uniform sampler2D smap;uniform mat4 smat;uniform vec3 c,tone;uniform float fall,g,sh,wd,r;varying vec3 w;${NOISE}
   void main(){float near=smoothstep(3.9,.5,w.z)*smoothstep(-7.5,-3.,w.z),ph=hh(vec3(gl_FragCoord.xy,1.))*6.28,cs=0.;
    /* The cast shadow, softer the further it falls from the stone. */
    vec4 q=smat*vec4(w,1.);vec3 s=q.xyz/q.w;
    if(fall>.01&&s.z<1.){float gap=0.,hits=0.;
     for(int i=0;i<10;i++){float f=float(i),a=f*2.4+ph;vec2 u=s.xy+vec2(cos(a),sin(a))*sqrt((f+.5)/10.)*.05;float d=unpackRGBAToDepth(texture2D(smap,u));if(d<s.z-.002&&u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.){gap+=s.z-d;hits+=1.;}}
     if(hits>0.){float rr=clamp(gap/hits*.2,.002,.07);for(int i=0;i<18;i++){float f=float(i),a=f*2.4+ph;vec2 u=s.xy+vec2(cos(a),sin(a))*sqrt((f+.5)/18.)*rr;cs+=step(unpackRGBAToDepth(texture2D(smap,u)),s.z-.0015);}cs*=fall*near/18.;}}
    /* Shadow under each half, darkest where it nearly touches. */
    float d1=length((w.xz-vec2(-wd,0.))*vec2(1.,1.5)),d2=length((w.xz-vec2(wd,0.))*vec2(1.,1.5)),sd=min(d1,d2)/r,sa=1.-(1.-sh*(.62*exp(-sd*sd*3.6)+.26*exp(-sd*sd*.9)))*(1.-cs);
    /* Light spilling from the cracks and crystals. */
    float ga=clamp(g*exp(-dot(w.xz,w.xz)*.16/(r*r))*(.6+.5*vn(vec3(w.xz*vec2(1.6,2.4),2.))),0.,.8);
    gl_FragColor=vec4((tone*sa+c*c*1.4*ga)/max(sa+ga,.001),1.-(1.-sa)*(1.-ga));}`}));
 deck.onBeforeRender=()=>{deckU.smap.value=sun.shadow.map?sun.shadow.map.texture:null;deckU.smat.value.copy(sun.shadow.matrix)};
 deck.rotation.x=-Math.PI/2;deck.renderOrder=-2;scene.add(deck);
 caus.position.z=-2.6;caus.scale.set(12,12,1);caus.renderOrder=-3;scene.add(caus);

 function clear(g){while(g.children.length){const o=g.children[0];g.remove(o);o.geometry.dispose();o.material.dispose();o.dispose&&o.dispose()}}
 /* The first stone's halves are built one at a time, each in its own turn. */
 yield R;
 let first=[cur,shell(-1,STONES[cur],uni)];
 yield R;
 first.push(shell(1,STONES[first[0]],uni));
 const remake=()=>{const s=STONES[cur],[l,q]=first&&first[0]===cur?first.slice(1):[shell(-1,s,uni),shell(1,s,uni)];first=null;clear(L);clear(Q);L.add(...l);Q.add(...q);
  chips.material.dispose();chips.material=rockMat(s,true);burst=-1;chips.visible=false;
  core.material.color.copy(col(s.base));lamp.color.copy(col(s.base));dust.material.uniforms.c.value.copy(col(s.base));puff.material.uniforms.c.value.copy(col(s.rock[1]));puff.material.uniforms.h.value.copy(col(s.base));caus.material.uniforms.c.value.copy(col(s.tint));zoom=0;pictures()};

 yield R;
 /* ---- HDR pipeline: 4x multisampling, two-size bloom, filmic tone curve, transparent ground ---- */
 const fs=new T.Scene(),fc=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2));quad.frustumCulled=false;fs.add(quad);
 const pass=(u,f)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,blending:T.NoBlending,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+f});
 const half={type:T.HalfFloatType,format:T.RGBAFormat,depthBuffer:false};
 let main=new T.WebGLMultisampleRenderTarget(4,4,{type:T.HalfFloatType,format:T.RGBAFormat});main.samples=4;
 let bl=[0,1,2,3].map(()=>new T.WebGLRenderTarget(4,4,half));
 const bright=pass({m:{value:main.texture}},'uniform sampler2D m;void main(){vec3 c=min(texture2D(m,v).rgb,vec3(9.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.7,4.,l),1.);}');
 const blur=pass({m:{value:null},d:{value:new T.Vector2()}},'uniform sampler2D m;uniform vec2 d;void main(){vec4 s=texture2D(m,v)*.1964;s+=(texture2D(m,v+d*1.41)+texture2D(m,v-d*1.41))*.2969;s+=(texture2D(m,v+d*3.29)+texture2D(m,v-d*3.29))*.0945;s+=(texture2D(m,v+d*5.2)+texture2D(m,v-d*5.2))*.0104;gl_FragColor=s;}');
 let rayRT=new T.WebGLRenderTarget(4,4,half);const rays=pass({m:{value:bl[0].texture},c:{value:new T.Vector2(.5,.5)},k:{value:0},t:{value:0},as:{value:1}},`uniform sampler2D m;uniform vec2 c;uniform float k,t,as;
  void main(){vec2 d=c-v;vec3 S=vec3(0.);for(int i=0;i<44;i++)S+=texture2D(m,v+d*(float(i)+.5)/44.*1.08).rgb;
   vec2 e=-d*vec2(as,1.);float a=atan(e.y,e.x),f=sin(a*5.+t*.7)*.5+sin(a*11.-t*.9+1.3)*.3+sin(a*23.+t*.5)*.2;
   f=pow(clamp(.5+.5*f,0.,1.),2.2);gl_FragColor=vec4(S/44.*(.45+2.1*f)*k*1.25/(1.+13.*dot(e,e)*(.4+dot(e,e)*2.2)),1.);}`);
 let ldrRT=new T.WebGLRenderTarget(4,4,{format:T.RGBAFormat,depthBuffer:false});
 /* Final edge smoothing. Transparency counts as contrast too, so outlines against the page are smoothed. */
 const edge=pass({m:{value:null},px:{value:new T.Vector2()}},`uniform sampler2D m;uniform vec2 px;
  float l(vec4 c){return dot(c.rgb,vec3(.3,.59,.11))+c.a*.5;}
  void main(){vec4 c=texture2D(m,v);float M=l(c),a=l(texture2D(m,v+px*vec2(-1.,-1.))),b=l(texture2D(m,v+px*vec2(1.,-1.))),d=l(texture2D(m,v+px*vec2(-1.,1.))),e=l(texture2D(m,v+px));
   float lo=min(M,min(min(a,b),min(d,e))),hi=max(M,max(max(a,b),max(d,e)));
   if(hi-lo<max(.04,hi*.09)){gl_FragColor=c;return;}
   vec2 g=vec2((d+e)-(a+b),(a+d)-(b+e));float f=max((a+b+d+e)*.03,.008);g=clamp(g/(min(abs(g.x),abs(g.y))+f),-8.,8.)*px;
   vec4 A=.5*(texture2D(m,v+g*(1./3.-.5))+texture2D(m,v+g*(2./3.-.5))),B=A*.5+.25*(texture2D(m,v-g*.5)+texture2D(m,v+g*.5));float L=l(B);
   gl_FragColor=L<lo||L>hi?A:B;}`);
 const comp=pass({gr:{value:0},sd:{value:0},ry:{value:rayRT.texture},m:{value:main.texture},a:{value:bl[0].texture},b:{value:bl[2].texture},k:{value:1}},`uniform sampler2D m,a,b,ry;uniform float k,gr,sd;
  vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  vec3 enc(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));}
  void main(){vec4 c=texture2D(m,v);
   float al=clamp(c.a,0.,1.);vec3 g=(texture2D(a,v).rgb*.17+texture2D(b,v).rgb*.20)*k,q=texture2D(ry,v).rgb;
   vec3 x=c.rgb/max(al,.001);x=enc(film(x*.86+(g+q*.4)*step(.5,al)));
   if(gr>.001){float y=dot(x,vec3(.3,.59,.11));vec3 t=x*x*(3.-2.*x);t=mix(t,x,.45)+mix(vec3(-.008,.004,.022),vec3(.022,.006,-.018),smoothstep(.1,.75,y));   /* cool shadows, warm highlights */
    float gn=fract(sin(dot(floor(gl_FragCoord.xy/1.5)+sd,vec2(12.9898,78.233)))*43758.5453)-.5;x=mix(x,clamp(t+gn*.055*(1.-y),0.,1.),gr);}
   vec3 halo=enc(film(g+q));halo*=smoothstep(.02,.4,max(halo.r,max(halo.g,halo.b)))*(1.-al)*.75;
   float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)/255.;
   gl_FragColor=vec4(x*al+halo+n*al,min(1.,al+max(halo.r,max(halo.g,halo.b))*.5));}`);
 let depthRT=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,format:T.RGBAFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter}),dofRT=new T.WebGLRenderTarget(4,4,half);
 const depthMat=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:'varying float z;void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\np=modelViewMatrix*p;z=-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:'varying float z;void main(){gl_FragColor=vec4(z,0.,0.,1.);}'});
 const lens=pass({n:{value:null},m:{value:main.texture},z:{value:depthRT.texture},f:{value:3},a:{value:0},cn:{value:28},px:{value:new T.Vector2()}},`uniform sampler2D m,z,n;uniform float f,a,cn;uniform vec2 px;
  float coc(vec2 u){float d=texture2D(z,u).r;d=d<.01?f+3.:d;return clamp(abs(d-f)/d*2.7-.1,0.,1.)*a;}
  void main(){float c0=coc(v),d0=texture2D(z,v).r,W=1.;vec4 S=min(texture2D(m,v),vec4(12.));
   float rot=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
   for(int i=1;i<28;i++){if(float(i)>=cn)break;float q=sqrt(float(i)/cn),an=float(i)*2.39996+rot;vec2 u=v+vec2(cos(an),sin(an))*q*px;
    float c=coc(u),d=texture2D(z,u).r;if(d>d0)c=min(c,c0);float w=smoothstep(q-.12,q+.04,c);vec4 t=texture2D(n,u);w*=1.+.35*max(t.g,t.b);S+=t*w;W+=w;}
   gl_FragColor=S/W;}`);
 let softRT=new T.WebGLRenderTarget(4,4,half);
 const soft=pass({m:{value:null},px:{value:new T.Vector2()}},`uniform sampler2D m;uniform vec2 px;
  void main(){vec4 S=vec4(0.);float W=0.;for(int y=0;y<3;y++)for(int x=0;x<3;x++){vec4 c=min(texture2D(m,v+(vec2(float(x),float(y))-1.)*px*1.6),vec4(12.));float w=1./(1.+max(c.r,max(c.g,c.b))*.6);S+=c*w;W+=w;}gl_FragColor=S/W;}`);
 const tidy=pass({m:{value:dofRT.texture},z:{value:depthRT.texture},f:{value:3},a:{value:0},px:{value:new T.Vector2()}},`uniform sampler2D m,z;uniform float f,a;uniform vec2 px;
  void main(){float d=texture2D(z,v).r;d=d<.01?f+3.:d;float c=smoothstep(.05,.45,clamp(abs(d-f)/d*2.7-.1,0.,1.)*a);
   vec4 s=texture2D(m,v),S=s;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)if(x!=0||y!=0)S+=texture2D(m,v+vec2(float(x),float(y))*px*1.6);
   gl_FragColor=mix(s,S/9.,c);}`);let tidyRT=new T.WebGLRenderTarget(4,4,half);
 let flash=1,rayed=true,calmShade=false;R.shadowMap.autoUpdate=false;
 const go=(m,t)=>{quad.material=m;R.setRenderTarget(t);R.render(fs,fc)};
 /* Each scene keeps its own buffers, so moving between them allocates nothing. Phones share one set to save memory. */
 const kits={hero:{main,bl,rayRT,depthRT,dofRT,tidyRT,ldrRT,softRT}},screenEl=R.domElement;
 function size(w,h,role='hero'){
  const id=small?'hero':role,k=kits[id]||(kits[id]={main:Object.assign(main.clone(),{samples:4}),bl:bl.map(o=>o.clone()),rayRT:rayRT.clone(),depthRT:depthRT.clone(),dofRT:dofRT.clone(),tidyRT:tidyRT.clone(),ldrRT:ldrRT.clone(),softRT:softRT.clone()});
  ({main,bl,rayRT,depthRT,dofRT,tidyRT,ldrRT,softRT}=k);rayed=true;
  if(k.w!==w||k.h!==h){k.w=w;k.h=h;for(const o of[main,dofRT,tidyRT,ldrRT])o.setSize(w,h);depthRT.setSize(w,h);for(const o of[rayRT,softRT,bl[0],bl[1]])o.setSize(w>>2||1,h>>2||1);for(const o of[bl[2],bl[3]])o.setSize(w>>4||1,h>>4||1)}
  /* The page scenes draw in a corner of the main canvas and are copied out. */
  if(role==='hero'||role==='film'){if(screenEl.width!==w||screenEl.height!==h)R.setSize(w,h,false)}
  else if(screenEl.width<w||screenEl.height<h)R.setSize(Math.max(w,screenEl.width),Math.max(h,screenEl.height),false);
  R.setViewport(0,0,w,h);
  lens.uniforms.m.value=main.texture;lens.uniforms.n.value=softRT.texture;soft.uniforms.px.value.set(1/w,1/h);lens.uniforms.z.value=tidy.uniforms.z.value=depthRT.texture;tidy.uniforms.m.value=dofRT.texture;
  rays.uniforms.m.value=comp.uniforms.a.value=bl[0].texture;comp.uniforms.b.value=bl[2].texture;comp.uniforms.ry.value=rayRT.texture;edge.uniforms.m.value=ldrRT.texture;edge.uniforms.px.value.set(1/w,1/h);
  tidy.uniforms.px.value.set(1/w,1/h);lens.uniforms.px.value.set(h/w*.021,.021);rays.uniforms.as.value=w/h;
 }
 const lift=(x,w,h)=>{x.clearRect(0,0,w,h);x.drawImage(screenEl,0,screenEl.height-h,w,h,0,0,w,h)};
 function draw(sc,c,blurry=0,focus=3,beam=0){
  if(sc!==scene&&!calmShade)R.shadowMap.needsUpdate=true;comp.uniforms.k.value=sc===scene?flash:1;if(sc!==scene){comp.uniforms.gr.value=sc===yard||sc===tray?mood:0}
  R.setRenderTarget(main);R.clear();R.render(sc,c);
  let src=main;
  if(blurry>.01){
   const hide=[deck,cove,motes,caus,core,dust,puff,...shade],vis=hide.map(o=>o.visible);hide.forEach(o=>o.visible=false);
   sc.overrideMaterial=depthMat;const au=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;
   R.setRenderTarget(depthRT);R.clear();R.render(sc,c);
   R.shadowMap.autoUpdate=au;sc.overrideMaterial=null;hide.forEach((o,i)=>o.visible=vis[i]);
   soft.uniforms.m.value=main.texture;go(soft,softRT);lens.uniforms.f.value=focus;lens.uniforms.a.value=blurry;lens.uniforms.cn.value=blurry<.62?16:28;go(lens,dofRT);tidy.uniforms.f.value=focus;tidy.uniforms.a.value=blurry;go(tidy,tidyRT);src=tidyRT;
  }
  bright.uniforms.m.value=comp.uniforms.m.value=src.texture;
  go(bright,bl[0]);
  for(const[i,n]of[[0,2],[2,2]]){
   if(i){blur.uniforms.m.value=bl[0].texture;blur.uniforms.d.value.set(1/bl[2].width,0);go(blur,bl[2])}
   for(let k=0;k<n;k++){blur.uniforms.m.value=bl[i].texture;blur.uniforms.d.value.set(1/bl[i].width,0);go(blur,bl[i+1]);blur.uniforms.m.value=bl[i+1].texture;blur.uniforms.d.value.set(0,1/bl[i].height);go(blur,bl[i])}
  }
  rays.uniforms.k.value=beam;if(beam>0||rayed){go(rays,rayRT);rayed=beam>0}
  go(comp,ldrRT);go(edge,null);
 }

 $('#msg').remove();$('.scrim').before(R.domElement);btn.disabled=false;

 /* Slow device: trade pixels for smoothness. Screens show frames on a fixed beat, so one step down often changes nothing
    you can measure; keep going to the floor before judging. If even that doesn't help, the browser is capping the
    frame rate, so put the sharpness back and stop. */
 function tuner(read,write,floor){let from=0,base=0,took=[],done=false;return dt=>{
  if(done||took.push(dt)<30)return;const mid=took.sort((a,b)=>a-b)[15];took=[];
  if(mid<=.021){from=0;return}
  if(!from){from=read();base=mid}
  if(read()>floor)return write(Math.max(floor,read()*.74));
  done=true;if(mid>base*.92)write(from)}}
 let vw=5,tall=false,crisp=1;const dpr=Math.min(devicePixelRatio,2);
 const heroEl=$('.hero');
 let owner='',filming=heroEl.classList.contains('film'),filmPx=1.5e6;
 /* The shut stone stands in for the O of ROCK: in one line on a wide screen, two by two on a tall one.
    Everything is measured from the real letters, then the camera is slid so the stone fills the gap. */
 const glyphs=[...document.querySelectorAll('.spell>*')],lits=[...document.querySelectorAll('.spell i')],SP={W:1,H:1,mid:0,x:0,y:0,size:1.95,d:1};
 const pen=document.createElement('canvas').getContext('2d');
 function spell(W,H,h,mid){
  pen.font='400 100px "Dela Gothic One",Impact,sans-serif';
  const m=[...'RCK'].map(c=>{const q=pen.measureText(c);return{l:q.actualBoundingBoxLeft/100,w:(q.actualBoundingBoxLeft+q.actualBoundingBoxRight)/100}}),q=pen.measureText('K'),cap=q.actualBoundingBoxAscent/100,
   base=(1+(q.fontBoundingBoxAscent-q.fontBoundingBoxDescent)/100)/2; /* where the baseline falls in a line one em tall */
  const unit=h/5.36,gut=Math.max(W*.04,16),wide=W-2*gut,box=heroEl.getBoundingClientRect().top,topOf=q=>$(q).getBoundingClientRect().top-box,gap=.045,R_=m[0].w+gap,CK=m[1].w+m[2].w+gap;
  const plan=two=>{
   const end=two?topOf('#line'):Math.min(topOf('#line'),topOf('#hold')),lead=Math.min(Math.max(16,W*(two?.062:.026)),Math.max(14,H*.045)),top=stage.offsetTop+lead*(two?1.7:H<540?.2:1.5),room=end-top-H*.03;
   if(two){
    const em=Math.min(wide/CK,room/(2*cap+.34)),d=Math.min((CK-R_)*em,cap*em*1.3),left=(W-CK*em)/2,y0=top+(room-(2*cap+.34)*em)/2+(cap+.14)*em,y1=y0+(cap+.12)*em;
    return{em,d,lead,cx:left+(R_+CK)*em/2,cy:y0-d*.5+em*.03,at:[[left,y0],[left,y1],[left+(m[1].w+gap)*em,y1]]};
   }
   const k=1.42*cap,em=Math.min(wide/(R_+CK+gap*.4+k),room/k),d=k*em,left=(W-(R_+CK+gap*.4)*em-d)/2,y0=top+(room+d)/2-em*.02,cx=left+(m[0].w+gap*.7)*em+d/2,c=cx+d/2+gap*.7*em;
   return{em,d,lead,cx,cy:y0-d*.5+em*.02,at:[[left,y0],[c,y0],[c+(m[1].w+gap)*em,y0]]};
  };
  const one=plan(false),two_=W<H?plan(true):one,pair=two_.d>one.d,{em,d,lead,cx,cy,at}=pair?two_:one;
  glyphs.forEach((g,i)=>{if(!i){g.style.fontSize=lead+'px';g.style.left=at[0][0]+'px';g.style.top=at[0][1]-cap*em-lead*1.6+'px';return}
   g.style.fontSize=em+'px';g.style.left=at[i-1][0]+m[i-1].l*em+'px';g.style.top=at[i-1][1]-base*em+'px';
   g.style.setProperty('--gx',cx-parseFloat(g.style.left)+'px');g.style.setProperty('--gy',cy-parseFloat(g.style.top)+'px');g.style.setProperty('--reach',d*1.7+'px')});
  const spellEl=$('.spell');spellEl.classList.toggle('row',!pair);
  Object.assign(SP,{W,H,mid,pair,x:cx,y:cy,d,size:d/(1.93*unit)});heroEl.classList.add('spelt');
 }
 const fit=()=>{const W=heroEl.clientWidth,H=heroEl.clientHeight,h=stage.clientHeight,mid=stage.offsetTop+h/2;if(!W||!h)return;
  owner='hero';
  const k=Math.min(dpr,Math.max(filming?.7:1,Math.sqrt((filming?filmPx:2.3e6)/(W*H))))*(filming?1:crisp); /* at most about 2.3 million pixels, fewer in the moving shots, which do more work per frame */
  size(Math.round(W*k),Math.round(H*k),filming?'film':'hero');
  cam.fov=2*Math.atan(Math.tan(Math.PI/12)*H/h)*180/Math.PI;cam.aspect=W/H;cam.setViewOffset(W,H,0,H/2-mid,W,H);
  vw=5.36*W/h;tall=W/h<1.05;spell(W,H,h,mid);dust.material.uniforms.px.value=k*1.3};
 yield R;
 const ro=new ResizeObserver(fit);ro.observe(stage);ro.observe(heroEl);fit();document.fonts.load('400 20px "Dela Gothic One"').then(()=>{faces.length=0;fit()},()=>{});

 /* The daylight set: a sweep of coloured paper, floor curving up into wall, and one sun.
    Everything outside a stone is shown here; the dark is kept for the inside. */
 const tray=new T.Scene(),view=new T.PerspectiveCamera(24,1,.1,40),key=lights(tray),edgeLight=tray.children.filter(o=>o.isDirectionalLight)[1],FLOOR=-.96,SEE=new T.Vector3(),SUN={x:-.4,y:.62,s:1};
 /* The paper has to come out of the lens exactly the colour of the page, so work the tone curve backwards. */
 const paper=h=>{const c=col(h),f=x=>(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);for(const k of['r','g','b']){let a=0,b=12;for(let i=0;i<30;i++){const m=(a+b)/2;f(m*.86)<Math.min(c[k],.9)?a=m:b=m}c[k]=a}return c};
 const coveU={c:{value:new T.Color()},n:{value:new T.Color()},tint:{value:new T.Color()},sunD:{value:new T.Vector3()},at:{value:new T.Vector4()},smap:{value:null},smat:{value:new T.Matrix4()},word:{value:null},box:{value:new T.Vector4(0,0,1,1)},ink:{value:0},lift:{value:0},dim:{value:1}};let caster=key;
 const cove=(()=>{const pr=[],R_=2.4,z0=-1.5;pr.push([9,FLOOR],[z0,FLOOR]);for(let i=1;i<=18;i++){const a=i/18*Math.PI/2;pr.push([z0-R_*Math.sin(a),FLOOR+R_*(1-Math.cos(a))])}pr.push([z0-R_,14]);
  const pos=[],nor=[],idx=[];pr.forEach(([z,y],i)=>{const a=clamp((i-1)/18)*Math.PI/2;for(const x of[-40,40]){pos.push(x,y,z);nor.push(0,Math.cos(a),Math.sin(a))}if(i)idx.push(i*2-2,i*2-1,i*2,i*2,i*2-1,i*2+1)});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);
  const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:coveU,side:T.DoubleSide,depthWrite:false,vertexShader:'varying vec3 w,nn;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;nn=normal;gl_Position=projectionMatrix*viewMatrix*q;}',
   fragmentShader:`#include <packing>
    uniform vec3 c,n,tint,sunD;uniform vec4 at,box;uniform sampler2D smap,word;uniform mat4 smat;uniform float ink,lift,dim;varying vec3 w,nn;${NOISE}
    void main(){vec3 N=normalize(nn);
     /* The stone's real shadow. How soft it is depends on how far the edge that casts it is from the paper, as with a real sun and thin cloud. */
     vec4 q=smat*vec4(w,1.);vec3 s=q.xyz/q.w;float ph=hh(vec3(gl_FragCoord.xy,1.))*6.28,gap=0.,hits=0.,sh=0.;
     for(int i=0;i<10;i++){float f=float(i),a=f*2.4+ph;float d=unpackRGBAToDepth(texture2D(smap,s.xy+vec2(cos(a),sin(a))*sqrt((f+.5)/10.)*.034));if(d<s.z-.002){gap+=s.z-d;hits+=1.;}}
     if(hits>0.){float r=clamp(gap/hits*.24,.0016,.05);for(int i=0;i<18;i++){float f=float(i),a=f*2.4+ph;sh+=step(unpackRGBAToDepth(texture2D(smap,s.xy+vec2(cos(a),sin(a))*sqrt((f+.5)/18.)*r)),s.z-.0015);}sh/=18.;}
     /* Skylight that the stone blocks: a ball of its size, close to the paper. */
     vec3 e=at.xyz-w;float dd=length(e),occ=clamp(dot(N,e/dd),0.,1.)*min(1.,at.w*at.w/(dd*dd));
     float sun=max(dot(N,sunD),0.)/max(sunD.y,.2),sky=mix(1.,.93,N.z);
     float L=.36*sky*(1.-.8*smoothstep(0.,.8,occ))+.64*mix(sun,1.,.72)*(1.-sh);
     L*=1.+.06*exp(-dot(w.xy-vec2(at.x,.6),w.xy-vec2(at.x,.6))*.12)-.10*smoothstep(2.5,8.,length(w.xz-at.xz));
     L*=1.+(vn(vec3(w.xz*vec2(90.,90.)+w.y*70.,1.))-.5)*.022+(vn(vec3(w.xy*1.1,w.z))-.5)*.03;   /* paper has a tooth */
     vec3 col=c;
     vec2 u=(gl_FragCoord.xy-box.xy)/box.zw;if(ink>0.&&u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.)col=mix(col,n,texture2D(word,u).a*ink);
     /* Shade on coloured paper is that colour again, not grey; crystals lend a little of theirs. */
     col*=mix(pow(max(c/max(c.r,max(c.g,c.b)),.04),vec3(.13)),vec3(1.),smoothstep(.25,1.,L))*L;
     col+=tint*tint*lift*sh*exp(-dd*dd*.55)*.16;
     gl_FragColor=vec4(col*dim,1.);}`}));
  m.renderOrder=-4;m.frustumCulled=false;m.onBeforeRender=()=>{coveU.smap.value=caster.shadow.map?caster.shadow.map.texture:null;coveU.smat.value.copy(caster.shadow.matrix)};tray.add(m);return m})();
 /* Where the sun stands: round from the left, up from the ground. */
 function shine(az,up,power){const c=Math.cos(up)*8.6;key.position.set(Math.sin(az)*c,Math.sin(up)*8.6,Math.cos(az)*c);key.intensity=power;coveU.sunD.value.copy(key.position).normalize()}
 const set=STONES.map((_,i)=>({i,cv:$('#shot'+i),row:$('#shot'+i).closest('.row'),g:null,turn:calm.matches?1:0,x:0,y:0,was:'',drawn:0,last:-1}));
 let gone2=0,bt=0;
 function raise(i){const o=set[i];o.u={glow:{value:.05},night:{value:0},torch:{value:new T.Vector4(0,0,0,.8)},swing:{value:new T.Vector2()},thru:{value:0}};o.g=new T.Group();o.g.add(...shell(1,STONES[i],o.u));
  const a=o.g.children[0].geometry.attributes.position,h=o.hull=[];for(let j=0;j<a.count*.66;j+=9)h.push(new T.Vector3().fromBufferAttribute(a,j));
  tray.add(o.g);if(!seen)return;pose(o);fit();render()}
 function pose(o){
  const W=o.W||o.cv.clientWidth,H=o.H||o.cv.clientHeight,still=calm.matches,narrow=!o.W&&innerWidth<=800;if(!W||!H)return;
  const k=o.W?1:Math.min(dpr,Math.max(1,Math.sqrt(1.45e6/(W*H))))*sharp,w=Math.round(W*k),h=Math.round(H*k),tag=(o.W?'snap':'reel')+w+'x'+h;
  if(owner!==tag){size(w,h,o.W?'snap':'grow');owner=tag}
  if(o.cv.width!==w||o.cv.height!==h){o.cv.width=w;o.cv.height=h}
  for(const q of set)if(q.g)q.g.visible=q.g===o.g;whole.visible=false;
  const s=STONES[o.i],bold=s.bold||1,dir=o.i%2?-1:1,u=o.turn,spin=sm(clamp((u-.12)/.56)),lit=sm(clamp((u-.34)/.42)),idle=still?0:bt;
  /* The stone rolls on the floor: its lowest point always touches. */
  o.g.rotation.set(.08+o.y*.12,1.27-Math.PI*1.05*(1-spin)*dir+(u-.5)*.16+o.x*.22+Math.sin(idle*.33)*.05,Math.sin(spin*Math.PI)*.10*dir);
  let lo=9;o.g.position.set(0,0,0);o.g.updateMatrixWorld(true);for(const q of o.hull)lo=Math.min(lo,SEE.copy(q).applyMatrix4(o.g.matrixWorld).y);o.g.position.y=FLOOR-lo-.012;o.g.updateMatrixWorld(true);
  /* The camera stands where a photographer would, a little above the stone, and leans in as it turns. */
  /* On a small phone the text comes first: the stone takes only the room between its name and the words. */
  if(narrow&&o.fitted!==W+'x'+H){o.fitted=W+'x'+H;const t=H*.085+Math.min(W*.94/face(o.i).r,H*.5)*.8,b=o.cv.nextElementSibling.offsetTop-12;o.room=[Math.max(60,(b-t)/2),Math.max(0,H/2-(t+b)/2)]}
  const tight=narrow&&o.room[0]<Math.min(W*.35,H*.205),px=o.px||(narrow?Math.min(W*.35,H*.205,o.room[0]):Math.min(W*.215,H*.30)),far=mix(7.3,6.5,sm(u)),side=mix(-.45,.1,sm(u))*dir+(still?0:Math.sin(bt*.21)*.05);
  const off=o.W||narrow?0:Math.min(W*.2,H*.4)*dir,up=o.W?(o.px<300?H*.1:0):tight?o.room[1]:narrow?H*.085:-H*.085;
  /* One day passes as you scroll: a low sun behind the stone, then high and round to the front, so its shadow swings like a sundial's. */
  shine(mix(1.95,.62,lit)*dir,mix(.36,.86,lit),mix(2.2,2.7,lit)*(1+(bold-1)*.2*lit));
  edgeLight.position.set(-5.2*dir,2.6,-5.4);edgeLight.intensity=mix(.9,1.3,lit);
  o.g.children[0].material.envMapIntensity=.62;
  const sw=mix(-1.5,0,lit)*dir+(still?0:Math.sin(bt*.4)*.3*lit);o.u.swing.value.set(Math.sin(sw),Math.cos(sw)-1);
  o.u.night.value=0;o.u.thru.value=.22*lit;o.u.glow.value=.02;
  coveU.c.value.copy(paper(s.c));coveU.n.value.copy(paper(s.o));coveU.tint.value.copy(col(s.tint));coveU.lift.value=lit;coveU.at.value.set(0,FLOOR+.92,o.g.position.z,.95);
  /* The shadow only needs every third frame while the stone just idles. */
  const moved=posed!==o||Math.abs(o.last-u)>.0008;posed=o;o.last=u;
  aim(W,H,px,side*1.6,1.15,far,off,up);name(o,W,H,w,h,u,lit,dir,narrow);mood=.25;expose(o.cv.getContext('2d'),w,h,moved||beat2++%3===0);
 }
 /* The stone's name, printed large on the paper behind it: the paper's own light and shadow fall across the letters. */
 const faces=[];
 function face(i){if(faces[i])return faces[i];
  const c=document.createElement('canvas'),x=c.getContext('2d'),f='400 200px "Dela Gothic One",Impact,sans-serif';x.font=f;const m=x.measureText(STONES[i].name);
  c.width=Math.ceil(m.width)+16;c.height=250;x.font=f;x.fillStyle='#fff';x.fillText(STONES[i].name,8,190);const map=new T.CanvasTexture(c);map.generateMipmaps=false;map.minFilter=T.LinearFilter;return faces[i]={map,r:c.width/c.height}}
 /* Drawn and sent to the graphics chip while nobody is waiting. */
 function paintSign(i){if(!faces[i])R.initTexture(face(i).map)}
 function name(o,W,H,w,h,u,lit,dir,narrow){
  coveU.ink.value=o.W?0:clamp(lit*1.6);if(o.W)return;
  const f=face(o.i),k=w/W,wpx=Math.min(W*(narrow?.94:.9),H*(narrow?.5:H<600?.31:.40)*f.r),hpx=wpx/f.r,top=narrow?H*.085:H*.065,x=(W-wpx)/2+(calm.matches?0:(u-.86)*W*(narrow?.02:.09)*-dir);
  coveU.word.value=f.map;coveU.box.value.set(x*k,h-(top+hpx)*k,wpx*k,hpx*k);
 }
 let posed=null,beat2=0;
 /* A still of a real stone for the rest of the page: the slabs in the scratch test, and the ones opened at the end. */
 const taken=new Set();
 function snap(i,cv,W,H,px){
  if(!cv||!set[i].g||taken.has(cv))return;taken.add(cv);
  pose({...set[i],cv,W,H,px,turn:.86,x:i===2?.9:0,y:0,last:-1});cv.parentElement.classList.add('real');
  if(seen){fit();render()}cue('drawn');
 }
 const slabs=()=>STONES.map((s,i)=>()=>snap(i,$('#slab'+i),s.mohs>5?1400:760,240,s.mohs>5?1050:620));
 /* The same stones still shut, cut out so each can stand on its own colour at the end of the page. */
 function shut(i){
  const cv=$('#shut'+i),o=set[i],W=960,H=720;if(taken.has(cv))return;if(!o.g)raise(i);taken.add(cv);
  size(W,H,'snap');owner='snap';cv.width=W;cv.height=H;for(const q of set)if(q.g)q.g.visible=q===o;whole.visible=cove.visible=false;
  o.g.position.set(0,0,0);o.g.rotation.set(.12,[-2,4.55,-1.75][i],.06);
  if(caster!==key){caster=key;tray.add(cove)}cove.visible=false;
  shine(-.47,.7,2.7);edgeLight.position.set(5,3.4,-3.6);edgeLight.intensity=2.2;o.g.children[0].material.envMapIntensity=.62;
  o.u.night.value=o.u.thru.value=o.u.glow.value=0;
  aim(W,H,262,0,.5,6.6,0,0);mood=0;draw(tray,view);lift(cv.getContext('2d'),W,H);
  cove.visible=true;posed=null;for(const q of set)q.was='';cv.parentElement.classList.add('stood');
  if(seen){fit();render()}cue('drawn');
 }
 /* Nobody at the top of the page needs these yet, so they wait until the visitor is a few screens away. */
 let nearEnd=false;const ending=()=>nearEnd?STONES.map((q,i)=>()=>shut(i)):[];
 {const io=new IntersectionObserver(([e])=>{if(e.isIntersecting)soon()},{rootMargin:'300% 0px'}),soon=()=>{io.disconnect();if(nearEnd)return;nearEnd=true;jobs.unshift(...ending());clearTimeout(timer);timer=setTimeout(work,100)};io.observe($('#vug'));document.addEventListener('vug:menu',soon)}
 const keep=i=>()=>snap(i,$('#kept'+i),960,760,232);
 document.addEventListener('vug:open',e=>{jobs.push(keep(e.detail.i));clearTimeout(timer);timer=setTimeout(work,1200)});
 function aim(W,H,px,x,y,z,off,up){
  view.fov=2*Math.atan(H/2/px*1.02/6.6)*180/Math.PI;view.aspect=W/H;view.position.set(x,y,z);view.lookAt(0,-.12,0);view.setViewOffset(W,H,off,up,W,H);view.updateMatrixWorld(true);
 }
 function expose(cx,w,h,fresh){
  if(caster!==key){caster=key;tray.add(cove);cove.visible=true;coveU.dim.value=1}
  if(fresh)R.shadowMap.needsUpdate=true;const had=calmShade;calmShade=true;draw(tray,view);calmShade=had;lift(cx,w,h);
 }
 function bench(dt){
  const still=calm.matches,H=innerHeight;let best=null,most=0;if(!still)bt+=dt;gone2++;
  for(const o of set){const b=o.cv.getBoundingClientRect();o.b=b;o.vis=Math.min(b.bottom,H)-Math.max(b.top,0);if(o.vis>most){most=o.vis;best=o}}
  for(const o of set){
   const b=o.b;if(!o.g||o.vis<=0)continue;
   const c=o.row.getBoundingClientRect(),to=still?1:clamp((H*.55-c.top)/(c.height-H*.52)),f=1-Math.exp(-dt*5);
   o.turn=still?1:o.turn+(to-o.turn)*f;
   if(!still){o.x+=(mx-o.x)*f*.6;o.y+=(my-o.y)*f*.6}
   o.row.style.setProperty('--say',still?1:clamp((o.turn-.08)/.2).toFixed(3));
   const now=(o===best&&!still?bt.toFixed(3):'')+[o.turn,o.x,o.y].map(q=>q.toFixed(3))+'|'+b.width+'|'+b.height+'|'+sharp;if(now===o.was)continue; /* nothing moved */
   if(o!==best&&o.drawn&&(gone2+o.i)%3)continue; /* the one leaving or arriving needs fewer frames */
   o.was=now;o.drawn=1;pose(o);
  }
  pace(dt);
 }
 /* An unopened stone that the scan line sees through. The near half is rock only; the far half holds the crystals. */
 const whole=new T.Group(),beamAt={value:new T.Vector2(-1.4,1)},probe=$('#scan'),look=$('.look'),choose_=$('#choose');whole.visible=false;tray.add(whole);
 const xray={glow:{value:.02},night:{value:0},torch:{value:new T.Vector4(0,0,0,.7)},swing:{value:new T.Vector2()},thru:{value:.22}};let base=[];
 let over=null,scanned='',tipX=0,tipY=0;
 /* The four tests from the list, done to the stone itself. Seconds each one takes; the page asks with vug:try. */
 const strain={value:0},TESTS=[3.5,1.9,5.4,4.9],test={i:-1,t:0,landed:false};
 document.addEventListener('vug:try',e=>{test.i=e.detail.i;test.t=0;test.at=performance.now();test.landed=false;scanned='';
  const b=probe.getBoundingClientRect(),y=b.top+b.height*.52;if(y<innerHeight*.18||y>innerHeight*.85)scrollBy({top:y-innerHeight*.5,behavior:calm.matches?'auto':'smooth'})});
 /* beam: where the see-through line goes, -1.4 is shut and 1.42 fully open. */
 function trial(still){
  const o={beam:null,lift:0,roll:0,turn:0,rake:0,quick:1},i=test.i;strain.value=0;if(i<0)return o;
  if(still){o.beam=[.3,-1.4,-1.4,1.42][i];o.turn=i===2?2.2:0;o.rake=+(i===2);return o}
  /* Real time, so a slow device stays with its button and sound; a long pause does not skip the test. */
  const now=performance.now(),q=test.t+=Math.min((now-test.at)/1000,.5);test.at=now;if(q>=TESTS[i]){test.i=-1;cue('tried',{i});return o}
  if(i===0){const f=q-2.5;o.beam=.3;o.lift=f<0?sm(clamp(q/.7))*(.3+.04*Math.sin(q*3.6)):Math.max(0,.3-4.9*f*f);
   if(f>.25){const g=f-.25;o.lift=Math.max(0,.62*g-4.9*g*g);if(!test.landed){test.landed=true;cue('land')}}}
  if(i===1){const e=Math.sin(Math.PI*clamp((q-.1)/1.4));o.beam=-1.4;o.lift=.16*e;o.roll=.13*e*Math.sin(q*36);o.turn=.05*e*Math.sin(q*29)}
  if(i===2){o.beam=-1.4;o.turn=Math.PI*2*sm(clamp((q-.2)/4.9));o.rake=sm(clamp(q/.6))*(1-sm(clamp((q-4.7)/.6)))}
  if(i===3){const k=sm(clamp(q/1.35));strain.value=q<1.35?k*.8:.8*(1-sm(clamp((q-1.35)/.5)));o.turn=-1.05*sm(clamp(q/.6))*(1-sm(clamp((q-1.35)/.9)));o.beam=q<1.35?-1.4:q<4.3?1.42:.1;o.quick=q<1.35?1.6:1.1;o.roll=q<1.35?.008*k*Math.sin(q*70):0}
  return o;
 }
 function wrap(s){clear(whole);xray.split=strain;const near=shell(-1,s,{glow:{value:0},scan:beamAt,split:strain},1),far=shell(1,s,xray);near[0].castShadow=false;whole.add(...near,...far);scanned='';base=[];
  for(const m of[near[0],far[0]]){const a=m.geometry.attributes.position;for(let j=0;j<a.count*.66;j+=11)base.push(new T.Vector3().fromBufferAttribute(a,j))}}
 choose_.addEventListener('pointermove',e=>{const b=probe.getBoundingClientRect(),x=(e.clientX-b.left-scanX)/scanR,y=(e.clientY-b.top-b.height*.52)/scanR;over=Math.abs(x)<1.7&&Math.abs(y)<1.6?x:null});let scanX=0,scanR=1;
 for(const n of['pointerleave','pointercancel'])choose_.addEventListener(n,()=>over=null);
 function peek(dt){
  const b=probe.getBoundingClientRect();if(!whole.children.length||!b.width||b.bottom<0||b.top>innerHeight)return;
  const still=calm.matches,f=1-Math.exp(-dt*6),go=clamp((innerHeight*.95-b.top-b.height/2)/(innerHeight*.5));
  const go4=trial(still),to=go4.beam!==null?go4.beam:still?.05:over===null?mix(-1.25,.1,sm(go)):Math.max(-1.3,Math.min(1.3,over*1.42)),v=beamAt.value;
  v.x=still?to:v.x+(to-v.x)*(1-Math.exp(-dt*6*go4.quick));if(!still){tipX+=(sx-tipX)*f;tipY+=(sy-tipY)*f}
  if(!still)bt+=dt;
  const W=probe.clientWidth,H=probe.clientHeight,narrow=innerWidth<=800,l=look.getBoundingClientRect(),now=(still?'':bt.toFixed(3))+v.x.toFixed(3)+'|'+test.i+'|'+W+'|'+H+'|'+sharp;if(now===scanned)return;scanned=now;
  const k=Math.min(dpr,Math.max(1,Math.sqrt(1.45e6/(W*H))))*sharp,w=Math.round(W*k),h=Math.round(H*k),tag='reel'+w+'x'+h;
  if(owner!==tag){size(w,h,'grow');owner=tag}
  if(probe.width!==w||probe.height!==h){probe.width=w;probe.height=h}
  for(const q of set)if(q.g)q.g.visible=false;whole.visible=true;
  scanR=narrow?Math.min(W*.36,H*.37):Math.min(l.width*.47,H*.30);scanX=narrow?W/2:l.left-b.left+l.width/2;
  whole.rotation.set(.06+tipY*.06,Math.PI/2-.12+tipX*.10+go4.turn,go4.roll);whole.position.set(0,0,0);whole.updateMatrixWorld(true);let lo=9;for(const q of base)lo=Math.min(lo,SEE.copy(q).applyMatrix4(whole.matrixWorld).y);whole.position.y=FLOOR-lo-.012+go4.lift;whole.updateMatrixWorld(true);
  shine(mix(-.62,-1.15,go4.rake),mix(.86,.34,go4.rake),2.7);edgeLight.position.set(5.2,2.8,-5.2);edgeLight.intensity=1.3;for(const m of whole.children)if(!m.isInstancedMesh)m.material.envMapIntensity=.62;
  const s=STONES[cur];coveU.ink.value=0;coveU.c.value.copy(paper(s.c));coveU.tint.value.copy(col(s.tint));coveU.lift.value=0;coveU.at.value.set(0,whole.position.y,0,.95);
  const moved=posed!==whole||test.i>=0||Math.abs(seenBeam-v.x)>.002;posed=whole;seenBeam=v.x;
  aim(W,H,scanR,still?0:Math.sin(bt*.23)*.10,1.15,6.6,W/2-scanX,narrow?0:-H*.02);mood=.25;expose(probe.getContext('2d'),w,h,moved||beat2++%3===0);pace(dt);
 }
 let seenBeam=9;
 /* Draw the scan once, small and unseen, so its materials are ready before the visitor reaches it. */
 function warm(){
  if(scanned||!whole.children.length)return;const c=document.createElement('canvas');c.width=480;c.height=320;
  size(480,320,'snap');owner='snap';for(const q of set)if(q.g)q.g.visible=false;whole.visible=true;
  aim(480,320,150,0,1.15,6.6,0,0);expose(c.getContext('2d'),480,320,true);posed=null;
  if(seen){fit();render()}
 }
 /* The growing geode. It borrows the renderer whenever the hero is off screen. */
 const form=$('#form'),plot=$('#grow'),ink=plot.getContext('2d'),steps=[...document.querySelectorAll('.steps li')];
 const yard=new T.Scene(),eye=new T.PerspectiveCamera(20,1,.1,30),bed=new T.Group(),day=lights(yard),back=yard.children.filter(o=>o.isDirectionalLight)[1];yard.add(bed);let mood=0;
 const soil={thru:{value:0},night:{value:0},torch:{value:new T.Vector4(0,0,0,.4)},swing:{value:new T.Vector2()},glow:{value:.03},grow:{value:0},host:{value:.4}};if(!small)Object.defineProperty(soil,'main',{value:true});
 let sp=0,gt=0,risen=-1,crop=null,was='',beat=0,sharp=1;const settle=tuner(()=>sharp,v=>sharp=v,.55);
 const motes=new T.Points(dg,dust.material.clone()),EYE=new T.Vector3(),TO=new T.Vector3(),AT=new T.Vector3(),LAMP=new T.Vector3(),copy=$('#form .in');let shooting=false;
 motes.frustumCulled=false;motes.scale.setScalar(.34);yard.add(motes);
 function plant(s){clear(bed);bed.add(...shell(1,s,soil));crop=bed.children[2];risen=-1;motes.material.uniforms.c.value.copy(col(s.base))}
 /* end: the closing scene. The same crystals from inside, showing through the letters. */
 const deep=$('#deep'),deepInk=deep.getContext('2d');let deepSeen=false;
 function tend(dt,end){
  const cv=end?deep:plot,b=(end?deep:form).getBoundingClientRect();if(!crop||b.bottom<0||b.top>innerHeight)return;
  const W=cv.clientWidth,H=cv.clientHeight,narrow=innerWidth<=800,still=calm.matches;if(!W||!H)return;
  const k=Math.min(dpr,Math.max(1,Math.sqrt(1.8e6/(W*H))))*sharp,w=Math.round(W*k),h=Math.round(H*k);
  const mine=end?'deep':'grow';if(owner!==mine||cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;size(w,h,'grow');owner=mine}
  if(!end){const to=clamp(-b.top/(b.height-H));sp=still?to:sp+(to-sp)*(1-Math.exp(-dt*7))}
  if(!still)gt+=dt;const at=end?.61+.37*(.74+(still?0:.12*Math.sin(gt*.16))):sp;
  /* First the geode grows, then the camera flies inside. With reduced motion it cuts instead. */
  const gp=clamp(at/.6),fly=clamp((at-.61)/.37),dive=still?+(fly>.4):fly;
  const g=clamp((gp-.12)/.38),rise=clamp((gp-.52)/.36),now=gp<.12?0:gp<.52?1:2;
  if(!end)steps.forEach((li,i)=>{li.classList.toggle('on',i===now);li.style.setProperty('--f',[clamp(gp/.12),g,rise][i].toFixed(3))});
  soil.grow.value=g;for(const m of bed.children)if(m.isInstancedMesh)m.visible=rise>0;
  if(rise!==risen){risen=rise;const a=crop.instanceMatrix.array,{base,wait}=crop.userData;
   for(let i=0;i<wait.length;i++){const f=Math.max(.002,sm(clamp((rise-wait[i])/.46)));for(let j=0;j<12;j++)a[i*16+j]=base[i*16+j]*f}
   crop.instanceMatrix.needsUpdate=true}
  const px=(narrow?Math.min(W*.4,H*(H<640?.2:.25)):Math.min(W*.235,H*.36))*(1+.14*sm(rise));
  const e=sm(clamp(dive/.72)),glide=sm(clamp((dive-.35)/.65))*(STONES[cur].reach||1),big=Math.max(W,H),calmly=still?0:1;
  if(!end)copy.style.opacity=clamp(1-dive*5);
  /* The dark closes in at the mouth; the light leads the way and swells at the heart of the stone. */
  const e0=dive,night=sm(clamp(dive/.34)),heart=sm(clamp((dive-.68)/.32)),lead=sm(clamp((dive-.12)/.7));
  cv.style.background=`rgba(7,5,11,${(night*(still?1:.97)).toFixed(3)})`;const shot=!end&&!still&&dive>.1&&dive<.985;if(shot!==shooting){shooting=shot;form.classList.toggle('film',shot)}
  soil.night.value=night;const seep=Math.sin(Math.PI*g),sprout=Math.sin(Math.PI*rise);soil.thru.value=(seep*.8+.5*g)*(1-.6*night);soil.glow.value=.03+.26*sprout*(1-night);
  mood=Math.max(night,.45);day.intensity=mix(1.35,2.6,sm(rise))*(1-.93*night);back.intensity=mix(3.2,1.8,sm(rise))+1.4*night*(1-lead);day.position.x=still?-3.6:-3.6+1.5*Math.sin(gt*.3);
  if(bed.children[0])bed.children[0].material.envMapIntensity=.55*(1-.85*night);
  /* Until the camera goes in, the stone stands on paper of its own open colour, in the same daylight as the others. */
  if(caster!==day){caster=day;yard.add(cove)}
  cove.visible=!end&&e0<.75;coveU.dim.value=1-night*.985;coveU.ink.value=coveU.lift.value=0;coveU.c.value.copy(paper(STONES[cur].o));coveU.sunD.value.copy(day.position).normalize();coveU.at.value.set(0,FLOOR+.92,0,.95);
  {const a=mix(-.9,.8,lead)+calmly*Math.sin(gt*.35)*.16;soil.swing.value.set(Math.sin(a)*night,(Math.cos(a)-1)*night)}
  bed.rotation.set(mix(.02,.14,e0)+sy*.06*(1-e0)+sy*.1*e0,1.02+.34*gp+sx*.14+calmly*Math.sin(gt*.5)*.05,0);bed.updateMatrixWorld(true);
  LAMP.set(mix(.02,.47,lead),mix(.30,.02,lead)+calmly*Math.sin(gt*.8)*.02,mix(.42,-.16,lead)+calmly*Math.cos(gt*.6)*.025);bed.localToWorld(LAMP);soil.torch.value.set(LAMP.x,LAMP.y,LAMP.z,mix(.34,.27,lead)+.07*heart+calmly*Math.sin(gt*2.1)*.008);
  const wide=H/2/px*1.05/6,tight=.4*H/big; /* tangents of the half angle of view */
  eye.fov=2*Math.atan(mix(wide,tight,e))*180/Math.PI;eye.aspect=W/H;
  const out=1-sm(clamp(dive/.45));eye.setViewOffset(W,H,narrow?0:W*.22*out,narrow?H*.06*out:0,W,H);
  /* Drift across the crystals while the focus moves from the near points to the far wall. */
  AT.set(.4,mix(-.17,.05,glide),mix(.17,-.14,glide));bed.localToWorld(AT);
  TO.set(-1,mix(.24,-.02,glide)+sy*.1,mix(.40,-.30,glide)+sx*.12).transformDirection(bed.matrixWorld);
  EYE.set(0,.17,1).lerp(TO,e).normalize();TO.set(0,0,0).lerp(AT,e);
  eye.position.copy(TO).addScaledVector(EYE,6*Math.pow(mix(1.56,1.33,glide)/6,e));eye.lookAt(TO);if(!still)eye.rotateZ(e*mix(.20,-.10,glide));eye.updateProjectionMatrix();
  const mu=motes.material.uniforms;mu.t.value=still?4:gt;{const wet=Math.max(e*1.3,(seep*1.2+sprout*.5)*(1-e));mu.o.value=wet;mu.px.value=k*mix(2.1,1.6,e);motes.visible=wet>.01;motes.scale.setScalar(mix(.235,.34,e))}
  /* Once nothing is growing, shadows only need an occasional refresh. */
  const state=g+'|'+rise;calmShade=state===was&&beat++%4!==0;was=state;
  let shaft=still?0:sm(clamp((dive-.38)/.3))*(.4+1.25*heart);if(shaft>.01){eye.updateMatrixWorld();LAMP.project(eye);rays.uniforms.c.value.set(LAMP.x*.5+.5,LAMP.y*.5+.5);rays.uniforms.t.value=gt}
  draw(yard,eye,e*.62,eye.position.distanceTo(TO)+mix(-.34,-.14,glide),shaft);calmShade=false;lift(end?deepInk:ink,w,h);if(end)deepSeen=true;
  pace(dt);
 }
 /* For the scenes below the hero. */
 const pace=dt=>{if(!jobs.length&&dt<.1)settle(dt)};
 let jobs=[],timer=0;
 function pictures(){
  const s=STONES[cur];
  deepSeen=false;jobs=[...STONES.map((q,i)=>()=>paintSign(i)),...STONES.map((q,i)=>i).filter(i=>!set[i].g).map(i=>()=>set[i].g||raise(i)),()=>plant(s),()=>wrap(s),warm,...slabs(),...ending(),...STONES.map((q,i)=>i).filter(i=>opened.has(i)).map(keep)]; /* in the order a visitor scrolls past them */
  clearTimeout(timer);timer=setTimeout(work,450);
 }
 function work(){if(gone3d())return;
  const idle=(intro>=1||!seen)&&next<0&&(here>=1||calm.matches||!seen)&&!holding&&!auto&&(p===0||latched)&&!(zoom>0&&zoom<1);
  if(idle&&jobs.length)jobs.shift()();
  if(jobs.length)timer=setTimeout(work,idle?160:400);
 }

 let mx=0,my=0,sx=0,sy=0,downAt=0;
 addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
 const down=e=>{if(e.button||latched||next>=0||filmed)return;holding=true;auto=0;again=-1;downAt=performance.now()};
 const up=()=>{if(!holding)return;holding=false;
  if(!latched&&performance.now()-downAt<350)$('#hold span').textContent='Keep holding'};
 stage.addEventListener('pointerdown',down);btn.addEventListener('pointerdown',e=>{justOpened=false;down(e)});
 stage.addEventListener('pointerdown',e=>{if(latched&&!e.button)drag=[e.clientX,e.clientY,ty,tp]});
 addEventListener('pointermove',e=>{if(!drag)return;const k=near?.0022:.0045;ty=Math.max(-.8,Math.min(.8,drag[2]+(e.clientX-drag[0])*k));tp=Math.max(-.55,Math.min(.55,drag[3]+(e.clientY-drag[1])*k))});
 for(const n of['pointerup','pointercancel','blur'])addEventListener(n,()=>drag=null);
 $('#zoom').onclick=()=>{near=!near;ty=tp=0;words()};
 addEventListener('keydown',e=>{if(e.key==='Escape'&&near){near=false;words()}});
 addEventListener('pointerup',up);addEventListener('pointerup',()=>setTimeout(()=>justOpened=false,60));addEventListener('pointercancel',up);addEventListener('blur',up);
 for(const el of[stage,btn])el.addEventListener('contextmenu',e=>e.preventDefault());
 /* Keyboard and assistive tech send a click with no pointer: one press opens or closes. */
 btn.addEventListener('click',e=>{
  if(justOpened){justOpened=false;return}
  if(latched){latched=false;near=false;ty=tp=0;auto=-1;words();cue('close')}else if(e.detail===0)auto=1;
 });

 let rate=1,zoom=0,yaw=0,pitch=0,ty=0,tp=0,drag=null;
 rebuild=remake;rebuild();
 let seen=true,hidden=false,lost=false;const gone3d=()=>lost||R.getContext().isContextLost();
 /* The system can take the graphics chip away. Everything baked at the start goes with it, so start afresh, once. */
 R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;let again=true;
  try{const k='vug-lost',n=Date.now();again=n-(+sessionStorage.getItem(k)||0)<6e4;sessionStorage.setItem(k,n)}catch(_){}
  if(again)return plain();
  let back=false;R.domElement.addEventListener('webglcontextrestored',()=>{back=true;location.reload()});
  const late=()=>{if(back)return;document.hidden?setTimeout(late,3000):plain()};setTimeout(late,6000)});
 /* Changing stones: gone runs 0 to 1 as the old one spins away, here 0 to 1 as the new one swings in. */
 let next=-1,gone=0,here=0,fresh=true,wasLit=false;const wipe=$('.wipe');
 swap=i=>{
  if(i===cur){next=-1;if(latched){latched=false;near=false;ty=tp=0;auto=-1;words()}return true}
  holding=false;auto=0;drag=null;
  if(calm.matches||!seen){wasLit=latched;next=-1;gone=0;here=0;fresh=true;ty=tp=yaw=pitch=0;return false}
  near=false;next=i;return true};const io=new IntersectionObserver(e=>seen=e[0].isIntersecting);io.observe(stage);
 const hero=$('.hero'),sign=$('.poster'),flood=$('.flood'),bar=$('#hold i');
 let last=0,t=0,late=0,seenFrames=0;const focus3d=tuner(()=>crisp,v=>{crisp=v;fit()},.6);
 const dusk=$('.dusk'),TINT=new T.Color(),POS=new T.Vector3(),AIM=new T.Vector3(),DIR=new T.Vector3(),LOOK=new T.Vector3(),MID=new T.Vector3();let tick=0;
 let show=1;
 /* Film clocks: intro 0 to 1 is the opening shot; since counts real seconds after the break, which itself plays in slow motion. */
 let intro=calm.matches||scrollY>80?1:0,hurry=false,since=-1,swing=0,filmed=hero.classList.contains('film');if(intro<1)here=1;
 const cutShort=()=>{if(intro<1)hurry=true};for(const n of['pointerdown','keydown','wheel','touchmove'])addEventListener(n,cutShort,{passive:true});
 function render(){
  const still=calm.matches,o=sm(clamp((p-.32)/.68)),crack=clamp(p/.32);
  const shake=still?0:(1-o)*crack*(p>0&&!latched?.018:0);
  G.position.set(Math.sin(t*61)*shake,Math.cos(t*73)*shake+(still?0:Math.sin(t*.9)*.03),0);
  G.rotation.set(sy*.2+pitch,(1-o)*(.35+.3*Math.sin(t*.35))+sx*.26+yaw+(still?0:o*.05*Math.sin(t*.5)),(1-o)*-.18+(tall?o*Math.PI/2:0));
  {/* The word pulls together round the stone, strains with it, and is thrown clear when it breaks. */
   const e=(intro<1?sm(clamp((intro-.30)/.70)):1)*(1-sm(clamp(o*1.25))),v=cam.view;v.offsetX=(SP.W/2-SP.x)*e;v.offsetY=SP.H/2-mix(SP.mid,SP.y,e);
   const come=intro<1?1-sm(clamp((intro-.5)/.5)):0,go=still?0:sm(clamp(o*1.5)),far=Math.max(come,go),press2=still?0:sm(clamp((p-.02)/.27))*(1-go);
   const hot=Math.max(press2,go).toFixed(2);if(hot!==SP.hot){SP.hot=hot;for(const q of lits)q.style.opacity=hot}
   glyphs.forEach((g,i)=>{const s=i<2?-1:1,down=SP.pair&&i>1,j=still?0:shake*160*Math.sin(t*(57+i*9));
    const x=(down?(i===2?-1:1):s)*(far*SP.W*(i===3?1.15:.95)+(down?0:press2*SP.d*.13))+j-sx*SP.d*.03,y=(down?press2*SP.d*.1:0)-go*SP.d*(i%2?.25:-.2)+sy*SP.d*.015;
    const to=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(s*go*(i===2?-26:20)).toFixed(2)}deg)`,see=(still?1-o:i?go<1?1:0:1-Math.max(come,press2,go)).toFixed(2);if(g.to!==to)g.style.transform=g.to=to;if(g.see!==see)g.style.opacity=g.see=see});
  }
  const gap=crack*.03+o*1.09,ang=o*1.16,S=mix(SP.size,tall?Math.min(1.08,vw/2.5):Math.min(1.8,vw/4.8),o);
  L.position.x=-gap;Q.position.x=gap;L.rotation.y=-ang;Q.rotation.y=ang;{
   /* a small overshoot makes the stone settle like something with weight */
   const q=here-1,inn=still?1:Math.max(0,1+2.1*q*q*q+1.1*q*q),out=still?0:gone*gone;
   show=inn*(1-out);G.scale.setScalar(Math.max(.0001,S*show));
   G.rotation.y+=still?0:-2.8*Math.pow(1-here,3)+2.6*out;G.position.y+=still?0:-.5*Math.pow(1-here,3)+.35*out;
  }
  for(const g of[L,Q])for(const m of g.children)if(m.isInstancedMesh)m.visible=p>0; /* nothing to see while shut */
  /* The lights go down as pressure builds, so the cracks and then the crystals light the scene. */
  const open=1-sm(clamp((intro-.45)/.5)),tense=still?0:sm(clamp((p-.02)/.27)),dark=Math.max(open,tense*(1-sm(clamp(o*1.7))));
  sun.intensity=2.7*(1-.86*dark-.04*open);rim.intensity=1.5+3.4*dark-1.3*open;rim.position.set(6-1.5*open,1.5+4*open,-1.5-.3*open);rim.color.set('#cfe0ff').lerp(TINT.copy(col(STONES[cur].base)),tense*.7);
  for(const g of[L,Q])if(g.children[0])g.children[0].material.envMapIntensity=.42*(1-.72*dark);
  dusk.style.opacity=Math.max(open,tense).toFixed(3);hero.classList.toggle('dim',Math.max(open,tense)>.5&&o<=.62);
  {/* As it opens, the light travels round and settles; after that it keeps drifting, so the crystals never go still. */
   const a=still?0:-2.4*Math.exp(-Math.max(0,since)*1.15)*(since>=0?1:0)+.42*Math.sin(t*.31)*o;uni.swing.value.set(Math.sin(a),Math.cos(a)-1);
   uni.thru.value=o*(still?.8:.8+1.5*Math.exp(-Math.pow(Math.max(0,since-1.5)*1.5,2))*(since>=0?1:0));
   sun.intensity*=1-.22*o;rim.intensity+=1.5*o*(1-dark);}
  const leak=crack*clamp(1-o*2.2);
  core.scale.setScalar(1.45);core.material.opacity=clamp(leak);core.material.color.copy(col(STONES[cur].base)).multiplyScalar(1+leak*5);core.visible=leak>.01;
  lamp.intensity=leak*3+o*1.1;uni.glow.value=leak*.7+o*.06;uni.split.value=still?0:crack*(1-sm(clamp(o*1.6)));
  const hit=since>=0&&!still?since:9;flash=1+2.4*Math.exp(-7*hit);
  shade.forEach((m,i)=>{const e=i?1:-1;m.position.set((tall?0:e*o*1.12*S)+.22,(tall?e*o*1.12*S:0)-.42*S-.1,-1.8);m.scale.set(3.3*S*show,3.1*S*show,1);m.material.opacity=mix(.10,.26,o)*clamp(show)});
  {const shut=(1-o)*(1-dark)*(still?.8:1); /* raking light while the stone is shut, so its surface reads */
   sun.position.set(mix(-3.6,-5.6+(still?0:1.3*Math.sin(t*.27)),shut)+sx*3.2,mix(5.4,4.7,shut)-sy*2,mix(6.5,3.7,shut));rim.intensity+=1.5*shut;sun.intensity*=1+.12*shut;
   bounce.color.set('#ffd9b8').lerp(TINT.copy(col(STONES[cur].c)),shut);bounce.intensity=.35+1.1*shut;
   if(shut>0)for(const g of[L,Q])if(g.children[0])g.children[0].material.envMapIntensity*=1-.2*shut;}
  if(burst>=0&&burst<2.4&&CH){chips.visible=true;cd.forEach((c,i)=>{const b=burst*.82,f=(1-Math.exp(-.9*b))/.9,k=S;dd.position.set((c.x+c.vx*f)*k,(c.y+c.vy*f-2.9*b*b)*k,(c.z+c.vz*f)*k);dd.rotation.set(c.w*f,c.w*f*.7,i);dd.scale.set(c.r*k*c.b,c.r*k*c.a,c.r*k);dd.updateMatrix();chips.setMatrixAt(i,dd.matrix)});chips.instanceMatrix.needsUpdate=true}else chips.visible=false;
  puff.visible=burst>=0&&burst<1.9&&PN>0;if(puff.visible){const u=puff.material.uniforms;u.b.value=burst;u.k.value=S;u.px.value=R.domElement.height*.5;puff.rotation.copy(G.rotation)}
  const du=dust.material.uniforms;du.t.value=still?4:t;du.o.value=o*.9*clamp(show);dust.visible=o>.01;
  const cu=caus.material.uniforms;cu.t.value=still?3:t*.32+3;cu.o.value=o*clamp(show);caus.visible=o>.01;cu.e.value.set(tall?0:1.15*S,tall?1.15*S:0);
  /* Fly from the wide shot to a macro view of one half. */
  const z=sm(zoom);let focus=10;cam.position.set(0,0,10);LOOK.set(0,0,0);
  if(z>0){
   G.updateMatrixWorld(true);AIM.set(.3,-.12,.05);Q.localToWorld(AIM);DIR.set(-1,0,0).transformDirection(Q.matrixWorld);
   DIR.x+=sx*.28;DIR.y-=sy*.24;DIR.normalize();
   POS.copy(AIM).addScaledVector(DIR,2.35*S/1.5);
   cam.position.lerp(POS,z);cam.position.y+=Math.sin(z*Math.PI)*.35;LOOK.lerp(AIM,z);focus=cam.position.distanceTo(AIM)+.12;
  }
  if(!still){
   /* Pushing in while it strains, then swinging round the break. */
   const near2=tall?.45:1,k=tense*(1-sm(o));
   if(o>0&&z<1){const d=o*(1-z);cam.position.x+=Math.sin(t*.27)*.34*d;cam.position.y+=Math.sin(t*.19+1)*.2*d} /* a slow drift once open */
   cam.position.z-=1.9*k*near2;cam.position.x+=swing*2.6*near2;cam.position.y+=swing*.7;
   if(intro<1){
    /* Opening shot: arc round the edge-lit stone, then pull back. */
    const e=sm(clamp((intro-.30)/.70)),g=intro;
    const arc=mix(-.95,-.1,sm(clamp(g/.75)));POS.set(Math.sin(arc)*S*2.75,mix(.95,.3,g)*S*.7,Math.cos(arc)*S*2.75);AIM.set(mix(-.1,0,g)*S,mix(.12,0,g)*S,0);
    const far=cam.position.length();DIR.copy(POS).lerp(cam.position,e).normalize();
    cam.position.copy(DIR.multiplyScalar(Math.exp(mix(Math.log(POS.length()),Math.log(far),e))));LOOK.copy(AIM).multiplyScalar(1-e);focus=cam.position.length()-S*.93;
   }
  }
  if(hit<1.2){const e=Math.exp(-5.5*hit);cam.position.x+=Math.sin(hit*46)*.07*e;cam.position.y+=Math.cos(hit*39)*.06*e;cam.position.z-=.55*e*Math.min(1,hit*14)}
  cam.lookAt(LOOK);cam.updateProjectionMatrix();$('.scrim').style.opacity=z*.92;if(!still&&o>.5){sign.style.setProperty('--px',(-sx*1.4).toFixed(2)+'rem');sign.style.setProperty('--py',(-sy*.7).toFixed(2)+'rem')}
  let beam=still?0:leak*1.15;
  if(beam>.01){cam.updateMatrixWorld();MID.copy(G.position).project(cam);rays.uniforms.c.value.set(MID.x*.5+.5,MID.y*.5+.5);rays.uniforms.t.value=t}else beam=0;
  comp.uniforms.gr.value=still?0:Math.max(.3*(1-o),open,tense*(1-sm(clamp(o*1.2))));comp.uniforms.sd.value=Math.floor(t*24)%97;
  /* Shadows are redrawn every frame only while the stone is moving apart. */
  if((p>0&&p<1)||here<1||gone>0||burst>=0&&burst<2.4||drag||zoom>0&&zoom<1||tick++%3===0)R.shadowMap.needsUpdate=true;
  {const ground=-SP.size-.14*SP.size/1.95,seenK=clamp(show)*(1-z)*(tall?1-o:1);deck.position.y=ground;deck.visible=seenK>.01;
   if(deck.visible){deckU.fall.value=seenK*(1-o)*(1-dark)*(still?.5:.55);{const q=deckU.tone.value.copy(col(STONES[cur].c));for(const k of['r','g','b'])q[k]=Math.pow(q[k],1.6)*.04*(1-o)}deckU.sh.value=seenK*mix(.75,.5,Math.max(dark,o));deckU.g.value=seenK*(still?0:leak*.34+.5*Math.exp(-3.*hit))+seenK*o*.10;deckU.wd.value=tall?0:gap*S;deckU.r.value=S*mix(1,.8,o);deckU.c.value.copy(col(STONES[cur].tint));
   }}
  const act=intro<1?1-sm(clamp((intro-.6)/.4)):z>0?z:Math.min(1,Math.abs(swing))*.6;
  if(intro>=1&&z<=0&&act>.01)focus=cam.position.length()-.4*S;
  draw(scene,cam,act,focus,beam);
  flood.style.clipPath=`circle(${(o*o*145).toFixed(2)}% at ${(50+(SP.x/SP.W*100-50)*(1-o)).toFixed(1)}% ${(42+(SP.y/SP.H*100-42)*(1-o)).toFixed(1)}%)`;{
   const w=still?1:sm(clamp(here/.62));wipe.style.clipPath=w<1?`circle(${(w*130).toFixed(2)}% at 50% 42%)`:'none';
   hero.classList.toggle('lit',w<.45&&wasLit||o>.62);
  }bar.style.transform=`scaleX(${Math.min(1,p/.36)})`;
 }
 function frame(now){
  if(gone3d())return;
  requestAnimationFrame(frame);
  const raw=(now-last)/1000,dt=Math.min(.25,raw);last=now;
  if(seen===hidden){hidden=!seen;screenEl.style.visibility=seen?'':'hidden'} /* page scenes borrow this canvas */
  /* Scrolled away mid-press: let the stone settle, or finish a break that has started. Left hanging, it would hold up every scene below. */
  if(!seen&&!latched&&p>0){holding=false;swing=0;
   if(auto>0){p=1;latched=true;burst=since=9;words();cue('open',{i:cur})}else{p=0;burst=since=-1}
   auto=0;filmed=false;filming=false;hero.classList.remove('film');render();screenEl.style.visibility='hidden';owner=''}
  if(!seen){sx+=(mx-sx)*.06;sy+=(my-sy)*.06;
   /* The bench and the growing geode share one renderer: whichever is mid-screen has it. */
   const b=form.getBoundingClientRect(),behind=b.bottom>0&&b.top<innerHeight&&Math.abs(clamp(-b.top/(b.height-innerHeight))-sp)>.02; /* after a jump, let the geode catch up */
   const z=deep.getBoundingClientRect();if(z.top<innerHeight*.45||!deepSeen&&z.top<innerHeight){tend(dt,true);return}
   if(!behind&&b.bottom<innerHeight*.5||!scanned&&probe.getBoundingClientRect().top<innerHeight)peek(dt);else if(behind||b.top<innerHeight*.5||risen<0&&b.top<innerHeight)tend(dt);else bench(dt);return}
  if(owner!=='hero')fit();
  const still=calm.matches;if(!still)t+=dt;
  /* Building a stone takes a moment; don't let that pause eat the start of its entrance. */
  const move=fresh?0:Math.min(dt,.05);fresh=false;
  if(intro<1)intro=still?1:Math.min(1,intro+move/(hurry?.7:4.2));
  if(next>=0){gone=Math.min(1,gone+move/.36);
   if(gone>=1){wasLit=latched;const i=next;next=-1;gone=0;here=0;ty=tp=yaw=pitch=0;place(i);fresh=true}}
  else if(gone>0)gone=Math.max(0,gone-move/.36);
  else if(here<1)here=Math.min(1,here+move/1.15);
  if(again===cur&&intro>=1&&next<0&&here>=1&&!latched&&!auto){again=-1;auto=1}
  if(!latched){
   const was=p,past=since>=0&&auto>0;
   /* About a second and a half of pressure; once it gives, the break plays out by itself. */
   if(past)rate=.13+.87*Math.exp(-since*13)+.87*sm(clamp((since-.95)/.7));
   if(holding||auto>0)p+=still?1:past?Math.min(dt,.05)*rate/1.2:Math.min(dt,.05)/4.2;else p-=still?1:dt/.8;
   p=clamp(p);
   if(p!==was)cue('strain',{p,was});if(was<.36&&p>=.36){burst=since=0;cue('break')}if(holding&&p>=.36)auto=1;if(p<.2)burst=since=-1;
   if(p>=1){latched=true;justOpened=holding;holding=false;auto=0;words();cue('open',{i:cur})}
  }
  const rolling=!latched&&since>=0&&auto>0&&!still;
  if(burst>=0)burst+=Math.min(dt,.05)*(rolling?rate:1);if(since>=0)since+=Math.min(dt,.05);
  swing+=((rolling?(since<1.25?1:.35):0)-swing)*(1-Math.exp(-dt*(rolling?2.1:3)));if(!rolling&&Math.abs(swing)<.002)swing=0;
  const film=rolling||intro<.72;if(!film&&intro>=.72)hero.classList.remove('intro');if(film!==filmed){filmed=film;hero.classList.toggle('film',film);filming=film;late=seenFrames=0;fit()}
  sx+=(mx-sx)*.06;sy+=(my-sy)*.06;
  yaw+=(ty-yaw)*.12;pitch+=(tp-pitch)*.12;
  zoom=still?+near:clamp(zoom+(near?dt/1.9:-dt/1.3));
  render();
  /* A film shot is over too soon for the check below, so it has a quicker one of its own. */
  if(film&&raw<.15&&++seenFrames>4){late+=raw;if(seenFrames===14){if(late/10>.022&&filmPx>5e5){filmPx*=.64;fit()}late=0;seenFrames=2}}
  if(!film&&raw<.1&&!jobs.length&&now>4000)focus3d(raw);
 }
 form.classList.add('live');$('#stones').classList.add('reel');$('#choose').classList.add('reel');cue('ready');
 hero.classList.remove('wait');
 requestAnimationFrame(frame);
 pictures();
}
/* The page without its 3D: the same stones as pictures, everything readable, nothing blank. They load only when needed. */
const STILLS=[['#stage','rock','A closed geode: a lumpy brown and rust-red rock',1100,825],
 ...STONES.map((q,i)=>[`.row:nth-child(${i+1}) .set`,'stone'+i,`Half of an opened ${q.name.toLowerCase()} geode`,960,640]),
 ['#form .in','cut','An amethyst geode cut open: rock, agate bands, then crystals',900,909],['.look','scan','An unopened stone with part of its shell cut away to show the crystals inside',800,935]];
function plain(){
 if(!$('.still'))for(const[at,file,alt,w,h]of STILLS){const i=new Image(w,h);i.className='still';i.alt=alt;i.loading=at==='#stage'?'eager':'lazy';i.src=`img/${file}.webp`;i.onerror=()=>i.remove();$(at).prepend(i)}
 document.querySelectorAll('.track .fill').forEach((f,i)=>f.style.background=`url(img/slab${i}.webp) center/cover`);
 for(const[a,...c]of[['.hero','film','dim','wait','lit','intro'],['#form','live'],['#stones','reel'],['#choose','reel']])$(a).classList.remove(...c);
 let m=$('#msg');if(!m){m=document.createElement('div');m.id='msg';$('#stage').append(m)}
 m.textContent='This browser can’t draw the stone in 3D, so here it is in pictures.';
 $('#hold').hidden=$('#zoom').hidden=true;document.querySelectorAll('main canvas').forEach(c=>c.hidden=true);root.classList.add('plain');$('.dusk').style.opacity=$('.scrim').style.opacity=0;$('.flood').style.clipPath='circle(0)';
 latched=near=holding=false;words();$('#zoom').hidden=true;
 $('#line').textContent='Three stones, and what is inside each of them.';
}
{const build=start(),turn=new MessageChannel();
 turn.port1.onmessage=()=>{
  try{const{done,value}=build.next();if(done)return;if(value.getContext().isContextLost())throw new Error('Graphics lost while starting');turn.port2.postMessage(0)}
  catch(e){console.error(e);plain()}
 };turn.port2.postMessage(0)}
