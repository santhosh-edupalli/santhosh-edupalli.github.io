(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,65179,32441,82436,a=>{var b=a.i(90072),c=a.i(60223);let d=new b.VT,e=new b.qL(1,1);function f(a,b,g=()=>{},h=null){let i=(0,c.W)(),j=!1;h?.addEventListener("dispose",()=>j=!0);let k=a.getRenderTarget();a.setRenderTarget(e);let l=a.compileAsync(b,d);return a.setRenderTarget(k),l.then(()=>{if(j)return;let b=a.getRenderTarget();g(),a.setRenderTarget(b)}).finally(i)}let g=new Map;a.s(["O",0,function(a,b=!1){return g.set(a,b),()=>g.delete(a)},"X",0,f,"l",0,g],32441);let h={on:!0,taps:4,lamps:0,map:{value:null},min:{value:new b.cE},inv:{value:new b.cE(1,1,1)},step:{value:1},reach:{value:new b.$i},lod:{value:new b.$i},weigh:{value:new b.$i},amount:{value:0},block:{value:1},rim:{value:.2}};function i(a){let b=Float32Array.from(a).sort(),c=a=>b[Math.min(b.length-1,Math.floor(b.length*a))],d=c(.9)-c(.1);return c(.99)-c(.01)<=8*d?[c(.01),c(.99)]:[Math.max(c(.01),c(.1)-1.5*d),Math.min(c(.99),c(.9)+1.5*d)]}let j=new b.cE(0,1,0),k=new b.cE,l=new b.cE,m=new b.FS,n=new b.Es,o={4:{cells:[2,4.5,10,22],most:[1/0,2.4,4,6.5],lod:[0,1,2,3],weigh:[.6,.55,.42,.28]},2:{cells:[2.5,12],most:[1/0,4.5],lod:[1,3],weigh:[.7,.55]}},p=`
  uniform highp sampler3D uShadeMap;
  uniform vec3 uShadeMin;
  uniform vec3 uShadeInv;
  uniform float uShadeStep;
  uniform vec4 uShadeReach;
  uniform vec4 uShadeLod;
  uniform vec4 uShadeWeigh;
  uniform float uShade;
  uniform float uShadeBlock;
  float journeyLook(vec3 from, float lod, float weigh, float gain) {
    return 1.0 - weigh * min(1.0, gain * textureLod(uShadeMap, from, lod).r);
  }
  float journeyShade(vec3 at, vec3 facing) {
    // A machine that cannot keep up reads none of it (Scene.js lets it go).
    if (uShadeBlock <= 0.001) return 1.0;
    vec3 p = (at - uShadeMin) * uShadeInv;
    vec3 away = facing * uShadeStep * uShadeInv;
    #if JOURNEY_SHADE > 2
      float open = journeyLook(p + away * uShadeReach.x, uShadeLod.x, uShadeWeigh.x, 1.0)
        * journeyLook(p + away * uShadeReach.y, uShadeLod.y, uShadeWeigh.y, 1.8)
        * journeyLook(p + away * uShadeReach.z, uShadeLod.z, uShadeWeigh.z, 2.4)
        * journeyLook(p + away * uShadeReach.w, uShadeLod.w, uShadeWeigh.w, 3.2);
    #elif JOURNEY_SHADE > 0
      float open = journeyLook(p + away * uShadeReach.x, uShadeLod.x, uShadeWeigh.x, 1.4)
        * journeyLook(p + away * uShadeReach.y, uShadeLod.y, uShadeWeigh.y, 2.8);
    #else
      float open = 1.0;
    #endif
    // Past the block's edge nothing is known: no shade there, and none switched on at a line.
    vec3 edge = min(p, 1.0 - p);
    float known = smoothstep(-0.01, 0.04, min(edge.x, min(edge.y, edge.z)));
    return 1.0 - uShade * uShadeBlock * (1.0 - open) * known;
  }
`;a.s(["H",0,function(a,c=!1){if(a.attributes.aRise)return a;a.computeBoundingBox();let{min:d,max:e}=a.boundingBox,f=a.attributes.position,g=new Float32Array(f.count),h=e.y-d.y<.12*Math.max(e.x-d.x,e.z-d.z);for(let a=0;a<f.count;a++)g[a]=c||h?1:(f.getY(a)-d.y)/Math.max(e.y-d.y,1e-6);return a.setAttribute("aRise",new b.f5(g,1)),a},"O",0,p,"c",0,h,"h",0,function({built:a,terrain:c=null,scatter:d=[],box:e=null,cells:f=14e5,most:g=256}={}){let h,o,p=a?.attributes.position;if(!p?.count)return null;let q=p.array,r=a.attributes.aBorn?.array;if(e)h=e.slice(0,3),o=e.slice(3,6);else{let a=Math.max(1,Math.floor(p.count/3e4)),b=[[],[],[]];for(let c=0;c<p.count;c+=a)for(let a=0;a<3;a++)b[a].push(q[3*c+a]);let c=b.map(i);h=c.map(([a])=>a),o=c.map(([,a])=>a)}let s=o.map((a,b)=>Math.max(a-h[b],.001)),t=Math.cbrt(s[0]*s[1]*s[2]/f);t=Math.max(t,...s.map(a=>a/(g-4)));let u=s.map(a=>Math.max(4,Math.ceil(a/t-1e-6)+4)),v=h.map((a,b)=>a-(u[b]*t-s[b])/2),[w,x,y]=u,z=2*w,A=2*x,B=2*y,C=new Uint8Array(z*A*B),D=.5*t*.6,E=2/t,F=u.map(a=>2*Math.ceil(a/4)),[G,H,I]=F,J=new Float32Array(G*H*I*4),K=new Float32Array(G*H*I*3),L=!1,M=a.attributes.color?.array,N=a.attributes.aGlow?.array,O=a.index?.array,P=O?O.length:p.count;for(let a=0;a<P;a+=3){let b=(O?O[a]:a)*3,c=(O?O[a+1]:a+1)*3,d=(O?O[a+2]:a+2)*3;if(r&&r[b/3]>-50)continue;let e=(q[b]-v[0])*E,f=(q[b+1]-v[1])*E,g=(q[b+2]-v[2])*E,h=(q[c]-v[0])*E-e,i=(q[c+1]-v[1])*E-f,j=(q[c+2]-v[2])*E-g,k=(q[d]-v[0])*E-e,l=(q[d+1]-v[1])*E-f,m=(q[d+2]-v[2])*E-g;if(0>Math.max(e,e+h,e+k)||Math.min(e,e+h,e+k)>=z||0>Math.max(f,f+i,f+l)||Math.min(f,f+i,f+l)>=A||0>Math.max(g,g+j,g+m)||Math.min(g,g+j,g+m)>=B)continue;let n=Math.max(Math.hypot(h,i,j),Math.hypot(k,l,m),Math.hypot(h-k,i-l,j-m)),[o,p,s]=[0,1,2].map(a=>M?(M[b+a]+M[c+a]+M[d+a])/3:.5),t=N?N[b/3]:0;t>0&&(L=!0);let u=Math.min(1800,Math.max(1,Math.ceil(n/(D*E))));for(let a=0;a<=u;a++){let b=a/u;for(let c=0;c<=u-a;c++){let a=c/u,d=Math.floor(e+h*b+k*a),n=Math.floor(f+i*b+l*a),q=Math.floor(g+j*b+m*a);if(d<0||n<0||q<0||d>=z||n>=A||q>=B)continue;let r=d+z*(n+A*q);if(C[r]&&!t)continue;C[r]=1;let v=(d>>2)+G*((n>>2)+H*(q>>2));J[4*v]+=o,J[4*v+1]+=p,J[4*v+2]+=s,J[4*v+3]+=1,t&&(K[3*v]+=o*t,K[3*v+1]+=p*t,K[3*v+2]+=s*t)}}}let Q=new Uint8Array(w*x*y);for(let a=0;a<y;a++)for(let b=0;b<x;b++)for(let c=0;c<w;c++){let d=2*c+z*(2*b+A*a*2),e=C[d]+C[d+1]+C[d+z]+C[d+z+1]+C[d+z*A]+C[d+z*A+1]+C[d+z*A+z]+C[d+z*A+z+1];e&&(Q[c+w*(b+x*a)]=Math.min(255,64*e))}if(c?.heightAt)for(let a=0;a<y;a++)for(let b=0;b<w;b++){let d=(c.heightAt(v[0]+(b+.5)*t,v[2]+(a+.5)*t)-v[1])/t;if(d>0&&d<x){let[e,f,g]=c.colourAt?.(v[0]+(b+.5)*t,v[2]+(a+.5)*t)||[.25,.25,.22],h=((b>>1)+G*((Math.floor(d)>>1)+H*(a>>1)))*4;J[h]+=4*e,J[h+1]+=4*f,J[h+2]+=4*g,J[h+3]+=4}for(let c=0;c<x&&c<d;c++){let e=b+w*(c+x*a);Q[e]=Math.max(Q[e],Math.min(255,Math.round((d-c)*255)))}}let R=new b.nd,S=new b.as;for(let a of d){if(!a.geometry?.attributes.position||!a.spots?.length||!1===a.shadow||a.near)continue;let b=a.spots.map(a=>Array.isArray(a.scale)?Math.max(...a.scale):a.scale??1),c=function a(b,c,d){let e=b.attributes.position.array,f=b.attributes.color?.array,g=b.index?.array,h=g?g.length:e.length/3,i=[],j=3*Math.max(1,Math.ceil(h/d));for(let k=0;k<h;k+=j){let h=(g?g[k]:k)*3,j=(g?g[k+1]:k+1)*3,l=(g?g[k+2]:k+2)*3,m=e[j]-e[h],n=e[j+1]-e[h+1],o=e[j+2]-e[h+2],p=e[l]-e[h],q=e[l+1]-e[h+1],r=e[l+2]-e[h+2],s=Math.max(1,Math.ceil(Math.max(Math.hypot(m,n,o),Math.hypot(p,q,r),Math.hypot(m-p,n-q,o-r))/c)),[t,u,v]=[0,1,2].map(a=>f?(f[h+a]+f[j+a]+f[l+a])/3:.5);for(let a=0;a<=s;a++)for(let b=0;b<=s-a;b++)i.push(e[h]+(m*a+p*b)/s,e[h+1]+(n*a+q*b)/s,e[h+2]+(o*a+r*b)/s,t,u,v);if(i.length>6*d)return a(b,1.6*c,d)}return i}(a.geometry,.45*t/Math.max(.001,...b),Math.max(200,Math.min(6e4,Math.floor(3e6/a.spots.length))));for(let b of a.spots){n.set(b.tint||"#ffffff");let a=Array.isArray(b.scale)?b.scale:[b.scale??1,b.scale??1,b.scale??1];Array.isArray(b.turn)?S.setFromEuler(m.set(b.turn[0],b.turn[1],b.turn[2])):S.setFromAxisAngle(j,b.turn||0);let d=R.compose(k.set(b.at[0],b.at[1],b.at[2]),S,l.set(a[0],a[1],a[2])).elements;for(let a=0;a<c.length;a+=6){let b=Math.floor((d[0]*c[a]+d[4]*c[a+1]+d[8]*c[a+2]+d[12]-v[0])/t),e=Math.floor((d[1]*c[a]+d[5]*c[a+1]+d[9]*c[a+2]+d[13]-v[1])/t),f=Math.floor((d[2]*c[a]+d[6]*c[a+1]+d[10]*c[a+2]+d[14]-v[2])/t);if(b<0||e<0||f<0||b>=w||e>=x||f>=y)continue;let g=b+w*(e+x*f);Q[g]<140&&(Q[g]=140);let h=((b>>1)+G*((e>>1)+H*(f>>1)))*4;J[h]+=c[a+3]*n.r,J[h+1]+=c[a+4]*n.g,J[h+2]+=c[a+5]*n.b,J[h+3]+=1}}}let T=new Uint8Array(G*H*I*4),U=L?new Uint8Array(G*H*I*4):null;for(let a=0;a<I;a++)for(let b=0;b<H;b++)for(let c=0;c<G;c++){let d=0;for(let e=0;e<8;e++){let[f,g,h]=[2*c+(1&e),2*b+(e>>1&1),2*a+(e>>2)];f<w&&g<x&&h<y&&(d+=Q[f+w*(g+x*h)])}if(!d)continue;let e=c+G*(b+H*a),f=J[4*e+3];for(let a=0;a<3;a++)T[4*e+a]=Math.round(255*Math.sqrt(f?Math.min(1,J[4*e+a]/f):.25)),U&&(U[4*e+a]=Math.round(255*Math.sqrt(f?Math.min(1,K[3*e+a]/f/8):0)));T[4*e+3]=Math.min(255,Math.round(d/4))}return{data:Q,dims:u,min:v,voxel:t,wide:F,tint:T,glowing:U}},"v",0,function(a,c){h.amount.value=c;let d=a?1-b.rB.smoothstep(a.voxel,.8,3):0;if(d<=0)return h.taps=0,h.map.value=null,null;let e=new b.HY(a.data,a.dims[0],a.dims[1],a.dims[2]);e.format=b.Tr,e.type=b.Zi,e.minFilter=b._j,e.magFilter=b.VV,e.generateMipmaps=!0,e.unpackAlignment=1,e.needsUpdate=!0,h.map.value=e,h.min.value.fromArray(a.min),h.inv.value.set(1/(a.dims[0]*a.voxel),1/(a.dims[1]*a.voxel),1/(a.dims[2]*a.voxel)),h.step.value=a.voxel;let f=o[h.taps]||o[4],g=f.cells.map((b,c)=>Math.min(1,f.most[c]/(b*a.voxel))),i=a=>[0,1,2,3].map(b=>a[b]??0);return h.reach.value.fromArray(i(f.cells.map((a,b)=>Math.max(f.cells[0],a*g[b])))),h.lod.value.fromArray(i(f.lod.map((a,b)=>Math.max(0,Math.round(a+Math.log2(Math.max(f.cells[0],f.cells[b]*g[b])/f.cells[b])))))),h.weigh.value.fromArray(i(f.weigh.map((a,b)=>a*g[b]*d))),e},"x",0,8],82436);let q={on:!1,sharp:!1,amount:{value:0},gain:{value:1},lit:{value:null},light:[{value:null},{value:null},{value:null},{value:null}],min:{value:new b.cE},inv:{value:new b.cE(1,1,1)},cell:{value:1},high:{value:new b.Es},low:{value:new b.Es},ground:{value:new b.Es},sun:{value:new b.cE(0,1,0)},sunColour:{value:new b.Es},panels:0,due:!1,panel:{at:{value:[]},right:{value:[]},up:{value:[]},colour:{value:[]},face:{value:[]},half:{value:[]}},panelFloor:{value:-1e6}},r=()=>q.panels?{uPanelAt:q.panel.at,uPanelRight:q.panel.right,uPanelUp:q.panel.up,uPanelColour:q.panel.colour,uPanelFace:q.panel.face,uPanelHalf:q.panel.half,uPanelFloor:q.panelFloor}:{},s=()=>q.panels?`
  uniform vec3 uPanelAt[${q.panels}];
  uniform vec3 uPanelRight[${q.panels}];
  uniform vec3 uPanelUp[${q.panels}];
  uniform vec3 uPanelColour[${q.panels}];
  uniform vec3 uPanelFace[${q.panels}];
  uniform vec4 uPanelHalf[${q.panels}];
  uniform float uPanelFloor;
  // The panels seen from a place, looking one way: blurred by how rough what gives them back is.
  vec3 journeyPanels(vec3 at, vec3 way, float rough) {
    vec3 sum = vec3(0.0);
    if (abs(at.y - uPanelFloor) < 0.01) return sum;
    for (int i = 0; i < ${q.panels}; i++) {
      // One that is out, or looks the other way, gives nothing: most of them, at most places.
      if (uPanelColour[i] == vec3(0.0)) continue;
      float along = dot(way, uPanelFace[i]);
      if (along >= -0.0001) continue;
      vec3 to = at - uPanelAt[i];
      float t = -dot(to, uPanelFace[i]) / along;
      if (t <= 0.0) continue;
      vec3 p = to + way * t;
      vec2 on = vec2(dot(p, uPanelRight[i]), dot(p, uPanelUp[i])) * uPanelHalf[i].xy;
      vec2 soft = 0.05 + rough * rough * 1.6 * t * uPanelHalf[i].zw;
      if (any(greaterThanEqual(abs(on), 1.0 + soft))) continue;
      vec2 edge = (1.0 - smoothstep(1.0 - soft, 1.0 + soft, abs(on))) / max(vec2(1.0), soft);
      // Brightest at its middle, as a lamp behind cloth is.
      sum += uPanelColour[i] * edge.x * edge.y * (0.72 + 0.28 * (1.0 - min(1.0, dot(on, on) * 0.5)));
    }
    return sum;
  }
  #ifdef TAPS
  // The panels as a lathe's lines draw them out: seen along a fan of ways, 2 * TAPS + 1 of them, that
  // opens across the lines (\`over\`, square to \`facing\`). It is journeyPanels along each of them, with
  // what they share worked out once: along the fan each way's part in any direction is a few sums.
  vec3 journeyFan(vec3 at, vec3 eye, vec3 facing, vec3 over, float shift, float open, float rough) {
    vec3 sum = vec3(0.0);
    if (abs(at.y - uPanelFloor) < 0.01) return sum;
    vec2 eyes = vec2(dot(eye, facing), dot(eye, over));
    float blur = rough * rough * 1.6;
    for (int i = 0; i < ${q.panels}; i++) {
      if (uPanelColour[i] == vec3(0.0)) continue;
      vec3 face = uPanelFace[i], right = uPanelRight[i] * uPanelHalf[i].x, up = uPanelUp[i] * uPanelHalf[i].y;
      vec3 to = at - uPanelAt[i];
      float off = dot(to, face);
      if (off <= 0.0) continue;
      vec3 one = vec3(dot(face, facing), dot(right, facing), dot(up, facing));
      vec3 two = vec3(dot(face, over), dot(right, over), dot(up, over));
      vec3 back = vec3(dot(face, eye), dot(right, eye), dot(up, eye));
      // Where no way of the fan can look at its face there is nothing to find. (A way is twice a part
      // of the facing and of the lines' side, less the eye: so far toward the panel at the most.)
      if (-2.0 * (abs(eyes.x) + abs(eyes.y)) * (abs(one.x) + abs(two.x)) - back.x >= 0.0) continue;
      vec2 from = vec2(dot(to, right), dot(to, up));
      float got = 0.0;
      for (int j = -TAPS; j <= TAPS; j++) {
        float lean = float(j) / float(TAPS);
        float s = (lean + shift) * open;
        vec3 way = 2.0 * (eyes.x + eyes.y * s) / (1.0 + s * s) * (one + two * s) - back;
        if (way.x >= -0.0001) continue;
        float t = -off / way.x;
        vec2 on = abs(from + way.yz * t);
        vec2 soft = 0.05 + blur * t * uPanelHalf[i].zw;
        if (any(greaterThanEqual(on, 1.0 + soft))) continue;
        vec2 edge = (1.0 - smoothstep(1.0 - soft, 1.0 + soft, on)) / max(vec2(1.0), soft);
        got += exp(-2.2 * lean * lean) * edge.x * edge.y * (0.72 + 0.28 * (1.0 - min(1.0, dot(on, on) * 0.5)));
      }
      sum += uPanelColour[i] * got;
    }
    return sum;
  }
  #endif
`:"  vec3 journeyFan(vec3 at, vec3 eye, vec3 facing, vec3 over, float shift, float open, float rough) { return vec3(0.0); }\n  vec3 journeyPanels(vec3 at, vec3 way, float rough) { return vec3(0.0); }\n",t=`
  uniform vec3 uSkyHigh;
  uniform vec3 uSkyLow;
  uniform vec3 uSkyGround;
  uniform vec3 uSunWay;
  uniform vec3 uSunColour;
  vec3 journeySky(vec3 way, float rough) {
    vec3 up = mix(uSkyLow, uSkyHigh, smoothstep(-0.05, 0.75, way.y));
    vec3 sky = mix(uSkyGround, up, smoothstep(-0.12 - rough * 0.4, 0.1 + rough * 0.4, way.y));
    float toward = max(dot(way, uSunWay), 0.0);
    return sky + uSunColour * (0.1 * pow(toward, mix(24.0, 3.0, rough)));
  }
`,u=`
in vec3 position;
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,v=`
precision highp float;
precision highp int;
precision highp sampler3D;
#define PI 3.14159265
uniform vec3 uMin;
uniform vec3 uInv;
uniform float uCell;
uniform float uLayer;
bool outside(vec3 p) { return any(lessThan(p, vec3(0.0))) || any(greaterThan(p, vec3(1.0))); }
`,w=`
${v}
uniform sampler3D uTint;
uniform sampler3D uGlowing;
uniform sampler3D uFull;
uniform sampler3D uLight0;
uniform sampler3D uLight1;
uniform sampler3D uLight2;
uniform sampler3D uLight3;
uniform vec3 uFullMin;
uniform vec3 uFullInv;
uniform float uVoxel;
uniform float uGlow;
uniform float uAgain;
uniform vec3 uSunWay;
uniform vec3 uSunColour;
uniform vec4 uLampAt[16];
uniform vec4 uLampColour[16]; // and the inner edge of its cone
uniform vec4 uLampAim[16]; // and the outer
uniform int uLamps;
out vec4 outColor;
float full(vec3 at, float lod) { return textureLod(uFull, (at - uFullMin) * uFullInv, lod).r; }
// How much of a light gets from there to here.
float open(vec3 from, vec3 way, float far) {
  float left = 1.0;
  float along = uVoxel * 2.0;
  for (int i = 0; i < 36; i++) {
    if (along > far) break;
    vec3 at = from + way * along;
    if (outside((at - uFullMin) * uFullInv)) break;
    float lod = clamp(log2(along * 0.05 / uVoxel), 0.0, 3.0);
    left *= 1.0 - min(1.0, full(at, lod) * 1.5);
    if (left < 0.02) return 0.0;
    along += uVoxel * exp2(lod) * 1.3;
  }
  return left;
}
void main() {
  ivec3 cell = ivec3(gl_FragCoord.xy, uLayer);
  vec4 tint = texelFetch(uTint, cell, 0);
  if (tint.a < 0.01) { outColor = vec4(0.0); return; }
  vec3 paint = tint.rgb * tint.rgb;
  vec3 at = uMin + (vec3(cell) + 0.5) * uCell;
  // The way it faces: toward where there is less of anything. A thin wall faces both ways.
  float d = uVoxel * 2.0;
  vec3 facing = vec3(full(at - vec3(d, 0, 0), 1.0) - full(at + vec3(d, 0, 0), 1.0), full(at - vec3(0, d, 0), 1.0) - full(at + vec3(0, d, 0), 1.0), full(at - vec3(0, 0, d), 1.0) - full(at + vec3(0, 0, d), 1.0));
  float sure = length(facing);
  facing = sure > 0.001 ? facing / sure : vec3(0.0);
  sure = smoothstep(0.05, 0.3, sure);
  vec3 from = at + facing * uVoxel * 1.5 * sure;
  vec3 light = vec3(0.0);
  float most = max(uSunColour.r, max(uSunColour.g, uSunColour.b));
  if (most > 0.001 && uSunWay.y > 0.0) {
    float square = mix(0.45, max(dot(facing, uSunWay), 0.0), sure);
    if (square > 0.01) light += uSunColour * square * open(from, uSunWay, 1e4);
  }
  for (int i = 0; i < 16; i++) {
    if (i >= uLamps) break;
    vec3 to = uLampAt[i].xyz - at;
    float far = max(length(to), 0.01);
    float reach = uLampAt[i].w;
    float fall = 1.0 / max(far * far, 0.01);
    if (reach > 0.0) { float k = clamp(1.0 - pow(far / reach, 4.0), 0.0, 1.0); fall *= k * k; }
    fall *= smoothstep(uLampAim[i].w, uLampColour[i].w, dot(-to / far, uLampAim[i].xyz));
    float square = mix(0.45, max(dot(facing, to / far), 0.0), sure);
    if (fall * square > 0.0005) light += uLampColour[i].rgb * fall * square * open(from, to / far, far - uVoxel * 2.0);
  }
  if (uAgain > 0.0) {
    vec3 p = (at + facing * uCell * sure - uMin) * uInv;
    vec4 mean = textureLod(uLight0, p, 0.0);
    vec3 way = vec3(dot(textureLod(uLight1, p, 0.0).xyz, facing), dot(textureLod(uLight2, p, 0.0).xyz, facing), dot(textureLod(uLight3, p, 0.0).xyz, facing));
    light += uAgain * PI * max(mean.rgb + 2.0 * way, vec3(0.0)) / max(mean.a, 0.05);
  }
  vec3 own = texelFetch(uGlowing, cell, 0).rgb;
  // (No more than the picture it is kept in can hold: a strong lamp a hand from a wall.)
  outColor = vec4(min((paint * light / PI + own * own * 8.0 * uGlow) * tint.a, vec3(6e4)), tint.a);
}
`,x=(a,[c,d,e],f)=>{let g=new b.HY(a,c,d,e);return g.format=b.W1,g.type=b.Zi,g.minFilter=g.magFilter=f,g.unpackAlignment=1,g.needsUpdate=!0,g};a.s(["H",0,function(a,c,{amount:d=1,lamps:e=[],glow:g,sharp:i=!1}={}){if(q.on=!1,q.amount.value=0,!c?.tint||d<=0||c.voxel>2.4||!h.map.value||!a.extensions.has("EXT_color_buffer_float")&&!a.extensions.has("EXT_color_buffer_half_float"))return null;let[j,k,l]=c.wide,m=c.wide.map(a=>a/2),n=2*c.voxel,o={type:b.HN,format:b.W1,depthBuffer:!1,magFilter:b.VV,wrapS:b.Jr,wrapT:b.Jr},p=new b.KR(j,k,l,{...o,minFilter:b.Q4,generateMipmaps:!0}),y=new b.KR(...m,{...o,minFilter:b.VV,generateMipmaps:!1});y.textures=[y.texture,...[1,2,3].map(()=>{let a=new b.HY(null,...m);return Object.assign(a,{type:b.HN,format:b.W1,magFilter:b.VV,minFilter:b.VV,generateMipmaps:!1,isRenderTargetTexture:!0}),a})];let z=x(c.tint,c.wide,b.r8),A=x(c.glowing||new Uint8Array(4),c.glowing?c.wide:[1,1,1],b.r8),B=new b.cE().fromArray(c.min),C=new b.cE(1/(j*n),1/(k*n),1/(l*n)),D={uMin:{value:B},uInv:{value:C},uCell:{value:n},uLayer:{value:0}},E={uFull:h.map,uFullMin:h.min,uFullInv:h.inv},F=(a,c)=>new b.or({glslVersion:b.n,vertexShader:u,fragmentShader:a,uniforms:c,depthTest:!1,depthWrite:!1}),G={at:Array.from({length:16},()=>new b.$i),colour:Array.from({length:16},()=>new b.$i),aim:Array.from({length:16},()=>new b.$i)};e.slice(0,16).forEach((a,c)=>{let d=new b.Es(a.color).multiplyScalar(a.power),[e,f]=(({aim:a,wide:b=.7,soft:c=.6})=>a?[Math.cos(b),Math.cos(b*(1-c))]:[-3,-2])(a);G.at[c].set(a.at[0],a.at[1],a.at[2],a.reach||0),G.colour[c].set(d.r,d.g,d.b,f),G.aim[c].set(...a.aim?new b.cE(...a.aim).normalize().toArray():[0,0,0],e)});let H=F(w,{...D,...E,uTint:{value:z},uGlowing:{value:A},uVoxel:{value:c.voxel},uGlow:g,uAgain:{value:0},uLight0:{value:y.textures[0]},uLight1:{value:y.textures[1]},uLight2:{value:y.textures[2]},uLight3:{value:y.textures[3]},uSunWay:q.sun,uSunColour:q.sunColour,uLampAt:{value:G.at},uLampColour:{value:G.colour},uLampAim:{value:G.aim},uLamps:{value:Math.min(16,e.length)}}),I=F(`
${v}
uniform sampler3D uLit;
uniform sampler3D uFull;
uniform vec3 uFullMin;
uniform vec3 uFullInv;
${t}
${s()}
layout(location = 0) out vec4 outMean;
layout(location = 1) out vec4 outRed;
layout(location = 2) out vec4 outGreen;
layout(location = 3) out vec4 outBlue;
void main() {
  vec3 at = uMin + (vec3(gl_FragCoord.xy, uLayer + 0.5)) * uCell * 2.0;
  // A point inside something solid knows nothing, and is left out where its neighbours are read.
  float inside = textureLod(uFull, (at - uFullMin) * uFullInv, 1.0).r;
  float sound = 1.0 - smoothstep(0.55, 0.9, inside) * 0.98;
  vec3 mean = vec3(0.0), red = vec3(0.0), green = vec3(0.0), blue = vec3(0.0);
  for (int i = 0; i < 26; i++) {
    float y = 1.0 - (2.0 * float(i) + 1.0) / 26.0;
    float turn = float(i) * 2.39996323;
    vec3 way = vec3(cos(turn) * sqrt(1.0 - y * y), y, sin(turn) * sqrt(1.0 - y * y));
    vec3 seen = vec3(0.0);
    float shut = 0.0;
    float far = uCell * 1.1;
    for (int j = 0; j < 20; j++) {
      vec3 p = (at + way * far - uMin) * uInv;
      if (outside(p)) break;
      float across = max(uCell, 0.72 * far);
      vec4 found = textureLod(uLit, p, log2(across / uCell));
      seen += (1.0 - shut) * found.rgb;
      shut += (1.0 - shut) * found.a;
      if (shut > 0.96) break;
      far += across * 0.7;
    }
    seen += max(0.0, 1.0 - shut) * journeySky(way, 0.6);
    mean += seen;
    red += seen.r * way; green += seen.g * way; blue += seen.b * way;
  }
  ${q.panels?`
  // The panels are looked for one by one: so few ways would pass a small one by.
  for (int i = 0; i < ${q.panels}; i++) {
    vec3 across = cross(uPanelRight[i], uPanelUp[i]);
    float area = 4.0 * length(across);
    vec3 to = uPanelAt[i] - at;
    float gap = max(length(to), 0.001);
    vec3 way = to / gap;
    float share = area * max(-dot(way, normalize(across)), 0.0) / (gap * gap + area * 0.4);
    if (share < 0.0005) continue;
    float shut = 0.0;
    float far = uCell * 1.1;
    for (int j = 0; j < 24; j++) {
      vec3 p = (at + way * far - uMin) * uInv;
      if (far > gap || outside(p)) break;
      float wide = max(uCell, 0.5 * sqrt(area) * far / gap);
      shut += (1.0 - shut) * textureLod(uLit, p, log2(wide / uCell)).a;
      if (shut > 0.96) break;
      far += wide * 0.7;
    }
    vec3 seen = uPanelColour[i] * 0.86 * share * (1.0 - shut) * 26.0 / (4.0 * PI);
    mean += seen;
    red += seen.r * way; green += seen.g * way; blue += seen.b * way;
  }`:""}
  float share = sound / 26.0;
  outMean = vec4(mean * share, sound);
  outRed = vec4(red * share, 0.0);
  outGreen = vec4(green * share, 0.0);
  outBlue = vec4(blue * share, 0.0);
}
`,{...D,...E,uLit:{value:p.texture},uSkyHigh:q.high,uSkyLow:q.low,uSkyGround:q.ground,uSunWay:q.sun,uSunColour:q.sunColour,...r()}),J=new b.CQ(2,2),K=new b.kE(J,H);K.frustumCulled=!1;let L=new b.P6().add(K),M=new b.VT;f(a,new b.C9().add(new b.kE(J,H),new b.kE(J,I))),q.on=!0,q.sharp=i,q.amount.value=Math.min(1,d),q.gain.value=Math.max(1,d),q.lit.value=p.texture,q.light.forEach((a,b)=>a.value=y.textures[b]),q.min.value.copy(B),q.inv.value.copy(C),q.cell.value=n;let N=3,O=0,P=0,Q=null,R=l+m[2];return{all:R,changed(a,b){!(Q&&!q.due&&a.every((a,b)=>Math.abs(a-Q[b])<.012*Math.max(.2,Math.abs(Q[b]))))&&(Q=a.slice(),q.due=!1,N=b?3:Math.max(N,2),b&&(O=P=0))},work(b){if(!N)return!1;let c=a.getRenderTarget(),d=a.autoClear,e=a.shadowMap.needsUpdate;a.autoClear=!1,a.shadowMap.needsUpdate=!1;for(let c=0;c<b&&N;c++){let b=P<l;K.material=b?H:I;let c=b?P:P-l;H.uniforms.uAgain.value=+!!O,D.uLayer.value=c,p.texture.mipmapsAutoUpdate=c===l-1,a.setRenderTarget(b?p:y,c),a.render(L,M),(P+=1)>=R&&(P=0,O+=1,N-=1)}return a.setRenderTarget(c),a.autoClear=d,a.shadowMap.needsUpdate=e,!0},dispose(){for(let a of(q.on=!1,q.amount.value=0,[p,y,z,A,H,I,J]))a.dispose()}}},"J",0,()=>`
  uniform highp sampler3D uLight0;
  uniform highp sampler3D uLight1;
  uniform highp sampler3D uLight2;
  uniform highp sampler3D uLight3;
  uniform highp sampler3D uLit;
  uniform vec3 uBounceMin;
  uniform vec3 uBounceInv;
  uniform float uBounceCell;
  uniform float uBounce;
  uniform float uBounceGain;
  ${t}
  ${s()}
  // The light arriving at a place, for the way it faces. \`even\` is what there is outside the grid.
  vec3 journeyBounce(vec3 at, vec3 facing, vec3 even) {
    vec3 p = (at + facing * uBounceCell * 1.5 - uBounceMin) * uBounceInv;
    vec3 edge = min(p, 1.0 - p);
    float known = smoothstep(0.0, 0.05, min(edge.x, min(edge.y, edge.z))) * uBounce;
    if (known <= 0.0) return even;
    vec4 mean = textureLod(uLight0, p, 0.0);
    float share = max(mean.a, 0.02);
    vec3 way = vec3(dot(textureLod(uLight1, p, 0.0).xyz, facing), dot(textureLod(uLight2, p, 0.0).xyz, facing), dot(textureLod(uLight3, p, 0.0).xyz, facing));
    vec3 light = PI * uBounceGain * max(mean.rgb + 2.0 * way, mean.rgb * 0.08) / share;
    return mix(even, light, known * smoothstep(0.0, 0.08, mean.a));
  }
  #ifdef JOURNEY_SHARP
  // What is seen from a place, looking one way, through a view as wide as the thing is rough.
  vec3 journeyMirrored(vec3 at, vec3 facing, vec3 way, float rough) {
    float wide = max(0.2, rough * 1.3);
    vec3 from = at + facing * uBounceCell * 1.2;
    vec3 seen = vec3(0.0);
    float shut = 0.0;
    float far = uBounceCell * 1.4;
    for (int i = 0; i < 14; i++) {
      vec3 p = (from + way * far - uBounceMin) * uBounceInv;
      if (any(lessThan(p, vec3(0.0))) || any(greaterThan(p, vec3(1.0)))) break;
      float across = max(uBounceCell, wide * far);
      vec4 found = textureLod(uLit, p, log2(across / uBounceCell));
      seen += (1.0 - shut) * found.rgb;
      shut += (1.0 - shut) * found.a;
      if (shut > 0.95) break;
      far += across * 0.8;
    }
    return seen + max(0.0, 1.0 - shut) * (journeySky(way, rough) + journeyPanels(at, way, rough));
  }
  #endif
`,"p",0,()=>({uLight0:q.light[0],uLight1:q.light[1],uLight2:q.light[2],uLight3:q.light[3],uLit:q.lit,uBounceMin:q.min,uBounceInv:q.inv,uBounceCell:q.cell,uBounce:q.amount,uBounceGain:q.gain,uSkyHigh:q.high,uSkyLow:q.low,uSkyGround:q.ground,uSunWay:q.sun,uSunColour:q.sunColour,...r()}),"q",0,function(a=[],c=-1e6){let{panel:d}=q;for(let b of(q.panelFloor.value=c,q.panels=Math.min(6,a.length),q.due=!0,Object.keys(d)))d[b].value=[];for(let{at:c,to:e=[0,0,0],size:f=[1,1],color:g="#ffffff",power:h=1}of a.slice(0,6)){let a=new b.cE(...c),i=new b.cE(...e).sub(a).normalize(),j=new b.cE(0,1,0).cross(i);1e-4>j.lengthSq()&&j.set(1,0,0),j.normalize(),d.at.value.push(a),d.right.value.push(j.clone().multiplyScalar(f[0]/2)),d.up.value.push(new b.cE().crossVectors(i,j).multiplyScalar(f[1]/2));let k=d.up.value.at(-1);d.face.value.push(new b.cE().crossVectors(d.right.value.at(-1),k).normalize()),d.half.value.push(new b.$i(4/f[0]**2,4/f[1]**2,2/f[0],2/f[1])),d.colour.value.push(new b.cE(...new b.Es(g).toArray()).multiplyScalar(h))}},"s",0,q],65179)},22560,99396,a=>{var b=a.i(90072);let c={eye:{value:new b.cE},dot:{value:new b.cE(.001,0,1)},cast:{value:new b.cE(.001,0,2)},reach:1e6},d=["aSway","aRise","aGlow"],e=`
  attribute vec4 aLeaf;
  attribute vec3 aPlant;
${d.map((a,b)=>`  #define ${a} aPlant.${"xyz"[b]}`).join("\n")}
  uniform vec3 uEye;
  uniform vec3 uDot;
  vec3 journeyThin(vec3 point, vec3 stands, float size) {
    float fine = floor(aLeaf.w) * ${(1/32768).toFixed(9)} * size;
    if (fine <= 0.0) return point;
    float far = max(distance(uEye, stands) * uDot.x, uDot.y) / fine;
    float turn = fract(aLeaf.w);
    if (turn < 0.99) far = max(far, uDot.z);
    float share = max(0.22, 1.0 / max(far, 0.0001));
    float left = clamp((share - turn) / (0.2 * share), 0.0, 1.0);
    return aLeaf.xyz + (point - aLeaf.xyz) * left * clamp(far * 1.07, 1.0, ${(1/.22).toFixed(2)});
  }
`,f=a=>d.reduce((a,b)=>a.replace(`attribute float ${b};`,""),a).replace("#include <common>",`#include <common>
${e}`).replace("#include <begin_vertex>","#include <begin_vertex>\n  transformed = journeyThin(transformed, instanceMatrix[3].xyz, length(instanceMatrix[1].xyz));");a.s(["M",0,c,"T",0,f,"Z",0,function({gone:a,turn:b,last:c},d,e=1){let[f,g]=[0,a.length];for(;f<g;){let b=f+g>>1;a[b]>d?f=b+1:g=b}let h=Math.floor(4*e)/4;if(h<=1)return f;if(!c.has(h)){let d=a.length;for(;d&&b[d-1]>=1/h;)d-=1;c.set(h,d)}return Math.min(f,c.get(h))},"f",0,function(){let a=new b.QQ({depthPacking:b.Wq});return a.onBeforeCompile=a=>{Object.assign(a.uniforms,{uEye:c.eye,uDot:c.cast}),a.vertexShader=f(a.vertexShader)},a.customProgramCacheKey=()=>"journey-thin-depth",a},"g",0,function(a){if(a.userData.leaves)return a.userData.leaves;let c=a.attributes.position.array,e=c.length/3,f=2**Math.ceil(Math.log2(2*e)),g=new Int32Array(f).fill(-1),h=new Int32Array(e),i=new Int32Array(c.buffer,c.byteOffset,c.length);for(let a=0;a<e;a++){let b=Math.imul(i[3*a],0x466f45d)^Math.imul(i[3*a+1],0x127409f)^Math.imul(i[3*a+2],0x4f9ffb7),d=((b=Math.imul(b^b>>>15,0x2c1b3c6d))^b>>>13)&f-1;for(;g[d]>=0&&(c[3*g[d]]!==c[3*a]||c[3*g[d]+1]!==c[3*a+1]||c[3*g[d]+2]!==c[3*a+2]);)d=d+1&f-1;g[d]<0&&(g[d]=a),h[a]=g[d]}let j=a=>{for(;h[a]!==a;)a=h[a]=h[h[a]];return a};for(let a=0;a<e;a+=3)h[j(a+1)]=j(a),h[j(a+2)]=j(a);let k=new Map,[l,m,n]=[new b.cE,new b.cE,new b.cE];for(let a=0;a<e;a+=3){let d=j(a);k.has(d)||k.set(d,{faces:[],area:0,faced:new b.cE,middle:[0,0,0],long:0,tip:0});let e=k.get(d);e.faces.push(a),l.fromArray(c,3*a),m.fromArray(c,3*a+3).sub(l),n.fromArray(c,3*a+6).sub(l),e.area+=m.cross(n).length()/2,e.faced.addScaledVector(m,.5);for(let b=0;b<9;b++)e.middle[b%3]+=c[3*a+b]}let o=(a,b)=>a.faces.forEach(a=>[0,1,2].forEach(c=>b(a+c)));a.computeBoundingBox();let p=a.boundingBox,q=Math.max(p.max.x-p.min.x,p.max.y-p.min.y,p.max.z-p.min.z),r=[...k.values()],s={leaf:[0,0,0],blade:[0,0,0]};for(let a of r){a.middle=a.middle.map(b=>b/a.faces.length/3),o(a,b=>{let d=2*Math.hypot(c[3*b]-a.middle[0],c[3*b+1]-a.middle[1],c[3*b+2]-a.middle[2]);d>a.long&&Object.assign(a,{long:d,tip:b})});let b=a.faced.length()>.35*a.area;a.blade=b&&a.long>.45*q,a.wide=a.area/Math.max(a.long,1e-6)/(b?1:Math.PI),a.of=b&&s[a.blade?"blade":"leaf"],b&&[1,a.long,a.wide].forEach((b,c)=>{a.of[c]+=a.area*b})}let t=(s.leaf[1]+s.blade[1])/(s.leaf[0]+s.blade[0]);r.forEach((a,b)=>{let c=!a.of||a.long<.25*t,d=c?0:a.of[2]/a.of[0],e=c?a.wide/.4:d*4**Math.round(Math.log2(a.wide/d)/2)/(a.blade?.4:1.2);a.written=Math.fround(Math.min(32767,Math.max(1,Math.floor(32768*e)))+(c?.998:.002+(.569840291*b+.31)%1*.996)),a.gone=a.written%1<.22?1/0:Math.floor(a.written)/32768/(a.written%1)}),r.sort((a,b)=>b.gone-a.gone);let u=new Float32Array(4*e),v=new Int32Array(e),[w,x]=[new Float32Array(e/3),new Float32Array(e/3)],y=0;for(let a of r)o(a,b=>{let d;v[y]=b;let e=[c[3*b],c[3*b+1],c[3*b+2]];if(a.blade){let[b,f]=[3*a.area/a.long,e];o(a,a=>{let d=[c[3*a],c[3*a+1],c[3*a+2]],g=Math.hypot(d[0]-e[0],d[1]-e[1],d[2]-e[2]);g>1e-6&&g<b&&([b,f]=[g,d])}),d=e.map((a,b)=>(a+f[b])/2)}else{let b=a.middle.map((b,d)=>(c[3*a.tip+d]-b)*2/a.long),f=b.reduce((b,c,d)=>b+c*(e[d]-a.middle[d]),0);d=a.middle.map((a,c)=>a+b[c]*f)}u.set([...d,a.written],4*y),w[Math.floor(y/3)]=a.gone,x[Math.floor(y/3)]=a.written%1,y+=1});for(let[c,{array:d,itemSize:f,normalized:g}]of Object.entries(a.attributes)){let h=new d.constructor(d.length);for(let a=0;a<e;a++)for(let b=0;b<f;b++)h[a*f+b]=d[v[a]*f+b];a.setAttribute(c,new b.f5(h,f,g))}a.setAttribute("aLeaf",new b.f5(u,4));let z=new Float32Array(3*e);return d.forEach((b,c)=>a.attributes[b]?.array.forEach((a,b)=>{z[3*b+c]=a})),a.setAttribute("aPlant",new b.f5(z,3)),a.userData.leaves={gone:w,turn:x,last:new Map}}],99396);let g={on:!1,drawing:!1,map:{value:null},depth:{value:null},matrix:{value:new b.nd},back:{value:new b.nd},set:{value:new b.$i(0,0,.03,540)}},h=`
  uniform sampler2D uMirror;
  uniform highp sampler2D uMirrorDepth;
  uniform mat4 uMirrorMatrix;
  uniform mat4 uMirrorBack;
  uniform vec4 uMirrorSet;
  // How much of what is seen here is the mirror's.
  float journeyLevel(vec3 at, vec3 plain) {
    return uMirrorSet.y * (1.0 - smoothstep(uMirrorSet.z, uMirrorSet.z * 1.6, abs(at.y - uMirrorSet.x))) * smoothstep(0.93, 0.99, plain.y);
  }
  vec3 journeyReflected(vec3 at, vec3 facing, float rough) {
    vec4 place = uMirrorMatrix * vec4(at, 1.0);
    vec2 uv = place.xy / place.w;
    float far = distance(at, cameraPosition);
    // What stands there, and how far off it is: near its foot it is sharp.
    float off = 0.0;
    for (int i = 0; i < 3; i++) {
      vec2 here = uv + vec2(0.0, float(i - 1) * 0.02);
      vec4 seen = uMirrorBack * vec4(vec3(here, textureLod(uMirrorDepth, here, 0.0).r) * 2.0 - 1.0, 1.0);
      off += min(distance(seen.xyz / seen.w, at), 60.0) / 3.0;
    }
    float share = off / (off + far);
    // Bumps turn the way it looks, by more the further off the thing is.
    uv += facing.xz * vec2(0.9, -0.9) * share * 0.35;
    float wide = rough * rough * share;
    float lod = clamp(log2(max(1.0, wide * uMirrorSet.w * 0.9)), 0.0, 6.0);
    vec3 sum = vec3(0.0);
    float weigh = 0.0;
    for (int i = -3; i <= 3; i++) {
      float k = exp(-float(i * i) * 0.22);
      vec2 to = uv + vec2(float(i & 1) * 0.35 - 0.17, float(i)) * wide * vec2(0.5, 0.62);
      sum += k * textureLod(uMirror, clamp(to, 0.001, 0.999), lod).rgb;
      weigh += k;
    }
    return sum / weigh;
  }
`,i=new b.nd().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);a.s(["S",0,g,"g",0,function({y:a=0,strength:d=1,scale:e=.5,reach:f=.03}={}){g.on=!0,g.set.value.set(a,0,f,540);let h=new b.zm,j=new b.nd,k=new b.cE,l=new b.cE,m=new b.cE,n=new b._m,o=new b.$i,p=new b.$i,q=null;return{draw(f,r,s,t,u,v=!1){let w=Math.max(16,Math.round(t*e)),x=Math.max(16,Math.round(u*e));if(q&&q.width===w&&q.height===x||(q?.depthTexture?.dispose(),q?.dispose(),q=new b.qL(w,x,{type:b.HN,samples:4,generateMipmaps:!0,minFilter:b.Q4,depthTexture:new b.ei(w,x)}),g.map.value=q.texture,g.depth.value=q.depthTexture),v||s.position.y<=a+.01){g.set.value.y=0;return}j.extractRotation(s.matrixWorld),k.copy(s.position),l.set(0,0,-1).applyMatrix4(j).add(k),m.set(0,1,0).applyMatrix4(j),k.y=2*a-k.y,l.y=2*a-l.y,m.y=-m.y,h.position.copy(k),h.up.copy(m),h.lookAt(l),h.near=s.near,h.far=s.far,h.updateMatrixWorld(),h.projectionMatrix.copy(s.projectionMatrix),n.setFromNormalAndCoplanarPoint(m.set(0,1,0),l.set(0,a+3e-4,0)).applyMatrix4(h.matrixWorldInverse),o.set(n.normal.x,n.normal.y,n.normal.z,n.constant);let y=h.projectionMatrix.elements;p.set((Math.sign(o.x)+y[8])/y[0],(Math.sign(o.y)+y[9])/y[5],-1,(1+y[10])/y[14]),o.multiplyScalar(2/o.dot(p)),y[2]=o.x,y[6]=o.y,y[10]=o.z+1,y[14]=o.w,h.projectionMatrixInverse.copy(h.projectionMatrix).invert(),j.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),g.matrix.value.multiplyMatrices(i,j),g.back.value.copy(j).invert(),g.set.value.y=0,g.set.value.w=x,f.setRenderTarget(q),g.drawing=!0;let{x:z,z:A}=c.dot.value;Object.assign(c.dot.value,{x:1.5*z/e,z:Math.max(A,4-3*e)}),f.render(r,h),Object.assign(c.dot.value,{x:z,z:A}),g.drawing=!1,f.setRenderTarget(null),g.set.value.y=d},dispose(){g.on=!1,g.map.value=g.depth.value=null,q?.depthTexture?.dispose(),q?.dispose()}}},"s",0,h,"v",0,()=>({uMirror:g.map,uMirrorDepth:g.depth,uMirrorMatrix:g.matrix,uMirrorBack:g.back,uMirrorSet:g.set})],22560)},64279,66841,79745,38506,a=>{var b=a.i(90072),c=a.i(8560),d=a.i(65179),e=a.i(22560),f=a.i(82436),g=a.i(85770),h=a.i(32441);let i=`
precision highp float;
precision highp int;
in vec2 vUv;
out vec4 outColor;
#define TAU 6.2831853
uvec2 pcg(uvec2 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * 1664525u; v.y += v.x * 1664525u;
  v ^= v >> 16u;
  v.x += v.y * 1664525u; v.y += v.x * 1664525u;
  v ^= v >> 16u;
  return v;
}
vec2 hash(vec2 cell, float seed) { return vec2(pcg(uvec2(ivec2(cell) + ivec2(seed * 131.0, seed * 57.0) + 7000))) / 4294967295.0; }
// Noise that repeats every \`per\` cells: values 0 to 1, and slopes -1 to 1.
float sq(float x) { return x * x; }
float vn(vec2 p, vec2 per, float s) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(mod(i, per), s).x, hash(mod(i + vec2(1, 0), per), s).x, f.x), mix(hash(mod(i + vec2(0, 1), per), s).x, hash(mod(i + vec2(1, 1), per), s).x, f.x), f.y);
}
float slopeAt(vec2 i, vec2 f, vec2 o, vec2 per, float s) {
  float a = hash(mod(i + o, per), s).x * TAU;
  return dot(vec2(cos(a), sin(a)), f - o);
}
float gn(vec2 p, vec2 per, float s) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return 1.5 * mix(mix(slopeAt(i, f, vec2(0), per, s), slopeAt(i, f, vec2(1, 0), per, s), u.x), mix(slopeAt(i, f, vec2(0, 1), per, s), slopeAt(i, f, vec2(1), per, s), u.x), u.y);
}
float fbm(vec2 p, vec2 per, int octaves, float s) {
  float sum = 0.0, amp = 0.5;
  for (int o = 0; o < octaves; o++) { sum += amp * gn(p, per, s + float(o)); p *= 2.0; per *= 2.0; amp *= 0.5; }
  return 0.5 + 0.62 * sum;
}
float ridged(vec2 p, vec2 per, int octaves, float s) {
  float sum = 0.0, amp = 0.55;
  for (int o = 0; o < octaves; o++) { float n = 1.0 - abs(gn(p, per, s + float(o))); sum += amp * n * n; p *= 2.0; per *= 2.0; amp *= 0.5; }
  return sum;
}
// Cells round scattered points: how far to the nearest and the next, and two numbers of its own.
vec4 cells(vec2 p, vec2 per, float loose, float s) {
  vec2 i = floor(p), f = fract(p);
  float one = 9.0, two = 9.0;
  vec2 own = vec2(0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(x, y);
    vec2 at = hash(mod(i + o, per), s);
    float d = length(o + 0.5 + (at - 0.5) * loose - f);
    if (d < one) { two = one; one = d; own = hash(mod(i + o, per), s + 9.0); } else if (d < two) two = d;
  }
  return vec4(one, two, own);
}
// Split stone: each cell a flat face lying at its own height and tipped its own way, worn where
// two meet. Its height, how far to the next face, and a number of its own.
vec3 faces(vec2 p, vec2 per, float s) {
  vec2 i = floor(p), f = fract(p);
  float one = 9.0, two = 9.0;
  vec3 sum = vec3(0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = mod(i + vec2(x, y), per), d = vec2(x, y) + hash(c, s) - f, own = hash(c, s + 9.0);
    float far = length(d);
    if (far < one) { two = one; one = far; } else if (far < two) two = far;
    sum += exp(-15.0 * far) * vec3(0.5 + 0.7 * (own.x - 0.5) + 1.7 * dot(d, own - 0.5), own.y, 1.0);
  }
  return vec3(sum.x / sum.z, two - one, sum.y / sum.z);
}
float two(float w, float t) { return mix(clamp(t, 0.0, 1.0) * 0.2, 0.3 + 0.7 * clamp(t, 0.0, 1.0), w); }
// The grain of a board, q.x along it and q.y across: a trunk's rings, cut through lengthwise. Off to
// the sides of its heart they run straight, and over it they close in long arches. Every year is
// pale and ends in a dark line; some are marked and some hardly show.
vec3 grain(vec2 q, vec2 per, float rings, float s) {
  float bend = gn(q * vec2(2.0, 3.0), per * vec2(2.0, 3.0), s) * 0.035 + gn(q * vec2(5.0, 16.0), per * vec2(5.0, 16.0), s + 1.0) * 0.006;
  float heart = 0.5 - abs(fract(q.y + bend) - 0.5), cut = 0.02 + 0.16 * vn(vec2(q.x * 2.0, 0.5), vec2(per.x * 2.0, 4.0), s + 6.0);
  heart = 0.5 - sqrt((0.5 - heart) * (0.5 - heart) + 0.0006);
  float age = rings * (sqrt(heart * heart + cut * cut) + 0.3 * bend);
  age += 1.4 * (vn(vec2(age * 0.31, 0.5), vec2(999.0), s + 7.0) - 0.5);
  float ring = fract(age), late = smoothstep(0.2, 0.92, ring) * (1.0 - smoothstep(0.92, 1.0, ring)) * (0.3 + hash(vec2(floor(age), 1.0), s + 8.0).x);
  float fibre = vn(q * vec2(5.0, 190.0), per * vec2(5.0, 190.0), s + 2.0) * 0.55 + vn(q * vec2(11.0, 340.0), per * vec2(11.0, 340.0), s + 3.0) * 0.45;
  float pore = smoothstep(0.74, 0.92, vn(q * vec2(34.0, 360.0), per * vec2(34.0, 360.0), s + 4.0)) * (0.4 + 0.6 * late);
  float broad = fbm(q * vec2(1.0, 4.0), per * vec2(1.0, 4.0), 4, s + 5.0);
  return vec3(0.5 + 0.3 * (fibre - 0.5) - 0.5 * pore - 0.18 * late, 0.7 - 0.42 * late + 0.24 * (fibre - 0.5) + 0.5 * (broad - 0.5) - 0.3 * pore, 0.42 + 0.3 * late - 0.2 * (fibre - 0.5) + 0.3 * pore);
}
`,j=`
void main() {
  float h, t, r;
  stuff(vUv, h, t, r);
  outColor = vec4(h, t, r, 1.0);
}
`,k=`
precision highp float;
precision highp int;
out vec4 outColor;
uniform highp sampler2D uMap;
uniform float uTall;
float high(ivec2 at) {
  ivec2 size = textureSize(uMap, 0);
  return texelFetch(uMap, (at + size) % size, 0).r;
}
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec3 here = texelFetch(uMap, at, 0).rgb;
  vec2 slope = vec2(high(at + ivec2(1, 0)) - high(at - ivec2(1, 0)), high(at + ivec2(0, 1)) - high(at - ivec2(0, 1))) * 0.5 * float(textureSize(uMap, 0).x) * uTall;
  outColor = vec4(-slope / sqrt(1.0 + dot(slope, slope)) * 0.5 + 0.5, clamp(here.g, 0.0, 1.0), clamp(here.b, 0.0, 1.0));
}
`,l={wood:[.0022,"vec3 g = grain(p, vec2(1), 80.0, 1.0); h = g.x; t = g.y; r = g.z;"],planks:[.004,`
    float rows = 8.0, row = floor(p.y * rows), y = fract(p.y * rows);
    vec2 own = hash(vec2(row, 3), 5.0);
    float x = fract(p.x + own.x), joint = 0.5 + 0.24 * (own.y - 0.5), side = step(joint, x);
    vec2 board = hash(vec2(row, side), 8.0);
    float edge = min(min(y, 1.0 - y) * 0.125, min(abs(x - joint), min(x, 1.0 - x)));
    float gap = smoothstep(0.0006, 0.0032, edge);
    vec3 g = grain(vec2(p.x + board.x, y * 0.32 + board.y * 7.0), vec2(1, 64), 48.0, 2.0);
    h = mix(0.0, 0.62 + 0.3 * (g.x - 0.5) + 0.12 * board.x, gap); t = (g.y + 0.34 * (board.y - 0.5)) * mix(0.25, 1.0, gap); r = mix(0.9, g.z, gap);`],bark:[.05,`
    vec2 q = p + vec2(0.03 * gn(p * vec2(4, 9), vec2(4, 9), 3.0), 0.024 * gn(p * vec2(3, 7), vec2(3, 7), 2.0) + 0.006 * gn(p * vec2(12, 26), vec2(12, 26), 7.0));
    vec4 c = cells(q * vec2(5, 17), vec2(5, 17), 1.0, 1.0), k = cells(q * vec2(17, 34), vec2(17, 34), 1.0, 6.0); float plate = smoothstep(0.02, 0.4, c.y - c.x), chip = smoothstep(0.0, 0.14, k.y - k.x);
    float fibre = fbm(p * vec2(12, 88), vec2(12, 88), 3, 4.0), broad = fbm(p * vec2(3, 6), vec2(3, 6), 4, 9.0);
    h = plate * (0.52 + 0.22 * c.z + 0.16 * chip) + 0.26 * (fibre - 0.5); t = 0.1 + 0.52 * plate * (0.72 + 0.5 * c.w) + 0.12 * chip * plate + 0.42 * (fibre - 0.5) + 0.5 * (broad - 0.5); r = 0.75 - 0.25 * plate;`],brushed:[6e-4,`
    float line = vn(p * vec2(3, 380), vec2(3, 380), 1.0) * 0.6 + vn(p * vec2(7, 250), vec2(7, 250), 2.0) * 0.4;
    float broad = fbm(p * vec2(2, 5), vec2(2, 5), 3, 3.0); h = line; t = 0.5 + 0.8 * (line - 0.5) + 0.3 * (broad - 0.5); r = 0.5 + 0.5 * (line - 0.5) + 0.7 * (broad - 0.5);`],polished:[4e-4,`
    float broad = fbm(p * 3.0, vec2(3), 5, 1.0); float hair = smoothstep(0.86, 0.98, vn(p * vec2(4, 340), vec2(4, 340), 3.0));
    h = 0.5 - 0.2 * hair; t = 0.5 + 0.4 * (broad - 0.5); r = 0.36 + 0.9 * (broad - 0.42) + 0.2 * hair;`],cast:[.004,`
    float grit = fbm(p * 60.0, vec2(60), 3, 1.0); vec4 c = cells(p * 22.0, vec2(22), 1.0, 2.0);
    float pit = (1.0 - smoothstep(0.08, 0.22, c.x)) * step(0.8, c.z); h = grit - 0.7 * pit; t = 0.55 + 0.6 * (grit - 0.5) - 0.4 * pit; r = 0.5 + 0.6 * (grit - 0.5) + 0.3 * pit;`],hammered:[.022,`
    vec4 c = cells(p * 9.0, vec2(9), 0.9, 1.0); h = c.x * c.x * 1.3; t = 0.35 + 0.8 * h; r = 0.4 + 0.3 * (vn(p * 90.0, vec2(90), 2.0) - 0.5) + 0.3 * h;`],patina:[.004,`
    float m = fbm(p * 3.0 + 0.9 * vec2(gn(p * 4.0, vec2(4), 7.0), gn(p * 4.0, vec2(4), 8.0)), vec2(3), 6, 1.0); float fine = fbm(p * 40.0, vec2(40), 3, 4.0);
    float w = smoothstep(0.44, 0.56, m + 0.12 * (fine - 0.5)); h = 0.3 * fine + 0.35 * (1.0 - w); t = two(w, 0.5 + 0.9 * (fine - 0.5) + 0.8 * (m - 0.5)); r = mix(0.86, 0.32, w) + 0.3 * (fine - 0.5);`],painted:[.0016,"float peel = gn(p * 46.0, vec2(46), 1.0) * 0.6 + gn(p * 90.0, vec2(90), 2.0) * 0.4; h = 0.5 + 0.5 * peel; float broad = fbm(p * 3.0, vec2(3), 4, 3.0); t = broad; r = 0.5 + 1.0 * (broad - 0.5);"],knurl:[.045,"vec2 q = vec2(p.x + p.y, p.x - p.y) * 10.0; vec2 f = 1.0 - abs(fract(q) * 2.0 - 1.0); h = min(1.0, min(f.x, f.y) * 1.5); t = 0.1 + 0.85 * h; r = 0.7 - 0.4 * h;"],marble:[4e-4,`
    vec2 q = p + 0.12 * vec2(gn(p * 3.0, vec2(3), 1.0), gn(p * 3.0, vec2(3), 2.0)) + 0.045 * vec2(gn(p * 9.0, vec2(9), 3.0), gn(p * 9.0, vec2(9), 4.0));
    float broad = fbm(q * 2.0, vec2(2), 5, 5.0); float strong = abs(gn(q * vec2(2, 3), vec2(2, 3), 6.0)); float thin = abs(gn(q * vec2(5, 4), vec2(5, 4), 7.0));
    float vein = (1.0 - smoothstep(0.0, 0.10 + 0.10 * broad, strong)) * (0.35 + 0.65 * smoothstep(0.35, 0.65, broad)) + 0.5 * (1.0 - smoothstep(0.0, 0.05, thin)) * smoothstep(0.5, 0.75, fbm(p * 3.0, vec2(3), 3, 9.0));
    h = 0.5; t = clamp(0.98 - 0.85 * vein - 0.35 * (0.5 - broad), 0.0, 1.0); r = 0.5 + 0.6 * (fbm(p * 5.0, vec2(5), 4, 11.0) - 0.5);`],terrazzo:[6e-4,`
    vec4 a = cells(p * 13.0, vec2(13), 1.0, 1.0), b = cells(p * 31.0, vec2(31), 1.0, 2.0), c = cells(p * 70.0, vec2(70), 1.0, 3.0);
    float big = smoothstep(0.06, 0.09, a.y - a.x) * step(0.5, a.z), mid = smoothstep(0.08, 0.13, b.y - b.x) * step(0.55, b.z), small = smoothstep(0.1, 0.2, c.y - c.x) * step(0.62, c.z);
    float w = max(big, max(mid, small)); float own = big > 0.5 ? a.w : mid > 0.5 ? b.w : c.w; h = 0.5; t = two(w, own); r = 0.45 + 0.2 * (own - 0.5) + 0.5 * (fbm(p * 4.0, vec2(4), 4, 8.0) - 0.5);`],concrete:[.0022,`
    float blot = fbm(p * 2.0 + 0.3 * vec2(gn(p * 3.0, vec2(3), 11.0)), vec2(2), 6, 1.0), fine = fbm(p * 70.0, vec2(70), 3, 4.0); vec4 c = cells(p * 30.0, vec2(30), 1.0, 5.0), k = cells(p * 11.0, vec2(11), 1.0, 6.0);
    float pit = (1.0 - smoothstep(0.05, 0.16, c.x)) * step(0.78, c.z) + (1.0 - smoothstep(0.03, 0.08, k.x)) * step(0.6, k.z);
    h = 0.6 + 0.22 * (fine - 0.5) + 0.2 * (blot - 0.5) - 0.6 * min(pit, 1.0); t = 0.58 + 1.0 * (blot - 0.5) + 0.22 * (fine - 0.5) - 0.42 * min(pit, 1.0); r = 0.55 - 0.9 * (blot - 0.5) + 0.3 * (fine - 0.5);`],shuttered:[.0042,`
    float rows = 12.0, row = floor(p.y * rows), y = fract(p.y * rows); vec2 own = hash(vec2(row, 1), 3.0); float x = fract(p.x + own.x);
    vec3 g = grain(vec2(p.x + own.x, y * 0.3 + own.y * 5.0), vec2(1, 64), 36.0, 4.0); float edge = min(min(y, 1.0 - y) / rows, min(x, 1.0 - x) * 0.7); float seam = 1.0 - smoothstep(0.0, 0.0028, edge);
    float blot = fbm(p * 2.0, vec2(2), 5, 1.0); vec4 c = cells(p * 24.0, vec2(24), 1.0, 6.0); float pit = (1.0 - smoothstep(0.05, 0.13, c.x)) * step(0.84, c.z);
    h = 0.42 + 0.16 * own.y + 0.3 * (g.x - 0.5) + 0.42 * seam - 0.5 * pit; t = 0.52 + 0.8 * (blot - 0.5) + 0.36 * (own.y - 0.5) + 0.24 * (g.y - 0.6) - 0.3 * pit - 0.12 * seam; r = 0.5 + 0.4 * (g.z - 0.5) - 0.5 * (blot - 0.5);`],rock:[.05,`
    vec2 q = p + 0.04 * vec2(gn(p * 5.0, vec2(5), 1.0), gn(p * 5.0, vec2(5), 2.0)) + 0.01 * vec2(gn(p * 19.0, vec2(19), 3.0), gn(p * 19.0, vec2(19), 4.0));
    vec3 a = faces(q * vec2(4, 6), vec2(4, 6), 5.0), b = faces(q * vec2(11, 17), vec2(11, 17), 6.0), c = faces(q * vec2(31, 43), vec2(31, 43), 7.0); float big = fbm(q * vec2(2, 3), vec2(2, 3), 6, 12.0), fine = fbm(p * 34.0, vec2(34), 5, 9.0), beds = fbm(vec2(q.x * 3.0, q.y * 34.0), vec2(3, 34), 3, 16.0);
    float split = (1.0 - smoothstep(0.0, 0.07, a.y)) * smoothstep(0.42, 0.62, fbm(p * 4.0, vec2(4), 3, 15.0)), face = 0.55 * a.x + 0.3 * b.x + 0.12 * c.x;
    h = face + 0.3 * big + 0.12 * (fine - 0.5) + 0.07 * (beds - 0.5) - 0.12 * split; t = 0.5 + 0.55 * (face - 0.48) + 0.7 * (big - 0.5) + 0.36 * (fine - 0.5) + 0.26 * (beds - 0.5) + 0.2 * (a.z - 0.5) + 0.16 * (b.z - 0.5) - 0.3 * split; r = 0.5 + 0.4 * (fine - 0.5) - 0.2 * (a.z - 0.5);`],paving:[.006,`
    vec2 q = p * vec2(3, 4); q.x += 0.5 * mod(floor(q.y), 2.0); vec2 id = mod(floor(q), vec2(3, 4)), f = fract(q); vec2 own = hash(id, 2.0);
    vec2 m = min(f, 1.0 - f) / vec2(3, 4); float wob = 0.0012 * gn(p * 30.0, vec2(30), 7.0); float w = smoothstep(0.0028, 0.006, min(m.x, m.y) + wob);
    float fine = fbm(p * 26.0, vec2(26), 5, 3.0), broad = fbm(p * 4.0 + own * 3.0, vec2(4), 3, 5.0); h = mix(0.05, 0.7 + 0.25 * (fine - 0.5) + 0.2 * (own.x - 0.5) + 0.12 * dot(f - 0.5, own - 0.5), w); t = two(w, 0.5 + 0.55 * (own.y - 0.5) + 0.7 * (broad - 0.5) + 0.4 * (fine - 0.5)); r = mix(0.95, 0.5 + 0.8 * (broad - 0.5), w);`],cobble:[.045,`
    vec4 c = cells(p * 9.0, vec2(9), 0.62, 1.0); float w = smoothstep(0.05, 0.16, c.y - c.x), fine = fbm(p * 40.0, vec2(40), 4, 3.0); float dome = 1.0 - smoothstep(0.0, 0.75, c.x);
    h = mix(0.0, 0.35 + 0.6 * sqrt(max(dome, 0.0)) + 0.1 * (fine - 0.5), w); t = two(w, 0.35 + 0.5 * c.z + 0.4 * (fine - 0.5)); r = mix(0.95, 0.35 + 0.5 * c.w, w);`],brick:[.0085,`
    vec2 q = p * vec2(8, 24); q.x += 0.5 * mod(floor(q.y), 2.0); vec2 id = mod(floor(q), vec2(8, 24)), f = fract(q); vec2 own = hash(id, 2.0);
    vec2 m = min(f, 1.0 - f) / vec2(8, 24); float wob = 0.0011 * gn(p * 60.0, vec2(60), 7.0) + 0.0007 * gn(p * 130.0, vec2(130), 8.0); float w = smoothstep(0.0022, 0.0042, min(m.x, m.y) + wob);
    float fine = fbm(p * 90.0, vec2(90), 3, 3.0), broad = fbm(p * vec2(9, 20), vec2(9, 20), 3, 5.0); h = mix(0.18 + 0.2 * fine, 0.72 + 0.3 * (fine - 0.5) + 0.16 * (own.x - 0.5), w); t = two(w, 0.46 + 0.95 * (own.y - 0.5) + 0.5 * (broad - 0.5) + 0.5 * (fine - 0.5)); r = 0.6 + 0.4 * (fine - 0.5);`],tiles:[.005,`
    vec2 q = p * 6.0; vec2 id = mod(floor(q), vec2(6)), f = fract(q), own = hash(id, 2.0); vec2 m = min(f, 1.0 - f); float e = min(m.x, m.y); float w = smoothstep(0.012, 0.024, e);
    float wave = gn(p * 14.0, vec2(14), 4.0) * 0.5 + gn(p * 30.0, vec2(30), 5.0) * 0.2; h = mix(0.1, 0.62 + 0.3 * smoothstep(0.02, 0.09, e) + 0.03 * wave + 0.16 * dot(f - 0.5, own - 0.5), w); t = two(w, 0.5 + 0.6 * (own.x - 0.5) + 0.25 * wave); r = mix(1.0, 0.36 + 0.3 * own.y, w);`],asphalt:[.012,`
    vec4 a = cells(p * 80.0, vec2(80), 1.0, 1.0), b = cells(p * 42.0, vec2(42), 1.0, 2.0); float broad = fbm(p * 3.0, vec2(3), 5, 3.0); h = 0.6 * (1.0 - a.x) + 0.5 * (1.0 - b.x) * step(0.5, b.z); t = 0.24 + 0.4 * a.z * (1.0 - a.x) + 0.3 * step(0.86, b.z) * (1.0 - b.x) + 0.5 * (broad - 0.5); r = 0.5 + 0.3 * (a.w - 0.5);`],wet:[.0052,`
    vec4 a = cells(p * 170.0, vec2(170), 1.0, 1.0), b = cells(p * 90.0, vec2(90), 1.0, 2.0); float broad = fbm(p * 2.0 + 0.4 * vec2(gn(p * 5.0, vec2(5), 6.0), gn(p * 5.0, vec2(5), 7.0)), vec2(2), 6, 3.0);
    float pool = smoothstep(0.5, 0.6, broad); float stone = 0.6 * (1.0 - a.x) + 0.45 * (1.0 - b.x) * step(0.5, b.z); h = mix(stone, 0.9, pool); t = mix(0.3 + 0.36 * a.z * (1.0 - a.x), 0.12, pool); r = mix(0.62 + 0.26 * (a.w - 0.5) - 0.7 * smoothstep(0.36, 0.52, broad) * 0.5, 0.0, pool);`],plaster:[.005,`
    vec2 q = p + 0.08 * vec2(gn(p * 3.0, vec2(3), 1.0), gn(p * 3.0, vec2(3), 2.0)); float stroke = fbm(q * vec2(5, 9), vec2(5, 9), 5, 3.0), fine = fbm(p * 80.0, vec2(80), 3, 6.0); h = 0.7 * stroke + 0.12 * fine; t = 0.5 + 0.9 * (stroke - 0.5) + 0.12 * (fine - 0.5); r = 0.5 + 0.7 * (0.5 - stroke);`],clay:[.0035,`
    float turn = vn(p * vec2(2, 70), vec2(2, 70), 1.0) * 0.6 + vn(p * vec2(3, 150), vec2(3, 150), 2.0) * 0.4, broad = fbm(p * 4.0, vec2(4), 5, 3.0), grit = fbm(p * 110.0, vec2(110), 2, 5.0); vec4 c = cells(p * 60.0, vec2(60), 1.0, 6.0); float speck = (1.0 - smoothstep(0.05, 0.2, c.x)) * step(0.88, c.z);
    h = 0.5 + 0.45 * (turn - 0.5) + 0.3 * (grit - 0.5); t = 0.55 + 0.4 * (turn - 0.5) + 0.8 * (broad - 0.5) - 0.5 * speck; r = 0.5 + 0.6 * (grit - 0.5);`],linen:[.0075,`
    vec2 q = p * 48.0; vec2 slub = vec2(vn(vec2(p.x * 9.0, floor(q.y)), vec2(9, 48), 1.0), vn(vec2(floor(q.x), p.y * 9.0), vec2(48, 9), 2.0)); vec2 f = fract(q); float over = mod(floor(q.x) + floor(q.y), 2.0);
    float along = sqrt(max(0.0, 1.0 - sq((f.y * 2.0 - 1.0) / (0.72 + 0.4 * slub.x)))) * (0.45 + 0.55 * sin(3.14159 * f.x)), down = sqrt(max(0.0, 1.0 - sq((f.x * 2.0 - 1.0) / (0.72 + 0.4 * slub.y)))) * (0.45 + 0.55 * sin(3.14159 * f.y));
    h = over > 0.5 ? max(along, 0.3 * down) : max(down, 0.3 * along); t = 0.1 + 0.6 * h + 0.42 * ((over > 0.5 ? slub.x : slub.y) - 0.25); r = 0.5 + 0.3 * (1.0 - h);`],twill:[.007,`
    vec2 q = p * 48.0; vec2 f = fract(q); float k = mod(floor(q.x) + floor(q.y), 3.0); float own = hash(mod(floor(vec2(q.x, 0.0)), vec2(48)), 2.0).x, fuzz = vn(p * 260.0, vec2(260), 4.0);
    float w = step(k, 1.5); float across = f.x * 2.0 - 1.0, run = (k + f.y) / 2.0; h = w > 0.5 ? sqrt(max(0.0, 1.0 - across * across)) * (0.5 + 0.5 * sin(3.14159 * clamp(run, 0.0, 1.0))) : 0.35 * sqrt(max(0.0, 1.0 - sq(f.y * 2.0 - 1.0)));
    t = two(w, 0.25 + 0.5 * h + 0.4 * (own - 0.5) + 0.3 * (fuzz - 0.5)); r = 0.5;`],knit:[.03,`
    vec2 q = p * vec2(18, 24); float x = abs(fract(q.x) * 2.0 - 1.0), y = fract(q.y + x * 0.62), fuzz = vn(p * vec2(300, 200), vec2(300, 200), 2.0); float d = abs(y * 2.0 - 1.0); float yarn = sqrt(max(0.0, 1.0 - d * d * 1.25)) * smoothstep(0.0, 0.22, x) * (1.0 - smoothstep(0.86, 1.02, x));
    h = yarn + 0.08 * fuzz; t = 0.08 + 0.8 * yarn + 0.24 * (fuzz - 0.5); r = 0.5;`],velvet:[.003,`
    vec2 q = p + 0.14 * vec2(gn(p * 2.0, vec2(2), 1.0), gn(p * 3.0, vec2(3), 2.0)); float crush = fbm(q * 3.0, vec2(3), 4, 3.0), pile = vn(p * 420.0, vec2(420), 5.0); h = 0.25 * pile + 0.7 * crush; t = 0.5 + 1.3 * (crush - 0.5) + 0.25 * (pile - 0.5); r = 0.5;`],carpet:[.02,"vec4 c = cells(p * 42.0, vec2(42), 0.7, 1.0); float fuzz = vn(p * 400.0, vec2(400), 2.0); h = 0.85 * (1.0 - c.x) + 0.15 * fuzz; t = 0.05 + 0.75 * (1.0 - c.x) + 0.25 * (c.z - 0.5) + 0.2 * (fuzz - 0.5); r = 0.5;"],leather:[.0075,`
    vec2 q = p + 0.012 * vec2(gn(p * 14.0, vec2(14), 5.0), gn(p * 14.0, vec2(14), 6.0)); vec4 c = cells(q * 40.0, vec2(40), 1.0, 1.0), k = cells(q * 15.0, vec2(15), 1.0, 2.0); float crease = smoothstep(0.02, 0.2, c.y - c.x), fold = smoothstep(0.0, 0.1, k.y - k.x), broad = fbm(p * 3.0, vec2(3), 4, 3.0);
    h = 0.62 * crease * (0.75 + 0.25 * (1.0 - c.x)) + 0.3 * fold; t = 0.12 + 0.5 * crease + 0.2 * fold + 0.55 * (broad - 0.4); r = 0.72 - 0.35 * crease + 0.5 * (broad - 0.5);`],paper:[.0016,"float a = fbm(p * 40.0, vec2(40), 4, 1.0), b = vn(p * vec2(30, 160), vec2(30, 160), 3.0), c = vn(p * vec2(160, 30), vec2(160, 30), 4.0); h = 0.5 * a + 0.25 * (b + c); t = 0.5 + 0.7 * (a - 0.5) + 0.25 * (b * c - 0.25); r = 0.5 + 0.3 * (a - 0.5);"],card:[.0018,"float flute = 0.5 + 0.5 * sin(p.y * TAU * 56.0), a = fbm(p * 46.0, vec2(46), 3, 1.0), b = smoothstep(0.7, 0.9, vn(p * vec2(60, 150), vec2(60, 150), 3.0)); h = 0.3 * flute + 0.35 * a; t = 0.55 + 0.6 * (a - 0.5) - 0.3 * b + 0.08 * flute; r = 0.5;"],turf:[.014,`
    float top = 0.0, own1 = 0.5;
    for (int k = 0; k < 9; k++) {
      vec2 per = vec2(24.0 + 4.0 * float(k)), q = p * per, i = floor(q), f = fract(q); float s = 3.0 + 11.0 * float(k);
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 o = vec2(x, y), root = hash(mod(i + o, per), s), own = hash(mod(i + o, per), s + 5.0), d = f - o - root; float turn = own.x * TAU; vec2 way = vec2(cos(turn), sin(turn));
        float far = dot(d, way) / (0.75 + 0.25 * own.y), side = dot(d, vec2(-way.y, way.x)) - 0.3 * (own.y - 0.5) * far * far, wide = 0.1 * sqrt(clamp(1.0 - far, 0.0, 1.0)) * smoothstep(-0.05, 0.1, far);
        float stands = (0.2 + 0.4 * own.y + 0.45 * clamp(far, 0.0, 1.0)) * smoothstep(0.0, 0.8, 1.0 - abs(side) / max(wide, 0.001));
        if (stands > top) { top = stands; own1 = own.y; }
      }
    }
    float broad = fbm(p * 4.0, vec2(4), 5, 7.0); h = 0.8 * top + 0.2 * broad; t = -0.02 + 0.68 * top + 0.2 * (own1 - 0.5) + 0.85 * (broad - 0.5); r = 0.5;`],soil:[.035,`
    vec4 c = cells(p * 26.0, vec2(26), 1.0, 1.0); float a = fbm(p * 9.0, vec2(9), 6, 2.0), clod = (1.0 - c.x) * step(0.55, c.z); h = 0.75 * a + 0.35 * clod; t = 0.2 + 0.9 * (a - 0.25) + 0.2 * clod; r = 0.5 + 0.4 * (a - 0.5);`],gravel:[.03,`
    vec4 a = cells(p * 22.0, vec2(22), 0.95, 1.0), b = cells(p * 46.0, vec2(46), 1.0, 2.0); float da = 1.0 - smoothstep(0.1, 0.62, a.x), db = 0.55 * (1.0 - smoothstep(0.1, 0.6, b.x)); float big = step(0.42, a.z) * da; h = max(big, db); float own = big > db ? a.w : b.w; t = h * (0.35 + 0.75 * own) + 0.12 * fbm(p * 60.0, vec2(60), 2, 5.0); r = 0.35 + 0.4 * own;`],sand:[.009,`
    vec2 q = p; q.y += 0.03 * gn(p * vec2(3, 4), vec2(3, 4), 1.0) + 0.012 * gn(p * vec2(7, 9), vec2(7, 9), 2.0); float wave = fract(q.y * 15.0); wave = smoothstep(0.0, 0.7, wave) * (1.0 - smoothstep(0.7, 1.0, wave)); float strength = 0.35 + 0.65 * fbm(p * 2.0, vec2(2), 3, 6.0), grit = vn(p * 380.0, vec2(380), 3.0), broad = fbm(p * 4.0, vec2(4), 4, 7.0);
    h = 0.75 * wave * strength + 0.07 * grit; t = 0.42 + 0.4 * wave * strength + 0.3 * (grit - 0.5) + 0.5 * (broad - 0.5); r = 0.5;`],snow:[.01,"float a = fbm(p * 5.0, vec2(5), 5, 1.0), g = hash(floor(p * 500.0), 3.0).x; h = 0.85 * a + 0.05 * g; t = 0.6 + 0.7 * (a - 0.5); r = 0.75 - 0.75 * step(0.994, g);"],moss:[.035,`
    vec2 q = p * 44.0 + 0.7 * vec2(gn(p * 13.0, vec2(13), 5.0), gn(p * 13.0, vec2(13), 6.0)), i = floor(q), f = fract(q); float top = 0.0, own1 = 0.5;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 o = vec2(x, y), own = hash(mod(i + o, vec2(44)), 3.0), d = f - o - own; float far = length(d);
      float leaves = 0.5 + 0.5 * cos(atan(d.y, d.x) * (6.0 + floor(own.y * 4.0)) + own.x * TAU);
      float stands = (1.0 - smoothstep(0.0, 1.05, far)) * (0.6 + 0.4 * own.x) * mix(1.0, 0.45 + 0.55 * leaves, smoothstep(0.04, 0.35, far));
      if (stands > top) { top = stands; own1 = own.y; }
    }
    vec4 k = cells(p * 6.0 + 0.4 * vec2(gn(p * 7.0, vec2(7), 8.0), gn(p * 7.0, vec2(7), 9.0)), vec2(6), 1.0, 2.0); float pad = 1.0 - smoothstep(0.0, 0.85, k.x), broad = fbm(p * 5.0, vec2(5), 4, 7.0);
    h = 0.5 * sqrt(pad) + 0.42 * top; t = 0.02 + 0.62 * top + 0.22 * pad + 0.55 * (broad - 0.35) + 0.16 * (own1 - 0.5); r = 0.5;`],plastic:[.0011,"float a = vn(p * 230.0, vec2(230), 1.0), b = vn(p * 130.0, vec2(130), 2.0); h = 0.5 * (a + b); t = 0.5; r = 0.5 + 0.5 * (fbm(p * 4.0, vec2(4), 3, 3.0) - 0.5);"],rubber:[.003,"float a = fbm(p * 90.0, vec2(90), 3, 1.0), b = fbm(p * 5.0, vec2(5), 4, 2.0); h = a; t = 0.5 + 0.5 * (b - 0.5) + 0.3 * (a - 0.5); r = 0.5 + 0.7 * (b - 0.5);"],carbon:[.004,`
    vec2 q = p * 8.0; float k = mod(floor(q.x) + floor(q.y), 4.0); vec2 f = fract(q); float w = step(k, 1.5); float across = w > 0.5 ? f.x : f.y, run = w > 0.5 ? (k + f.y) / 2.0 : (k - 2.0 + 1.0 - f.x) / 2.0; float strand = vn(vec2(across * 26.0 + 40.0 * w, run), vec2(512, 4), 2.0); h = sin(3.14159 * clamp(run, 0.0, 1.0)) * 0.7 + 0.12 * strand; t = mix(0.12, 0.62, w) + 0.3 * h + 0.2 * (strand - 0.5); r = mix(0.35, 0.65, w);`],ripple:[.055,`
    float sum = 0.0, weigh = 0.0;
    for (int i = 0; i < 22; i++) {
      vec2 own = hash(vec2(i, 3), 4.0), more = hash(vec2(i, 8), 6.0);
      float size = 1.0 + floor(pow(own.x, 1.5) * 13.0), turn = own.y * TAU;
      vec2 way = floor(vec2(cos(turn), sin(turn)) * size + 0.5);
      if (dot(way, way) < 0.5) way = vec2(1.0, 0.0);
      float amp = 1.0 / pow(length(way), 1.15);
      // Crests sharper than troughs, as water's are.
      float wave = 1.0 - abs(sin(3.14159265 * dot(way, p) + more.x * 3.14159265 + 0.0));
      sum += amp * pow(wave, 1.6); weigh += amp;
    }
    h = sum / weigh * 1.4; t = clamp(h * 1.05, 0.0, 1.0); r = 0.5;`],frost:[.006,`
    float a = ridged(p * 6.0, vec2(6), 5, 1.0), b = fbm(p * 60.0, vec2(60), 3, 8.0); h = 0.6 * a + 0.3 * b; t = 0.4 + 0.5 * a; r = 0.4 + 0.5 * (b - 0.5) + 0.25 * a;`]},m=`
in vec3 position;
out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,n={value:null};function o(){let a=new b.N(new Uint8Array([128,128,170,128]),1,1,1);return a.needsUpdate=!0,n.value=a}let p=`
  attribute vec2 aUv;
  attribute vec4 aSurf;
  attribute vec4 aTone;
  attribute vec4 aWith;
  varying vec2 vSurfUv;
  flat varying vec4 vSurf;
  flat varying vec4 vTone;
  flat varying vec4 vWith;
`,q=`
  vSurfUv = aUv;
  vSurf = aSurf;
  vTone = aTone;
  vWith = aWith;
`,r=`
  uniform mediump sampler2DArray uSurfaces;
  varying vec2 vSurfUv;
  flat varying vec4 vSurf;
  flat varying vec4 vTone;
  flat varying vec4 vWith;
  vec4 surfaceHere;
`,s=`
  surfaceHere = vec4(0.5);
  float journeyRough = vSurf.y / 255.0;
  float journeyMetal = vSurf.z < 127.5 ? vSurf.z / 127.0 : 0.0;
  float journeySheen = vSurf.z > 127.5 ? (vSurf.z - 128.0) / 127.0 : 0.0;
  float journeyColours = mod(vTone.z, 4.0);
  float journeyThrough = floor(vTone.z / 4.0) / 60.0;
  if (vSurf.x > 0.5) {
    float layer = floor(vSurf.x - 0.5);
    surfaceHere = texture(uSurfaces, vec3(vSurfUv, layer));
    float wide = textureLod(uSurfaces, vec3(vSurfUv * 0.137 + 0.31, layer), 3.0).z;
    float tone = surfaceHere.z;
    vec3 second = vWith.rgb * vWith.rgb;
    float dark = vTone.x / 100.0;
    float light = vTone.y / 100.0;
    if (journeyColours > 1.5) {
      // Veined: the second colour runs through the first.
      diffuseColor.rgb = mix(second, diffuseColor.rgb, tone);
    } else if (journeyColours > 0.5) {
      // Two colours, told apart in the one number (two() above).
      vec3 first = diffuseColor.rgb * mix(dark, light, clamp((tone - 0.3) / 0.7, 0.0, 1.0));
      diffuseColor.rgb = mix(second * (0.75 + 2.5 * min(tone, 0.2)), first, smoothstep(0.2, 0.3, tone)) * mix(0.9, 1.1, wide);
    } else {
      diffuseColor.rgb *= mix(dark, light, tone) * mix(0.94, 1.06, wide);
    }
    #ifdef JOURNEY_GROUND
      // Land: what is trodden bare, and then what is steep, each coming through the last by its own
      // bumps. (Written out, and told how the pattern runs: read inside a loop, Direct3D takes the
      // largest copy of a texture at any distance, and far hills glitter.)
      float groundTone = mix(dark, light, tone);
      vec2 groundX = dFdx(vSurfUv), groundY = dFdy(vSurfUv);
      vec4 groundOver;
      float groundBare;
      groundOver = uGround[0].x > 0.5 ? textureGrad(uSurfaces, vec3(vSurfUv * uGround[0].y, floor(uGround[0].x - 0.5)), groundX * uGround[0].y, groundY * uGround[0].y) : surfaceHere;
      groundBare = uGround[0].x > 0.5 ? smoothstep(0.3, 0.7, vGround.x + (groundOver.z - surfaceHere.z) * 0.5 * step(0.01, vGround.x)) : 0.0;
      groundTone = mix(groundTone, mix(uGround[0].z, uGround[0].w, groundOver.z), groundBare);
      surfaceHere = mix(surfaceHere, groundOver, groundBare);
      // What is steep has larger faces the further off it is seen, as a mountain has: its pattern is
      // read at the size that still shows there, and never as one small tile over and over.
      float steepSize = uGround[1].y, steepFar = max(0.0, log2(min(length(groundX), length(groundY)) * steepSize * float(textureSize(uSurfaces, 0).x)) - 0.5);
      steepSize *= exp2(-floor(steepFar));
      groundOver = uGround[1].x > 0.5 ? mix(
        textureGrad(uSurfaces, vec3(vSurfUv * steepSize, floor(uGround[1].x - 0.5)), groundX * steepSize, groundY * steepSize),
        textureGrad(uSurfaces, vec3(vSurfUv * steepSize * 0.5, floor(uGround[1].x - 0.5)), groundX * steepSize * 0.5, groundY * steepSize * 0.5), fract(steepFar)) : surfaceHere;
      groundBare = uGround[1].x > 0.5 ? smoothstep(0.3, 0.7, vGround.y + (groundOver.z - surfaceHere.z) * 0.5 * step(0.01, vGround.y)) : 0.0;
      groundTone = mix(groundTone, mix(uGround[1].z, uGround[1].w, groundOver.z), groundBare);
      surfaceHere = mix(surfaceHere, groundOver, groundBare);
      diffuseColor.rgb *= groundTone / max(mix(dark, light, tone), 0.05);
    #endif
  }
`,t=`
  if (journeyRough > 0.0) roughnessFactor = clamp(journeyRough + (surfaceHere.w * 2.0 - 1.0) * vTone.w / 200.0 * step(0.5, vSurf.x), 0.03, 1.0);
`,u=`
  metalnessFactor = max(metalnessFactor, journeyMetal);
`,v=`
  if (vSurf.x > 0.5 && vSurf.w > 0.0) {
    vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
    vec2 sx = dFdx(vSurfUv), sy = dFdy(vSurfUv);
    vec3 qx = cross(py, normal), qy = cross(normal, px);
    vec3 along = qx * sx.x + qy * sy.x, up = qx * sx.y + qy * sy.y;
    float most = max(dot(along, along), dot(up, up));
    if (most > 0.0) {
      vec2 tip = (surfaceHere.xy * 2.0 - 1.0) * vSurf.w / 64.0;
      normal = normalize(normal + (along * tip.x + up * tip.y) * inversesqrt(most) * faceDirection);
    }
  }
`;a.s(["A",0,s,"D",0,v,"F",0,q,"I",0,r,"J",0,p,"Y",0,function(a,c=1024,d=!1){let e=[...(0,g.X)()];if(!e.length)return null;let f=new b.VH(c,c,e.length,{depthBuffer:!1,generateMipmaps:!0,minFilter:b.Q4,magFilter:b.VV,wrapS:b.FP,wrapT:b.FP,anisotropy:Math.min(8,a.capabilities.getMaxAnisotropy())}),p=a.extensions.has("EXT_color_buffer_float")?b.h5:b.HN,q=new b.qL(c,c,{type:p,depthBuffer:!1,minFilter:b.r8,magFilter:b.r8}),r=new b.CQ(2,2),s=new b.P6,t=new b.VT,u=(a,c={})=>{let d=new b.kE(r,new b.or({glslVersion:b.n,vertexShader:m,fragmentShader:a,uniforms:c,depthTest:!1,depthWrite:!1}));return d.frustumCulled=!1,s.add(d),d},v=u(k,{uMap:{value:q.texture},uTall:{value:0}}),w=e.map(a=>u(`${i}
void stuff(vec2 p, out float h, out float t, out float r) {${l[a][1]}}
${j}`)),x=(b,c,d)=>{for(let a of s.children)a.visible=a===b;a.setRenderTarget(c,d),a.render(s,t)},y=()=>{a.initRenderTarget(f),w.forEach((a,b)=>{x(a,q,0),v.material.uniforms.uTall.value=l[e[b]][0]*g.n[e[b]].bump,f.texture.mipmapsAutoUpdate=b===e.length-1,x(v,f,b)}),n.value=f.texture},z=()=>{for(let{material:a}of s.children)a.dispose();r.dispose(),q.dispose()};if(d){let b=a.getRenderTarget();y(),a.setRenderTarget(b),z()}else o(),(0,h.X)(a,s,y,f).then(z);return f},"e",0,o,"i",0,n,"j",0,u,"s",0,function(a){let c=a.attributes.position.count,d=(d,e,f)=>{a.attributes[d]||a.setAttribute(d,new b.f5(new f(c*e),e))};for(let a of(d("aGlow",1,Float32Array),d("aUv",2,Float32Array),["aSurf","aTone","aWith"]))d(a,4,Uint8Array);return a},"t",0,t],66841);var w=a.i(99396);let x={value:0},y={value:1},z={value:0},A={value:new b.Es},B={value:new b.cE(-.5,.6,.62).normalize()},C=`
  attribute float aDeep;
  varying vec3 vWaterAt;
  varying float vDeep;
`,D=`
  uniform float uSeconds;
  uniform float uWaves;
  uniform vec3 uShallow;
  uniform vec4 uWater; // foam, clear, flow x, flow z
  uniform mediump sampler2DArray uSurfaces;
  uniform float uRipples;
  varying vec3 vWaterAt;
  varying float vDeep;
  vec4 waterRipple(vec2 at) { return texture(uSurfaces, vec3(at, uRipples)); }
`,E=`
  // Three sizes of ripple, each going its own way: none is seen to repeat. Far off, small waves are
  // finer than a pixel and only shimmer: the water calms with distance.
  float waterFar = length(vViewPosition);
  vec2 waterAt = vWaterAt.xz - uWater.zw * uSeconds;
  float waterWide = 1.0 + uWaves * 1.6;
  vec4 rippleOne = waterRipple(waterAt / (9.0 * waterWide) + uSeconds * vec2(0.011, 0.017));
  vec4 rippleTwo = waterRipple(waterAt.yx / (3.7 * waterWide) + uSeconds * vec2(-0.028, 0.021));
  vec4 rippleThree = waterRipple((waterAt * mat2(0.8, 0.6, -0.6, 0.8)) / (23.0 * waterWide) + uSeconds * vec2(0.006, -0.008));
  vec2 slope = ((rippleOne.xy - 0.5) * 1.1 + (rippleTwo.yx - 0.5) * 0.7 * (1.0 - smoothstep(20.0, 90.0, waterFar)) + (rippleThree.xy - 0.5) * 1.3) * (0.05 + 0.42 * uWaves);
  slope *= 1.0 - 0.82 * smoothstep(40.0, 420.0, waterFar);
  vec3 waterUp = normalize(vec3(slope.x, 1.0, slope.y));
  normal = normalize((viewMatrix * vec4(waterUp, 0.0)).xyz);
  roughnessFactor = mix(roughnessFactor, 0.24, smoothstep(20.0, 260.0, waterFar) * min(1.0, 0.3 + uWaves));
`,F=`
  float waterDepth = max(vDeep, 0.0);
  float waterShut = 1.0 - exp(-waterDepth * 2.4 / max(uWater.y, 0.05));
  diffuseColor.rgb = mix(uShallow, diffuseColor.rgb, waterShut);
  diffuseColor.a = mix(0.16, 0.985, waterShut);
`,G=`
  float waterFacing = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  float waterGive = 0.02 + 0.98 * pow(1.0 - waterFacing, 5.0);
  vec3 waterWay = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
  vec3 waterSky = journeySky(normalize(vec3(waterWay.x, abs(waterWay.y) + 0.02, waterWay.z)), 0.05);
  #ifdef JOURNEY_MIRROR
    float waterLevel = journeyLevel(vWaterAt, vec3(0.0, 1.0, 0.0));
    if (waterLevel > 0.0) waterSky = mix(waterSky, journeyReflected(vWaterAt, waterUp, 0.06 + 0.12 * uWaves), waterLevel);
  #endif
  outgoingLight = mix(outgoingLight, waterSky, waterGive);
  diffuseColor.a = mix(diffuseColor.a, 1.0, waterGive);
  // White where it washes against something: two bands that come and go, broken up by the ripples.
  float waterEdge = 1.0 - smoothstep(0.0, 0.28 + 0.4 * uWaves, waterDepth);
  float waterWash = smoothstep(0.42, 0.75, rippleTwo.z * 0.55 + rippleOne.z * 0.45 + 0.28 * sin(waterDepth * 16.0 - uSeconds * 1.1) * waterEdge);
  float waterWhite = uWater.x * waterEdge * waterWash + uWater.x * 0.4 * uWaves * smoothstep(0.78, 0.96, rippleOne.z * 0.5 + rippleThree.z * 0.5);
  outgoingLight = mix(outgoingLight, (irradiance + 0.4 * directionalLights[0].color) * RECIPROCAL_PI * 0.95, clamp(waterWhite, 0.0, 0.9));
  diffuseColor.a = max(diffuseColor.a, clamp(waterWhite, 0.0, 0.9));
`,H=`
  attribute float aBorn;
  attribute vec3 aPivot;
  uniform float uT;
  float journeyGrow() {
    float grown = clamp((uT - aBorn) / 0.22, 0.0, 1.0);
    return grown * grown * (3.0 - 2.0 * grown);
  }
`,I=`
  attribute float aGlow;
  varying float vJourneyGlow;
`,J=`
  uniform float uGlow;
  varying float vJourneyGlow;
`,K=`
  vec3 journeyAt = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
  vec3 journeyFacing = inverseTransformDirection(normal, viewMatrix);
`,L=`
  float journeyLit = journeyShade(journeyAt, journeyFacing);
  #ifdef JOURNEY_FOOTED
    // A thing set down on the ground is darker toward its foot, however small it is.
    journeyLit *= mix(1.0 - 0.4 * min(uShade, 1.5), 1.0, smoothstep(0.0, 0.6, vJourneyRise));
  #endif
  reflectedLight.indirectDiffuse *= journeyLit;
  reflectedLight.indirectSpecular *= mix(1.0, journeyLit, 0.8);
  // The shadows say what the sun cannot reach: the shade only deepens them.
  reflectedLight.directDiffuse *= mix(1.0, journeyLit, 0.3);
`,M=`
  float journeyEdge = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  vec3 journeyRound = mix(uSky, irradiance * RECIPROCAL_PI, uBounce);
  outgoingLight += journeyRound * diffuseColor.rgb * journeyEdge * journeyEdge * journeyEdge * journeyLit * (1.0 - smoothstep(0.45, 0.95, journeyFacing.y)) * uRim;
`,N=`
  if (journeySheen > 0.0) {
    float journeyPile = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
    outgoingLight += journeySheen * (diffuseColor.rgb + 0.08) * pow(journeyPile, 2.6) * (irradiance * RECIPROCAL_PI + reflectedLight.directDiffuse * 1.5) * 1.6;
  }
`,O=`
  // How much of a lamp's light gets here, felt through the cells of shade.js: soft-edged, as a
  // lamp with a shade is.
  float journeyOpen(vec3 from, vec3 facing, vec3 lamp) {
    from += facing * uShadeStep * 1.7;
    vec3 to = lamp - from;
    float far = length(to);
    to /= far;
    // Not its own bulb and shade: the last of the way is the lamp's (a lamp that lights only one
    // way is given an \`aim\`).
    far -= max(uShadeStep * 3.0, min(0.4, far * 0.4));
    float rise = dot(to, facing);
    float left = 1.0;
    // The same share of the way each step, so no step is seen on what it falls on.
    for (int i = 0; i < 14; i++) {
      float share = (float(i) + 0.5) / 14.0;
      float along = far * share * share + uShadeStep * 0.8 * float(i);
      if (along > far || left < 0.03) break;
      vec3 p = (from + to * along - uShadeMin) * uShadeInv;
      // As wide as the lamp looks from here, and never so wide that it takes in the surface the
      // light falls on.
      float wide = min(along * 0.1, (along * rise + uShadeStep * 1.7) * 0.55) / uShadeStep;
      left *= 1.0 - min(1.0, textureLod(uShadeMap, p, clamp(log2(max(wide, 1.0)), 0.0, 3.0)).r * (0.5 + 0.9 * share));
    }
    return left;
  }
`,P=`
  #ifdef STANDARD
    void journeyDirect(const in IncidentLight directLight, const in vec3 at, const in vec3 facing, const in vec3 eye, const in vec3 coat, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
      RE_Direct_Physical(directLight, at, facing, eye, coat, material, reflectedLight);
      if (journeyLetThrough > 0.0) {
        float behind = clamp(dot(-facing, directLight.direction) * 0.8 + 0.2, 0.0, 1.0);
        float into = pow(clamp(dot(-eye, directLight.direction), 0.0, 1.0), 6.0);
        reflectedLight.directDiffuse += journeyLetThrough * (behind + into) * directLight.color * material.diffuseColor * sqrt(max(material.diffuseColor, vec3(0.0))) * RECIPROCAL_PI * 1.6;
      }
    }
    #undef RE_Direct
    #define RE_Direct journeyDirect
  #endif
`,Q=a=>{let b=c.Y.lights_fragment_begin,d=(a,b,c)=>`get${a[0].toUpperCase()}${a.slice(1)}LightInfo( ${a}Light, geometryPosition, directLight );
		#if UNROLLED_LOOP_INDEX >= ${b} && UNROLLED_LOOP_INDEX < ${c}
		if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 ) directLight.color *= journeyOpen( journeyAt, journeyPlain, cameraPosition + ( vec4( ${a}Light.position, 0.0 ) * viewMatrix ).xyz );
		#endif`;return a.point&&(b=b.replace("getPointLightInfo( pointLight, geometryPosition, directLight );",d("point",0,a.point))),a.spot&&(b=b.replace("getSpotLightInfo( spotLight, geometryPosition, directLight );",d("spot","NUM_SPOT_LIGHT_SHADOWS",a.spot))),b=b.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (get(?:Point)?Shadow\(.*\)) : 1\.0;/g,"if ( directLight.color != vec3( 0.0 ) && receiveShadow ) directLight.color *= $1;").replace(/RE_Direct\( directLight, geometryPosition/g,"if ( directLight.color != vec3( 0.0 ) ) RE_Direct( directLight, geometryPosition"),`${b}
#if defined( RE_IndirectDiffuse )
  irradiance = journeyBounce(journeyAt, journeyFacing, irradiance);
#endif`},R=[`
  float journeyLampRough = material.roughness;
  material.roughness = max(material.roughness, 0.38);
  #ifdef USE_CLEARCOAT
    float journeyCoatRough = material.clearcoatRoughness;
    material.clearcoatRoughness = max(material.clearcoatRoughness, 0.38);
  #endif`,`
  material.roughness = journeyLampRough;
  #ifdef USE_CLEARCOAT
    material.clearcoatRoughness = journeyCoatRough;
  #endif`],S=`
  #include <lights_fragment_maps>
  #if defined( RE_IndirectSpecular )
    vec3 journeyWay = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
    #ifdef JOURNEY_SHARP
      vec3 journeySeen = material.roughness < 0.72 ? mix(journeyMirrored(journeyAt, journeyPlain, journeyWay, material.roughness), irradiance * RECIPROCAL_PI, smoothstep(0.5, 0.72, material.roughness)) : irradiance * RECIPROCAL_PI;
    #elif defined( JOURNEY_ROOM )
      // A painted set stands all round it, and what that looks like from here is known (the product kit's Set.js).
      vec3 journeySeen = journeySky(journeyWay, material.roughness) + journeyPanels(journeyAt, journeyWay, material.roughness);
    #else
      // Without a look along the reflection: the sky, as much of it as reaches here.
      vec3 journeySeen = mix((journeySky(journeyWay, material.roughness) + journeyPanels(journeyAt, journeyWay, material.roughness)) * clamp(dot(irradiance, vec3(0.3333)) / max(0.0001, dot(uSkyHigh + uSkyLow, vec3(0.5236))), 0.0, 1.0), irradiance * RECIPROCAL_PI, 0.35 + 0.65 * material.roughness);
    #endif
    #ifdef JOURNEY_MIRROR
      float journeyMirror = journeyLevel(journeyAt, journeyPlain);
      if (journeyMirror > 0.0 && material.roughness < 0.8) journeySeen = mix(journeySeen, journeyReflected(journeyAt, journeyFacing, material.roughness), journeyMirror * (1.0 - smoothstep(0.55, 0.8, material.roughness)));
    #endif
    radiance += journeySeen;
    #ifdef USE_CLEARCOAT
      // Lacquer: a smooth skin over the colour, with a reflection of its own.
      vec3 journeyCoat = inverseTransformDirection(reflect(-geometryViewDir, geometryClearcoatNormal), viewMatrix);
      #ifdef JOURNEY_SHARP
        clearcoatRadiance += journeyMirrored(journeyAt, journeyPlain, journeyCoat, material.clearcoatRoughness);
      #else
        clearcoatRadiance += journeySky(journeyCoat, material.clearcoatRoughness) + journeyPanels(journeyAt, journeyCoat, material.clearcoatRoughness);
      #endif
    #endif
  #endif
`,T=`
  attribute float aSway;
  uniform float uSeconds;
  uniform float uWind;
  vec3 journeySway(vec3 point, vec3 stands) {
    float gust = 0.55 + 0.45 * sin(uSeconds * 0.37 + stands.x * 0.05 + stands.z * 0.035);
    float turn = uSeconds * 1.3 + stands.x * 0.35 + stands.z * 0.27;
    vec3 push = vec3(sin(turn) + 0.45 * sin(turn * 2.3 + point.y * 1.7), 0.16 * sin(turn * 1.7 + point.x * 3.0), 0.7 * cos(turn * 0.83) + 0.35 * sin(turn * 2.9 + point.z * 2.1));
    return push * aSway * uWind * gust;
  }
`,U={value:1},V=null;function W(a="matte",{reveal:c=!1,footed:d=!1,sway:e=!1,thin:f=!1,ground:g=null,near:h=0,...i}={}){let j="toon"===a,k=Y.some(a=>i[a])?b.Ox:b.aV,l=j?new b.bR({vertexColors:!0,gradientMap:(V||((V=new b.U7(new Uint8Array([70,140,205,255]),4,1,b.Tr)).minFilter=V.magFilter=b.r8,V.needsUpdate=!0),V)}):new k({vertexColors:!0,roughness:.92,metalness:0,flatShading:"faceted"===a,...i});return j&&l.setValues(Object.fromEntries(Object.entries(i).filter(([a])=>a in l))),h&&(l.defines={...l.defines,JOURNEY_NEAR:h.toFixed(1)}),X(l,{reveal:c,footed:d,sway:e,thin:f,ground:g,toon:j})}function X(a,b={}){let{reveal:g=!1,footed:h=!1,sway:i=!1,thin:j=!1,ground:k=null,toon:l=!1,mirror:m=!0}=b,o=function({reveal:a,footed:b,sway:g,thin:h,ground:i,toon:j,mirror:k}){return l=>{let m=e.S.on&&k,o=f.c.on,B=o&&f.c.map.value&&f.c.taps>2?f.c.lamps:{point:0,spot:0};Object.assign(l.uniforms,{uGlow:y,uSurfaces:n,uSky:A,uRim:f.c.rim},(0,d.p)()),o&&Object.assign(l.uniforms,{uShadeMap:f.c.map,uShadeMin:f.c.min,uShadeInv:f.c.inv,uShadeStep:f.c.step,uShadeReach:f.c.reach,uShadeLod:f.c.lod,uShadeWeigh:f.c.weigh,uShade:f.c.amount,uShadeBlock:f.c.block}),m&&Object.assign(l.uniforms,(0,e.v)());let C=l.vertexShader.replace("#include <common>",`#include <common>
${I}
${p}`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vJourneyGlow = aGlow;
${q}`);o&&b&&(C=C.replace("#include <common>","#include <common>\n  attribute float aRise;\n  varying float vJourneyRise;").replace("#include <begin_vertex>","#include <begin_vertex>\n  vJourneyRise = aRise;")),a&&(l.uniforms.uT=x,C=C.replace("#include <common>",`#include <common>
${H}`).replace("#include <begin_vertex>","#include <begin_vertex>\n  transformed = aPivot + (transformed - aPivot) * max(journeyGrow(), 0.0001);")),g&&(Object.assign(l.uniforms,{uSeconds:z,uWind:U}),C=C.replace("#include <common>",`#include <common>
${T}`).replace("#include <shadowmap_vertex>",`vec4 journeyStill = vec4(journeyRest, 1.0);
  #ifdef USE_INSTANCING
    journeyStill = instanceMatrix * journeyStill;
  #endif
  journeyStill = modelMatrix * journeyStill;
  ${c.Y.shadowmap_vertex.replace(/shadowWorldPosition = worldPosition/g,"shadowWorldPosition = journeyStill")}`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vec3 journeyRest = transformed;
  #ifdef USE_INSTANCING
    // Turned back into the thing's own measure, so that all of a wood leans the one way.
    vec3 journeyStands = instanceMatrix[3].xyz;
    mat3 journeyTurn = mat3(instanceMatrix);
    transformed += journeySway(transformed, journeyStands) * journeyTurn / dot(journeyTurn[1], journeyTurn[1]);
    #ifdef JOURNEY_NEAR
      // Drawn only round the visitor: each sinks into the ground before it is too far off.
      transformed *= 1.0 - smoothstep(0.78, 1.0, distance(cameraPosition.xz, journeyStands.xz) / JOURNEY_NEAR + 0.22 * fract(dot(journeyStands.xz, vec2(0.7549, 0.5698))));
    #endif
  #else
    transformed += journeySway(transformed, transformed);
  #endif`),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",c.Y.normal_fragment_begin.replace("normal *= faceDirection;",""))),h&&(Object.assign(l.uniforms,{uEye:w.M.eye,uDot:w.M.dot}),C=(0,w.T)(C)),i&&(l.uniforms.uGround={value:i},C=C.replace("#include <common>","#include <common>\n  attribute vec2 aGround;\n  varying vec2 vGround;").replace("#include <begin_vertex>","#include <begin_vertex>\n  vGround = aGround;")),l.vertexShader=C;let D=(a,b)=>a.replace(`#include <${b}>`,c.Y[b].replace(/(centroid )?varying/,"centroid varying"));l.vertexShader=D(l.vertexShader,"color_pars_vertex"),l.fragmentShader=D(l.fragmentShader,"color_pars_fragment");let E=[`#define JOURNEY_SHADE ${o?f.c.taps:0}`,o&&b?"#define JOURNEY_FOOTED\n  varying float vJourneyRise;":"",d.s.on&&d.s.sharp&&!j?"#define JOURNEY_SHARP":"",m?"#define JOURNEY_MIRROR":"",i?"#define JOURNEY_GROUND\n  uniform vec4 uGround[2];\n  varying vec2 vGround;":""].join("\n");l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
${E}
${J}
${r}
  uniform vec3 uSky;
  uniform float uRim;
  float journeyLetThrough;
${(0,d.J)()}
${o?f.O:""}
${B.point||B.spot?O:""}
${m?e.s:""}`).replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
${P}`).replace("#include <color_fragment>",`#include <color_fragment>
${s}
  journeyLetThrough = journeyThrough;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${t}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${u}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  vec3 journeyPlain = inverseTransformDirection(normal, viewMatrix);
${v}
${K}`).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\n  #ifdef USE_COLOR\n    totalEmissiveRadiance += vColor.rgb * vJourneyGlow * uGlow;\n  #endif").replace("#include <lights_fragment_begin>",d.s.panels&&!j?`${R[0]}
${Q(B)}
${R[1]}`:Q(B)).replace("#include <lights_fragment_maps>",S).replace("#include <aomap_fragment>",`#include <aomap_fragment>
${o?L:"  float journeyLit = 1.0;"}`).replace("#include <opaque_fragment>",`${M}
${N}
  #include <opaque_fragment>`)}}({reveal:g,footed:h,sway:i,thin:j,ground:k,toon:l,mirror:m}),{onBeforeCompile:B,customProgramCacheKey:C}=a;return a.onBeforeCompile=(b,c)=>{o(b),B.call(a,b,c)},a.customProgramCacheKey=()=>["journey",g,h,i,j,!!k,f.c.on,f.c.taps,f.c.lamps?.point,f.c.lamps?.spot,d.s.on,d.s.sharp,d.s.panels,e.S.on&&m,C.call({onBeforeCompile:B})].join("-"),a}let Y=["transmission","clearcoat","iridescence","anisotropy"];a.s(["F",0,function({color:a="#ffffff",deep:c=.3,thick:d=.02,bend:e=1.5,rough:f=.02,split:g=0,coat:h=0,coatDepth:i=[120,420],lite:j=!1,...k}={}){let l={vertexColors:!1,color:"#ffffff",roughness:f,metalness:0,...k};if(j){let c=new b.Es(a),d=Math.max(c.r,c.g,c.b,.001),e=1-Math.min(c.r,c.g,c.b)/d,g=.06+.4*f+.4*(1-(.2126*c.r+.7152*c.g+.0722*c.b)),h=W("matte",{...l,color:c.multiplyScalar(.4*(f+e*e)),transparent:!0,opacity:Math.min(g,1),blending:b.UM,blendSrc:b.Vt,blendDst:b.oL,depthWrite:!1}),{onBeforeCompile:i,customProgramCacheKey:j}=h;return h.onBeforeCompile=(a,b)=>{i(a,b),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a = mix( diffuseColor.a, 1.0, 0.65 * pow( 1.0 - saturate( abs( dot( normal, normalize( vViewPosition ) ) ) ), 1.6 ) );
	#include <opaque_fragment>`)},h.customProgramCacheKey=()=>`${j()}-skin`,h}return W("matte",{...l,transmission:1,thickness:d,ior:e,attenuationColor:new b.Es(a),attenuationDistance:c,dispersion:g,iridescence:h,iridescenceIOR:1.7,iridescenceThicknessMinimum:i[0],iridescenceThicknessMaximum:i[1]})},"J",0,U,"M",0,z,"N",0,A,"R",0,W,"W",0,y,"c",0,B,"g",0,function({at:a,size:c,bed:d=!0},e){if(!d||!e?.grid){let a=new b.CQ(c[0],c[1]);return a.setAttribute("aDeep",new b.f5(new Float32Array(4).fill(50),1)),a}let{columns:f,rows:g,places:h}=e.grid,i=[],j=[],k=[],l=new Map,m=b=>(l.has(b)||(l.set(b,j.length),i.push(h[3*b]-a[0],a[2]-h[3*b+2],0),j.push(a[1]-h[3*b+1])),l.get(b));for(let b=0;b<g-1;b++)for(let d=0;d<f-1;d++){let e=b*f+d,g=[e,e+f,e+1,e+f+1];if(!g.some(b=>h[3*b+1]<a[1]+.02)||!g.some(b=>Math.abs(h[3*b]-a[0])<=c[0]/2&&Math.abs(h[3*b+2]-a[2])<=c[1]/2))continue;let[i,j,l,n]=g.map(m);k.push(i,j,l,l,j,n)}let n=new b.ld;return n.setAttribute("position",new b.ki(i,3)),n.setAttribute("normal",new b.ki(i.map((a,b)=>+(b%3==2)),3)),n.setAttribute("uv",new b.ki(new Float32Array(2*j.length),2)),n.setAttribute("aDeep",new b.ki(j,1)),n.setIndex(k),n},"h",0,function(){let a=new b.QQ({depthPacking:b.Wq});return a.onBeforeCompile=a=>{a.uniforms.uT=x,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${H}`).replace("#include <begin_vertex>","#include <begin_vertex>\n  transformed = aPivot + (transformed - aPivot) * max(journeyGrow(), 0.0001);")},a.customProgramCacheKey=()=>"journey-depth",a},"i",0,function({lite:a=!1}={}){let b=c.Y.shadowmap_pars_fragment,d=b.indexOf("float getShadow( sampler2DShadow"),e=b.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",d);if(d<0||e<0||b.includes("journeyRow"))return;let f=a?[0,1]:[0,1,2];c.Y.shadowmap_pars_fragment=`${b.slice(0,d)}float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			vec2 edge = min( shadowCoord.xy, 1.0 - shadowCoord.xy );
			if ( min( edge.x, edge.y ) <= 0.0 || shadowCoord.z > 1.0 ) return 1.0;
			vec2 at = shadowCoord.xy * shadowMapSize + 0.5;
			vec2 base = floor( at );
			vec2 part = at - base;
			${a?`vec2 journeyRow = vec2( 3.0 - 2.0 * part.x, 1.0 + 2.0 * part.x );
			vec2 journeyColumn = vec2( 3.0 - 2.0 * part.y, 1.0 + 2.0 * part.y );
			vec2 across = vec2( ( 2.0 - part.x ) / journeyRow.x - 1.0, part.x / journeyRow.y + 1.0 );
			vec2 up = vec2( ( 2.0 - part.y ) / journeyColumn.x - 1.0, part.y / journeyColumn.y + 1.0 );`:`vec3 journeyRow = vec3( 4.0 - 3.0 * part.x, 7.0, 1.0 + 3.0 * part.x );
			vec3 journeyColumn = vec3( 4.0 - 3.0 * part.y, 7.0, 1.0 + 3.0 * part.y );
			vec3 across = vec3( ( 3.0 - 2.0 * part.x ) / journeyRow.x - 2.0, ( 3.0 + part.x ) / 7.0, part.x / journeyRow.z + 2.0 );
			vec3 up = vec3( ( 3.0 - 2.0 * part.y ) / journeyColumn.x - 2.0, ( 3.0 + part.y ) / 7.0, part.y / journeyColumn.z + 2.0 );`}
			base -= 0.5;
			vec2 px = 1.0 / shadowMapSize;
			float sum = ${f.flatMap(a=>f.map(b=>`journeyRow[ ${a} ] * journeyColumn[ ${b} ] * texture( shadowMap, vec3( ( base + vec2( across[ ${a} ], up[ ${b} ] ) ) * px, shadowCoord.z ) )`)).join(" + ")};
			// It fades out toward the edge of what the shadows are worked out for.
			return mix( 1.0, mix( 1.0, sum / ${a?"16.0":"144.0"}, shadowIntensity ), smoothstep( 0.0, 0.06, min( edge.x, edge.y ) ) );
		}

	${b.slice(e)}`},"n",0,X,"s",0,.22,"u",0,x,"v",0,function({color:a="#3f6f86",shallow:c,waves:f=1,foam:h=.6,clear:i=2.5,flow:j=[0,0]}={}){let k=new b.aV({color:a,roughness:.1,metalness:0,transparent:!0});return k.onBeforeCompile=k=>{Object.assign(k.uniforms,{uSeconds:z,uWaves:{value:f},uShallow:{value:new b.Es(c||a).lerp(new b.Es("#dff3ee"),.35*!c)},uWater:{value:new b.$i(h,i,j[0],j[1])},uSurfaces:n,uRipples:{value:Math.max(0,(0,g.X)().indexOf("ripple"))},...(0,d.p)()},e.S.on?(0,e.v)():{}),k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
${C}`).replace("#include <project_vertex>","#include <project_vertex>\n  vWaterAt = (modelMatrix * vec4(transformed, 1.0)).xyz;\n  vDeep = aDeep;"),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
${e.S.on?"#define JOURNEY_MIRROR\n":""}${(0,d.J)()}
${e.S.on?e.s:""}
${D}`).replace("#include <color_fragment>",`#include <color_fragment>
${F}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${E}`).replace("#include <opaque_fragment>",`${G}
  #include <opaque_fragment>`)},k.customProgramCacheKey=()=>`journey-water-${e.S.on}`,k}],64279);var Z=a.i(43476),$=a.i(98903),_=a.i(38408),aa=a.i(71645),ab=a.i(60223);let ac=`
precision highp float;
in vec3 position;
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ad=`
precision highp float;
precision highp int;
in vec2 vUv;
out vec4 outColor;
`,ae=`
uniform highp sampler2D uDepth;
uniform mat4 uBack;
// (The middle of a point at half the size lies on the corner of four at the full one, and which of
// them a card reads there is chance: so one is chosen, and its own middle is where it is taken to be.)
vec3 place(vec2 uv) {
  vec2 size = vec2(textureSize(uDepth, 0));
  vec2 one = floor(uv * size + 0.25);
  float deep = texelFetch(uDepth, ivec2(clamp(one, vec2(0.0), size - 1.0)), 0).r;
  vec4 p = uBack * vec4(vec3((one + 0.5) / size, deep) * 2.0 - 1.0, 1.0);
  return p.xyz / p.w;
}
// Sixteen different starts in every square of four by four, the same ones in every picture: the
// smoothing after it covers one such square, so nothing of the pattern is left, and nothing moves.
float start() {
  ivec2 c = ivec2(gl_FragCoord.xy) & 3;
  int one = (c.x ^ c.y) & 3;
  return (float((one & 1) * 8 + (c.y & 1) * 4 + (one >> 1) * 2 + (c.y >> 1)) + 0.5) / 16.0;
}
`,af=`
${ad}
${ae}
uniform vec2 uTexel;
uniform float uReach;
uniform vec2 uLook;
void main() {
  if (textureLod(uDepth, vUv, 0.0).r >= 0.999999) { outColor = vec4(1.0); return; }
  vec3 at = place(vUv);
  vec3 left = at - place(vUv - vec2(uTexel.x, 0.0)), right = place(vUv + vec2(uTexel.x, 0.0)) - at;
  vec3 down = at - place(vUv - vec2(0.0, uTexel.y)), up = place(vUv + vec2(0.0, uTexel.y)) - at;
  vec3 facing = normalize(cross(abs(left.z) < abs(right.z) ? left : right, abs(down.z) < abs(up.z) ? down : up));
  vec2 wide = uReach * uLook * 0.5 / max(-at.z, 0.01);
  // Held to a part of the picture close to, and let go of where it is finer than a pixel.
  float held = min(1.0, 0.16 / max(wide.y, 0.00001));
  float reach = uReach * held;
  wide *= held;
  float seen = smoothstep(1.0, 4.0, wide.y / uTexel.y);
  float from = start();
  float shut = 0.0;
  for (int i = 0; i < 6; i++) {
    float turn = (float(i) + from) * 1.0471976;
    vec2 way = vec2(cos(turn), sin(turn));
    for (int j = 0; j < 4; j++) {
      float out1 = (float(j) + 0.35 + 0.6 * fract(from * 7.0 + float(i) * 0.38)) / 4.0;
      vec3 to = place(vUv + way * wide * out1 * out1) - at;
      float far = length(to);
      shut += max(dot(facing, to) / max(far, 0.0001) - 0.12, 0.0) * max(0.0, 1.0 - far * far / (reach * reach));
    }
  }
  outColor = vec4(1.0 - min(1.0, shut / 24.0 * 3.4) * seen);
}
`,ag=`
${ad}
uniform sampler2D uMap;
uniform highp sampler2D uDepth;
uniform vec2 uTexel;
uniform vec2 uWay;
uniform vec2 uNearFar;
float along(vec2 at) { return uNearFar.x * uNearFar.y / (uNearFar.y - textureLod(uDepth, at, 0.0).r * (uNearFar.y - uNearFar.x)); }
void main() {
  float here = along(vUv);
  vec4 sum = texture(uMap, vUv);
  float weigh = 1.0;
  for (int i = -2; i <= 2; i++) {
    if (i == 0) continue;
    vec2 at = vUv + uWay * uTexel * float(i);
    float k = (abs(i) == 2 ? 0.5 : 1.0) * (1.0 - smoothstep(0.01, 0.05, abs(along(at) - here) / here));
    sum += texture(uMap, at) * k;
    weigh += k;
  }
  outColor = sum / weigh;
}
`,ah=`
uniform highp sampler3D uSmoke;
float smoke(vec3 at, float sunk) {
  vec3 p = at * vec3(0.03, 0.045, 0.03) + uSeconds * vec3(0.0011, -0.0004, 0.0008);
  float broad = textureLod(uSmoke, p, 0.0).r;
  float fine = textureLod(uSmoke, p * 2.7 + broad * 0.05 - uSeconds * vec3(0.0009, 0.0013, 0.0), 0.0).r;
  return (0.3 + 1.15 * smoothstep(0.28, 0.74, broad * 0.62 + fine * 0.38)) * (1.0 + sunk * exp(-max(at.y, 0.0) * 2.4));
}
`,ai=`
${ad}
${ae}
uniform highp sampler2DShadow uShadow;
uniform mat4 uShadowMatrix;
uniform mat4 uEye;
uniform vec3 uFrom;
uniform vec3 uSunWay;
uniform vec3 uSunColour;
uniform float uThick;
uniform float uFar;
uniform float uSeconds;
${ah}
float lit(vec3 at) {
  vec4 seen = uShadowMatrix * vec4(at, 1.0);
  vec3 p = seen.xyz / seen.w;
  float open = texture(uShadow, vec3(p.xy, p.z - 0.0005));
  vec2 edge = min(p.xy, 1.0 - p.xy);
  if (min(edge.x, edge.y) <= 0.0 || p.z >= 1.0) open = 1.0;
  return open > 0.0 ? open * smoke(at, 0.4) : 0.0;
}
void main() {
  vec3 to = (uEye * vec4(place(vUv), 1.0)).xyz - uFrom;
  float far = length(to);
  vec3 way = to / far;
  far = min(far, uFar);
  float pace = far / 28.0;
  float along = pace * start();
  float sum = 0.0;
  ${"sum += lit(uFrom + way * along); along += pace;\n  ".repeat(28)}
  // Brightest looking toward the sun.
  float toward = max(dot(way, uSunWay), 0.0);
  // A share of its light, the same in a room and in a valley.
  outColor = vec4(uSunColour * (sum / 28.0) * (1.0 - exp(-2.2 * far / uFar)) * uThick * 0.3 * (0.12 + 0.9 * pow(toward, 9.0) + 0.3 * toward * toward), 1.0);
}
`,aj=`
${ad}
${ae}
uniform highp sampler2DShadow uShadow;
uniform mat4 uShadowMatrix;
uniform mat4 uEye;
uniform vec3 uFrom;
uniform vec3 uLampAt;
uniform vec3 uLampWay;
uniform vec3 uLampColour;
uniform vec2 uCone; // the cosines of its edge, and of where it is whole
uniform float uThick;
uniform float uFar;
uniform float uSeconds;
${ah}
vec3 way;
float lit(vec3 at) {
  vec3 to = at - uLampAt;
  float off = length(to);
  vec3 out1 = to / max(off, 0.001);
  float cone = smoothstep(uCone.x, uCone.y, dot(out1, uLampWay));
  if (cone <= 0.0) return 0.0;
  vec4 seen = uShadowMatrix * vec4(at, 1.0);
  vec3 p = seen.xyz / seen.w;
  float open = texture(uShadow, vec3(p.xy, p.z - 0.0004));
  if (open <= 0.0) return 0.0;
  // Light goes on past dust mostly the way it was going.
  float g = 0.45;
  float phase = (1.0 - g * g) / pow(1.0 + g * g + 2.0 * g * dot(way, out1), 1.5);
  return cone * open * phase * smoke(at, 1.5) / (0.6 + off * off);
}
void main() {
  vec3 to = (uEye * vec4(place(vUv), 1.0)).xyz - uFrom;
  float far = length(to);
  way = to / far;
  far = min(far, uFar);
  float pace = far / 28.0;
  float along = pace * start();
  float sum = 0.0;
  ${"sum += lit(uFrom + way * along); along += pace;\n  ".repeat(28)}
  outColor = vec4(uLampColour * sum * pace * uThick, 1.0);
}
`,ak=`
${ad}
${ae}
uniform sampler2D uColor;
uniform mat4 uEye;
uniform mat4 uWas;
uniform float uShutter;
void main() {
  vec4 was = uWas * (uEye * vec4(place(vUv), 1.0));
  vec2 went = was.w > 0.0 ? (vUv - (was.xy / was.w * 0.5 + 0.5)) * uShutter : vec2(0.0);
  float long1 = length(went);
  went *= min(1.0, 0.035 / max(long1, 0.00001));
  float from = start() - 0.5;
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 11; i++) sum += min(textureLod(uColor, clamp(vUv + went * ((float(i) + from) / 10.0 - 0.5), 0.0, 1.0), 0.0).rgb, vec3(30.0));
  outColor = vec4(sum / 11.0, 1.0);
}
`,al=`
${ad}
uniform sampler2D uMap;
uniform float uStep;
uniform float uFirst;
void main() {
  vec3 sum = vec3(0.0);
  float weigh = 0.0;
  for (int i = -4; i <= 4; i++) {
    float k = exp(-float(i * i) * 0.11);
    vec3 c = textureLod(uMap, vUv + vec2(float(i) * uStep, 0.0), 0.0).rgb;
    if (uFirst > 0.5) c *= smoothstep(0.12, 1.4, max(c.r, max(c.g, c.b)));
    sum += c * k;
    weigh += k;
  }
  outColor = vec4(sum / weigh, 1.0);
}
`,am=`
${ad}
uniform sampler2D uMap;
uniform vec2 uCentre;
uniform float uStep;
uniform float uFirst;
void main() {
  vec2 back = (uCentre - vUv) * uStep;
  vec3 sum = vec3(0.0);
  float weigh = 0.0;
  for (int i = 0; i < 10; i++) {
    float k = 1.0 - float(i) * 0.06;
    vec3 c = textureLod(uMap, vUv + back * float(i), 0.0).rgb;
    if (uFirst > 0.5) c = min(c, vec3(5.0));
    sum += c * k;
    weigh += k;
  }
  outColor = vec4(sum / weigh, 1.0);
}
`,an=`
${ad}
uniform sampler2D uColor;
uniform sampler2D uCorners;
uniform sampler2D uAir;
uniform vec2 uSet;
void main() {
  vec3 c = texture(uColor, vUv).rgb;
  // One point that is not a number would spread through every blur after this.
  if (!(c.r + c.g + c.b >= 0.0)) c = vec3(0.0);
  c = min(c, vec3(60.0));
  // What shines of itself has no dark corners.
  float bright = smoothstep(0.9, 2.2, max(c.r, max(c.g, c.b)));
  c *= mix(1.0, texture(uCorners, vUv).r, uSet.x * (1.0 - bright));
  if (uSet.y > 0.0) c += texture(uAir, vUv).rgb * uSet.y;
  outColor = vec4(c, 1.0);
}
`,ao=`
${ad}
uniform sampler2D uColor;
uniform highp sampler2D uDepth;
uniform vec2 uTexel;
uniform vec2 uNearFar;
uniform float uFocus;
uniform float uMost; // px of blur at the most, here
float along(vec2 at) { return uNearFar.x * uNearFar.y / (uNearFar.y - textureLod(uDepth, at, 0.0).r * (uNearFar.y - uNearFar.x)); }
void main() {
  vec3 sum = vec3(0.0);
  float nearest = 1e9;
  for (int i = 0; i < 4; i++) {
    vec2 at = vUv + (vec2(i & 1, i >> 1) - 0.5) * uTexel;
    sum += min(textureLod(uColor, at, 0.0).rgb, vec3(26.0));
    nearest = min(nearest, along(at));
  }
  outColor = vec4(sum * 0.25, uMost * clamp((nearest - uFocus) / nearest * 1.4, -1.0, 1.0));
}
`,ap=`
${ad}
uniform sampler2D uMap;
uniform vec2 uTexel;
uniform float uMost;
void main() {
  vec4 here = textureLod(uMap, vUv, 0.0);
  float own = abs(here.a);
  vec3 sum = here.rgb;
  float count = 1.0;
  float over = 0.0;
  float pace = max(0.7, uMost * uMost / 150.0);
  float radius = pace;
  float angle = 0.0;
  for (int i = 0; i < 84; i++) {
    if (radius >= uMost) break;
    vec4 there = textureLod(uMap, vUv + vec2(cos(angle), sin(angle)) * uTexel * radius, 0.0);
    float reach = abs(there.a);
    bool behind = there.a > here.a;
    if (behind) reach = min(reach, own * 2.0);
    float takes = smoothstep(radius - 0.6, radius + 0.6, reach);
    sum += mix(sum / count, there.rgb, takes);
    if (!behind) over += takes;
    count += 1.0;
    angle += 2.39996323;
    radius += pace / radius;
  }
  outColor = vec4(sum / count, min(1.0, over / count * 2.2));
}
`,aq=`
${ad}
uniform sampler2D uMap;
uniform sampler2D uReach;
uniform vec2 uTexel;
uniform float uMost;
float wide(vec2 at, vec4 c) { return max(abs(textureLod(uReach, at, 0.0).a), c.a * uMost); }
void main() {
  vec4 here = textureLod(uMap, vUv, 0.0);
  float apart = 0.075 * uMost * min(1.0, wide(vUv, here) / (0.35 * uMost));
  vec4 sum = here * 9.0;
  float count = 9.0;
  if (apart > 0.25) for (int i = 0; i < 25; i++) {
    vec2 to = vec2(i % 5 - 2, i / 5 - 2);
    if (i == 12) continue;
    vec2 at = vUv + to * apart * uTexel;
    vec4 there = textureLod(uMap, at, 0.0);
    float share = (3.0 - abs(to.x)) * (3.0 - abs(to.y)) * min(1.0, wide(at, there) / (length(to) * apart + 0.5));
    sum += there * share;
    count += share;
  }
  outColor = sum / count;
}
`,ar=`
${ad}
uniform sampler2D uColor;
uniform sampler2D uSoft;
uniform highp sampler2D uDepth;
uniform vec2 uNearFar;
uniform float uFocus;
uniform float uMost;
float blur(vec2 at) {
  float z = uNearFar.x * uNearFar.y / (uNearFar.y - textureLod(uDepth, at, 0.0).r * (uNearFar.y - uNearFar.x));
  return uMost * min(1.0, abs(z - uFocus) / z * 1.4);
}
void main() {
  // The edge of a sharp thing is part of it: taken for the blurred wall behind, it is cut in steps.
  vec2 x = vec2(1.0 / float(textureSize(uDepth, 0).x), 0.0), y = vec2(0.0, 1.0 / float(textureSize(uDepth, 0).y));
  float own = min(blur(vUv), min(min(blur(vUv + x), blur(vUv - x)), min(blur(vUv + y), blur(vUv - y))));
  vec4 soft = texture(uSoft, vUv);
  outColor = vec4(mix(texture(uColor, vUv).rgb, soft.rgb, max(smoothstep(0.4, 1.3, own), soft.a)), 1.0);
}
`,as=`
${ad}
uniform sampler2D uMap;
uniform vec2 uTexel;
uniform float uFirst;
uniform float uFrom;
vec3 take(vec2 to) {
  vec3 c = texture(uMap, vUv + to * uTexel).rgb;
  if (uFirst < 0.5) return c;
  if (!(c.r + c.g + c.b >= 0.0)) return vec3(0.0);
  c = min(c, vec3(40.0));
  float most = max(c.r, max(c.g, c.b));
  float over = most - uFrom;
  // Nothing begins at a line; and one very bright point counts for less, or it would sparkle.
  return c * smoothstep(0.0, uFrom * 0.8, over) * over / max(most, 0.0001) / (1.0 + most * 0.08);
}
void main() {
  vec3 near = take(vec2(-1, -1)) + take(vec2(1, -1)) + take(vec2(-1, 1)) + take(vec2(1, 1));
  vec3 cross1 = take(vec2(0, -2)) + take(vec2(-2, 0)) + take(vec2(2, 0)) + take(vec2(0, 2));
  vec3 far = take(vec2(-2, -2)) + take(vec2(2, -2)) + take(vec2(-2, 2)) + take(vec2(2, 2));
  outColor = vec4(near * 0.125 + take(vec2(0)) * 0.125 + cross1 * 0.0625 + far * 0.03125, 1.0);
}
`,at=`
${ad}
uniform sampler2D uMap;
uniform vec2 uTexel;
uniform float uShare;
void main() {
  vec3 sum = texture(uMap, vUv).rgb * 4.0;
  sum += (texture(uMap, vUv + uTexel * vec2(-1, 0)).rgb + texture(uMap, vUv + uTexel * vec2(1, 0)).rgb + texture(uMap, vUv + uTexel * vec2(0, -1)).rgb + texture(uMap, vUv + uTexel * vec2(0, 1)).rgb) * 2.0;
  sum += texture(uMap, vUv + uTexel * vec2(-1, -1)).rgb + texture(uMap, vUv + uTexel * vec2(1, -1)).rgb + texture(uMap, vUv + uTexel * vec2(-1, 1)).rgb + texture(uMap, vUv + uTexel).rgb;
  outColor = vec4(sum / 16.0 * uShare, 1.0);
}
`,au=`
vec3 journeyCurve(vec3 c) {
  c = max(c * uExposure, vec3(0.0));
  c = 0.18 * pow(c / 0.18 + 0.00001, vec3(uContrast));
  float grey = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = max(mix(vec3(grey), c, uColourful), vec3(0.0));
  c *= mix(uShadows, uLights, smoothstep(0.02, 0.62, grey));
  float peak = max(c.r, max(c.g, c.b));
  if (peak > 0.72) {
    float eased = 1.0 - 0.0784 / (peak - 0.44);
    // Brighter still, a colour goes to white by way of its lighter neighbour, as it does on film:
    // orange through gold, and not through salmon.
    float white = 1.0 - 1.0 / (0.12 * (peak - eased) + 1.0);
    c = eased * pow(mix(c / peak, vec3(1.0), 0.2 * white), vec3(1.0 - white));
  }
  return clamp(c, 0.0, 1.0);
}
`,av=`
// The middle of the words and 1 / how far round it reaches; how deep it is there, how deep at the head
// of the window, 1 / how far down that goes, and, on a phone, 1 where it is laid from the words down to
// the foot and -1 where it is laid up to the head; what it leans to.
uniform vec4 uWhere;
uniform vec4 uDeep;
uniform vec3 uTint;
vec3 journeyFilter(vec3 c, vec2 at, float exposure) {
  vec2 to = (at - uWhere.xy) * uWhere.zw;
  if (uDeep.w != 0.0) to = vec2(0.0, max(to.y * uDeep.w, 0.0));
  float words = uDeep.x * (1.0 - smoothstep(0.2, 1.0, length(to)));
  float head = uDeep.y * smoothstep(0.0, 1.0, 1.0 - (1.0 - at.y) * uDeep.z);
  float deep = words + head - words * head;
  c *= exp2(-2.9 * deep) * pow(uTint, vec3(0.5 * deep));
  // (On a phone the words lie on the picture from edge to edge, so what is bright there gives way more.)
  return c / (1.0 + (6.0 + 12.0 * abs(uDeep.w) * words) * deep * exposure * dot(c, vec3(0.2126, 0.7152, 0.0722)));
}
`,aw=`
${ad}
uniform sampler2D uColor;
uniform sampler2D uBloom;
uniform sampler2D uStreaks;
uniform sampler2D uRays;
uniform float uStream; // how much of the rays shows
uniform vec2 uSet; // corners of the frame, bloom
uniform vec4 uFilm; // the lens's streaks, its fringes, the red glow in the film, the film's grain
uniform float uSeconds;
uniform vec2 uSize;
uniform float uExposure;
uniform float uContrast;
uniform float uColourful;
uniform vec3 uShadows;
uniform vec3 uLights;
${au}
${av}
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  vec2 from = (vUv - 0.5) * vec2(min(uSize.x / uSize.y, 1.9), 1.0);
  vec3 c = texture(uColor, vUv).rgb;
  if (uFilm.y > 0.0) {
    // Toward the corners a lens bends blue a little further than red. Nothing in the middle.
    vec2 part = (vUv - 0.5) * dot(from, from) * uFilm.y;
    c.r = texture(uColor, vUv - part).r;
    c.b = texture(uColor, vUv + part).b;
  }
  c = c.r + c.g + c.b >= 0.0 ? min(c, vec3(60.0)) : vec3(0.0);
  if (uSet.y > 0.0) {
    vec3 spilt = texture(uBloom, vUv).rgb;
    c += spilt * uSet.y * 0.34;
    // Light goes through the film, comes back off its far side, and reaches the red layer first.
    c += dot(spilt, vec3(0.2126, 0.7152, 0.0722)) * vec3(1.0, 0.32, 0.1) * uFilm.z;
  }
  if (uStream > 0.0) c += texture(uRays, vUv).rgb * uStream;
  if (uFilm.x > 0.0) c += texture(uStreaks, vUv).rgb * vec3(0.42, 0.68, 1.0) * uFilm.x;
  c *= 1.0 - uSet.x * smoothstep(0.12, 1.05, dot(from, from) * 1.25);
  c = journeyCurve(journeyFilter(c, vUv, uExposure));
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
  // Half a step of a screen's 256, so that a sky has no bands. None in the black, which stays off.
  float grain = noise(gl_FragCoord.xy) + noise(gl_FragCoord.xy + 47.0) - 1.0;
  c += grain / 255.0 * smoothstep(0.0, 0.02, c);
  if (uFilm.w > 0.0) {
    // The film's own grain, new twenty-four times a second: most in the middle tones, none in black or white.
    vec2 on = gl_FragCoord.xy + 61.0 * mod(floor(uSeconds * 24.0), 64.0);
    float speck = hash(on) + hash(on + 19.7) - 1.0;
    float tone = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c += speck * uFilm.w * smoothstep(0.0, 0.12, tone) * (1.0 - smoothstep(0.45, 0.95, tone));
  }
  outColor = vec4(c, 1.0);
}
`,ax=`
${ad}
uniform sampler2D uMap;
uniform vec2 uTexel;
float light(vec2 at) { return dot(textureLod(uMap, at, 0.0).rgb, vec3(0.299, 0.587, 0.114)); }
void main() {
  outColor = vec4(textureLod(uMap, vUv, 0.0).rgb, 1.0);
  vec2 x = vec2(uTexel.x, 0.0), y = vec2(0.0, uTexel.y);
  float here = light(vUv), up = light(vUv + y), down = light(vUv - y), right = light(vUv + x), left = light(vUv - x);
  float most = max(here, max(max(up, down), max(right, left))), least = min(here, min(min(up, down), min(right, left)));
  float range = most - least;
  if (range < max(0.07, most * 0.16)) return;
  float a = light(vUv + y - x), b = light(vUv + y + x), c = light(vUv - y - x), d = light(vUv - y + x);
  bool level = abs(a + c - 2.0 * left) + 2.0 * abs(up + down - 2.0 * here) + abs(b + d - 2.0 * right) >= abs(a + b - 2.0 * up) + 2.0 * abs(left + right - 2.0 * here) + abs(c + d - 2.0 * down);
  vec2 over = level ? y : x, along = level ? x : y;
  float one = level ? down : left, two = level ? up : right;
  if (abs(one - here) >= abs(two - here)) { over = -over; two = one; }
  float middle = 0.5 * (here + two), steep = 0.25 * abs(two - here);
  vec2 from = vUv + 0.5 * over - along, to = vUv + 0.5 * over + along;
  float first = light(from) - middle, last = light(to) - middle;
  for (int i = 0; i < 8; i++) {
    bool more = abs(first) < steep, on = abs(last) < steep;
    if (!more && !on) break;
    float stride = i < 2 ? 1.0 : i < 5 ? 2.0 : 4.0;
    if (more) { from -= along * stride; first = light(from) - middle; }
    if (on) { to += along * stride; last = light(to) - middle; }
  }
  float back = dot(vUv - from, along) / dot(along, along), on = dot(to - vUv, along) / dot(along, along);
  float share = (here < middle) != ((back < on ? first : last) < 0.0) ? 0.5 - min(back, on) / (back + on) : 0.0;
  // A lone dot, that no edge runs through, gives way a little to those round it.
  float lone = smoothstep(0.0, 1.0, clamp(abs((2.0 * (up + down + left + right) + a + b + c + d) / 12.0 - here) / range, 0.0, 1.0));
  outColor.rgb = textureLod(uMap, vUv + over * max(share, 0.4 * lone * lone), 0.0).rgb;
}
`;var ay=a.i(38262);let az=a=>a*a*(3-2*a);function aA(a,b,c){if(a?.length){if(b<=a[0][0])return a[0][1];for(let d=1;d<a.length;d++){let[e,f]=a[d];if(b>e)continue;let[g,h]=a[d-1];return c(h,f,az((b-g)/Math.max(e-g,1e-6)))}return a[a.length-1][1]}}let aB={before:null,after:null,mirror:null,target:null,rehearsal:!1,open:1},aC=a=>{let c=new b.Es(a||"#808080"),d=.2126*c.r+.7152*c.g+.0722*c.b||1;return new b.cE(c.r/d,c.g/d,c.b/d)};function aD(a={}){let{exposure:b=1,contrast:c=1.06,colour:d=1.04,shadows:e,lights:f}=a;return{uExposure:{value:b},uContrast:{value:c},uColourful:{value:d},uShadows:{value:aC(e)},uLights:{value:aC(f)}}}let aE=(a,c,d={})=>new b.or({glslVersion:b.n,vertexShader:ac,fragmentShader:a,uniforms:c,depthTest:!1,depthWrite:!1,...d}),aF=[[-.9,-.9,.98],[.9,-.9,.98],[-.9,.9,.98],[.9,.9,.98],[0,0,.98],[0,0,.995]],aG=new b.cE;function aH(a){if(a.targets){for(let b of(a.targets.world.depthTexture?.dispose(),Object.values(a.targets).flat()))b.dispose();a.targets=null}}function aI(a,c,d,e){let{x:f,y:g}=c.getDrawingBufferSize(a.was);if(a.targets&&a.size.value.equals(a.was))return;aH(a),a.size.value.set(f,g);let h=(a,c,d={})=>new b.qL(Math.max(1,Math.round(a)),Math.max(1,Math.round(c)),{type:b.HN,depthBuffer:!1,...d}),i=[];for(let a=1;a<=6&&(a<2||Math.min(f,g)/2**a>6);a++)i.push(h(f/2**a,g/2**a));let j=i.length>1?[0,1].map(()=>h(f/4,g/4)):[],k=e.rays?[0,1].map(()=>h(f/(d?4:2),g/(d?4:2))):[];d?a.targets={streak:j,rays:k,world:new b.qL(f,g,{type:b.HN,samples:4,resolveDepthBuffer:!1}),bloom:i}:a.targets={world:new b.qL(f,g,{type:b.HN,samples:4,depthTexture:new b.ei(f,g,b.MC)}),streak:j,rays:k,motion:h(f,g),laid:h(f,g),lens:h(f,g),plate:h(f,g,{type:b.Zi}),half:[h(f/2,g/2,{format:b.Tr,type:b.Zi}),h(f/2,g/2,{format:b.Tr,type:b.Zi})],air:[h(f/2,g/2),h(f/2,g/2)],soft:[h(f/2,g/2),h(f/2,g/2),h(f/2,g/2)],bloom:i},aB.target=a.targets.world}a.s(["K",0,aB,"M",0,function(a,b,c,d){let e=a.getRenderTarget();a.setRenderTarget(aB.target);let f=Promise.resolve(a.compileAsync?.(b,c,d)).catch(()=>{});return a.setRenderTarget(e),f},"U",0,function({lite:a,plain:c,setting:d={},sun:e}){let f=(0,_.f)(a=>a.gl),g=c||!(f.extensions.has("EXT_color_buffer_float")||f.extensions.has("EXT_color_buffer_half_float")),h=(0,aa.useMemo)(()=>{let c,e,f=aD(d),h={value:new b.wq},i={value:new b.nd},j={value:new b.nd},k={value:null},l={value:a||g?null:(c=(0,ay.J)(7),Object.assign(e=new b.HY(Uint8Array.from({length:32768},()=>256*c()),32,32,32),{format:b.Tr,minFilter:b.VV,magFilter:b.VV,wrapS:b.FP,wrapT:b.FP,wrapR:b.FP,unpackAlignment:1,needsUpdate:!0}),e)},m={uDepth:k,uNearFar:{value:new b.wq},uFocus:{value:10},uMost:{value:0}},n=new b.P6,o=new b.kE(new b.CQ(2,2));o.frustumCulled=!1,n.add(o);let p={down:aE(as,{uMap:{value:null},uTexel:{value:new b.wq},uFirst:{value:0},uFrom:{value:1.35/(d.exposure??1)}}),up:aE(at,{uMap:{value:null},uTexel:{value:new b.wq},uShare:{value:1}},{blending:b.UM,blendSrc:b.Vt,blendDst:b.Vt,transparent:!0}),finish:aE(aw,{...f,uColor:{value:null},uBloom:{value:null},uSet:{value:new b.wq(d.vignette??.18,d.bloom??.5)},uSize:h,uStreaks:{value:null},uRays:{value:null},uStream:{value:0},uFilm:{value:new b.$i(0,d.fringe??0,d.halation??0,d.grain??0)},uSeconds:z,...{uWhere:{value:[0,0,0,0]},uDeep:{value:[0,0,0,0]},uTint:{value:[1,1,1]}}}),rays:aE(am,{uMap:{value:null},uCentre:{value:new b.wq},uStep:{value:0},uFirst:{value:0}}),streak:aE(al,{uMap:{value:null},uStep:{value:0},uFirst:{value:0}})},q=g?{}:a?p:{...p,corners:aE(af,{uDepth:k,uBack:i,uTexel:{value:new b.wq},uReach:{value:d.reach??.5},uLook:{value:new b.wq}}),smooth:aE(ag,{uMap:{value:null},uDepth:k,uTexel:{value:new b.wq},uWay:{value:new b.wq},uNearFar:{value:new b.wq}}),soft:aE(ao,{...m,uColor:{value:null},uTexel:{value:new b.wq}}),lens:aE(ap,{uMost:m.uMost,uMap:{value:null},uTexel:{value:new b.wq}}),evened:aE(aq,{uMost:m.uMost,uMap:{value:null},uReach:{value:null},uTexel:{value:new b.wq}}),focus:aE(ar,{...m,uColor:{value:null},uSoft:{value:null}}),shafts:aE(ai,{uDepth:k,uBack:i,uEye:j,uFrom:{value:new b.cE},uShadow:{value:null},uShadowMatrix:{value:new b.nd},uSunWay:{value:new b.cE},uSunColour:{value:new b.Es},uThick:{value:d.shafts||0},uSmoke:l,uSeconds:z,uFar:{value:60}}),lamplight:aE(aj,{uDepth:k,uBack:i,uEye:j,uFrom:{value:new b.cE},uShadow:{value:null},uShadowMatrix:{value:new b.nd},uLampAt:{value:new b.cE},uLampWay:{value:new b.cE},uLampColour:{value:new b.Es},uCone:{value:new b.wq},uThick:{value:d.lamplight||0},uSmoke:l,uSeconds:z,uFar:{value:16}}),motion:aE(ak,{uDepth:k,uBack:i,uEye:j,uColor:{value:null},uWas:{value:new b.nd},uShutter:{value:0}}),edges:aE(ax,{uMap:{value:null},uTexel:{value:new b.wq}}),lay:aE(an,{uColor:{value:null},uCorners:{value:null},uAir:{value:null},uSet:{value:new b.wq}})};return{smoke:l.value,size:h,back:i,eye:j,depth:k,scene:n,sheet:o,materials:q,camera:new b.VT,targets:null,filter:{copy:null,depth:0,head:0,reach:1},point:new b.cE,was:new b.wq,exposure:f.uExposure,seen:{was:new b.nd,now:new b.nd,journey:null,lamp:null}}},[a,g,d]);return(0,aa.useEffect)(()=>{f.toneMapping=g?b.lG:b.rK},[f,g]),(0,aa.useLayoutEffect)(()=>(g||aI(h,f,a,d),(0,ab.X)({filter:!g}),()=>{for(let a of((0,ab.X)({filter:!1}),Object.values(h.materials)))a.dispose();h.sheet.geometry.dispose(),h.smoke?.dispose(),aH(h),aB.target=null}),[h,f,a,g]),(0,$.f)((c,i)=>{var j,k;let l,m,n,{scene:o,camera:p}=c,q=(0,ab.A)();if(q.journey?.film||aB.rehearsal)return;if(aB.before?.(c),g){f.setRenderTarget(null),f.render(o,p),aB.after?.(c);return}aI(h,f,a,d);let{x:r,y:s}=h.size.value,{materials:t,targets:u}=h;aB.mirror?.draw(f,o,p,r,s,q.light),f.setRenderTarget(u.world),f.render(o,p);let v=f.autoClear;f.autoClear=!1;let w=(a,b)=>{h.sheet.material=a,f.setRenderTarget(b),f.render(h.scene,h.camera)},x=u.world.texture;if(h.exposure.value=(d.exposure??1)*aB.open*(aA(q.journey?.exposure,q.t,(a,b,c)=>a+(b-a)*c)??1),a||(x=(({camera:c,scene:f},g,i,j,k)=>{let{x:l,y:m}=h.size.value,{materials:n,targets:o}=h;h.depth.value=o.world.depthTexture,h.back.value.copy(c.projectionMatrixInverse),h.eye.value.copy(c.matrixWorld);let p=(d.corners??.7)>0&&!g.light;if(p){let a=n.corners.uniforms;a.uTexel.value.set(1/o.half[0].width,1/o.half[0].height),a.uLook.value.set(c.projectionMatrix.elements[0],c.projectionMatrix.elements[5]),i(n.corners,o.half[0]);let b=n.smooth.uniforms;b.uTexel.value.copy(a.uTexel.value),b.uNearFar.value.set(c.near,c.far),b.uMap.value=o.half[0].texture,b.uWay.value.set(1,0),i(n.smooth,o.half[1]),b.uMap.value=o.half[1].texture,b.uWay.value.set(0,1),i(n.smooth,o.half[0])}let q=e?.current,r=d.shafts>0&&!g.light&&q?.shadow?.map?.depthTexture,{seen:s}=h;d.lamplight>0&&!s.lamp&&f.traverse(a=>{a.isSpotLight&&a.castShadow&&(s.lamp||=a)});let t=s.lamp,u=aA(g.journey?.smoke,g.t,(a,b,c)=>a+(b-a)*c)??1,v=d.lamplight*u>0&&!g.light&&t?.intensity>.05&&t.shadow.map?.depthTexture;if(r&&q.intensity>.001){let a=n.shafts.uniforms;a.uFrom.value.copy(c.position),a.uShadow.value=q.shadow.map.depthTexture,a.uShadowMatrix.value.copy(q.shadow.matrix),a.uSunWay.value.subVectors(q.position,q.target.position).normalize(),a.uSunColour.value.copy(q.color).multiplyScalar(q.intensity),a.uFar.value=2*q.shadow.camera.right,i(n.shafts,o.air[0])}if(v){let a=n.lamplight.uniforms;a.uFrom.value.copy(c.position),a.uShadow.value=t.shadow.map.depthTexture,a.uShadowMatrix.value.copy(t.shadow.matrix),a.uLampAt.value.copy(t.position),a.uLampWay.value.subVectors(t.target.position,t.position).normalize(),a.uLampColour.value.copy(t.color).multiplyScalar(Math.min(t.intensity,30)),a.uThick.value=d.lamplight*u,a.uCone.value.set(Math.cos(t.angle),Math.cos(.55*t.angle));let e=r&&q.intensity>.001;n.lamplight.blending=e?b.tq:b.A1,i(n.lamplight,o.air[0])}let w=v||r&&q.intensity>.001;if(w){let a=n.smooth.uniforms;a.uTexel.value.set(1/o.air[0].width,1/o.air[0].height),a.uNearFar.value.set(c.near,c.far),a.uMap.value=o.air[0].texture,a.uWay.value.set(1,0),i(n.smooth,o.air[1]),a.uMap.value=o.air[1].texture,a.uWay.value.set(0,1),i(n.smooth,o.air[0])}{let a=n.lay.uniforms;a.uColor.value=j,a.uCorners.value=o.half[0].texture,a.uAir.value=o.air[0].texture,a.uSet.value.set(p?d.corners??.7:0,+!!w),i(n.lay,o.laid),j=o.laid.texture}let{focus:x,blur:y}=function(a,b,c=()=>10){if(!a)return{focus:10,blur:0};let d=a=>Math.max(.05,"number"==typeof a?a:c(a)),e=aA(a.focus,b,(a,b,c)=>1/(1/d(a)+(1/d(b)-1/d(a))*c)),f=aA(a.blur,b,(a,b,c)=>a+(b-a)*c);return{focus:void 0===e?10:d(e),blur:Math.min(3,Math.max(0,f??0))}}(g.journey?.lens,g.t,a=>-h.point.fromArray(a).applyMatrix4(c.matrixWorldInverse).z);if(((a,{lite:b,light:c,still:d})=>a>.002&&!b&&!c&&!d)(y,{lite:a,light:g.light,still:g.still})){let[a,b,d]=o.soft,e=n.soft.uniforms;e.uColor.value=j,e.uTexel.value.set(1/l,1/m),e.uNearFar.value.set(c.near,c.far),e.uFocus.value=x,e.uMost.value=.012*y*a.height,i(n.soft,a),n.lens.uniforms.uMap.value=a.texture,n.lens.uniforms.uTexel.value.set(1/a.width,1/a.height),i(n.lens,b),n.evened.uniforms.uMap.value=b.texture,n.evened.uniforms.uReach.value=a.texture,n.evened.uniforms.uTexel.value.set(1/a.width,1/a.height),i(n.evened,d),n.focus.uniforms.uColor.value=j,n.focus.uniforms.uSoft.value=d.texture,i(n.focus,o.lens),j=o.lens.texture}if(d.shutter>0){s.now.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);let a=s.journey!==g.journey||k>.09,b=0;if(!a)for(let[a,d,e]of aF){let f=h.point.set(a,d,e).unproject(c),g=aG.copy(f).applyMatrix4(s.was);b=Math.max(b,Math.hypot((g.x-a)*l,(g.y-d)*m)/2)}if(b>.6&&b<.25*l&&!g.light&&!g.still){let a=n.motion.uniforms;a.uColor.value=j,a.uWas.value.copy(s.was),a.uShutter.value=Math.min(1,d.shutter/Math.max(k,.001)),i(n.motion,o.motion),j=o.motion.texture}s.was.copy(s.now),s.journey=g.journey}return j})(c,q,w,x,i)),(d.bloom??.5)>0){let a=t.down.uniforms,b=x,[e,f]=[r,s];u.bloom.forEach((c,d)=>{a.uMap.value=b,a.uTexel.value.set(1/e,1/f),a.uFirst.value=+!d,w(t.down,c),b=c.texture,e=c.width,f=c.height});let g=t.finish.uniforms;if(g.uFilm.value.x=u.streak.length?(d.streak??0)*(1-.75*y.value):0,g.uFilm.value.x>0){let a=t.streak.uniforms,b=u.bloom[1].texture;for(let c=0;c<3;c++)a.uMap.value=b,a.uFirst.value=+!c,a.uStep.value=.0016*4**c,w(t.streak,u.streak[c%2]),b=u.streak[c%2].texture;g.uStreaks.value=b}g.uStream.value=0;let i=d.rays&&u.rays.length?d.rays.strength*(aA(q.journey?.rays,q.t,(a,b,c)=>a+(b-a)*c)??0):0,j=i>.001?h.point.fromArray(d.rays.from).project(c.camera):null;if(j&&j.z<1){let a=t.rays.uniforms;a.uCentre.value.set(.5*j.x+.5,.5*j.y+.5);let b=u.bloom[0].texture;for(let c=0;c<3;c++)a.uMap.value=b,a.uFirst.value=+!c,a.uStep.value=[9e-4,.0085,.06][c],w(t.rays,u.rays[c%2]),b=u.rays[c%2].texture;g.uRays.value=b,g.uStream.value=i}let k=t.up.uniforms;for(let a=u.bloom.length-1;a>0;a--)k.uMap.value=u.bloom[a].texture,k.uTexel.value.set(1/u.bloom[a].width,1/u.bloom[a].height),k.uShare.value=.62,w(t.up,u.bloom[a-1])}t.finish.uniforms.uColor.value=x,t.finish.uniforms.uBloom.value=u.bloom[0].texture,!function({uWhere:a,uDeep:b,uTint:c},{copy:d,depth:e,head:f,reach:g},{width:h,height:i}){d&&(a.value=[d.x/h,1-d.y/i,h/d.wide,i/d.high],c.value=function([a,b,c]){let[d,e,f]=[(a/255)**2.2,(b/255)**2.2,(c/255)**2.2],g=.2126*d+.7152*e+.0722*f;return g<1e-5?[1,1,1]:[d,e,f].map(a=>Math.min(2,Math.max(.45,a/g)))}(d.tint)),b.value=[e,f,i/g,d?.edge??0]}(t.finish.uniforms,(j=h.filter,k=q.copy,l=q.still||k?.now,k&&(k.now=!1),k?.depth&&(l||j.depth<.01||j.copy?.beat===k.beat)&&(j.copy=k),m=k?.depth&&j.copy?.beat===k.beat?k.depth:0,j.depth=(n=(a,b)=>l?b:b+(a-b)*Math.exp(-i/(b>a?.26:.13)))(j.depth,m),j.head=n(j.head,k?.head??0),j.reach=k?.reach||j.reach,j),c.size);let z=t.edges&&!q.light;w(t.finish,z?u.plate:null),z&&(t.edges.uniforms.uMap.value=u.plate.texture,t.edges.uniforms.uTexel.value.set(1/r,1/s),w(t.edges,null)),f.autoClear=v,aB.after?.(c)},1),Object.values(h.materials).map((a,b)=>(0,Z.jsx)("mesh",{geometry:h.sheet.geometry,material:a,visible:!1,frustumCulled:!1},b))},"p",0,function(a={}){let b=aD(a),d=a=>Number(a).toFixed(5),e=a=>`vec3(${a.toArray().map(d).join(", ")})`,f=`
const float uExposure = ${d(b.uExposure.value)};
const float uContrast = ${d(b.uContrast.value)};
const float uColourful = ${d(b.uColourful.value)};
const vec3 uShadows = ${e(b.uShadows.value)};
const vec3 uLights = ${e(b.uLights.value)};
${au}
vec3 CustomToneMapping( vec3 color ) { return journeyCurve( color ); }
`,g=c.Y.tonemapping_pars_fragment;c.Y.tonemapping_pars_fragment=g.slice(0,g.search(/\n(const float uExposure|vec3 CustomToneMapping)/))+f}],79745);let aJ={smooth:a=>a*a*(3-2*a),linear:a=>a,in:a=>a*a,out:a=>1-(1-a)*(1-a),spring:a=>1-Math.exp(-6*a)*Math.cos(2.5*Math.PI*a)},aK=Array.isArray,aL=a=>aK(a)?a:[0,a,0];a.s(["f",0,function(a=[],b={}){let c={...b},d=a.map(([a,b,d="smooth"])=>({t:a,pose:c={...c,...b},ease:aJ[d]||aJ.smooth})),e=[...new Set(d.flatMap(a=>Object.keys(a.pose)))];for(let a of e){let b=d.find(b=>void 0!==b.pose[a])?.pose[a];for(let c of d)void 0===c.pose[a]&&(c.pose[a]=b)}let f=new Set(e.filter(a=>d.some(b=>aK(b.pose[a]))&&d.some(b=>"number"==typeof b.pose[a]))),g=(a,b,c,d,e)=>{if(f.has(b)&&(c=aL(c),d=aL(d)),"number"==typeof c&&"number"==typeof d)a[b]=c+(d-c)*e;else if(aK(c)&&aK(d)){let f=aK(a[b])&&a[b].length===c.length?a[b]:a[b]=Array(c.length);for(let a=0;a<c.length;a++)f[a]=c[a]+(d[a]-c[a])*e}else a[b]=e<.5?c:d};return function(a,c={}){if(!d.length){for(let a of Object.keys(b))g(c,a,b[a],b[a],0);return c}let f=0;for(;f<d.length-1&&a>=d[f+1].t;)f+=1;let h=d[f],i=a<h.t?h:d[Math.min(f+1,d.length-1)],j=i.t-h.t,k=j>0?i.ease(Math.min(1,Math.max(0,(a-h.t)/j))):0;for(let a of e)g(c,a,h.pose[a],i.pose[a],k);return c}}],38506)},66936,(a,b,c)=>{function d(a,b){var c=a.length;for(a.push(b);0<c;){var d=c-1>>>1,e=a[d];if(0<g(e,b))a[d]=b,a[c]=e,c=d;else break}}function e(a){return 0===a.length?null:a[0]}function f(a){if(0===a.length)return null;var b=a[0],c=a.pop();if(c!==b){a[0]=c;for(var d=0,e=a.length,f=e>>>1;d<f;){var h=2*(d+1)-1,i=a[h],j=h+1,k=a[j];if(0>g(i,c))j<e&&0>g(k,i)?(a[d]=k,a[j]=c,d=j):(a[d]=i,a[h]=c,d=h);else if(j<e&&0>g(k,c))a[d]=k,a[j]=c,d=j;else break}}return b}function g(a,b){var c=a.sortIndex-b.sortIndex;return 0!==c?c:a.id-b.id}if(c.unstable_now=void 0,"object"==typeof performance&&"function"==typeof performance.now){var h,i=performance;c.unstable_now=function(){return i.now()}}else{var j=Date,k=j.now();c.unstable_now=function(){return j.now()-k}}var l=[],m=[],n=1,o=null,p=3,q=!1,r=!1,s=!1,t=!1,u="function"==typeof setTimeout?setTimeout:null,v="function"==typeof clearTimeout?clearTimeout:null,w="u">typeof setImmediate?setImmediate:null;function x(a){for(var b=e(m);null!==b;){if(null===b.callback)f(m);else if(b.startTime<=a)f(m),b.sortIndex=b.expirationTime,d(l,b);else break;b=e(m)}}function y(a){if(s=!1,x(a),!r)if(null!==e(l))r=!0,z||(z=!0,h());else{var b=e(m);null!==b&&H(y,b.startTime-a)}}var z=!1,A=-1,B=5,C=-1;function D(){return!!t||!(c.unstable_now()-C<B)}function E(){if(t=!1,z){var a=c.unstable_now();C=a;var b=!0;try{a:{r=!1,s&&(s=!1,v(A),A=-1),q=!0;var d=p;try{b:{for(x(a),o=e(l);null!==o&&!(o.expirationTime>a&&D());){var g=o.callback;if("function"==typeof g){o.callback=null,p=o.priorityLevel;var i=g(o.expirationTime<=a);if(a=c.unstable_now(),"function"==typeof i){o.callback=i,x(a),b=!0;break b}o===e(l)&&f(l),x(a)}else f(l);o=e(l)}if(null!==o)b=!0;else{var j=e(m);null!==j&&H(y,j.startTime-a),b=!1}}break a}finally{o=null,p=d,q=!1}}}finally{b?h():z=!1}}}if("function"==typeof w)h=function(){w(E)};else if("u">typeof MessageChannel){var F=new MessageChannel,G=F.port2;F.port1.onmessage=E,h=function(){G.postMessage(null)}}else h=function(){u(E,0)};function H(a,b){A=u(function(){a(c.unstable_now())},b)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(a){a.callback=null},c.unstable_forceFrameRate=function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<a?Math.floor(1e3/a):5},c.unstable_getCurrentPriorityLevel=function(){return p},c.unstable_next=function(a){switch(p){case 1:case 2:case 3:var b=3;break;default:b=p}var c=p;p=b;try{return a()}finally{p=c}},c.unstable_requestPaint=function(){t=!0},c.unstable_runWithPriority=function(a,b){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3}var c=p;p=a;try{return b()}finally{p=c}},c.unstable_scheduleCallback=function(a,b,f){var g=c.unstable_now();switch(f="object"==typeof f&&null!==f&&"number"==typeof(f=f.delay)&&0<f?g+f:g,a){case 1:var i=-1;break;case 2:i=250;break;case 5:i=0x3fffffff;break;case 4:i=1e4;break;default:i=5e3}return i=f+i,a={id:n++,callback:b,priorityLevel:a,startTime:f,expirationTime:i,sortIndex:-1},f>g?(a.sortIndex=f,d(m,a),null===e(l)&&a===e(m)&&(s?(v(A),A=-1):s=!0,H(y,f-g))):(a.sortIndex=i,d(l,a),r||q||(r=!0,z||(z=!0,h()))),a},c.unstable_shouldYield=D,c.unstable_wrapCallback=function(a){var b=p;return function(){var c=p;p=b;try{return a.apply(this,arguments)}finally{p=c}}}},89499,(a,b,c)=>{b.exports=a.r(66936)},55838,(a,b,c)=>{var d=a.r(71645),e="function"==typeof Object.is?Object.is:function(a,b){return a===b&&(0!==a||1/a==1/b)||a!=a&&b!=b},f=d.useState,g=d.useEffect,h=d.useLayoutEffect,i=d.useDebugValue;function j(a){var b=a.getSnapshot;a=a.value;try{var c=b();return!e(a,c)}catch(a){return!0}}var k="u"<typeof window||void 0===window.document||void 0===window.document.createElement?function(a,b){return b()}:function(a,b){var c=b(),d=f({inst:{value:c,getSnapshot:b}}),e=d[0].inst,k=d[1];return h(function(){e.value=c,e.getSnapshot=b,j(e)&&k({inst:e})},[a,c,b]),g(function(){return j(e)&&k({inst:e}),a(function(){j(e)&&k({inst:e})})},[a]),i(c),c};c.useSyncExternalStore=void 0!==d.useSyncExternalStore?d.useSyncExternalStore:k},52822,(a,b,c)=>{var d=a.r(71645),e=a.r(2239),f="function"==typeof Object.is?Object.is:function(a,b){return a===b&&(0!==a||1/a==1/b)||a!=a&&b!=b},g=e.useSyncExternalStore,h=d.useRef,i=d.useEffect,j=d.useMemo,k=d.useDebugValue;c.useSyncExternalStoreWithSelector=function(a,b,c,d,e){var l=h(null);if(null===l.current){var m={hasValue:!1,value:null};l.current=m}else m=l.current;var n=g(a,(l=j(function(){function a(a){if(!i){if(i=!0,g=a,a=d(a),void 0!==e&&m.hasValue){var b=m.value;if(e(b,a))return h=b}return h=a}if(b=h,f(g,a))return b;var c=d(a);return void 0!==e&&e(b,c)?(g=a,b):(g=a,h=c)}var g,h,i=!1,j=void 0===c?null:c;return[function(){return a(b())},null===j?void 0:function(){return a(j())}]},[b,c,d,e]))[0],l[1]);return i(function(){m.hasValue=!0,m.value=n},[n]),k(n),n}},2239,(a,b,c)=>{b.exports=a.r(55838)},30224,(a,b,c)=>{b.exports=a.r(52822)}]);})()