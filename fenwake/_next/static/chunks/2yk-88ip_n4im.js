(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,6324,a=>{var b=a.i(43159),c=a.i(79657);let d=[{key:"hero",chapter:"bag"},{key:"back",chapter:"bag"},{key:"cup",chapter:"bag"},{key:"hours",chapter:"hours"},{key:"yours",chapter:"yours"}],e=(0,c.z)(d),f=2*Math.PI,[g,h,i]=b.BAG.at,j=h+b.BAG.height/2,[k,,l]=b.CUP.at,m=-Math.PI-.1,n={id:"home",beats:d,chapters:[{id:"bag",label:"The bag"},{id:"hours",label:"The roasts"},{id:"yours",label:"Your bag"}],sides:{hero:"left"},cue:"hero",cueText:"scroll",camera:[...(0,c.d)([.3,.98,4.9],[.2,.96,4.65],[g,.98,i],31,e("hero",0),e("hero",.85)),...(0,c.d)([-.95,1,3.5],[-.9,.98,3.36],[g-.52,j+.04,i],32,e("back",.15),e("back",.9)),...(0,c.d)([-1.4,1.45,3.7],[-1.34,1.42,3.58],[g-.2,.44,.3],34,e("cup",.15),e("cup",.9)),...(0,c.d)([-.6,1.1,5.7],[-.55,1.08,5.5],[g-.6,.92,i],33,e("hours",.12),e("hours",.92)),...(0,c.d)([-.8,1.3,4.9],[-.72,1.28,4.7],[g-.85,j,i],36,e("yours",.2),e("yours",.95))],cameraPortrait:[...(0,c.n)([g,j,i],5.6,.36,.24,e("hero",0),e("hero",.85)),...(0,c.n)([g,j,i],3.8,.2,.16,e("back",.15),e("back",.9)),...(0,c.n)([k-.3,.3,l],3.4,.06,1.3,e("cup",.15),e("cup",.9)),...(0,c.n)([g,j,i],9.4,.38,.3,e("hours",.12),e("hours",.92)),...(0,c.n)([g,j,i],7.4,.58,.22,e("yours",.2),e("yours",.95))],stops:!0,arrive:{by:"type",word:"FENWAKE"},leave:{by:"wipe"},daylight:[[0,0],[e("yours",.5),1]],parallax:.18,lens:{focus:[[e("hero",0),[g,j,i+.15]],[e("back",.9),[g,j,i+.15]],[e("cup",.3),[k,.35,l]],[e("cup",.9),[k,.35,l]],[e("hours",.3),[g,j,i]]],blur:[[e("hero",0),.45],[e("back",.3),.6],[e("cup",.4),.7],[e("hours",.3),.3],[e("yours",.3),.35]]},poses:{bag:[[e("hero",0),{turn:.16,variant:"early",drag:0,pick:0,rock:.16}],[e("hero",.85),{turn:.16,rock:.16}],[e("hero",.92),{turn:.16,rock:0}],[e("back",.18),{turn:m}],[e("back",.92),{turn:m}],[e("cup",.3),{turn:.16-f}],[e("hours",.08),{turn:.16-f,pick:0}],[e("hours",.34),{turn:-2*f,variant:"noon",pick:1}],[e("hours",.95),{turn:-2*f}],[e("yours",.16),{turn:.16-2*f,variant:"noon",drag:0}],[e("yours",.3),{turn:.16-2*f,drag:1}]],cup:[[0,{amount:1}],[e("hours",.02),{amount:1}],[e("hours",.03),{amount:0}],[e("yours",.2),{amount:0}],[e("yours",.21),{amount:1}]],coffee:[[0,{amount:1}],[e("hours",.02),{amount:1}],[e("hours",.03),{amount:0}],[e("yours",.2),{amount:0}],[e("yours",.21),{amount:1}]],...Object.fromEntries(["grind","cone","water","kettle"].map(a=>[a,[[0,{amount:0}]]])),name:[[0,{amount:1}],[e("cup",.02),{amount:1}],[e("cup",.03),{amount:0}],[e("hours",.1),{amount:0}],[e("hours",.11),{amount:1}],[e("yours",.02),{amount:1}],[e("yours",.03),{amount:0}]],...Object.fromEntries(["second","third"].map((a,c)=>{let[d,f,g]=b.BEHIND[c].at,h=[d+6*Math.sign(d),f,g],[i,j]=[e("hours",.06+.05*c),e("hours",.4+.05*c)];return[a,[[0,{at:h,scale:0}],[i-.02,{scale:0}],[i,{scale:1,at:h}],[j,{at:[d,f,g]}],[e("yours",.05),{at:[d,f,g]}],[e("yours",.32),{at:h,scale:1}],[e("yours",.34),{scale:0}]]]}))},stand:{amount:a=>{let b,c;return Math.min(1,Math.max(0,(a-(b=e("yours",.12)))/((c=e("yours",.45))-b)))**2*(3-2*Math.min(1,Math.max(0,(a-b)/(c-b))))},eye:[g-1.1,1.4,4.4],foot:b.BAG.at,height:b.BAG.height,width:2*b.BAG.half},labels:[]};a.s(["f",0,n])},90151,41706,17641,88230,a=>{a.s(["J",0,function(a,b,c,d=170,e=18){let f=Math.min(Math.max(c,0),.1);for(;f>1e-6;){let c=Math.min(f,1/120);a.v+=((b-a.x)*d-a.v*e)*c,a.x+=a.v*c,f-=c}return 1e-4>Math.abs(b-a.x)&&.001>Math.abs(a.v)&&(a.x=b,a.v=0),a.x},"P",0,(a,b)=>a.x===b&&0===a.v],90151);var b=a.i(90072),c=a.i(1005);let d={aluminium:"#eceef0",brushed:"#c9cdd2",gloss:"#ffffff",matte:"#ffffff",paper:"#f3f1ea",card:"#ece8de",plastic:"#eef0ec",softTouch:"#30343a",liquid:"#e9c75e",dark:"#0c0e11"},e="vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;";function f(a){a.fragmentShader.includes("vec3 journeySky(")&&(a.fragmentShader=a.fragmentShader.replace(e,`vec3 drinkEye = normalize(journeyAt - cameraPosition);
  vec3 drinkWall = dot(drinkEye, journeyFacing) > 0.0 ? -journeyFacing : journeyFacing;
  vec3 drinkIn = refract(drinkEye, drinkWall, 0.74);
  vec2 drinkWay = normalize(drinkIn.xz + 0.0001);
  vec2 drinkSide = normalize(drinkWall.xz + 0.0001);
  // The share of its whole width the light has crossed, and the wall it came in by.
  float drinkWide = clamp(-dot(drinkWay, drinkSide), 0.0, 1.0);
  vec3 drinkFar = normalize(vec3(drinkSide.x + 2.0 * drinkWide * drinkWay.x, drinkWall.y, drinkSide.y + 2.0 * drinkWide * drinkWay.y));
  vec3 drinkOut = refract(drinkIn, -drinkFar, 1.35);
  if (dot(drinkOut, drinkOut) < 0.5) drinkOut = drinkIn;
  // Straight behind it the backdrop is lit, brightest a little away from the key; off to the sides
  // a studio is dark, and that draws its edges.
  vec2 drinkKey = normalize(uSunWay.xz + 0.0001);
  vec2 drinkGone = normalize(drinkOut.xz + 0.0001);
  vec2 drinkSeen = normalize(drinkEye.xz + 0.0001);
  float drinkBehind = smoothstep(0.4, 0.98, dot(drinkGone, drinkSeen));
  float drinkCore = pow(max(dot(drinkGone, normalize(drinkSeen - 0.16 * drinkKey)), 0.0), 26.0);
  vec3 drinkBack = journeySky(vec3(drinkOut.x, abs(drinkOut.y) + 0.08, drinkOut.z), 0.4) * (mix(0.2, 1.2, drinkBehind) + 1.4 * drinkCore);
  // The white card stood behind a bottle: its middle is lit, whatever the colour of the room, and
  // a clear drink, which takes nothing from that light, the less.
  float drinkClear = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
  vec3 drinkLight = max(drinkBack, uSunColour * mix(0.55, 0.16, drinkClear) * drinkCore) + journeyPanels(journeyAt, drinkOut, 0.3) * 0.3;
  drinkLight += uSunColour * 0.4 * pow(max(dot(drinkFar.xz, -drinkKey), 0.0), 7.0) * drinkBehind;
  vec3 drinkTint = pow(max(diffuseColor.rgb, vec3(0.002)), vec3(mix(1.45, 0.72, drinkWide * drinkWide)));
  vec3 outgoingLight = drinkLight * drinkTint + totalDiffuse * 0.1;`))}let g={aluminium:({color:a=d.aluminium})=>new b.Ox({color:a,metalness:1,roughness:.24}),brushed:({color:a=d.brushed})=>new b.Ox({color:a,metalness:1,roughness:.36}),gloss:({metal:a=0,color:c=d.gloss})=>new b.Ox({color:c,metalness:a,roughness:.3,clearcoat:.85,clearcoatRoughness:.1}),matte:({metal:a=0,color:c=d.matte})=>new b.Ox({color:c,metalness:a,roughness:.74}),paper:({color:a=d.paper})=>new b.Ox({color:a,roughness:.9,sheen:.25,sheenRoughness:.9}),card:({color:a=d.card})=>new b.Ox({color:a,roughness:.86}),plastic:({color:a=d.plastic,gloss:c=.6,metal:e=0})=>new b.Ox({color:a,metalness:e,roughness:.62-.5*c,clearcoat:.4*c,clearcoatRoughness:.2}),softTouch:({color:a=d.softTouch})=>new b.Ox({color:a,roughness:.72,sheen:.6,sheenRoughness:.75,sheenColor:new b.Es("#ffffff").multiplyScalar(.25)}),liquid:({color:a=d.liquid,still:c=!1})=>l(new b.Ox({color:a,roughness:c?.14:.25,emissive:new b.Es(a).multiplyScalar(.26)}),c?"liquid":"drink",c?a=>{a.fragmentShader=a.fragmentShader.replace(e,`float packCore = pow(clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 0.7);
  vec3 outgoingLight = (totalDiffuse + totalSpecular + totalEmissiveRadiance) * mix(0.68, 1.14, packCore);`)}:f),dark:({color:a=d.dark})=>new b.Ox({color:a,roughness:.1,clearcoat:1,clearcoatRoughness:.05}),screen:({bright:a=1.15})=>l(new b.Ox({color:"#ffffff",roughness:.09}),`screen-${a}`,b=>{b.fragmentShader=b.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * ${a.toFixed(2)};
  diffuseColor.rgb = vec3(0.0);`)}),glass:({tint:a="clear",frosted:d=!1},{refract:f})=>{let g=d||"frosted"===a,h="clear"===a||"frosted"===a,i=f?.({color:h?"#d9ece6":c.q[a]||a,clear:h,rough:g?.42:.03});if(i&&!i.transmission)return g?i:l(i,"glass-skin",a=>{a.fragmentShader=a.fragmentShader.replace(e,"vec3 outgoingLight = totalDiffuse * 0.3 + totalSpecular * totalSpecular / (totalSpecular + 0.05);")});if(i)return l(i,`glass-${g?"frosted":h}`,a=>{a.fragmentShader=a.fragmentShader.replace(e,`float packEdge = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), ${g?"4.0":"2.6"});
  vec3 outgoingLight = totalDiffuse * mix(vec3(1.0), ${h?"vec3(0.42, 0.52, 0.49)":"attenuationColor"}, packEdge * ${g?"0.5":"0.9"}) + totalSpecular + totalEmissiveRadiance;`)});let j=new b.Ox({color:c.q[a]||a,roughness:g?.42:.04,metalness:0,transparent:!0,opacity:g?.5:h?.08:.7,depthWrite:!1,emissive:h?new b.Es(0):new b.Es(c.q[a]||a).multiplyScalar(.32)});return l(j,`glass-${h?"clear":"tint"}`,function({shade:a,rim:b,light:c}){return d=>{d.fragmentShader=d.fragmentShader.replace(e,`float packFacing = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  float packEdge = pow(1.0 - packFacing, 2.2);
  diffuseColor.a = mix(diffuseColor.a, ${b.toFixed(2)}, packEdge);
  vec3 outgoingLight = totalDiffuse * mix(1.0, ${a.toFixed(2)}, packEdge) + vec3(${c.toFixed(2)}) * packEdge + totalSpecular / max(diffuseColor.a, 0.2) + totalEmissiveRadiance;`)}}(h?{shade:1.15,rim:.62,light:.3}:{shade:.6,rim:.82,light:.08})),j}},h=Object.keys(g),i=new Map,j={uSkyHigh:{value:new b.Es},uSkyLow:{value:new b.Es},uSkyGround:{value:new b.Es},uRoomFront:{value:new b.Es}};function k(a){if(a.userData.patches)return a.userData.patches;let b=a.userData.patches=[],{onBeforeCompile:c,customProgramCacheKey:d}=a;return a.onBeforeCompile=(d,e)=>{c.call(a,d,e),b.forEach(([,a])=>a(d))},a.customProgramCacheKey=()=>`journey-product:${b.map(([a])=>a).join(",")}:${d.call({onBeforeCompile:c})}`,b}function l(a,b,c){return k(a).push([b,c]),a}a.s(["$",0,h,"A",0,function({size:a,at:c},d=512){if(i.has(c))return i.get(c);let e=a/d,f=b=>(b+.5)*e-a/2,g=new Float32Array((d+2)*(d+2)),h=new Uint8Array(d*d*4);for(let a=-1;a<=d;a++)for(let b=-1;b<=d;b++){let[e,i]=c(f(b),-f(a));g[(a+1)*(d+2)+b+1]=e,a>=0&&b>=0&&a<d&&b<d&&(h[(a*d+b)*4+3]=255*i)}let j=new b.cE;for(let a=0;a<d;a++)for(let b=0;b<d;b++){let c=(a+1)*(d+2)+b+1;j.set(g[c-1]-g[c+1],g[c-d-2]-g[c+d+2],2*e).normalize();for(let c=0;c<3;c++)h[(a*d+b)*4+c]=127.5+127.5*j.getComponent(c)}let k=new b.U7(h,d,d);return k.minFilter=b.Q4,k.magFilter=b.VV,k.generateMipmaps=!0,k.anisotropy=8,k.needsUpdate=!0,i.set(c,k),k},"B",0,function(a=1.5,b=.85){return c=>{c.vertexShader=c.vertexShader.replace("#include <common>","#include <common>\n  attribute vec2 aEdge;\n  attribute vec2 aHalf;\n  varying vec2 vCreaseEdge;\n  varying vec2 vCreaseHalf;\n  varying vec3 vCreaseX;\n  varying vec3 vCreaseY;").replace("#include <begin_vertex>","#include <begin_vertex>\n  vCreaseEdge = aEdge;\n  vCreaseHalf = aHalf;\n  vCreaseX = normalize(normalMatrix * vec3(1.0, 0.0, 0.0));\n  vCreaseY = normalize(normalMatrix * vec3(0.0, 1.0, 0.0));"),c.fragmentShader=c.fragmentShader.replace("#include <common>","#include <common>\n  varying vec2 vCreaseEdge;\n  varying vec2 vCreaseHalf;\n  varying vec3 vCreaseX;\n  varying vec3 vCreaseY;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  vec2 creaseFrom = (1.0 - abs(vCreaseEdge)) * vCreaseHalf;
  vec2 creaseBy = (1.0 - smoothstep(0.0, ${a.toFixed(2)}, creaseFrom)) * sign(vCreaseEdge);
  normal = normalize(normal + ${b.toFixed(2)} * (creaseBy.x * vCreaseX + creaseBy.y * vCreaseY));`)}},"C",0,j,"D",0,function(a,{light:b,refract:c,maps:d={}}={}){let{kind:e,...f}="string"==typeof a?{kind:a}:a,i=g[e];if(!i)throw Error(`no finish called ${e}: there are ${h.join(", ")}`);let j=i(f,{refract:c});return(d.roughness&&(j.roughnessMap=d.roughness,j.roughness=1),d.metalness&&(j.metalnessMap=d.metalness,j.metalness=1),d.normal&&(j.normalMap=d.normal),"glass"===e&&c)?j:(k(j),b?b(j):j)},"P",0,l,"S",0,a=>{a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>\n  diffuseColor.rgb *= texture2D(normalMap, vNormalMapUv).a;")},"a",0,function(a){return b=>{b.uniforms.uLens=a.uLens,b.fragmentShader=b.fragmentShader.replace("#include <common>","#include <common>\n  uniform vec4 uLens;").replace("#include <map_fragment>","#include <map_fragment>\n  diffuseColor.a *= 1.0 - (1.0 - smoothstep(uLens.z * 0.88, uLens.z, distance(gl_FragCoord.xy, uLens.xy))) * uLens.w;")}},"b",0,function(a,{peel:b=!0}={}){return c=>{Object.assign(c.uniforms,a),b&&(c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
  uniform float uPeel;
  uniform vec4 uWrap;
  uniform float uArc;
  vec3 packFlat;
  vec3 packFlatNormal;
  // Where a point of the label is at this much peel, and which way it faces. The label goes uArc
  // of the way round, centred on the front; u runs across it from its left edge.
  void packPeel(vec3 p, vec3 normal0, float u) {
    float R = uWrap.x;
    float W = 6.2831853 * R * uArc;
    float a = smoothstep(0.0, 0.6, uPeel);
    float b = smoothstep(0.5, 1.0, uPeel);
    // The angle round the form where the sheet leaves it (the angle of the point at u = 1 - a).
    float contact = 3.14159265 + (0.5 + (0.5 - a) * uArc) * 6.2831853;
    vec3 q = p;
    vec3 n = normal0;
    if (u > 1.0 - a) {
      // Each row leaves from its own radius (a can's print runs onto the narrower neck), the
      // sheet flat from there at the label's full width; all of it at the wall once it is off.
      float r = mix(length(p.xz), R, a);
      float s = (u - (1.0 - a)) * W;
      q = vec3(r * sin(contact), p.y, r * cos(contact)) + s * vec3(cos(contact), 0.0, -sin(contact));
      n = vec3(sin(contact), 0.0, cos(contact));
    }
    // Then a turn about the form's axis that brings the sheet's face to the front (half a turn
    // for a whole wrap), down to the foot, out to the side, and leaning back.
    float turn = b * 3.14159265 * uArc;
    float c = cos(turn);
    float s2 = sin(turn);
    q = vec3(q.x * c + q.z * s2, q.y, -q.x * s2 + q.z * c);
    n = vec3(n.x * c + n.z * s2, n.y, -n.x * s2 + n.z * c);
    q += b * vec3(R + uWrap.w, -uWrap.y, -R);
    float lean = b * 0.1;
    float cl = cos(lean);
    float sl = sin(lean);
    packFlat = vec3(q.x, q.y * cl + q.z * sl, -q.y * sl + q.z * cl);
    packFlatNormal = vec3(n.x, n.y * cl + n.z * sl, -n.y * sl + n.z * cl);
  }`).replace("#include <beginnormal_vertex>","packPeel(position, normal, uv.x);\n  vec3 objectNormal = packFlatNormal;\n  #ifdef USE_TANGENT\n  vec3 objectTangent = vec3( tangent.xyz );\n  #endif").replace("#include <begin_vertex>","vec3 transformed = packFlat;\n  #ifdef USE_ALPHAHASH\n  vPosition = vec3( position );\n  #endif"));let d=b?`float packY = uWrap.y + vMapUv.y * (uWrap.z - uWrap.y);
  vec2 packNow = vec2(0.5 + (vMapUv.x - 0.5) * uArc / uFitNow.x, (packY - uFitNow.y) / (uFitNow.z - uFitNow.y));
  vec2 packNext = vec2(0.5 + (vMapUv.x - 0.5) * uArc / uFitNext.x, (packY - uFitNext.y) / (uFitNext.z - uFitNext.y));
  float packInNow = step(0.0, packNow.x) * step(packNow.x, 1.0) * step(0.0, packNow.y) * step(packNow.y, 1.0);
  float packInNext = step(0.0, packNext.x) * step(packNext.x, 1.0) * step(0.0, packNext.y) * step(packNext.y, 1.0);
  vec4 sampledDiffuseColor = mix(texture2D(map, packNow) * packInNow, texture2D(uMapNext, packNext) * packInNext, uFade);
  float packCover = mix(packInNow, packInNext, uFade);
  vec2 packAt = packNow;
  float packIn = packInNow;`:`vec4 sampledDiffuseColor = mix(texture2D(map, vMapUv), texture2D(uMapNext, vMapUv), uFade);
  float packCover = 1.0;
  vec2 packAt = vMapUv;
  float packIn = 1.0;`;c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
  uniform sampler2D uMapNext;
  uniform float uFade;
  uniform vec3 uBack;
  uniform sampler2D uUnder;
  uniform vec4 uLens;${b?"\n  uniform vec4 uWrap;\n  uniform float uArc;\n  uniform vec4 uFitNow;\n  uniform vec4 uFitNext;":""}`).replace("#include <map_fragment>",`#ifdef USE_MAP
  ${d}
  // The picture under the label (a product with an under picture), seen through a round lens that follows the pointer:
  // uLens is its middle and radius in px of the picture drawn, and how far it has opened.
  if (uLens.w > 0.001) {
    float packFar = distance(gl_FragCoord.xy, uLens.xy);
    float packLens = (1.0 - smoothstep(uLens.z * 0.88, uLens.z, packFar)) * uLens.w;
    sampledDiffuseColor = mix(sampledDiffuseColor, texture2D(uUnder, packAt) * packIn, packLens);
    // Its rim a shade darker, as the edge of a glass is.
    sampledDiffuseColor.rgb *= 1.0 - 0.3 * uLens.w * smoothstep(uLens.z * 0.86, uLens.z * 0.95, packFar) * (1.0 - smoothstep(uLens.z * 0.97, uLens.z * 1.04, packFar));
  }
  // Seen from behind, a peeled sheet is plain stock. (A see-through material drawn on both
  // sides is drawn twice, its back with the faces flipped: FLIP_SIDED.)
  bool packFront = gl_FrontFacing;
  #ifdef FLIP_SIDED
  packFront = !packFront;
  #endif
  if (!packFront) sampledDiffuseColor = vec4(uBack, packCover);
  diffuseColor *= sampledDiffuseColor;
  #endif`)}},"e",0,function(a){return a.defines={...a.defines,JOURNEY_ROOM:""},l(a,"room",a=>{Object.assign(a.uniforms,j),a.fragmentShader=a.fragmentShader.replace("vec3 journeySky(vec3 way, float rough) {","uniform vec3 uRoomFront;\n  vec3 journeySky(vec3 way, float rough) {").replace("vec3 sky = mix(uSkyGround, up, smoothstep(-0.12 - rough * 0.4, 0.1 + rough * 0.4, way.y));","up = mix(up, uRoomFront, smoothstep(-0.2 - rough * 0.4, 0.4 + rough * 0.4, way.z));\n    vec3 sky = mix(uSkyGround, up, smoothstep(-0.36 - rough * 0.4, -0.08 + rough * 0.2, way.y));")})},"t",0,function(a,{peel:b=!1}={}){return c=>{Object.assign(c.uniforms,a),c.vertexShader=c.vertexShader.replace("#include <common>","#include <common>\n  varying vec3 vColdAt;\n  varying vec3 vColdT;\n  varying vec3 vColdB;").replace("#include <begin_vertex>","#include <begin_vertex>\n  vColdAt = position;\n  vColdT = normalize(normalMatrix * vec3(position.z + 0.0001, 0.0, -position.x));\n  vColdB = normalize(normalMatrix * vec3(0.0, 1.0, 0.0));"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
  uniform vec4 uCold;
  uniform float uDrops;
  ${b?"uniform float uPeel;":""}
  varying vec3 vColdAt;
  varying vec3 vColdT;
  varying vec3 vColdB;
  float coldHash(vec2 p) {
    vec3 q = fract(p.xyx * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  // The tallest drop over a point: x its height, yz its slope round and up (mm).
  vec3 coldDrops(vec2 q, float cell, float around, float seed, float fill) {
    vec2 id = floor(q / cell);
    vec3 best = vec3(0.0);
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 c = id + vec2(float(i), float(j));
        vec2 key = vec2(mod(c.x, around), c.y) + seed;
        if (coldHash(key + 3.3) > fill) continue;
        vec2 centre = (c + 0.2 + 0.6 * vec2(coldHash(key), coldHash(key + 1.7))) * cell;
        float r = cell * (0.12 + 0.2 * coldHash(key + 7.1));
        vec2 d = (q - centre) * vec2(1.0, 0.86);
        float k = dot(d, d) / (r * r);
        if (k < 1.0) {
          float h = sqrt(1.0 - k) * r * 0.55;
          if (h > best.x) best = vec3(h, -0.55 * d / (r * max(sqrt(1.0 - k), 0.2)) * vec2(1.0, 0.86));
        }
      }
    }
    return best;
  }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  float coldOn = uCold.y${b?" * (1.0 - smoothstep(0.1, 0.6, uPeel))":""};
  float coldAngle = atan(vColdAt.x, vColdAt.z);
  vec2 coldAt = vec2(coldAngle * uCold.x, vColdAt.y);
  float coldWay = 6.2831853 * uCold.x;
  vec3 coldBig = coldDrops(coldAt, 4.2, floor(coldWay / 4.2), 0.0, 0.32);
  vec3 coldSmall = uDrops > 0.75 ? coldDrops(coldAt, 1.6, floor(coldWay / 1.6), 9.0, 0.42) : vec3(0.0);
  // From far off a drop is smaller than a pixel, and would only sparkle: it goes before that.
  float coldPixel = fwidth(coldAt.y);
  coldSmall *= 1.0 - smoothstep(0.16, 0.34, coldPixel);
  coldBig *= 1.0 - smoothstep(0.5, 1.0, coldPixel);
  vec3 coldDrop = coldBig.x > coldSmall.x ? coldBig : coldSmall;
  // The runner: down the front, a few millimetres a second, leaving a clear wet trail.
  float coldRun = uCold.w - mod(uCold.z * 7.0, uCold.w + 30.0);
  vec2 coldOff = coldAt - vec2(0.35 * uCold.x, coldRun);
  float coldTrail = (1.0 - smoothstep(0.7, 1.3, abs(coldOff.x))) * step(0.0, coldOff.y) * (1.0 - smoothstep(10.0, 60.0, coldOff.y));
  vec2 coldD = coldOff * vec2(1.0, 0.7);
  float coldK = dot(coldD, coldD) / 4.4;
  if (coldK < 1.0) coldDrop = vec3(sqrt(1.0 - coldK) * 1.3, -0.8 * coldD / max(sqrt(1.0 - coldK), 0.2) * vec2(1.0, 0.7) / 2.1);
  float coldIn = step(0.001, coldDrop.x) * coldOn * step(0.01, uDrops);
  float coldMist = coldOn * step(0.01, uDrops) * (1.0 - coldIn) * (1.0 - coldTrail);
  roughnessFactor = mix(roughnessFactor, 0.04, coldIn);
  roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.42), coldMist * 0.35);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.9, 0.92), coldMist * 0.04);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  if (coldIn > 0.0) {
    normal = normalize(normal - 1.6 * (coldDrop.y * vColdT + coldDrop.z * vColdB));
    diffuseColor.rgb *= 1.0 - 0.2 * smoothstep(0.45, 0.95, 1.0 - coldDrop.x / 1.4);
  }`)}}],41706);var m=a.i(52260);let n=2*Math.PI,o=a=>a.map(([a,c])=>new b.wq(a,c)),p=(a,c=96)=>new b.rj(o(a),c,Math.PI,n);function q(a,c,d,e=0,f=0){let g=new b.Ow,h=e-a/2,i=f-c/2;return g.moveTo(h+d,i),g.lineTo(h+a-d,i),g.quadraticCurveTo(h+a,i,h+a,i+d),g.lineTo(h+a,i+c-d),g.quadraticCurveTo(h+a,i+c,h+a-d,i+c),g.lineTo(h+d,i+c),g.quadraticCurveTo(h,i+c,h,i+c-d),g.lineTo(h,i+d),g.quadraticCurveTo(h,i,h+d,i),g}function r(a,[c,d],[e,f],[g,h]=[0,1],[i,j]=[0,1],k=!1){let l=a.attributes.position,m=new Float32Array(2*l.count);for(let a=0;a<l.count;a++){let b=(l.getX(a)-c)/(d-c);k&&(b=1-b),m[2*a]=g+(h-g)*b,m[2*a+1]=i+(j-i)*((l.getY(a)-e)/(f-e))}return a.setAttribute("uv",new b.f5(m,2)),a}function s(a,c,d,{reverse:e=!1}={}){let f=new b.ld,g=[],h=[],i=[];for(let b=0;b<=c;b++)for(let e=0;e<=a;e++){let f=e/a,i=b/c;g.push(...d(f,i)),h.push(f,i)}for(let b=0;b<c;b++)for(let c=0;c<a;c++){let d=b*(a+1)+c,f=d+1,g=d+a+1,h=g+1;e?i.push(d,g,f,f,g,h):i.push(d,f,g,f,h,g)}return f.setIndex(i),f.setAttribute("position",new b.ki(g,3)),f.setAttribute("uv",new b.ki(h,2)),f.computeVertexNormals(),f}let t=a=>{let b=a.map(a=>a.index?a.toNonIndexed():a);for(let a of b)for(let b of Object.keys(a.attributes))["position","normal","uv"].includes(b)||a.deleteAttribute(b);return(0,m.M)(b,!1)};function u(a,{band:[d,e],arc:f=1}){let g=[...new Set([d,...a.profile.map(([,a])=>a).filter(a=>a>d&&a<e),e])].sort((a,b)=>a-b),h=new b.rj(o(g.map(b=>[(0,c.r)(a.profile,b)+.15,b])),Math.max(24,Math.round(192*f)),Math.PI+Math.PI*(1-f),n*f),i=h.attributes.position,j=h.attributes.uv;for(let a=0;a<i.count;a++)j.setY(a,(i.getY(a)-d)/(e-d));return h}let v=a=>a[a.length-1][1],w={at:11.8,wide:10.4,deep:7.8},x={at:-9.9,wide:4.9,deep:3.7},y=[1.6,6.2],z=[-8.6,7.6],A=({at:a,wide:b,deep:c},d=0,e=56)=>Array.from({length:e},(f,g)=>{let[h,i]=[Math.cos(g/e*n),Math.sin(g/e*n)];return[(b+d)*Math.sign(h)*Math.abs(h)**.86,a+(c+d)*Math.sign(i)*Math.abs(i)**.86]});function B(a,b=72){let c=[],d=null;for(let e=0;e<=b;e++){let f=[Math.sin(e/b*n),Math.cos(e/b*n)],[g,h]=f[1]*y[0]+y[1]>f[1]*z[0]+z[1]?y:z,i=[f[0]*(h-a),g+f[1]*(h-a)];if(d&&d.at!==g)for(let a of[.2,.4,.6,.8])c.push([0,1].map(b=>d.point[b]+(i[b]-d.point[b])*a));e<b&&c.push(i),d={at:g,point:i}}return c}let C=({at:a,wide:b,deep:c},d,e)=>((Math.abs(d/b)**2.32+Math.abs((e-a)/c)**2.32)**.431-1)*Math.min(b,c);function D(a,c){let{smoothstep:d}=b.rB,[e,f,g]=[C(w,a,c),function(a,b){let[[c,d],[e,f]]=[z,y],g=(d-f)/(e-c),h=Math.sqrt(1-g*g),[i,j]=[Math.abs(a),b-c],k=-i*g+j*h;return k<0?Math.hypot(i,j)-d:k>h*(e-c)?Math.hypot(i,b-e)-f:i*h+j*g-d}(a,c),C(x,a,c)],h=Math.max(3-Math.abs(e-f+.2),0)/3,i=Math.min(e-1.6,f-1.8)-h*h*.75,j=Math.exp(-((e/.22)**2));return[.45*d(i,-.8,.6)-.16*j+.3*Math.exp(-(((e+2.3)/.65)**2))*d(c,w.at-3,w.at+3)-.55*(1-d(g,-2.6,1.6)),(1-.6*(1-d(Math.max(f,-g),-1.4,1.3)))*(1-.5*j)]}let E=(a,c=[])=>{let d=new b.Ow(a.map(([a,c])=>new b.wq(a,-c)));return d.holes=c.map(a=>new b.pB(a.map(([a,c])=>new b.wq(a,-c)))),d},F=(a,c)=>new b.pY(a).rotateX(-Math.PI/2).translate(0,c,0);function G(a){let b=a.attributes.position;for(let c=0;c<b.count;c++)a.attributes.uv.setXY(c,.5+b.getX(c)/46,.5-b.getZ(c)/46);return a}let H=(a,c,d,e)=>new b.Dn(new b.$7(a.map(([a,d])=>new b.cE(a,c,d)),!0),e,d,8,!0),I=(a,c)=>new b.Jy(a,{depth:c,bevelEnabled:!1,curveSegments:6}).translate(0,0,-c);function J(a,c,d,e,f=!1){let g=f?-1:1,h=new b.Ow;return h.moveTo(a,0),h.lineTo(a+c,0),h.lineTo(a+c,g*(d-e)),h.quadraticCurveTo(a+c,g*d,a+c-e,g*d),h.lineTo(a+e,g*d),h.quadraticCurveTo(a,g*d,a,g*(d-e)),h.lineTo(a,0),h}function K(a){let[c,d,e]=a.size,f=a.corner,g=Math.min(1,e/6),h=q(c-2*g,d-2*g,f-g,0,d/2),i=new b.Jy(h,{depth:e-2*g,bevelEnabled:!0,bevelThickness:g,bevelSize:g,bevelSegments:3,curveSegments:8}).translate(0,0,-e/2+g),j=new b.pY(q(c-.6,d-.6,f-.3,0,d/2),8).translate(0,0,e/2+.12),[k,l]=a.label,m=q(k,l,Math.max(1,f-a.bezel),0,d/2),n=r(new b.pY(m,8).translate(0,0,e/2+.3),[-k/2,k/2],[d/2-l/2,d/2+l/2]);return[{name:"body",geometry:t([i,new b.Jy(q(.36*c,.36*c,.09*c,-c/2+.24*c,d-.24*c),{depth:1.2,bevelEnabled:!1,curveSegments:6}).translate(0,0,-e/2-1.2)]),role:"body",finish:"aluminium",away:[0,0,-14]},{name:"glass",geometry:j,role:"glass",finish:"dark",away:[0,0,4]},{name:"screen",geometry:n,role:"screen",finish:"screen",away:[0,0,20],facing:[0,0,1]}]}let L={turned:function(a,d){var e,f;let g,h,i,j,k,l,m,o,q,r,y,z,C=(0,c.O)(a,{wrap:d.wrap}),I=(0,c.W)(a,C.band)+.15,J=a.size[1],K=[{name:"body",geometry:p(a.profile),role:"body",finish:a.liquid?"glass":"aluminium",away:[0,0,0]},{name:"label",geometry:u(a,C),role:"label",finish:a.liquid?"paper":{kind:"gloss",metal:.4},away:[0,0,0],wrap:{radius:I,band:C.band,arc:C.arc,fit:C}}];if(a.liquid&&K.unshift({name:"liquid",geometry:p(a.liquid,48),role:"liquid",finish:"liquid",away:[0,0,0]}),a.lid&&K.push(...(e={away:[0,.62*J,.08*J],tip:{pivot:[0,v(a.lid),0],axis:[1,0,0],angle:.85}},g=v(a.lid),i=(h=a.lid.filter(([a])=>a>0))[h.length-1][0],j=Array.from({length:96},(a,b)=>[i*Math.sin(Math.PI+b/96*n),i*Math.cos(Math.PI+b/96*n)]),k=A(w),l={size:46,at:D},m=t([p(h,96),F(E(j,[k]),g)]),o=g-.2,q=[4.15,3.5].flatMap((a,b)=>Array.from({length:19},(c,d)=>{let e=Math.PI+(b?-1:1)*(d/18-.5)*4;return[a*Math.sin(e),a*Math.cos(e)]})),r=new b.Jy(E(B(.8),[A(x,.5),q]),{depth:.3,bevelEnabled:!1,curveSegments:1}).rotateX(-Math.PI/2).translate(0,o+.7,0),y=p([[2.5,0],[2.5,.3],[2.25,.72],[1.65,.9],[1.1,.78],[.55,.6],[0,.56]].map(([a,b])=>[a,o+1+b]),28),z=g-6.5,[{name:"lid",geometry:G(m),role:"lid",finish:"aluminium",relief:l,...e},{name:"tear",geometry:G(F(E(k),g)),role:"lid",finish:"aluminium",relief:l,...e,open:{pivot:[0,g,w.at-w.deep+.6],axis:[1,0,0],angle:1.95,from:.1}},{name:"tab",geometry:t([H(B(.8),o+.8,.8,96),H(A(x,.5),o+.8,.55,48),r,y]),role:"tab",finish:"aluminium",...e,open:{pivot:[0,g,0],axis:[1,0,0],angle:.6,back:!0}},{name:"mouth",geometry:p([[(0,c.r)(a.profile,z)-.5,z],[0,z]],48),role:"mouth",finish:"dark",away:[0,0,0]}])),a.cap){let c,d=a.cap[a.cap.length-1][1],e=a.liquid&&a.size[1]>150;K.push({name:"cap",geometry:e?s(168,c=(f=a.cap).length-1,(a,d)=>{let[e,g]=f[Math.round(d*c)],h=e+.7*(2*Math.abs(Math.cos(21*a*n/2))**.8-1)*(1-b.rB.smoothstep(g,f[1][1],f[1][1]+5));return[h*Math.sin(Math.PI+a*n),g,h*Math.cos(Math.PI+a*n)]}):p(a.cap),role:"cap",finish:{kind:"aluminium",color:"#c9a24c"},away:[0,.3*J,0],open:e?{pivot:[0,d,6],axis:[1,0,0],angle:-.55,lift:[0,16,0]}:{pivot:[0,d,0],axis:[0,1,0],angle:-1.6,lift:[0,13,0]}})}return K},tube:function(a){let{radius:c,cap:d,crimp:e,band:f}=a,g=(a,f,g)=>s(96,40,(h,i)=>((a,f,g=1)=>{let h=b.rB.smoothstep(a,d+6,e[0])**1.15,i=c*(1+(Math.PI/2-1)*h)*g,j=.4*h*Math.sin(.1*a+2.1*Math.sin(f))*Math.sin(Math.PI*Math.min(1,(e[0]-a)/60));return[i*Math.sin(f),a,(c*(1-.965*h)+j)*g*Math.cos(f)]})(a+(f-a)*i,Math.PI+h*n,g)),h=p([[0,0],[15.4,0],[16.6,.3],[17.3,1],[c,2],[c,12.2],[17.1,12.5],[17.1,12.9],[c,13.2],[c,18.8],[17.2,19.5],[16.4,d],[0,d]],72),i=Math.PI/2*c,j=t([1,-1].map(a=>s(264,1,(b,c)=>[a*i*(2*b-1),e[0]+(e[1]-e[0])*c,a*(.62+.17*Math.cos(44*b*n))])).concat(new b.kG(2*i,e[1]-e[0]-.05,.9).translate(0,(e[0]+e[1])/2,0)));return[{name:"body",geometry:g(d,e[0],1),role:"body",finish:{kind:"plastic",color:"#f3f4f1"},away:[0,26,0]},{name:"label",geometry:g(f[0],f[1],1.004),role:"label",finish:{kind:"gloss"},away:[0,26,0]},{name:"seal",geometry:j,role:"seal",finish:{kind:"plastic",color:"#f3f4f1"},away:[0,26,0]},{name:"cap",geometry:h,role:"cap",finish:{kind:"plastic",color:"#2c3034"},away:[0,-8,0]}]},pouch:function(a){let[c,d,e]=a.size,{gusset:f,seal:g}=a,{smoothstep:h,clamp:i}=b.rB,[j,k,l]=[7,d-.72*g,d-1.25*g],m=(a,b,k)=>{let m=Math.min(1,Math.abs(a)/(c/2-j)),n=(.86+.14*Math.sin(Math.PI*i(b/(.41*d),0,1)))*(1-h(b,.18*d,l-6))**.85,o=e/2*n*(1-m*m)**(.5+.3*i(b/d,0,1)),p=a*k;return o+=h(m,.4,.85)*(1-h(m,.92,1))*n*(.8*Math.sin(.2*b+1.4*Math.sin(.047*b+k)+.05*p)+.45*Math.sin(.37*b+.11*p+2*k)),o-=1.1*Math.exp(-((Math.abs(b-(c/2-Math.abs(a))*(p>0?.86:1.02)-3)/4)**2))*h(m,.2,.55)*(1-h(m,.85,1)),o+=.5*Math.sin(.13*p+k)*Math.sin(.047*p+.7)*h(b,.45*d,.72*d)*(1-h(b,l-14,l-5))*(1-m),o-=.7*(1-h(b-4-.42*f*m**2.4,-1.2,1.2))*h(o,.8,3),m<1&&(o+=.55*(Math.exp(-(((b-l)/.8)**2))+Math.exp(-(((b-l-4)/.8)**2)))),b>d-.5*g&&(o+=.13*Math.sin((b-d)*2.6)),Math.max(0,o)+.3},n=[];for(let a=0;a<d;a+=a>l-4?.8:4)n.push(a);n.push(d);let o=s(112,n.length-1,(a,b)=>{let e=n[Math.round(b*(n.length-1))],f=a<=.5?1:-1,g=f*(c/2-(e>d-5?5-Math.sqrt(Math.max(0,25-(e-d+5)**2)):0)-2.4*Math.max(0,1-Math.abs(e-k)/1.7))*Math.sin((f>0?4*a-1:4*a-3)*Math.PI/2);return[g,e,f*m(g,e,f)]}),p=o.attributes.position,q=o.attributes.uv;for(let a=0;a<p.count;a++){let b=a%113>56;q.setXY(a,b?.75-p.getX(a)/(2*c):.25+p.getX(a)/(2*c),p.getY(a)/d)}return[{name:"label",geometry:o,role:"label",finish:{kind:"matte"},away:[0,0,0],facing:[0,0,1]},{name:"body",geometry:s(40,8,(a,b)=>{let d=(c/2-j)*Math.sin((a-.5)*Math.PI),e=(2*b-1)*m(d,0,b>.5?1:-1);return[d,.6+9*(1-(2*b-1)**2)*(1-(d/(c/2-j))**2),-e]},{reverse:!0}),role:"body",finish:{kind:"plastic",color:"#e9ebe6"},away:[0,0,0]}]},card:function(a){let[c,d,e]=a.size,f=q(c-.28,d-.28,a.corner-.14,0,d/2);return[{name:"body",geometry:new b.Jy(f,{depth:e-.28,bevelEnabled:!0,bevelThickness:.14,bevelSize:.14,bevelSegments:2,curveSegments:12}).translate(0,0,.14-e/2),role:"body",finish:"card",away:[0,0,0]},{name:"label",geometry:t([r(new b.pY(f,12).translate(0,0,e/2+.02),[-c/2,c/2],[0,d],[0,.5]),r(new b.pY(f,12).rotateY(Math.PI).translate(0,0,-e/2-.02),[-c/2,c/2],[0,d],[.5,1],[0,1],!0)]),role:"label",finish:{kind:"matte"},away:[0,0,0],facing:[0,0,1]}]},box:function(a,d={}){let[e,f,g]=a.size,h=2*e+2*g,i=f+2*g,{tuck:j,dust:k,glue:l,board:m}=(0,c.V)(a.size),n=[];for(let{face:a,rect:c,net:d,parent:j,hinge:k}of[{face:"front",rect:[-e/2,e/2,0,f],net:[g+e/2,g],parent:null,hinge:{at:[0,0,g/2],axis:[0,1,0],folded:0}},{face:"right",rect:[0,g,0,f],net:[g+e,g],parent:"front",hinge:{at:[e/2,0,0],axis:[0,1,0],folded:Math.PI/2}},{face:"back",rect:[0,e,0,f],net:[2*g+e,g],parent:"right",hinge:{at:[g,0,0],axis:[0,1,0],folded:Math.PI/2}},{face:"left",rect:[-g,0,0,f],net:[g,g],parent:"front",hinge:{at:[-e/2,0,0],axis:[0,1,0],folded:-Math.PI/2}},{face:"top",rect:[0,e,0,g],net:[2*g+e,g+f],parent:"back",hinge:{at:[0,f,0],axis:[1,0,0],folded:-Math.PI/2}},{face:"bottom",rect:[-e/2,e/2,-g,0],net:[g+e/2,g],parent:"front",hinge:{at:[0,0,0],axis:[1,0,0],folded:Math.PI/2}}]){let[e,f,g,l]=c,o=new b.CQ(f-e,l-g,1,1).translate((e+f)/2,(g+l)/2,0),p=[(d[0]+e)/h,(d[0]+f)/h,(d[1]+g)/i,(d[1]+l)/i];r(o,[e,f],[g,l],[p[0],p[1]],[p[2],p[3]]);let q=o.attributes.position,s=new Float32Array(2*q.count),t=new Float32Array(2*q.count);for(let a=0;a<q.count;a++)s.set([Math.sign(q.getX(a)-(e+f)/2),Math.sign(q.getY(a)-(g+l)/2)],2*a),t.set([(f-e)/2,(l-g)/2],2*a);o.setAttribute("aEdge",new b.f5(s,2)),o.setAttribute("aHalf",new b.f5(t,2));let u={face:a,parent:j,hinge:k,net:p,away:[0,0,24]};n.push({name:a,geometry:o,role:"label",finish:{kind:"matte"},facing:[0,0,1],...u}),n.push({name:`${a}-inside`,geometry:function(a,c,d,e,f){let g=new b.kG(c-a-.4,e-d-.4,f).translate((a+c)/2,(d+e)/2,-f/2).toNonIndexed(),h=(a,c)=>{let d=g.attributes[a].array,e=new Float32Array(30*c);return e.set(d.subarray(0,24*c)),e.set(d.subarray(30*c,36*c),24*c),new b.f5(e,c)},i=new b.ld;return i.setAttribute("position",h("position",3)),i.setAttribute("normal",h("normal",3)),i.setAttribute("uv",h("uv",2)),i}(e,f,g,l,m),role:"body",finish:"card",...u})}for(let a of n)"top"===a.face&&(a.open={angle:1.9});let o=new b.Ow;o.moveTo(0,0),o.lineTo(l,.8*l),o.lineTo(l,f-.8*l),o.lineTo(0,f),o.lineTo(0,0);let p=-Math.PI/2;for(let{face:a,parent:b,outline:c,hinge:d,open:h}of[{face:"tuck",parent:"top",outline:J(1.5,e-3,j,.45*j),hinge:{at:[0,g-.9,0],axis:[1,0,0],folded:p},open:{angle:.45,from:.12}},{face:"dust-left",parent:"left",outline:J(-g+2,g-4,k,.5*k),hinge:{at:[0,f-1,0],axis:[1,0,0],folded:p},open:{angle:2,from:.4}},{face:"dust-right",parent:"right",outline:J(2,g-4,k,.5*k),hinge:{at:[0,f-1,0],axis:[1,0,0],folded:p},open:{angle:2,from:.4}},{face:"tuck-bottom",parent:"bottom",outline:J(-e/2+1.5,e-3,j,.45*j,!0),hinge:{at:[0,-g+.9,0],axis:[1,0,0],folded:-p}},{face:"dust-left-bottom",parent:"left",outline:J(-g+2,g-4,k,.5*k,!0),hinge:{at:[0,1,0],axis:[1,0,0],folded:-p}},{face:"dust-right-bottom",parent:"right",outline:J(2,g-4,k,.5*k,!0),hinge:{at:[0,1,0],axis:[1,0,0],folded:-p}},{face:"glue",parent:"back",outline:o,hinge:{at:[e-.9,0,0],axis:[0,1,0],folded:Math.PI/2}}])n.push({name:a,geometry:I(c,m),role:"body",finish:"card",face:a,parent:b,hinge:d,open:h,away:[0,0,0]});return d.bag&&n.push({name:"bag",geometry:function(a,c,d){let[e,f,g]=[a-7,c-12,d-7],h=new b.kG(e,f,g,10,18,6).translate(0,f/2+1.5,0),i=h.attributes.position;for(let a=0;a<i.count;a++){let[c,d,e]=[i.getX(a),i.getY(a),i.getZ(a)],h=b.rB.smoothstep(d,.58*f,.97*f),j=Math.sin(.55*c)*Math.sin(.21*d+.08*c)*.9*(.25+h);i.setXYZ(a,c*(1+.03*h),d,e*(1-.9*h)-2.5*h+(Math.abs(e)>.3*g?Math.sign(e)*j:0))}let j=t([h,new b.kG(1.03*e,9,1.6,6,2,1).translate(0,f-2,-1.1)]);return j.computeVertexNormals(),j}(e,f,g),role:"body",finish:!0===d.bag?{kind:"plastic",color:"#cfc7b4",gloss:.55,metal:.55}:d.bag,away:[0,60,0],open:{pivot:[0,0,0],axis:[1,0,0],angle:0,lift:[0,Math.min(26,.18*f),0],from:.55},sheet:!1}),n},phone:K,tablet:K,laptop:function(a){let[c,,d]=a.size,{base:e,lid:f,corner:g}=a,[h,i]=a.label,j=new b.Jy(q(c,d,g),{depth:e,bevelEnabled:!1,curveSegments:8}).rotateX(-Math.PI/2),k=new b.CQ(c-34,112).rotateX(-Math.PI/2).translate(0,e+.05,-d/2+70),l=[];for(let a=0;a<6;a++)for(let f=0;f<15;f++){let g=5===a&&f>4&&f<10;if(5===a&&f>5&&f<10)continue;let h=new b.kG(g?84:15.4,.7,15.4).translate(-c/2+26+17.6*f+34*!!g,e+.35,-d/2+22+17.6*a);l.push(h)}let m=new b.CQ(118,72).rotateX(-Math.PI/2).translate(0,e+.04,d/2-48),n=new b.Jy(q(c,d,g,0,d/2),{depth:f,bevelEnabled:!1,curveSegments:8}).translate(0,0,-f),o=new b.pY(q(c-1,d-1,g-.5,0,d/2),8).translate(0,0,.2),p=r(new b.pY(q(h,i,2,0,d/2+4),4).translate(0,0,.5),[-h/2,h/2],[d/2+4-i/2,d/2+4+i/2]),s={pivot:[0,e,-d/2],axis:[1,0,0],folded:Math.PI/2,angle:-1.92},u=a=>a.translate(0,e,-d/2);return[{name:"base",geometry:j,role:"body",finish:"aluminium",away:[0,-10,0]},{name:"keys",geometry:t([k,...l]),role:"keys",finish:"dark",away:[0,0,0]},{name:"pad",geometry:m,role:"glass",finish:{kind:"plastic",color:"#b9bdc2",metal:.6,gloss:.5},away:[0,0,0]},{name:"lid",geometry:u(n),role:"lid",finish:"aluminium",away:[0,0,-14],open:s},{name:"bezel",geometry:u(o),role:"glass",finish:"dark",away:[0,0,-4],open:s},{name:"screen",geometry:u(p),role:"screen",finish:"screen",away:[0,0,10],open:s,facing:[0,0,1]}]}},M=new Map;a.s(["j",0,function(a,b={}){let d=(0,c.R)(a,b);if(!d)throw Error(`no form called ${a}`);let e="string"==typeof a?`${a}:${b.kind||""}:${b.size||""}:${b.wrap||""}:${b.bag?JSON.stringify(b.bag):""}`:null;if(e&&M.has(e))return M.get(e);let f=L[d.kind](d,b);for(let a of f)a.geometry.computeBoundingSphere(),a.geometry.attributes.normal||a.geometry.computeVertexNormals();let g={shape:d,parts:f};return e&&M.set(e,g),g},"y",0,u],17641);let N=a=>Number.isFinite(a),O=a=>Array.isArray(a)&&3===a.length&&a.every(N),P=a=>"string"==typeof a?h.includes(a):!!a&&h.includes(a.kind),Q=["front","back","left","right","top","bottom"],R=["orbit","float","burst","fall","rise","whirl"];function S(a){if(Array.isArray(a.cells))return a.cells;if(Array.isArray(a.grid)){let[b,c]=a.grid,d=[];for(let a=0;a<c;a++)for(let e=0;e<b;e++)d.push([e/b,a/c,1/b,1/c]);return d}if(a.sheet?.cells){let{width:b,height:c}=a.sheet;return a.sheet.cells.map(a=>[a.x/b,a.y/c,(a.w??a.width)/b,(a.h??a.height)/c])}return[]}a.s(["D",0,S,"H",0,function(a){let b=[];if(!Array.isArray(a))return["PRODUCTS is a list"];let d=new Set;return a.forEach((e,f)=>{let g,i=e?.id||`product ${f}`;"string"==typeof e?.id&&e.id?d.has(e.id)&&b.push(`${i}: an id of its own`):b.push(`product ${f} has no id`),d.add(e?.id);let j="string"==typeof e?.form?(0,c.R)(e.form,e):e?.form&&"object"==typeof e.form&&Array.isArray(e.form.profile)&&Array.isArray(e.form.band)?(0,c.R)(e.form):null;j||b.push(`${i}: form is one of ${c.y.join(", ")}, or { profile, band }`);let k=e.variants?.length?e.variants.map(a=>a.label):[e.label];k.forEach((a,c)=>{let d="string"==typeof a&&a.length>0,e=a&&"object"==typeof a&&Object.keys(a).every(b=>Q.includes(b)&&"string"==typeof a[b]);d||e&&j?.kind==="box"||b.push(`${i}: picture ${c} is a path (or, for a box, one a face)`)}),void 0!==e.variants&&(Array.isArray(e.variants)&&e.variants.length?(new Set(e.variants.map(a=>a.id)).size!==e.variants.length||e.variants.some(a=>"string"!=typeof a.id))&&b.push(`${i}: each variant has an id of its own`):b.push(`${i}: variants is a list of { id, label }`)),O(e.at)||b.push(`${i}: at is [x, y, z]`),N(e.height)&&e.height>0||b.push(`${i}: height is how tall it stands, in metres of the world`),void 0===(g=e.turn)||N(g)||O(g)||b.push(`${i}: turn is radians, or [x, y, z]`);let l=e.finish;for(let a of(void 0===l||P(l)||"object"==typeof l&&!l.kind&&Object.values(l).every(P)||b.push(`${i}: finish names one of ${h.join(", ")}`),void 0===e.maps||e.maps&&"object"==typeof e.maps&&Object.entries(e.maps).every(([a,b])=>["roughness","metalness","normal"].includes(a)&&"string"==typeof b)||b.push(`${i}: maps is { roughness, metalness, normal }, each a path`),void 0===e.wrap||j?.kind==="turned"&&Array.isArray(e.wrap)&&2===e.wrap.length&&e.wrap.every(a=>N(a)&&a>0)||b.push(`${i}: wrap is a turned form's label at print size, [width, height] in mm`),void 0===e.front||e.front>=0&&e.front<=1||b.push(`${i}: front is a fraction across the label, 0 to 1 (0.5 its middle)`),void 0!==e.ground&&"string"!=typeof e.ground&&b.push(`${i}: ground is a colour, the face's own round a picture of another shape`),void 0===e.liquid||/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(e.liquid)&&j?.liquid||b.push(`${i}: liquid is a colour written #rrggbb, for a form that holds one (bottle, jar)`),void 0===e.layers||Array.isArray(e.layers)&&e.layers.every(a=>"string"==typeof a)&&!["turned","tube"].includes(j?.kind)||b.push(`${i}: layers is a list of paths, for a form with a flat face (box, pouch, card, phone, tablet, laptop)`),["drag","cold","accent","knock"]))void 0!==e[a]&&"boolean"!=typeof e[a]&&b.push(`${i}: ${a} is true or false`);void 0===e.under||"string"==typeof e.under&&e.under.length>0&&k.every(a=>"string"==typeof a)||b.push(`${i}: under is the path of one picture, for a product whose label is one picture`),void 0===e.lens||N(e.lens)&&e.lens>0&&e.lens<=.6||b.push(`${i}: lens is its radius as a part of the product's height, up to 0.6`),void 0===e.tilt||N(e.tilt)&&e.tilt>=0&&e.tilt<=.5||b.push(`${i}: tilt is radians at most, up to 0.5`),void 0===e.shadow||"boolean"==typeof e.shadow||N(e.shadow)&&e.shadow>=0&&e.shadow<=1||b.push(`${i}: shadow is true, false, or how dark (0 to 1)`),void 0!==e.beside&&((Array.isArray(e.beside)?a.slice(0,f).find(a=>a?.id===e.beside[0]):null)?Number.isInteger(e.beside[1])&&e.beside[1]>=0&&e.beside[1]<(e.variants?.length||0)-1||b.push(`${i}: beside's second number is 0 to ${Math.max(0,(e.variants?.length||1)-2)}: it has ${e.variants?.length||0} pictures, and the lead shows one`):b.push(`${i}: beside is [the id of a product earlier in the list, which of the pictures it is not showing]`))}),a.filter(a=>a.accent).length>1&&b.push("only one product leads the page's accent"),b},"X",0,function(a,b=[]){let c=[];if(!Array.isArray(a))return["SPRITES is a list"];let d=new Set,e=new Map(b.map(a=>[a.id,a]));for(let b of(a.forEach((a,b)=>{let f=a?.id||`sprite set ${b}`;"string"==typeof a?.id&&a.id?d.has(a.id)&&c.push(`${f}: an id of its own`):c.push(`sprite set ${b} has no id`),d.add(a?.id),"string"!=typeof a.atlas&&c.push(`${f}: atlas is the path of a picture`);let g=S(a);g.length||c.push(`${f}: give cells, grid or sheet`),g.every(a=>4===a.length&&a.every(a=>N(a)&&a>=0&&a<=1)&&a[0]+a[2]<=1.0001&&a[1]+a[3]<=1.0001&&a[2]>0&&a[3]>0)||c.push(`${f}: every cell lies inside the atlas`),void 0===a.use||Array.isArray(a.use)&&a.use.length&&a.use.every(a=>Number.isInteger(a)&&a>=0&&a<g.length)||c.push(`${f}: use names cells the atlas has`),R.includes(a.move)||c.push(`${f}: move is one of ${R.join(", ")}`),Number.isInteger(a.count)&&a.count>0&&a.count<=400||c.push(`${f}: count is a whole number up to 400`),void 0===a.around||e.has(a.around)||c.push(`${f}: goes round ${a.around}, which is not a product`),void 0!==a.around||O(a.at)||c.push(`${f}: stands round a product (around) or at [x, y, z]`);let h=a.around?[e.get(a.around)]:[...e.values()];void 0===a.variant||h.some(b=>(b?.variants||[]).some(b=>b.id===a.variant))||c.push(`${f}: shows with variant ${a.variant}, which ${a.around||"no product"} ${a.around?"does not have":"has"}`),N(a.size)&&a.size>0||c.push(`${f}: size is how wide each is, in metres of the world`),void 0===a.shy||N(a.shy)&&a.shy>0&&a.shy<=.3||c.push(`${f}: shy is a part of the view, up to 0.3`)}),new Set(a.map(a=>a.atlas))))a.filter(a=>a.atlas===b).length>12&&c.push(`${b}: twelve sets an atlas at most`);return c},"f",0,R],88230)},46835,a=>{let b;var c=a.i(43476),d=a.i(98903),e=a.i(38408),f=a.i(71645),g=a.i(90072),h=a.i(90377),i=a.i(6324),j=a.i(68738),k=a.i(63125),l=a.i(48739),m=a.i(90151),n=a.i(60223),o=a.i(41706),p=a.i(17641),q=a.i(1005),r=a.i(88230),s=a.i(38506),t=a.i(64279),u=a.i(66841);let v=new Map,w=((b=new g.U7(new Uint8Array([255,255,255,255]),1,1)).needsUpdate=!0,b),x=null;function y(){if(x||"u"<typeof document)return x;let a=document.createElement("canvas");a.width=a.height=128;let b=a.getContext("2d"),c=b.createRadialGradient(64,64,0,64,64,64);return c.addColorStop(0,"rgba(0,0,0,1)"),c.addColorStop(.42,"rgba(0,0,0,0.62)"),c.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=c,b.fillRect(0,0,128,128),x=new g.Nk(a)}let z=(a,b,c)=>{let d=new g.U7(new Uint8Array([a,b,c,255]),1,1);return d.needsUpdate=!0,d},A={roughness:"roughnessMap",metalness:"metalnessMap",normal:"normalMap"},B=(a,b)=>(a.variants?.find(a=>a.id===b)||a.variants?.[0]||a)?.label??a.label,C=new g.cE,D=new g.cE,E=new g.cE(0,1,0),F=new g.cE,G=new g.cE,H=new g.cE,I=new g.as,J=new g.as,K=new g.wq;function L(a,b,c,d){for(let e of a){let a=e.product.height*("number"==typeof e.pose.scale?e.pose.scale:1);e.root.getWorldPosition(H),H.y+=a/2;let f=H.distanceTo(d.position);H.project(d);let g=window.innerHeight/2/Math.tan(d.fov*Math.PI/360)/Math.max(f,.01),h=Math.max(e.shape.size[0],e.shape.size[2])/e.shape.size[1]*a*.5*g+24,i=.5*a*g+24,j=(.5*H.x+.5)*window.innerWidth,k=(.5-.5*H.y)*window.innerHeight;if(H.z<1&&Math.abs(b-j)<h&&Math.abs(c-k)<i)return e}return null}let M=(a,b=0)=>a.from?g.rB.clamp((b-a.from)/(1-a.from),0,1):b;function N(a,b,c){let d="string"==typeof c&&a.fits.get(c);d&&b.value.set(d.arc,d.band[0],d.band[1],0)}function O(a){let{product:b}=a,c=B(b,a.shown??a.rest.variant);for(let d of a.labels){let e="string"==typeof c?c:c?.[d.part.face],f=e&&a.textures.get(e);if(!f)continue;let h=f;if("object"==typeof c&&d.part.net){if(d.own=d.own||new Map,!d.own.has(e)){let[c,h,i,j]=d.part.net,k=(h-c)*a.shape.label[0]/((j-i)*a.shape.label[1]),m=(0,l.l)(b,f.image,k),n=m===f.image?f.clone():new g.Nk(m);n.colorSpace=g.nj,n.repeat.set(1/(h-c),1/(j-i)),n.offset.set(-c/(h-c),-i/(j-i)),n.needsUpdate=!0,d.own.set(e,n)}h=d.own.get(e)}d.material.map=h}for(let d of(a.uniforms.uFade.value=0,a.uniforms.uMapNext.value=w,N(a,a.uniforms.uFitNow,c),a.layers)){let c=a.textures.get(b.layers[d.index]);c&&(d.material.map=c)}}a.s(["U",0,function({world:a,lite:b}){let x=a.PRODUCTS,{gl:P,camera:Q}=(0,e.f)(),R=(0,f.useMemo)(()=>{if(!x?.length)return null;let c=(0,r.H)(x);if(c.length)return console.warn(`PRODUCTS left out: ${c.join("; ")}`),null;let d=x.map(c=>(function(a,{lite:b,shadows:c,room:d}){let{shape:e,parts:f}=(0,p.j)(a.form,a),h=a.height/e.size[1],i=new g.C9,j=new g.C9;j.scale.setScalar(h),i.add(j);let k=({color:a,clear:c,rough:d})=>(0,t.F)({color:a,rough:d,thick:4,deep:h*(c?90:14),lite:b,vertexColors:!1}),l="string"==typeof a.finish||a.finish?.kind?{body:a.finish}:a.finish||{},m={uPeel:{value:0},uWrap:{value:new g.$i(1,0,1,14)},uArc:{value:1},uMapNext:{value:w},uFade:{value:0},uFitNow:{value:new g.$i(1,0,1,0)},uFitNext:{value:new g.$i(1,0,1,0)},uBack:{value:new g.Es("#f1efe8")},uCold:{value:new g.$i(e.size[0]/2,+!!a.cold,0,(e.band||[0,e.size[1]])[1])},uDrops:{value:b?.5:1},uUnder:{value:w},uLens:{value:new g.$i(0,0,1,0)}},n={product:a,shape:e,scale:h,root:i,inner:j,parts:[],faces:new Map,labels:[],layers:[],uniforms:m,pose:{},tracks:new WeakMap,textures:new Map,fits:new Map,shown:null,next:null,fade:1,spin:{offset:0,speed:0}};n.rest={at:a.at,turn:a.turn??0,scale:1,open:a.open??0,apart:a.apart??0,peel:a.peel??0,flip:a.flip??0,tilt:a.tilt??0,variant:a.variant??a.variants?.[0]?.id,drag:+!!a.drag},n.foot=new g.cE;let r=()=>({x:0,v:0});for(let c of(n.hand={yaw:r(),pitch:r(),roll:r(),hop:r(),lens:r()},f)){let f=l[c.name]||l[c.role]||c.finish;"liquid"!==c.role||l.liquid||(f={kind:"liquid",color:(0,q.l)(a,e)?.seen||a.liquid||e.holds});let h="label"===c.role||"screen"===c.role,i={};if(h&&a.maps)for(let b of Object.keys(A))a.maps[b]&&(i[b]="normal"===b?z(128,128,255):z(255,255,255));let p=(0,o.D)(f,{light:h?a=>(0,t.n)(a,{mirror:!1}):t.n,refract:k,maps:i});if(p.isMeshPhysicalMaterial&&!p.transparent&&(p.side=g.Vs),c.relief&&(p.normalMap=(0,o.A)(c.relief,b?256:512),(0,o.P)(p,"pressed",o.S)),d&&!h&&(0,o.e)(p),a.cold&&"turned"===e.kind&&["body","label"].includes(c.role)&&(0,o.P)(p,c.wrap?"cold-peel":"cold",(0,o.t)(m,{peel:!!c.wrap})),h)if(p.map=w,p.transparent=!0,c.geometry.attributes.aEdge&&(0,o.P)(p,"crease",(0,o.B)()),c.wrap){for(let a of(m.uWrap.value.set(c.wrap.radius,c.wrap.band[0],c.wrap.band[1],14),m.uArc.value=c.wrap.arc,m.uCold.value.w=c.wrap.band[1],n.fit=c.wrap.fit,[m.uFitNow,m.uFitNext]))a.value.set(c.wrap.arc,c.wrap.band[0],c.wrap.band[1],0);(0,o.P)(p,"label",(0,o.b)(m))}else(0,o.P)(p,"picture",(0,o.b)(m,{peel:!1}));let r=new g.kE((0,u.s)(c.geometry),p);r.castShadow=!1!==a.shadow&&!h&&!p.transparent&&!p.transmission,r.receiveShadow=!0,r.renderOrder=+!!h;let s=new g.C9,v=new g.C9;s.add(v),v.add(r);let x={part:c,mesh:r,away:s,hinge:v,material:p};if(c.open?.pivot&&(v.position.fromArray(c.open.pivot),r.position.fromArray(c.open.pivot).negate()),c.face){if(!n.faces.has(c.face)){let a=new g.C9;a.position.fromArray(c.hinge.at),n.faces.set(c.face,{group:a,hinge:c.hinge,parent:c.parent,open:c.open})}n.faces.get(c.face).group.add(s)}else j.add(s);h&&n.labels.push(x),n.parts.push(x)}for(let[,a]of n.faces)(a.parent?n.faces.get(a.parent).group:j).add(a.group);let s=n.labels.find(a=>a.part.facing);for(let[b]of(a.layers||[]).entries()){let c=new g.p$({map:w,transparent:!0,depthWrite:!1});a.under&&(0,o.P)(c,"lens-hole",(0,o.a)(m));let d=new g.kE(s.part.geometry,c);d.renderOrder=2+b,s.hinge.add(d),n.layers.push({mesh:d,material:c,index:b,facing:new g.cE().fromArray(s.part.facing)})}if(!1!==a.shadow){let b="number"==typeof a.shadow?a.shadow:c?.62:.8,d=new g.p$({map:y(),color:"#000000",transparent:!0,depthWrite:!1,opacity:b,toneMapped:!1}),f=new g.kE(new g.CQ(1,1).rotateX(-Math.PI/2),d),i=e.size[0]*h*1.9,j=Math.max(e.size[2],.35*e.size[0])*h*1.9;if(f.scale.set(i,1,j),f.renderOrder=-1,n.shadow={mesh:f,dark:b,floor:a.at[1]+.002,wide:i,deep:j},!c){let c=new g.cE(.8,0,-.6),d=new g.kE(f.geometry,new g.p$({map:y(),color:"#000000",transparent:!0,depthWrite:!1,opacity:.55*b,toneMapped:!1}));d.renderOrder=-2,d.rotation.y=Math.atan2(c.x,c.z),n.shadow.cast={mesh:d,away:c,long:1.15*a.height,across:.95*Math.max(i,j)}}}return n})(c,{lite:b,shadows:P.shadowMap.enabled,room:a.SET?.some(a=>a.tones)})),e=new g.C9;for(let a of d)e.add(a.root),a.shadow&&e.add(a.shadow.mesh),a.shadow?.cast&&e.add(a.shadow.cast.mesh);return{items:d,group:e,click:(0,n.A)().click}},[]);return(0,f.useEffect)(()=>{if(!R)return;let a=!0,c=Math.min(b?1024:2048,P.capabilities.maxTextureSize);for(let d of R.items){let{product:e}=d,f=new Set,i=e.variants?.length?e.variants.map(a=>a.label):[e.label];for(let a of i)("string"==typeof a?[a]:Object.values(a)).forEach(a=>f.add(a));for(let a of e.layers||[])f.add(a);for(let[c,i]of(e.under&&f.add(e.under),Object.entries(A))){let f=e.maps?.[c];if(!f)continue;let j=(0,n.W)();new g.H5().loadAsync((0,h.f)(f)).then(c=>{if(!a)return c.dispose();for(let a of(c.anisotropy=b?2:8,d.labels))a.material[i]=c;(0,n.L)()}).catch(a=>console.warn(`product map ${f} was left out: ${a?.message||a}`)).finally(j)}for(let j of f){let f=(0,n.W)();(async function(a,b){let c;if(/\.svg($|\?)/i.test(a)){let d=new Image;d.src=(0,h.f)(a),await d.decode();let e=document.createElement("canvas");e.width=b,e.height=Math.round(b*(d.naturalHeight||1)/(d.naturalWidth||1)),e.getContext("2d").drawImage(d,0,0,e.width,e.height),c=new g.Nk(e)}else{let d=(c=await new g.H5().loadAsync((0,h.f)(a))).image;if(d?.width>2*b){let a=document.createElement("canvas");a.width=2*b,a.height=Math.round(2*b*d.height/d.width),a.getContext("2d").drawImage(d,0,0,a.width,a.height),c.dispose(),c=new g.Nk(a)}}return c.colorSpace=g.nj,c})(j,c).then(c=>{if(!a)return c.dispose();let f=c,h=i.includes(j)||j===e.under?(0,l.l)(e,c.image):c.image;h!==c.image&&((f=new g.Nk(h)).colorSpace=g.nj,c.dispose()),f.anisotropy=b?2:8,d.textures.set(j,f),j===e.under&&(d.uniforms.uUnder.value=f);let k=f.image?.naturalWidth||f.image?.width,m=f.image?.naturalHeight||f.image?.height;i.includes(j)&&"turned"===d.shape.kind&&k>0&&m>0&&d.fits.set(j,(0,q.O)(d.shape,{wrap:e.wrap,aspect:k/m})),function(a){let b=a.labels.find(a=>a.part.wrap);if(!b||a.product.wrap||!a.fits.size)return;let c=[...a.fits.values()],d=(0,q.f)(c),e=a.fit;e&&.001>Math.abs(e.arc-d.arc)&&.05>Math.abs(e.band[0]-d.band[0])&&.05>Math.abs(e.band[1]-d.band[1])||(b.laid&&b.mesh.geometry.dispose(),b.mesh.geometry=(0,u.s)((0,p.y)(a.shape,d)),b.mesh.geometry.computeBoundingSphere(),b.laid=!0,a.fit=d,a.uniforms.uWrap.value.x=(0,q.W)(a.shape,d.band)+.15,a.uniforms.uWrap.value.y=d.band[0],a.uniforms.uWrap.value.z=d.band[1],a.uniforms.uArc.value=d.arc,a.uniforms.uCold.value.w=d.band[1])}(d),O(d)}).catch(a=>console.warn(`product picture ${j} was left out: ${a?.message||a}`)).finally(f)}}return()=>{a=!1}},[R,P,b]),(0,f.useEffect)(()=>{if(!R)return;let a=R.items.filter(a=>a.product.drag);if(!a.length)return;let b=null,c=[0,0],d=0,e=(b,c)=>L(a.filter(a=>a.pose.drag>.5),b,c,Q),f=a=>a.target.closest?.("a, button, input, textarea, select, label, summary, [contenteditable]"),g=a=>{let b=document.documentElement;a?b.dataset.journeyGrab=a:delete b.dataset.journeyGrab},h=a=>{a.button>0||f(a)||(b=e(a.clientX,a.clientY))&&(a.preventDefault(),c=[a.clientX,a.timeStamp],d=0,b.spin.speed=0,g("held"))},i=a=>{if(!b){"mouse"===a.pointerType&&g(e(a.clientX,a.clientY)&&!f(a)?"over":null);return}let h=(a.clientX-c[0])*.011,i=Math.max((a.timeStamp-c[1])/1e3,1/120);c=[a.clientX,a.timeStamp],d+=Math.abs(h),b.spin.offset+=h,b.spin.speed=(0,n.A)().still?0:.4*b.spin.speed+h/i*.6,(0,n.a)()},j=()=>{b&&(d>.07&&(0,n.J)(),b=null,g(null),(0,n.L)())},k=b=>{if(!document.activeElement?.closest?.("[data-journey-turn]")||!["ArrowLeft","ArrowRight"].includes(b.key))return;let c="ArrowLeft"===b.key?-1:1;for(let b of a)(0,n.A)().still?b.spin.offset+=.5*c:b.spin.speed+=3*c;b.preventDefault(),(0,n.a)()};return window.addEventListener("pointerdown",h),window.addEventListener("pointermove",i,{passive:!0}),window.addEventListener("pointerup",j),window.addEventListener("pointercancel",j),window.addEventListener("keydown",k),()=>{window.removeEventListener("pointerdown",h),window.removeEventListener("pointermove",i),window.removeEventListener("pointerup",j),window.removeEventListener("pointercancel",j),window.removeEventListener("keydown",k),g(null),R.turns=document.documentElement.toggleAttribute("data-journey-turns",!1)}},[R,Q]),(0,f.useEffect)(()=>()=>{if(R)for(let a of R.items)a.parts.forEach(a=>a.material.dispose()),a.layers.forEach(a=>a.material.dispose()),a.textures.forEach(a=>a.dispose()),v.delete(a.product.id)},[R]),(0,d.f)((a,c)=>{if(!R)return;let d=(0,n.A)(),e=d.journey||i.f;if(e.film)return;let f=Math.min(c,.1);if(R.journey!==e)for(let a of R.items)a.pose={},Object.assign(a.spin,{offset:0,speed:0});R.journey=e;let h=d.click!==R.click;R.click=d.click;let l=document.documentElement,o=h&&d.click&&!d.still?[(d.click[0]+1)/2*l.clientWidth,(1-d.click[1])/2*l.clientHeight]:null,p=o&&L(R.items.filter(a=>a.product.knock),o[0],o[1],Q),r=R.items.filter(a=>a.product.under),t=d.pointerLive&&!d.still&&L(r,(d.pointer[0]+1)/2*l.clientWidth,(1-d.pointer[1])/2*l.clientHeight,Q),u=o&&!d.pointerLive&&L(r,o[0],o[1],Q);u&&(u.peek={until:a.clock.elapsedTime+2.6,at:[d.click[0],d.click[1]]}),a.gl.getDrawingBufferSize(K);let w=!1;for(let c of R.items){let h=c.tracks.get(e);h||(h=(0,s.t)(e.poses?.[c.product.id]||[],c.rest),c.tracks.set(e,h));let i=h(d.t,c.pose);w||=!!c.product.drag&&i.drag>.5,(0,s.d)(c.root,i),function(a,b,c,d){let e=a.spin;if(d&&(e.speed=0),!d&&b.rock>0&&.01>=Math.abs(e.speed)){let a=b.rock*Math.sin(performance.now()/1e3*.7);e.offset+=(a-e.offset)*(1-Math.exp(-(2*c))),(0,n.m)()}else if(!d&&b.spin>0&&.01>=Math.abs(e.speed))e.offset+=1.25*b.spin*(1-.6*Math.cos(e.offset))*c,(0,n.m)();else if(Math.abs(e.speed)>.01)e.offset+=e.speed*c,e.speed*=Math.exp(-(2.4*c)),(0,n.a)();else if(!(b.drag>.5)&&0!==e.offset){e.speed=0;let a=Math.round(e.offset/(2*Math.PI))*Math.PI*2;e.offset=d||.001>Math.abs(a-e.offset)?a:e.offset+(a-e.offset)*(1-Math.exp(-(3*c))),e.offset===a&&(e.offset=0),(0,n.a)()}}(c,i,f,d.still),c.root.rotation.y+=c.spin.offset+("turned"===c.shape.kind?(0,q.L)(c.product,c.uniforms.uFitNow.value.x):0);let l=c.root.rotation.y,r=c.foot.copy(c.root.position),u=c.peek&&c.peek.until>a.clock.elapsedTime?c.peek.at:null;for(let a of(function(a,b,c,d,e,f,h,i){let{hand:j,root:k}=a,l=a.product.height*("number"==typeof b.scale?b.scale:1);F.setFromMatrixColumn(e.matrixWorld,0),F.y=0,F.normalize(),G.crossVectors(F,E),b.flip&&(J.setFromAxisAngle(F,b.flip),H.set(0,l/2,0).applyQuaternion(J),k.position.x-=H.x,k.position.y+=l/2-H.y,k.position.z-=H.z,k.quaternion.premultiply(J)),H.copy(a.foot),H.y+=l/2,H.project(e);let o=!d.still&&d.pointerLive&&H.z<1&&b.tilt||0,p=g.rB.clamp((d.pointer[0]-H.x)/.7,-1,1)*o,q=-(g.rB.clamp((d.pointer[1]-H.y)/.7,-1,1)*o*.55);if(f){let b=g.rB.clamp((f[0]/window.innerWidth*2-1-H.x)/.1,-1,1);j.roll.v+=3*b,j.pitch.v-=1.6,j.hop.v+=1.4,a.spin.speed+=1.2*b}if(d.still)for(let a of Object.values(j))a.x=a.v=0;if((0,m.J)(j.yaw,p,c,120,15),(0,m.J)(j.pitch,q,c,120,15),(0,m.J)(j.roll,0,c,150,9),(0,m.J)(j.hop,0,c,210,10),(0,m.P)(j.yaw,p)&&(0,m.P)(j.pitch,q)&&(0,m.P)(j.roll,0)&&(0,m.P)(j.hop,0)||(0,n.a)(),j.yaw.x||j.pitch.x||j.roll.x||j.hop.x){I.setFromAxisAngle(E,j.yaw.x),I.premultiply(J.setFromAxisAngle(F,j.pitch.x)),I.premultiply(J.setFromAxisAngle(G,j.roll.x)),k.quaternion.premultiply(I);let[c,,d]=a.shape.size,e=a.scale*("number"==typeof b.scale?b.scale:1);k.position.y+=(Math.abs(Math.sin(j.roll.x))*c+Math.abs(Math.sin(j.pitch.x))*d)*.5*e+Math.abs(j.hop.x)*l}if(a.product.under){let b=a.uniforms.uLens.value,d=Math.max(0,(0,m.J)(j.lens,+!!h,c,170,17));h&&b.set((h[0]+1)/2*i.x,(h[1]+1)/2*i.y,b.z,b.w);let f=Math.max(a.foot.distanceTo(e.position),.01);b.z=Math.max(1,(a.product.lens??.2)*l*(i.y/2/Math.tan(e.fov*Math.PI/360)/f)*d),b.w=Math.min(1,1.5*d),(0,m.P)(j.lens,+!!h)||(0,n.L)()}}(c,i,f,d,Q,p===c?o:null,t===c?d.pointer:u,K),c.parts)){let{part:b}=a;if(a.away.position.fromArray(b.away).multiplyScalar(i.apart||0),b.tip&&(a.away.quaternion.setFromAxisAngle(C.fromArray(b.tip.axis),b.tip.angle*(i.apart||0)),D.fromArray(b.tip.pivot),a.away.position.add(D).sub(D.applyQuaternion(a.away.quaternion))),b.open&&!b.face){let c=b.open.lift;if(b.open.pivot){let d=M(b.open,i.open);a.hinge.position.fromArray(b.open.pivot),c&&a.hinge.position.addScaledVector(C.fromArray(c),d),a.hinge.quaternion.setFromAxisAngle(C.fromArray(b.open.axis),(b.open.folded||0)+b.open.angle*(b.open.back?Math.sin(Math.PI*d):d))}}!1===b.sheet&&(a.mesh.visible=!(i.peel>.001))}for(let[,a]of c.faces){let b=a.open?a.open.angle*M(a.open,i.open):0;a.group.quaternion.setFromAxisAngle(C.fromArray(a.hinge.axis),a.hinge.folded*(1-(i.peel||0))+b)}for(let a of(c.uniforms.uPeel.value=i.peel||0,c.labels))a.part.wrap&&a.material.clearcoat&&(a.coat??=a.material.clearcoatRoughness,a.material.clearcoatRoughness=a.coat+(.55-a.coat)*(i.peel||0));for(let e of("box"===c.shape.kind&&(c.inner.position.y=(c.shape.size[2]+(0,q.V)(c.shape.size).tuck)*(i.peel||0)*c.scale),c.uniforms.uCold.value.z=a.clock.elapsedTime,c.uniforms.uDrops.value=b||d.light?.5:1,c.layers))e.mesh.position.copy(e.facing).multiplyScalar((e.index+1)*(.35+(i.apart||0)*(c.product.layerGap??9)));let x=c.product.beside&&R.items.find(a=>a.product.id===c.product.beside[0]),y=x&&(0,k.l)(c.product.variants||[],x.next||x.shown,c.product.beside[1]);if(function(a,b,c,d){if(a.product.variants?.length&&a.labels.length){if(null===a.shown&&(a.shown=b,O(a)),b!==a.shown&&b!==a.next&&(a.next&&(a.shown=a.next),a.next=b,a.fade=0),a.next){if(a.fade=d?1:Math.min(1,a.fade+c/.32),a.fade>=1)a.shown=a.next,a.next=null,O(a);else{let b=a.textures.get(B(a.product,a.next));b&&(a.uniforms.uMapNext.value=b),a.uniforms.uFade.value=b?a.fade:0,N(a,a.uniforms.uFitNext,B(a.product,a.next))}(0,n.L)()}a.product.accent&&(0,j.f)(a.next&&a.fade>.5?a.next:a.shown)}}(c,y||i.pick>.5&&(0,k.d)(c.product.id)||i.variant,f,d.still),c.shadow){let{mesh:a,dark:b,floor:d}=c.shadow,e=Math.max(0,c.root.position.y-d)/c.product.height;a.position.set(r.x,d,r.z),a.rotation.y=l;let f="number"==typeof i.scale?Math.min(1,i.scale):1;if(a.scale.set(c.shadow.wide*f,1,c.shadow.deep*f),a.material.opacity=b*(1-g.rB.smoothstep(e,0,.6))*(1-.6*(i.apart||0))*Math.min(1,4*f),c.shadow.cast){let{mesh:b,away:e,long:g,across:h}=c.shadow.cast;b.position.set(r.x+e.x*g*.36*f,d-5e-4,r.z+e.z*g*.36*f),b.scale.set(h*f,1,g*f),b.material.opacity=.55*a.material.opacity*(1-.6*(i.peel||0))}}let z=v.get(c.product.id)||{};z.root=c.root,z.foot=r,z.variant=c.shown,z.next=c.next,z.fade=c.fade,z.height=c.product.height*("number"==typeof i.scale?i.scale:1),v.set(c.product.id,z)}w!==R.turns&&l.toggleAttribute("data-journey-turns",R.turns=w)},-4),R?(0,c.jsx)("primitive",{object:R.group}):null},"f",0,v])},65179,32441,82436,a=>{var b=a.i(90072),c=a.i(60223);let d=new b.VT,e=new b.qL(1,1);function f(a,b,g=()=>{},h=null){let i=(0,c.W)(),j=!1;h?.addEventListener("dispose",()=>j=!0);let k=a.getRenderTarget();a.setRenderTarget(e);let l=a.compileAsync(b,d);return a.setRenderTarget(k),l.then(()=>{if(j)return;let b=a.getRenderTarget();g(),a.setRenderTarget(b)}).finally(i)}let g=new Map;a.s(["O",0,function(a,b=!1){return g.set(a,b),()=>g.delete(a)},"X",0,f,"l",0,g],32441);let h={on:!0,taps:4,lamps:0,map:{value:null},min:{value:new b.cE},inv:{value:new b.cE(1,1,1)},step:{value:1},reach:{value:new b.$i},lod:{value:new b.$i},weigh:{value:new b.$i},amount:{value:0},block:{value:1},rim:{value:.2}};function i(a){let b=Float32Array.from(a).sort(),c=a=>b[Math.min(b.length-1,Math.floor(b.length*a))],d=c(.9)-c(.1);return c(.99)-c(.01)<=8*d?[c(.01),c(.99)]:[Math.max(c(.01),c(.1)-1.5*d),Math.min(c(.99),c(.9)+1.5*d)]}let j=new b.cE(0,1,0),k=new b.cE,l=new b.cE,m=new b.FS,n=new b.Es,o={4:{cells:[2,4.5,10,22],most:[1/0,2.4,4,6.5],lod:[0,1,2,3],weigh:[.6,.55,.42,.28]},2:{cells:[2.5,12],most:[1/0,4.5],lod:[1,3],weigh:[.7,.55]}},p=`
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
`;a.s(["H",0,function(a,c=!1){if(a.attributes.aRise)return a;a.computeBoundingBox();let{min:d,max:e}=a.boundingBox,f=a.attributes.position,g=new Float32Array(f.count),h=e.y-d.y<.12*Math.max(e.x-d.x,e.z-d.z);for(let a=0;a<f.count;a++)g[a]=c||h?1:(f.getY(a)-d.y)/Math.max(e.y-d.y,1e-6);return a.setAttribute("aRise",new b.f5(g,1)),a},"O",0,p,"c",0,h,"h",0,function({built:a,terrain:c=null,scatter:d=[],box:e=null,cells:f=14e5,most:g=256}={}){let h,o,p=a?.attributes.position;if(!p?.count)return null;let q=p.array,r=a.attributes.aBorn?.array;if(e)h=e.slice(0,3),o=e.slice(3,6);else{let a=Math.max(1,Math.floor(p.count/3e4)),b=[[],[],[]];for(let c=0;c<p.count;c+=a)for(let a=0;a<3;a++)b[a].push(q[3*c+a]);let c=b.map(i);h=c.map(([a])=>a),o=c.map(([,a])=>a)}let s=o.map((a,b)=>Math.max(a-h[b],.001)),t=Math.cbrt(s[0]*s[1]*s[2]/f);t=Math.max(t,...s.map(a=>a/(g-4)));let u=s.map(a=>Math.max(4,Math.ceil(a/t-1e-6)+4)),v=h.map((a,b)=>a-(u[b]*t-s[b])/2),[w,x,y]=u,z=2*w,A=2*x,B=2*y,C=new Uint8Array(z*A*B),D=.5*t*.6,E=2/t,F=u.map(a=>2*Math.ceil(a/4)),[G,H,I]=F,J=new Float32Array(G*H*I*4),K=new Float32Array(G*H*I*3),L=!1,M=a.attributes.color?.array,N=a.attributes.aGlow?.array,O=a.index?.array,P=O?O.length:p.count;for(let a=0;a<P;a+=3){let b=(O?O[a]:a)*3,c=(O?O[a+1]:a+1)*3,d=(O?O[a+2]:a+2)*3;if(r&&r[b/3]>-50)continue;let e=(q[b]-v[0])*E,f=(q[b+1]-v[1])*E,g=(q[b+2]-v[2])*E,h=(q[c]-v[0])*E-e,i=(q[c+1]-v[1])*E-f,j=(q[c+2]-v[2])*E-g,k=(q[d]-v[0])*E-e,l=(q[d+1]-v[1])*E-f,m=(q[d+2]-v[2])*E-g;if(0>Math.max(e,e+h,e+k)||Math.min(e,e+h,e+k)>=z||0>Math.max(f,f+i,f+l)||Math.min(f,f+i,f+l)>=A||0>Math.max(g,g+j,g+m)||Math.min(g,g+j,g+m)>=B)continue;let n=Math.max(Math.hypot(h,i,j),Math.hypot(k,l,m),Math.hypot(h-k,i-l,j-m)),[o,p,s]=[0,1,2].map(a=>M?(M[b+a]+M[c+a]+M[d+a])/3:.5),t=N?N[b/3]:0;t>0&&(L=!0);let u=Math.min(1800,Math.max(1,Math.ceil(n/(D*E))));for(let a=0;a<=u;a++){let b=a/u;for(let c=0;c<=u-a;c++){let a=c/u,d=Math.floor(e+h*b+k*a),n=Math.floor(f+i*b+l*a),q=Math.floor(g+j*b+m*a);if(d<0||n<0||q<0||d>=z||n>=A||q>=B)continue;let r=d+z*(n+A*q);if(C[r]&&!t)continue;C[r]=1;let v=(d>>2)+G*((n>>2)+H*(q>>2));J[4*v]+=o,J[4*v+1]+=p,J[4*v+2]+=s,J[4*v+3]+=1,t&&(K[3*v]+=o*t,K[3*v+1]+=p*t,K[3*v+2]+=s*t)}}}let Q=new Uint8Array(w*x*y);for(let a=0;a<y;a++)for(let b=0;b<x;b++)for(let c=0;c<w;c++){let d=2*c+z*(2*b+A*a*2),e=C[d]+C[d+1]+C[d+z]+C[d+z+1]+C[d+z*A]+C[d+z*A+1]+C[d+z*A+z]+C[d+z*A+z+1];e&&(Q[c+w*(b+x*a)]=Math.min(255,64*e))}if(c?.heightAt)for(let a=0;a<y;a++)for(let b=0;b<w;b++){let d=(c.heightAt(v[0]+(b+.5)*t,v[2]+(a+.5)*t)-v[1])/t;if(d>0&&d<x){let[e,f,g]=c.colourAt?.(v[0]+(b+.5)*t,v[2]+(a+.5)*t)||[.25,.25,.22],h=((b>>1)+G*((Math.floor(d)>>1)+H*(a>>1)))*4;J[h]+=4*e,J[h+1]+=4*f,J[h+2]+=4*g,J[h+3]+=4}for(let c=0;c<x&&c<d;c++){let e=b+w*(c+x*a);Q[e]=Math.max(Q[e],Math.min(255,Math.round((d-c)*255)))}}let R=new b.nd,S=new b.as;for(let a of d){if(!a.geometry?.attributes.position||!a.spots?.length||!1===a.shadow||a.near)continue;let b=a.spots.map(a=>Array.isArray(a.scale)?Math.max(...a.scale):a.scale??1),c=function a(b,c,d){let e=b.attributes.position.array,f=b.attributes.color?.array,g=b.index?.array,h=g?g.length:e.length/3,i=[],j=3*Math.max(1,Math.ceil(h/d));for(let k=0;k<h;k+=j){let h=(g?g[k]:k)*3,j=(g?g[k+1]:k+1)*3,l=(g?g[k+2]:k+2)*3,m=e[j]-e[h],n=e[j+1]-e[h+1],o=e[j+2]-e[h+2],p=e[l]-e[h],q=e[l+1]-e[h+1],r=e[l+2]-e[h+2],s=Math.max(1,Math.ceil(Math.max(Math.hypot(m,n,o),Math.hypot(p,q,r),Math.hypot(m-p,n-q,o-r))/c)),[t,u,v]=[0,1,2].map(a=>f?(f[h+a]+f[j+a]+f[l+a])/3:.5);for(let a=0;a<=s;a++)for(let b=0;b<=s-a;b++)i.push(e[h]+(m*a+p*b)/s,e[h+1]+(n*a+q*b)/s,e[h+2]+(o*a+r*b)/s,t,u,v);if(i.length>6*d)return a(b,1.6*c,d)}return i}(a.geometry,.45*t/Math.max(.001,...b),Math.max(200,Math.min(6e4,Math.floor(3e6/a.spots.length))));for(let b of a.spots){n.set(b.tint||"#ffffff");let a=Array.isArray(b.scale)?b.scale:[b.scale??1,b.scale??1,b.scale??1];Array.isArray(b.turn)?S.setFromEuler(m.set(b.turn[0],b.turn[1],b.turn[2])):S.setFromAxisAngle(j,b.turn||0);let d=R.compose(k.set(b.at[0],b.at[1],b.at[2]),S,l.set(a[0],a[1],a[2])).elements;for(let a=0;a<c.length;a+=6){let b=Math.floor((d[0]*c[a]+d[4]*c[a+1]+d[8]*c[a+2]+d[12]-v[0])/t),e=Math.floor((d[1]*c[a]+d[5]*c[a+1]+d[9]*c[a+2]+d[13]-v[1])/t),f=Math.floor((d[2]*c[a]+d[6]*c[a+1]+d[10]*c[a+2]+d[14]-v[2])/t);if(b<0||e<0||f<0||b>=w||e>=x||f>=y)continue;let g=b+w*(e+x*f);Q[g]<140&&(Q[g]=140);let h=((b>>1)+G*((e>>1)+H*(f>>1)))*4;J[h]+=c[a+3]*n.r,J[h+1]+=c[a+4]*n.g,J[h+2]+=c[a+5]*n.b,J[h+3]+=1}}}let T=new Uint8Array(G*H*I*4),U=L?new Uint8Array(G*H*I*4):null;for(let a=0;a<I;a++)for(let b=0;b<H;b++)for(let c=0;c<G;c++){let d=0;for(let e=0;e<8;e++){let[f,g,h]=[2*c+(1&e),2*b+(e>>1&1),2*a+(e>>2)];f<w&&g<x&&h<y&&(d+=Q[f+w*(g+x*h)])}if(!d)continue;let e=c+G*(b+H*a),f=J[4*e+3];for(let a=0;a<3;a++)T[4*e+a]=Math.round(255*Math.sqrt(f?Math.min(1,J[4*e+a]/f):.25)),U&&(U[4*e+a]=Math.round(255*Math.sqrt(f?Math.min(1,K[3*e+a]/f/8):0)));T[4*e+3]=Math.min(255,Math.round(d/4))}return{data:Q,dims:u,min:v,voxel:t,wide:F,tint:T,glowing:U}},"v",0,function(a,c){h.amount.value=c;let d=a?1-b.rB.smoothstep(a.voxel,.8,3):0;if(d<=0)return h.taps=0,h.map.value=null,null;let e=new b.HY(a.data,a.dims[0],a.dims[1],a.dims[2]);e.format=b.Tr,e.type=b.Zi,e.minFilter=b._j,e.magFilter=b.VV,e.generateMipmaps=!0,e.unpackAlignment=1,e.needsUpdate=!0,h.map.value=e,h.min.value.fromArray(a.min),h.inv.value.set(1/(a.dims[0]*a.voxel),1/(a.dims[1]*a.voxel),1/(a.dims[2]*a.voxel)),h.step.value=a.voxel;let f=o[h.taps]||o[4],g=f.cells.map((b,c)=>Math.min(1,f.most[c]/(b*a.voxel))),i=a=>[0,1,2,3].map(b=>a[b]??0);return h.reach.value.fromArray(i(f.cells.map((a,b)=>Math.max(f.cells[0],a*g[b])))),h.lod.value.fromArray(i(f.lod.map((a,b)=>Math.max(0,Math.round(a+Math.log2(Math.max(f.cells[0],f.cells[b]*g[b])/f.cells[b])))))),h.weigh.value.fromArray(i(f.weigh.map((a,b)=>a*g[b]*d))),e},"x",0,8],82436);let q={on:!1,sharp:!1,amount:{value:0},gain:{value:1},lit:{value:null},light:[{value:null},{value:null},{value:null},{value:null}],min:{value:new b.cE},inv:{value:new b.cE(1,1,1)},cell:{value:1},high:{value:new b.Es},low:{value:new b.Es},ground:{value:new b.Es},sun:{value:new b.cE(0,1,0)},sunColour:{value:new b.Es},panels:0,due:!1,panel:{at:{value:[]},right:{value:[]},up:{value:[]},colour:{value:[]}},panelFloor:{value:-1e6}},r=()=>q.panels?{uPanelAt:q.panel.at,uPanelRight:q.panel.right,uPanelUp:q.panel.up,uPanelColour:q.panel.colour,uPanelFloor:q.panelFloor}:{},s=()=>q.panels?`
  uniform vec3 uPanelAt[${q.panels}];
  uniform vec3 uPanelRight[${q.panels}];
  uniform vec3 uPanelUp[${q.panels}];
  uniform vec3 uPanelColour[${q.panels}];
  uniform float uPanelFloor;
  // The panels seen from a place, looking one way: blurred by how rough what gives them back is.
  vec3 journeyPanels(vec3 at, vec3 way, float rough) {
    vec3 sum = vec3(0.0);
    if (abs(at.y - uPanelFloor) < 0.01) return sum;
    for (int i = 0; i < ${q.panels}; i++) {
      vec3 right = uPanelRight[i], up = uPanelUp[i];
      vec3 face = normalize(cross(right, up));
      float along = dot(way, face);
      float t = dot(uPanelAt[i] - at, face) / min(along, -0.0001);
      if (along >= -0.0001 || t <= 0.0) continue;
      vec3 p = at + way * t - uPanelAt[i];
      vec2 half2 = vec2(dot(right, right), dot(up, up));
      vec2 on = vec2(dot(p, right), dot(p, up)) / half2;
      vec2 soft = 0.05 + rough * rough * 1.6 * t / sqrt(half2);
      vec2 edge = (1.0 - smoothstep(1.0 - soft, 1.0 + soft, abs(on))) / max(vec2(1.0), soft);
      // Brightest at its middle, as a lamp behind cloth is.
      sum += uPanelColour[i] * edge.x * edge.y * (0.72 + 0.28 * (1.0 - min(1.0, dot(on, on) * 0.5)));
    }
    return sum;
  }
`:"  vec3 journeyPanels(vec3 at, vec3 way, float rough) { return vec3(0.0); }\n",t=`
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
`,"p",0,()=>({uLight0:q.light[0],uLight1:q.light[1],uLight2:q.light[2],uLight3:q.light[3],uLit:q.lit,uBounceMin:q.min,uBounceInv:q.inv,uBounceCell:q.cell,uBounce:q.amount,uBounceGain:q.gain,uSkyHigh:q.high,uSkyLow:q.low,uSkyGround:q.ground,uSunWay:q.sun,uSunColour:q.sunColour,...r()}),"q",0,function(a=[],c=-1e6){let{panel:d}=q;for(let b of(q.panelFloor.value=c,q.panels=Math.min(6,a.length),q.due=!0,Object.keys(d)))d[b].value=[];for(let{at:c,to:e=[0,0,0],size:f=[1,1],color:g="#ffffff",power:h=1}of a.slice(0,6)){let a=new b.cE(...c),i=new b.cE(...e).sub(a).normalize(),j=new b.cE(0,1,0).cross(i);1e-4>j.lengthSq()&&j.set(1,0,0),j.normalize(),d.at.value.push(a),d.right.value.push(j.clone().multiplyScalar(f[0]/2)),d.up.value.push(new b.cE().crossVectors(i,j).multiplyScalar(f[1]/2)),d.colour.value.push(new b.cE(...new b.Es(g).toArray()).multiplyScalar(h))}},"s",0,q],65179)},22560,99396,a=>{var b=a.i(90072);let c={eye:{value:new b.cE},dot:{value:new b.cE(.001,0,1)},cast:{value:new b.cE(.001,0,2)},reach:1e6},d=["aSway","aRise","aGlow"],e=`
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
`,i=new b.nd().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);a.s(["S",0,g,"g",0,function({y:a=0,strength:d=1,scale:e=.5,reach:f=.03}={}){g.on=!0,g.set.value.set(a,0,f,540);let h=new b.zm,j=new b.nd,k=new b.cE,l=new b.cE,m=new b.cE,n=new b._m,o=new b.$i,p=new b.$i,q=null;return{draw(f,r,s,t,u,v=!1){let w=Math.max(16,Math.round(t*e)),x=Math.max(16,Math.round(u*e));if(q&&q.width===w&&q.height===x||(q?.depthTexture?.dispose(),q?.dispose(),q=new b.qL(w,x,{type:b.HN,samples:4,generateMipmaps:!0,minFilter:b.Q4,depthTexture:new b.ei(w,x)}),g.map.value=q.texture,g.depth.value=q.depthTexture),v||s.position.y<=a+.01){g.set.value.y=0;return}j.extractRotation(s.matrixWorld),k.copy(s.position),l.set(0,0,-1).applyMatrix4(j).add(k),m.set(0,1,0).applyMatrix4(j),k.y=2*a-k.y,l.y=2*a-l.y,m.y=-m.y,h.position.copy(k),h.up.copy(m),h.lookAt(l),h.near=s.near,h.far=s.far,h.updateMatrixWorld(),h.projectionMatrix.copy(s.projectionMatrix),n.setFromNormalAndCoplanarPoint(m.set(0,1,0),l.set(0,a+3e-4,0)).applyMatrix4(h.matrixWorldInverse),o.set(n.normal.x,n.normal.y,n.normal.z,n.constant);let y=h.projectionMatrix.elements;p.set((Math.sign(o.x)+y[8])/y[0],(Math.sign(o.y)+y[9])/y[5],-1,(1+y[10])/y[14]),o.multiplyScalar(2/o.dot(p)),y[2]=o.x,y[6]=o.y,y[10]=o.z+1,y[14]=o.w,h.projectionMatrixInverse.copy(h.projectionMatrix).invert(),j.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),g.matrix.value.multiplyMatrices(i,j),g.back.value.copy(j).invert(),g.set.value.y=0,g.set.value.w=x,f.setRenderTarget(q),g.drawing=!0;let{x:z,z:A}=c.dot.value;Object.assign(c.dot.value,{x:1.5*z/e,z:Math.max(A,4-3*e)}),f.render(r,h),Object.assign(c.dot.value,{x:z,z:A}),g.drawing=!1,f.setRenderTarget(null),g.set.value.y=d},dispose(){g.on=!1,g.map.value=g.depth.value=null,q?.depthTexture?.dispose(),q?.dispose()}}},"s",0,h,"v",0,()=>({uMirror:g.map,uMirrorDepth:g.depth,uMirrorMatrix:g.matrix,uMirrorBack:g.back,uMirrorSet:g.set})],22560)},64279,66841,a=>{var b=a.i(90072),c=a.i(8560),d=a.i(65179),e=a.i(22560),f=a.i(82436),g=a.i(85770),h=a.i(32441);let i=`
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
		#endif`;return a.point&&(b=b.replace("getPointLightInfo( pointLight, geometryPosition, directLight );",d("point",0,a.point))),a.spot&&(b=b.replace("getSpotLightInfo( spotLight, geometryPosition, directLight );",d("spot","NUM_SPOT_LIGHT_SHADOWS",a.spot))),`${b}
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
  #include <opaque_fragment>`)},k.customProgramCacheKey=()=>`journey-water-${e.S.on}`,k}],64279)},66936,(a,b,c)=>{function d(a,b){var c=a.length;for(a.push(b);0<c;){var d=c-1>>>1,e=a[d];if(0<g(e,b))a[d]=b,a[c]=e,c=d;else break}}function e(a){return 0===a.length?null:a[0]}function f(a){if(0===a.length)return null;var b=a[0],c=a.pop();if(c!==b){a[0]=c;for(var d=0,e=a.length,f=e>>>1;d<f;){var h=2*(d+1)-1,i=a[h],j=h+1,k=a[j];if(0>g(i,c))j<e&&0>g(k,i)?(a[d]=k,a[j]=c,d=j):(a[d]=i,a[h]=c,d=h);else if(j<e&&0>g(k,c))a[d]=k,a[j]=c,d=j;else break}}return b}function g(a,b){var c=a.sortIndex-b.sortIndex;return 0!==c?c:a.id-b.id}if(c.unstable_now=void 0,"object"==typeof performance&&"function"==typeof performance.now){var h,i=performance;c.unstable_now=function(){return i.now()}}else{var j=Date,k=j.now();c.unstable_now=function(){return j.now()-k}}var l=[],m=[],n=1,o=null,p=3,q=!1,r=!1,s=!1,t=!1,u="function"==typeof setTimeout?setTimeout:null,v="function"==typeof clearTimeout?clearTimeout:null,w="u">typeof setImmediate?setImmediate:null;function x(a){for(var b=e(m);null!==b;){if(null===b.callback)f(m);else if(b.startTime<=a)f(m),b.sortIndex=b.expirationTime,d(l,b);else break;b=e(m)}}function y(a){if(s=!1,x(a),!r)if(null!==e(l))r=!0,z||(z=!0,h());else{var b=e(m);null!==b&&H(y,b.startTime-a)}}var z=!1,A=-1,B=5,C=-1;function D(){return!!t||!(c.unstable_now()-C<B)}function E(){if(t=!1,z){var a=c.unstable_now();C=a;var b=!0;try{a:{r=!1,s&&(s=!1,v(A),A=-1),q=!0;var d=p;try{b:{for(x(a),o=e(l);null!==o&&!(o.expirationTime>a&&D());){var g=o.callback;if("function"==typeof g){o.callback=null,p=o.priorityLevel;var i=g(o.expirationTime<=a);if(a=c.unstable_now(),"function"==typeof i){o.callback=i,x(a),b=!0;break b}o===e(l)&&f(l),x(a)}else f(l);o=e(l)}if(null!==o)b=!0;else{var j=e(m);null!==j&&H(y,j.startTime-a),b=!1}}break a}finally{o=null,p=d,q=!1}}}finally{b?h():z=!1}}}if("function"==typeof w)h=function(){w(E)};else if("u">typeof MessageChannel){var F=new MessageChannel,G=F.port2;F.port1.onmessage=E,h=function(){G.postMessage(null)}}else h=function(){u(E,0)};function H(a,b){A=u(function(){a(c.unstable_now())},b)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(a){a.callback=null},c.unstable_forceFrameRate=function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<a?Math.floor(1e3/a):5},c.unstable_getCurrentPriorityLevel=function(){return p},c.unstable_next=function(a){switch(p){case 1:case 2:case 3:var b=3;break;default:b=p}var c=p;p=b;try{return a()}finally{p=c}},c.unstable_requestPaint=function(){t=!0},c.unstable_runWithPriority=function(a,b){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3}var c=p;p=a;try{return b()}finally{p=c}},c.unstable_scheduleCallback=function(a,b,f){var g=c.unstable_now();switch(f="object"==typeof f&&null!==f&&"number"==typeof(f=f.delay)&&0<f?g+f:g,a){case 1:var i=-1;break;case 2:i=250;break;case 5:i=0x3fffffff;break;case 4:i=1e4;break;default:i=5e3}return i=f+i,a={id:n++,callback:b,priorityLevel:a,startTime:f,expirationTime:i,sortIndex:-1},f>g?(a.sortIndex=f,d(m,a),null===e(l)&&a===e(m)&&(s?(v(A),A=-1):s=!0,H(y,f-g))):(a.sortIndex=i,d(l,a),r||q||(r=!0,z||(z=!0,h()))),a},c.unstable_shouldYield=D,c.unstable_wrapCallback=function(a){var b=p;return function(){var c=p;p=b;try{return a.apply(this,arguments)}finally{p=c}}}},89499,(a,b,c)=>{b.exports=a.r(66936)},55838,(a,b,c)=>{var d=a.r(71645),e="function"==typeof Object.is?Object.is:function(a,b){return a===b&&(0!==a||1/a==1/b)||a!=a&&b!=b},f=d.useState,g=d.useEffect,h=d.useLayoutEffect,i=d.useDebugValue;function j(a){var b=a.getSnapshot;a=a.value;try{var c=b();return!e(a,c)}catch(a){return!0}}var k="u"<typeof window||void 0===window.document||void 0===window.document.createElement?function(a,b){return b()}:function(a,b){var c=b(),d=f({inst:{value:c,getSnapshot:b}}),e=d[0].inst,k=d[1];return h(function(){e.value=c,e.getSnapshot=b,j(e)&&k({inst:e})},[a,c,b]),g(function(){return j(e)&&k({inst:e}),a(function(){j(e)&&k({inst:e})})},[a]),i(c),c};c.useSyncExternalStore=void 0!==d.useSyncExternalStore?d.useSyncExternalStore:k},52822,(a,b,c)=>{var d=a.r(71645),e=a.r(2239),f="function"==typeof Object.is?Object.is:function(a,b){return a===b&&(0!==a||1/a==1/b)||a!=a&&b!=b},g=e.useSyncExternalStore,h=d.useRef,i=d.useEffect,j=d.useMemo,k=d.useDebugValue;c.useSyncExternalStoreWithSelector=function(a,b,c,d,e){var l=h(null);if(null===l.current){var m={hasValue:!1,value:null};l.current=m}else m=l.current;var n=g(a,(l=j(function(){function a(a){if(!i){if(i=!0,g=a,a=d(a),void 0!==e&&m.hasValue){var b=m.value;if(e(b,a))return h=b}return h=a}if(b=h,f(g,a))return b;var c=d(a);return void 0!==e&&e(b,c)?(g=a,b):(g=a,h=c)}var g,h,i=!1,j=void 0===c?null:c;return[function(){return a(b())},null===j?void 0:function(){return a(j())}]},[b,c,d,e]))[0],l[1]);return i(function(){m.hasValue=!0,m.value=n},[n]),k(n),n}},2239,(a,b,c)=>{b.exports=a.r(55838)},30224,(a,b,c)=>{b.exports=a.r(52822)}]);})()