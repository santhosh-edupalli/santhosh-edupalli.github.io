(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,23638,36588,a=>{"use strict";var b=a.i(43476),c=a.i(98903),d=a.i(38408),e=a.i(71645),f=a.i(90072),g=a.i(60223);function h({to:a}){let{gl:i,size:j}=(0,d.f)(),k=(0,e.useRef)(),l=(0,e.useMemo)(()=>({lines:[],page:null,wide:0,point:new f.cE,shown:1}),[]),m=(0,e.useMemo)(()=>new f.CQ(1,1),[]),n=()=>{for(let{mesh:a}of l.lines)a.removeFromParent(),a.material.uniforms.uWords.value.dispose(),a.material.dispose();l.lines=[],delete document.documentElement.dataset.behindDrawn};return(0,e.useEffect)(()=>{let a=!0;return document.fonts?.ready.then(()=>{a&&(l.page=null)}),()=>{a=!1,n(),m.dispose()}},[]),(0,c.f)(({camera:b},c)=>{let d=(0,g.A)();if(l.page!==d.journey||l.wide!==j.width){for(let a of(l.page=d.journey,l.wide=j.width,n(),document.querySelectorAll(".journey-main [data-behind]"))){let b=function(a,b,c){let d=a.firstChild;if(!d?.data?.trim())return null;let e=getComputedStyle(a),g=document.createElement("canvas"),h=g.getContext("2d"),i=`${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`,j=a.getBoundingClientRect(),k=document.createRange(),l=[...d.data].map((a,b)=>(k.setStart(d,b),k.setEnd(d,b+1),[a,k.getBoundingClientRect()])).filter(([a,b])=>a.trim()&&b.width),m=.12*parseFloat(e.fontSize),n=Math.min(...l.map(([,a])=>a.left))-m,o=Math.min(...l.map(([,a])=>a.top)),p=Math.max(...l.map(([,a])=>a.right))+m-n,q=Math.max(...l.map(([,a])=>a.bottom))-o;g.width=Math.ceil(p*b),g.height=Math.ceil(q*b),h.scale(b,b),h.font=i,h.fillStyle="#ffffff",h.textBaseline="alphabetic";let r=h.measureText("H").fontBoundingBoxAscent;for(let[a,b]of l)h.fillText(a,b.left-n,b.top-o+r);let s=new f.Nk(g);s.generateMipmaps=!1,s.minFilter=s.magFilter=f.VV,s.anisotropy=c;let t=new f.Zg({uniforms:{uWords:{value:s},uPlace:{value:new f.$i},uDepth:{value:0},uShown:{value:1},uColour:{value:new f.Es(e.color)}},transparent:!0,vertexShader:`
      uniform vec4 uPlace; // left and top, width and height, as the window is measured
      uniform float uDepth;
      varying vec2 vAt;
      void main() {
        vAt = uv;
        // Not in the floor: the page is not in the room.
        gl_Position = cameraPosition.y < 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(uPlace.x + uv.x * uPlace.z, uPlace.y - (1.0 - uv.y) * uPlace.w, uDepth, 1.0);
      }`,fragmentShader:`
      uniform sampler2D uWords;
      uniform vec3 uColour;
      uniform float uShown;
      varying vec2 vAt;
      void main() {
        float ink = texture2D(uWords, vAt).a * uShown;
        if (ink < 0.02) discard;
        gl_FragColor = vec4(uColour, ink);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new f.kE(void 0,t);return u.frustumCulled=!1,u.renderOrder=5,{mesh:u,element:a,box:[n-j.left,o-j.top,g.width/b,g.height/b]}}(a,i.getPixelRatio(),i.capabilities.getMaxAnisotropy());b&&(b.mesh.geometry=m,k.current.add(b.mesh),l.lines.push(b))}l.lines.length&&(document.documentElement.dataset.behindDrawn="")}let e=-l.point.fromArray(a).applyMatrix4(b.matrixWorldInverse).z,h=b.projectionMatrix.elements,o=l.lines[0]?.element.closest("[data-journey-beat]").dataset.words==="past";for(let{mesh:a,element:g,box:i}of(l.shown=d.still?Number(!o):f.rB.damp(l.shown,+!o,9,c),l.lines)){let c=g.getBoundingClientRect(),d=l.shown>.01&&e>b.near&&c.bottom>0&&c.top<j.height;if(a.visible=d,!d)continue;let{uPlace:f,uDepth:k,uShown:m}=a.material.uniforms;m.value=l.shown,f.value.set((c.left+i[0])/j.width*2-1,1-(c.top+i[1])/j.height*2,i[2]/j.width*2,i[3]/j.height*2),k.value=(-h[10]*e+h[14])/e}},-2),(0,b.jsx)("group",{ref:k})}var i=a.i(65179),j=a.i(89558),k=a.i(64279),l=a.i(82006);let m=`
  #ifdef USE_INSTANCING
    attribute vec4 aOwn;
  #else
    uniform vec4 uOwn;
  #endif
  uniform float uWay; // -1 where the front was built turned about
  varying vec3 vFront;
  varying vec3 vFacing; // which way it looks
  flat varying vec4 vOwn;
`,n=`
  vec3 frontOut = vec3(-uWay, 0.0, 0.0);
  #ifdef USE_INSTANCING
    vOwn = aOwn;
    frontOut = mat3(instanceMatrix) * frontOut;
  #else
    vOwn = uOwn;
  #endif
  vFacing = normalMatrix * frontOut;
  vFront = position * vec3(uWay, 1.0, uWay);
  vSurfUv = aUv + vOwn.y * vec2(3.1, 7.7); // no two cut from the same part of the sheet
`,o=`
  uniform sampler2D uFigures;
  uniform vec2 uHalf; // half its width and its height
  uniform vec4 uPlate; // the plate: its middle, across and up, and half its size
  uniform vec4 uLocks; // the locks: how far across each is, how far up, and how big
  uniform vec4 uAsked; // the box on the left wall that is asked for now: where its middle is (z, y), its number, and how far its light is up
  uniform vec2 uAskedHalf; // half its size
  uniform vec3 uWarm;
  varying vec3 vFront;
  varying vec3 vFacing;
  flat varying vec4 vOwn;
  vec2 frontLean; // how far the surface leans, across and up
  float frontFlat; // how far its bevels lie down
  vec3 frontCaught;
  float frontHash(vec2 p) {
    uvec2 u = uvec2(ivec2(p) + 9000);
    uint x = u.x * 1664525u + u.y * 1013904223u;
    x ^= x >> 16u; x *= 2246822519u; x ^= x >> 13u; x *= 3266489917u; x ^= x >> 16u;
    return float(x) / 4294967295.0;
  }
  float frontNoise(vec2 p) {
    vec2 i = floor(p), f = p - i;
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(frontHash(i), frontHash(i + vec2(1.0, 0.0)), f.x), mix(frontHash(i + vec2(0.0, 1.0)), frontHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
`,p=`
  frontLean = vec2(0.0);
  frontFlat = 0.0;
  frontCaught = vec3(0.0);
  {
    vec2 here = vFront.zy;
    vec2 wide = max(fwidth(here), vec2(0.0001));
    float pixel = max(wide.x, wide.y);
    // The number: three figures, read along the slope of the page so that far ones go soft.
    vec2 on = (here - uPlate.xy) / uPlate.w;
    vec2 cell = vec2(on.x / 1.2 + 1.5, on.y / 1.8 + 0.5);
    float column = clamp(floor(cell.x), 0.0, 2.0);
    float number = floor(vOwn.x + 0.5);
    float figure = column < 0.5 ? floor(number / 100.0) : mod(column < 1.5 ? floor(number / 10.0) : number, 10.0);
    vec2 at = vec2((figure + clamp(cell.x - column, 0.0, 1.0)) / 10.0, cell.y);
    vec2 alongX = dFdx(cell) * vec2(0.1, 1.0), alongY = dFdy(cell) * vec2(0.1, 1.0);
    float inside = step(abs(cell.x - 1.5), 1.5) * step(abs(cell.y - 0.5), 0.5);
    float ink = textureGrad(uFigures, at, alongX, alongY).r * inside;
    float above = textureGrad(uFigures, at + vec2(0.0, 0.028), alongX, alongY).r * inside;
    bool plate = vFront.x < -0.017 && journeyMetal < 0.5;
    vec2 toOne = (here - uLocks.xz) / uLocks.w, toTwo = (here - uLocks.yz) / uLocks.w;
    float second = step(dot(toTwo, toTwo), dot(toOne, toOne));
    vec2 lock = mix(toOne, toTwo, second);
    if (plate) {
      // Cut in and filled with pale gold: its upper edge in shade, the lower one catching the light.
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.95, 0.8, 0.5), ink);
      diffuseColor.rgb *= 1.0 - 0.6 * max(ink - above, 0.0);
      diffuseColor.rgb += vec3(0.3, 0.26, 0.17) * max(above - ink, 0.0);
      journeyRough = mix(journeyRough, 0.4, ink);
      journeyMetal = mix(journeyMetal, 0.8, ink); // so that it is seen in whatever light its brass is
    } else if (vFront.x < -0.019 && dot(lock, lock) < 1.0) {
      // A lock: turned, a little domed, with a keyhole left at whatever angle the key was drawn out.
      float hang = frontHash(vec2(vOwn.y * 977.0, second * 7.0)) - 0.5;
      hang = abs(hang) > 0.43 ? 1.5 : hang * 0.7;
      vec2 turned = vec2(cos(hang) * lock.x + sin(hang) * lock.y, cos(hang) * lock.y - sin(hang) * lock.x);
      float hole = min(length(turned - vec2(0.0, 0.2)) - 0.21, max(abs(turned.x) - 0.1 + 0.05 * turned.y, abs(turned.y + 0.14) - 0.36));
      float soft = pixel / uLocks.w;
      float dark = 1.0 - smoothstep(-soft, soft, hole);
      float groove = 1.0 - smoothstep(0.0, 0.05 + soft, abs(length(lock) - 0.72));
      diffuseColor.rgb *= 1.0 - 0.45 * groove;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012, 0.01, 0.008), dark);
      journeyMetal *= 1.0 - dark;
      journeyRough = mix(journeyRough, 0.7, dark);
      frontLean = lock * 0.3 * (1.0 - dark);
      // The one that catches the light does so along the near lip of its hole.
      if (abs(vOwn.w - 1.0 - second) < 0.5) {
        float lip = (1.0 - smoothstep(0.0, 0.05 + soft, abs(hole - 0.02))) * smoothstep(-0.4, 0.6, dot(normalize(turned + vec2(0.0, 0.1)), vec2(-0.75, -0.66)));
        frontCaught = vec3(1.0, 0.84, 0.5) * 3.6 * lip;
      }
      if (abs(vOwn.x - uAsked.z) < 0.5) frontCaught += uWarm * 2.4 * dark * uAsked.w;
    } else if (journeyMetal > 0.5 && vSurf.x > 0.5) {
      // The brass: gone brown in clouds and into its corners, kept bright about the locks by hands.
      float cloud = frontNoise(here * 8.0 + vOwn.y * 61.0) * 0.55 + frontNoise(here * 23.0 + vOwn.y * 37.0) * 0.3 + frontNoise(here * 67.0 + vOwn.y * 17.0) * 0.15;
      vec2 edge = uHalf - abs(here);
      float corner = (1.0 - smoothstep(0.0, 0.05, min(edge.x, edge.y)));
      float hands = (1.0 - smoothstep(1.4, 4.6, length(lock)));
      float brown = clamp(vOwn.z * (smoothstep(0.34, 0.72, cloud) + 0.4 * corner) * (1.0 - 0.8 * hands), 0.0, 1.0);
      diffuseColor.rgb *= mix(vec3(1.0 + 0.1 * hands * vOwn.z), vec3(0.6, 0.5, 0.4), brown);
      journeyRough += 0.16 * brown - 0.05 * hands * vOwn.z;
      // The line cut round it, and its bevel, are thinner than a dot of the picture from a few steps
      // off: their walls, each catching another light, would be a row of sparks that runs as the
      // visitor walks. They lie down by then, and the line is drawn as dark as it comes to.
      float line = min(0.02, uHalf.y * 0.26) + 0.0022;
      vec2 lies = smoothstep(vec2(0.0015), vec2(0.0035), wide);
      vec2 off = abs(edge - line);
      vec2 cut = clamp((min(edge + 0.5 * wide, line + 0.0022) - max(edge - 0.5 * wide, line - 0.0022)) / wide, 0.0, 1.0) * step(line, edge.yx) * lies;
      frontFlat = off.x < off.y ? lies.x : lies.y;
      diffuseColor.rgb *= 1.0 - 0.5 * max(cut.x, cut.y);
    } else if (all(lessThan(abs(here - uPlate.xy), uPlate.zw * 1.2))) frontFlat = smoothstep(0.0015, 0.0035, pixel); // so does the plate's rim
  }
`,q=`
  if (frontFlat > 0.0) {
    vec3 front = normalize(vFacing);
    float leans = (1.0 - smoothstep(0.9, 0.97, dot(normal, front)));
    normal = normalize(mix(normal, front, frontFlat * leans));
    diffuseColor.rgb *= 1.0 - 3.2 * leans * frontFlat * (1.0 - frontFlat); // half way down it would meet the lamps
  }
  if (dot(frontLean, frontLean) > 0.0) {
    // Its own two ways, as they lie on the screen.
    vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
    vec2 hx = dFdx(vFront.zy), hy = dFdy(vFront.zy);
    vec3 qx = cross(py, normal), qy = cross(normal, px);
    vec3 across = qx * hx.x + qy * hy.x, rise = qx * hx.y + qy * hy.y;
    float most = max(dot(across, across), dot(rise, rise));
    if (most > 0.0) normal = normalize(normal + (across * frontLean.x + rise * frontLean.y) * inversesqrt(most));
  }
`,r=`
  #ifdef IN_THE_WALL
    if (uAsked.w > 0.0 && journeyAt.x < 0.0) {
      vec2 past = abs(journeyAt.zy - uAsked.xy) - uAskedHalf;
      float beyond = max(past.x, past.y);
      frontCaught += uWarm * 2.2 * uAsked.w * (1.0 - smoothstep(0.002, 0.011, beyond)) * smoothstep(-0.009, -0.002, beyond) * smoothstep(-0.0154, -0.0085, vFront.x) * smoothstep(0.012, 0.03, journeyAt.y - ${l.f.ledge.toFixed(3)});
    }
  #endif
`;function s(a,b,{half:c,plate:d,locks:e},{own:g,way:h=1}={}){let i=new f.aV({vertexColors:!0,roughness:.9,metalness:0});return g||(i.defines.IN_THE_WALL=""),i.onBeforeCompile=i=>{Object.assign(i.uniforms,{uFigures:{value:a},uHalf:{value:new f.wq(...c)},uPlate:{value:new f.$i(...d)},uLocks:{value:new f.$i(...e)},uOwn:{value:new f.$i(...g||[])},uWay:{value:h},...b}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
${m}`).replace("vSurfUv = aUv;",n),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
${o}`).replace("journeyLetThrough = journeyThrough;",`journeyLetThrough = journeyThrough;
${p}`).replace("vec3 journeyAt = cameraPosition",`${q}
  vec3 journeyAt = cameraPosition`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${r}
  totalEmissiveRadiance += frontCaught;`)},i.customProgramCacheKey=()=>"vault-front",(0,k.n)(i)}var t=a.i(22560),u=a.i(79745),v=a.i(38506),w=a.i(66841);let{BOLTS:x,CENTRE:y,CLOCK:z,CRANK:A,DEEP:B,HINGE:C,PINION:D,TAU:E,TRAVEL:F,WELL:G,WHEEL:H}=j,I=new f.Es("#ffd67c"),J=[0,1.1],K=[[.9,2.6],[.35,1.5],[1.5,3]],L=[[1.1,2.7],[.7,1.9]],M=[0,1.3],N=["wheel","drawn","swing","drawer","key"],O=new f.cE(-1,0,0),P=[378,396,399,376,398,380].map(a=>{let{at:b,own:c}=l.p[0].spots.find(b=>b.own[0]===a);return[b[2],b[1],c[0]]}),Q=a=>{let b=Math.min(1,Math.max(0,a));return b*b*(3-2*b)},R=`
  uniform vec3 uAxisAt;
  uniform vec3 uAxis;
  uniform vec3 uGapAt;
  uniform vec4 uGap; // how strong the light in the gap is, how far round it runs, and the beds'
  uniform vec3 uWarm;
  uniform float uFan;
  float turnedHash(float n) {
    uint x = uint(int(n) + 9000) * 1664525u + 1013904223u;
    x ^= x >> 16u; x *= 2246822519u; x ^= x >> 13u; x *= 3266489917u; x ^= x >> 16u;
    return float(x) / 4294967295.0;
  }
  float turnedNoise(float p) { float i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); return mix(turnedHash(i), turnedHash(i + 1.0), f); }
  // How bright the gap is, at an angle round the door: all of it on the side that opens.
  float gapRound(vec2 way) { return mix(smoothstep(0.1, 1.0, -way.x * 0.96 + way.y * 0.28), 1.0, uGap.y); }
`,S=`
  {
    vec3 from = journeyAt - uGapAt;
    float r = max(length(from.xy), 0.001);
    vec2 way2 = from.xy / r;
    vec3 to = vec3(way2 * 1.515, -0.03) - from;
    float far = length(to);
    to /= max(far, 0.001);
    float into = max(dot(journeyFacing, to), 0.0) * 0.5 + 0.7 * pow(max(dot(journeyWay, to), 0.0), mix(20.0, 3.0, material.roughness));
    radiance += uWarm * uGap.x * gapRound(way2) * into * 0.05 / (far + 0.02) * (1.0 - smoothstep(0.0, 0.9, far));
  }
`,T=`
  {
    vec3 arm = journeyAt - uAxisAt;
    arm -= uAxis * dot(arm, uAxis);
    float r = length(arm);
    vec3 run = normalize(cross(uAxis, arm) + vec3(1e-6));
    vec3 over = normalize(cross(journeyFacing, run));
    vec3 eye = inverseTransformDirection(geometryViewDir, viewMatrix);
    float fine = 1.0 - smoothstep(0.25, 0.8, fwidth(r) * 420.0);
    float broad = 1.0 - smoothstep(0.25, 0.8, fwidth(r) * 90.0);
    float cut = (turnedNoise(r * 420.0) - 0.5) * 0.5 * fine + (turnedNoise(r * 90.0) - 0.5) * 0.4 * broad + (turnedNoise(r * 17.0) - 0.5) * 0.3;
    vec3 fan = journeyFan(journeyAt, eye, journeyFacing, over, cut * 0.35, uFan, max(material.roughness, 0.26));
    vec3 plain = journeyPanels(journeyAt, journeyWay, material.roughness);
    radiance += max(journeySeen - plain, vec3(0.0)) + fan * FAN_SHARE * 1.9;
  }
`,U=`
  {
    vec3 eye = normalize(vec3(cameraPosition.x - journeyAt.x, 0.0, cameraPosition.z - journeyAt.z));
    float round = atan(journeyWay.x * eye.z - journeyWay.z * eye.x, dot(journeyWay, eye)); // 0 toward the visitor, more to their right
    float rise = asin(clamp(journeyWay.y, -1.0, 1.0));
    float soft = 0.05 + material.roughness * 0.7;
    #define TALL(at, wide) (1.0 - smoothstep(wide - soft, wide + soft, abs(round - (at))))
    float stands = (1.0 - smoothstep(0.7, 1.35, abs(rise - 0.1)));
    float high = journeyAt.y - uGapAt.y;
    // They stand near it, so that a flat side, too, is lit on one edge more than on the other.
    round += 5.0 * dot(journeyAt - uGapAt, vec3(eye.z, 0.0, -eye.x));
    vec3 lights = stands * mix(0.6, 1.0, smoothstep(0.02, 0.4, high)) * (vec3(1.0, 0.98, 0.92) * 2.6 * TALL(-0.9, 0.2) + vec3(0.72, 0.85, 1.0) * 0.9 * TALL(1.55, 0.1));
    // Two more behind it, warm: they draw its edges, and are strong enough to bloom.
    lights += stands * vec3(1.0, 0.85, 0.56) * 3.4 * smoothstep(2.62 - soft, 2.9, abs(round));
    lights += vec3(1.0, 0.97, 0.9) * 1.2 * smoothstep(0.85, 1.2, rise);
    // And the lit velvet under it.
    lights += uWarm * 0.9 * smoothstep(0.2, 1.0, -rise) * (1.0 - smoothstep(0.04, 0.4, high));
    radiance += journeySeen * 0.3 + lights * uGap.w;
  }
`;function V(a,{turned:b=!1,taps:c=5,lit:d=!1,...e}={}){let g=new(e.clearcoat?f.Ox:f.aV)({vertexColors:!0,roughness:.9,metalness:0,...e});return g.onBeforeCompile=e=>{Object.assign(e.uniforms,a),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
#define TAPS ${c}
#define FAN_SHARE ${(1/Array.from({length:2*c+1},(a,b)=>Math.exp(-2.2*(b/c-1)**2)).reduce((a,b)=>a+b,0)).toFixed(8)}
${R}`).replace("radiance += journeySeen;",d?U:`${b?T:"radiance += journeySeen;"}
${S}`)},g.customProgramCacheKey=()=>`vault-${b}-${c}-${d}-${!!e.clearcoat}`,(0,k.n)(g)}let W=(a,b,c={})=>new f.Zg({uniforms:b,vertexShader:`
    ${c.vertex||""}
    varying vec3 vPlace;
    void main() {
      vPlace = position;
      vec4 at = vec4(position, 1.0);
      #ifdef USE_INSTANCING
        at = instanceMatrix * at;
      #endif
      ${c.pass||""}
      gl_Position = projectionMatrix * modelViewMatrix * at;
    }`,fragmentShader:`
    varying vec3 vPlace;
    ${a}
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,...c.options}),X={options:{transparent:!0,depthWrite:!1}};a.s(["f",0,function({lite:a}){let m=(0,e.useMemo)(()=>(function(a){let b=a?2:5,c={uGapAt:{value:new f.cE(...y)},uGap:{value:new f.$i(1,0,0,0)},uWarm:{value:I.clone()},uFan:{value:.42}},d={uAxisAt:{value:new f.cE(...y)},uAxis:{value:new f.cE(0,0,1)},...c},e={uAxisAt:{value:new f.cE(...y)},uAxis:{value:new f.cE(0,0,1)},...c},g={...d,uGapAt:{value:new f.cE(...l.t)},uGap:{value:new f.$i}},h=function(){let[a,b]=[64,96],c=document.createElement("canvas");c.width=10*a,c.height=b;let d=c.getContext("2d"),e=new f.Nk(c);e.anisotropy=8;let g=()=>{d.fillStyle="#000000",d.fillRect(0,0,c.width,b),d.fillStyle="#ffffff",d.textAlign="center",d.font=`600 ${.95*b}px ${getComputedStyle(document.body).fontFamily}`;for(let c=0;c<10;c++)d.fillText(c,(c+.5)*a,.835*b);e.needsUpdate=!0};return g(),document.fonts?.ready.then(g),e}(),i={frame:V(d,{turned:!0,taps:b}),fixed:V(d),plug:V(e,{turned:!0,taps:b}),parts:V(e),oiled:V(e,a?{}:{clearcoat:.6,clearcoatRoughness:.06}),key:V(g,{lit:!0}),glass:(0,k.R)("matte",{transparent:!0,blending:f.tq,depthWrite:!1,vertexColors:!1,color:"#2b2e31",metalness:1,roughness:.05})},m={gap:W(`
      uniform vec3 uColour;
      uniform vec4 uGap;
      void main() {
        vec2 way = normalize(vPlace.xy);
        float round = mix(smoothstep(0.1, 1.0, -way.x * 0.96 + way.y * 0.28), 1.0, uGap.y);
        float across = abs(length(vPlace.xy) - 1.515) / 0.03;
        float lit = uGap.x * (0.06 + round);
        gl_FragColor = vec4(uColour * mix(3.2, 1.6, smoothstep(0.0, 1.0, across)), min(lit, 1.0));`,{uColour:{value:I.clone()},uGap:c.uGap},X),beds:W(`
      uniform vec3 uColour;
      uniform vec4 uGap;
      varying float vLit;
      void main() {
        float side = abs(vPlace.y) / 0.06;
        gl_FragColor = vec4(uColour * mix(2.6, 1.0, side * side), uGap.z * min(0.05 + vLit, 1.0));`,{uColour:{value:I.clone()},uGap:c.uGap},{...X,vertex:"attribute float aLit; varying float vLit;",pass:"vLit = aLit;"}),ceiling:W(`
      uniform vec3 uColour;
      void main() {
        gl_FragColor = vec4(uColour * (0.8 + 0.2 * (1.0 - smoothstep(0.6, 1.4, abs(vPlace.x)))), 1.0);`,{uColour:{value:new f.Es}}),veil:W(`
      uniform float uVeil;
      void main() {
        float up = vPlace.y / 2.5 + 0.5;
        gl_FragColor = vec4(vec3(1.0, 0.92, 0.73) * 1.35, uVeil * mix(0.06, 0.42, up * up));`,{uVeil:{value:0}},X)},n=new f.C9,o=(a,b,{shadow:c=!0,into:d=n,at:e}={})=>{let g=new f.kE((0,w.s)(a),b);return g.castShadow=g.receiveShadow=c,e&&g.position.set(...e),d.add(g),g},p=(a,b,c,{shadow:d=!0,into:e=n}={})=>{let g=new f.YJ((0,w.s)(a),b,c);return g.castShadow=g.receiveShadow=d,g.frustumCulled=!1,e.add(g),g};o(j.frame(),i.frame,{at:y}),o(j.keepers(),i.fixed,{at:y}).castShadow=!1;let q=new f.kE(new f.qZ(1.485,1.545,220,1),m.gap);q.position.set(y[0],y[1],-.05),n.add(q);let r=new f.CQ(.15,.124,1,1);r.setAttribute("aLit",new f.VZ(new Float32Array(x),1).setUsage(f.DT));let t=new f.YJ(r,m.beds,x),u=new f.nd,v=new f.nd;for(let a=0;a<x;a++)t.setMatrixAt(a,u.makeRotationZ(a/x*E).multiply(v.makeTranslation(1.618,0,.0025)));t.position.set(...y),t.frustumCulled=!1,n.add(t);let z=new f.kE(new f.x5(1.26,96),m.veil);z.position.set(y[0],y[1],-B-.09),n.add(z);let A=l.f.from-l.f.to,D=new f.kE(new f.CQ(2*l.f.light,A).rotateX(Math.PI/2),m.ceiling);D.position.set(0,l.f.high+.16,(l.f.from+l.f.to)/2),n.add(D);let F=new f.C9;F.position.set(y[0]+C[0],y[1],C[1]);let G=new f.C9;G.position.set(-C[0],0,-C[1]),F.add(G),n.add(F),o(j.plug(),i.plug,{into:G}),o(j.face(),i.parts,{into:G});let J=p(j.bolt(),i.oiled,x,{into:G}),K=p(j.crank(),i.parts,x,{into:G}),L=o(j.wheel(),i.parts,{into:G,at:[0,0,H]}),M=new f.C9;M.position.set(0,0,-B),M.rotation.y=Math.PI,G.add(M);let N={into:M};o(j.well(),i.plug,N),o(j.wellMade(),i.parts,N);let O=p(j.rod(),i.parts,x,N),P=o(j.ringGear(),i.parts,N),Q=p(j.pinion(),i.parts,3,N),R=p(j.balance(),i.parts,3,N),S=p(j.hand(.074,.0058),i.parts,3,N),T=p(j.hand(.047,.0074),i.parts,3,N),U=o(j.middle(),i.parts,{...N,at:[0,0,-.112]}),Y=new f.kE((0,w.s)(new f.x5(1.03,96)),i.glass);Y.position.z=-.012,M.add(Y);let Z=o(j.key(),i.key);Z.rotation.order="ZYX",Z.scale.setScalar(.95);let $=o(j.post(),i.key),_={uAsked:{value:new f.$i},uAskedHalf:{value:new f.wq(.225,.15)},uWarm:c.uWarm},aa=new Map(l.p.map(({geometry:a},b)=>[a,s(h,_,l.D[b])]));return aa.set(l.M[0].geometry,s(h,_,l.D[0],{own:l.k,way:-1})),{asked:_.uAsked.value,group:n,materials:i,lights:m,numbers:h,fronts:aa,gap:c.uGap.value,swung:e,stood:g.uGap.value,pin:F,leaf:G,bolts:J,cranks:K,wheel:L,rods:O,ring:P,pinions:Q,balances:R,minutes:S,hours:T,middle:U,beds:t,key:Z,post:$}})(a),[a]),n=(0,e.useRef)(),o=(0,d.f)(a=>a.scene);(0,e.useEffect)(()=>()=>{for(let a of(m.group.traverse(a=>a.geometry?.dispose()),[...Object.values(m.materials),...Object.values(m.lights),...m.fronts.values(),m.numbers]))a.dispose()},[m]);let p=(0,e.useMemo)(()=>new Map([l.R,l.n,l.w].map(a=>[a,a.map(({color:a,power:b,day:c})=>[[a,b],c||[a,b]].map(([a,b])=>new f.cE(...new f.Es(a||0).toArray()).multiplyScalar(b)))])),[]),q=(0,e.useRef)(l.R),r=(0,e.useMemo)(()=>new WeakMap,[]),R=(0,e.useMemo)(()=>({place:new f.nd,turn:new f.nd,shift:new f.nd}),[]),S=(0,e.useRef)([]),T=(0,e.useRef)(),U=(0,e.useRef)([]),Y=(0,e.useRef)(null),Z=(0,e.useRef)(0);return(0,e.useEffect)(()=>()=>{Y.current&&u.K.mirror===Y.current&&(u.K.mirror=Y.current.room),Y.current?.gallery.dispose(),Y.current=null},[]),(0,c.f)(({clock:a,camera:b},c)=>{var d;let e,f,h,s=(0,g.A)(),w=s.journey?.door;if(!w)return;u.K.mirror&&u.K.mirror!==Y.current&&(Y.current=u.K.mirror=(d=u.K.mirror,e=(0,t.g)({...l.T,y:l.f.floor}),f=new Map,h=d,{room:d,gallery:e,draw(a,b,c,...g){let i=-.2-c.position.z,j=i>0?e:d;j!==h&&(f.set(h,[t.S.map.value,t.S.depth.value]),f.has(j)&&([t.S.map.value,t.S.depth.value]=f.get(j)),h=j),t.S.set.value.x=i>0?l.f.floor:l.T.y,j.draw(a,b,c,...g),i>0&&(t.S.set.value.y*=Q(i))}}));let B=r.get(s.journey);B||(B=Object.fromEntries(N.map(a=>[a,(0,v.f)((w[a]||[[0,0]]).map(([a,b,c])=>[a,{v:b},c]))])),r.set(s.journey,B));let[C,H,I,V,W]=N.map(a=>B[a](s.t).v),X=a.elapsedTime;s.still||C>.02||H>0||s.journey.works?Z.current=3.4:(0,g.H)()&&(Z.current=Math.min(3.4,Z.current+Math.min(c,.1)));let $=([a,b])=>Q((Z.current-a)/(b-a)),_=Z.current<3.4;u.K.open=.4+.6*$(M),_&&(b.translateZ(.85*(1-Z.current/3.4)**3),b.updateMatrixWorld());let{place:aa,turn:ab,shift:ac}=R,{group:ad,pin:ae,leaf:af,bolts:ag,cranks:ah,rods:ai,ring:aj,pinions:ak,balances:al,minutes:am,hours:an,beds:ao,gap:ap,swung:aq,lights:ar}=m;ae.rotation.y=I*l.Z,m.wheel.rotation.z=C*E;let as=ao.geometry.attributes.aLit;for(let a=0;a<x;a++){let b=a/x*E,c=j.drawOf(a,H);ab.makeRotationZ(b),ag.setMatrixAt(a,aa.copy(ab).multiply(ac.makeTranslation(-F*c,0,0))),ah.setMatrixAt(a,aa.copy(ab).multiply(ac.makeTranslation(A,0,0)).multiply(ac.makeRotationZ(Math.acos(1-2*c)))),ai.setMatrixAt(a,aa.makeRotationZ(Math.PI-b).multiply(ac.makeTranslation(-F*c,0,0))),as.array[a]=c}ag.instanceMatrix.needsUpdate=ah.instanceMatrix.needsUpdate=ai.instanceMatrix.needsUpdate=as.needsUpdate=!0,aj.rotation.z=-(.52*H);for(let a=0;a<3;a++){let b=E/4+E/6+a/3*E;ak.setMatrixAt(a,aa.makeRotationZ(b).multiply(ac.makeTranslation(D,0,-G)).multiply(ab.makeRotationZ(-(.52*H*6)+.17-b)));let c=-E/4+a/3*E;al.setMatrixAt(a,aa.makeRotationZ(c).multiply(ac.makeTranslation(z,0,-.106)).multiply(ab.makeRotationZ(1.9*Math.sin(5.2*X+2.1*a))));let d=E/4+a/3*E,e=1.2+.05*X;am.setMatrixAt(a,aa.makeRotationZ(d).multiply(ac.makeTranslation(z,0,-.0905)).multiply(ab.makeRotationZ(-d-e))),an.setMatrixAt(a,aa.makeRotationZ(d).multiply(ac.makeTranslation(z,0,-.0945)).multiply(ab.makeRotationZ(-d-4.1-e/12)))}ak.instanceMatrix.needsUpdate=al.instanceMatrix.needsUpdate=am.instanceMatrix.needsUpdate=an.instanceMatrix.needsUpdate=!0,m.middle.rotation.z=(Math.floor(2*X)+Q(2*X%1*5))*(E/80),ad.updateMatrixWorld(),af.getWorldPosition(aq.uAxisAt.value),aq.uAxis.value.set(0,0,1).transformDirection(af.matrixWorld);let at=Q(W),{key:au,post:av}=m,aw=l.t[0]-l.G*(1-V);au.position.set(aw-.235*(1-at*at),l.t[1]-.066*(1-at),l.t[2]),au.rotation.set(0,.95+3.76*(1-at)+.4*at*Math.sin(s.still?0:.45*X),Math.PI/2*(at-1)),av.position.set(aw,l.t[1]-.1*Math.sqrt(1-at),l.t[2]),au.visible=av.visible=V>.02,m.stood.w=V;let ax=s.still?2.4:X/5.5,ay=ax%1;for(let a of(m.asked.set(...P[Math.floor(ax)%P.length],Q(3*W-2)*Q(ay/.25)*Q((1-ay)/.35)),(U.current.length<m.fronts.size||!U.current[0].parent)&&(U.current=[],o.traverse(a=>m.fronts.has(a.geometry)&&U.current.push(a))),U.current))a.material=m.fronts.get(a.geometry)||a.material;let az=b.position.z,aA=Q(1.6*I),aB=1-Q(9*I);ap.set((.75+.5*H)*aB*$(J),.75*Q(1.15*H),aB,0),ar.veil.uniforms.uVeil.value=.45*k.W.value*Q((az-1)/4),ar.ceiling.uniforms.uColour.value.set("#fff5da").multiplyScalar(.02+2.2*k.W.value);let aC=s.journey.works?l.w:az<0?l.n:l.R;aC!==q.current&&(q.current=aC,(0,i.q)(aC,l.T.y));let{at:aD,colour:aE}=i.s.panel,aF=Q(Math.abs(az)/1.4);p.get(aC).forEach(([a,b],c)=>{aE.value[c]?.lerpVectors(a,b,k.W.value).multiplyScalar(aC===l.n&&2===c?at:(5===c?1:aF)*(1-.6*at)*(K[c]?$(K[c]):1))}),aD.value.length&&aC===l.R&&!s.still&&aD.value[0].set(l.R[0].at[0]+.25*Math.sin(.21*X),l.R[0].at[1]+.9*Math.sin(.17*X),l.R[0].at[2]),aD.value.length&&aC===l.R&&_&&(aD.value[0].x-=3.4*(1-$([.9,3.4])));let aG=n.current;aG.color.set(az<0?"#ffd488":aB?"#ffd68c":"#f3eedd"),az<0?(aG.position.set(aw+.03,l.t[1],l.t[2]-.13),aG.intensity=.13*V,aG.distance=1.2):aB?(aG.position.set(-1.74,y[1],.42),aG.intensity=1.7*$(J)*aB*(.7+.4*H),aG.distance=4):(aG.position.set(-.6,-1,3.4),aG.intensity=11*aA*k.W.value*Q(az/2.4),aG.distance=16),S.current.length||o.traverse(a=>{a.isDirectionalLight&&(T.current=a),a.isSpotLight&&(S.current.push(a),a.shadow.mapSize.setScalar(2048),a.shadow.dispose(),a.shadow.map=null)}),T.current&&T.current.shadow.camera.up.subVectors(T.current.position,T.current.target.position).cross(O).normalize();let aH=k.W.value>.4,aI=[aC===l.w?l.P:l.C[0],aH?l.h:l.C[1]],aJ=[aC===l.w?1:(1-k.W.value)*Q(az/1.4),aH?(k.W.value-.4)/.6*Q(az/2.4):1-k.W.value/.4];S.current.forEach((a,b)=>{let{at:c,aim:d,wide:e,color:f,power:g}=aI[b];a.intensity=g*aJ[b]*$(L[b]),a.userData.stands!==aI[b]&&(a.userData.stands=aI[b],a.color.set(f),a.angle=e,a.position.set(...c),a.target.position.set(c[0]+d[0],c[1]+d[1],c[2]+d[2]),a.target.updateMatrixWorld(),a.shadow.normalBias=aI[b]===l.P?.002:.012,a.shadow.camera.near=aI[b]===l.P?2.2:.05,a.shadow.camera.updateProjectionMatrix())})},-3),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("primitive",{object:m.group}),(0,b.jsx)("pointLight",{ref:n,intensity:0,distance:4,decay:2}),(0,b.jsx)(h,{to:[y[0],y[1],H-.06]})]})}],23638);var Y=a.i(89699);a.s(["f",0,function({name:a,copy:[c,d,e]}){return(0,b.jsxs)("div",{className:"journey-panel journey-panel--sheet","data-journey-panel":a,children:[(0,b.jsx)("h2",{children:c}),(0,b.jsx)("p",{children:d}),(0,b.jsx)("p",{children:Array.isArray(e)?(0,b.jsx)(Y.default,{href:e[1],className:"primary-button",children:e[0]}):e})]})}],36588)}]);