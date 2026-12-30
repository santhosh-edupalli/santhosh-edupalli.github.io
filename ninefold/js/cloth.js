/* Real-time hanging cloth. Hanging-string simulation on the CPU, woven surface in the shader.
   No libraries. Used full-bleed on the home page and as a close-up on product pages. */

/* id: [cloth colour, second thread colour, kind, stiffness, ink colour] */
(() => {
const FABRICS = {
  denim:  { name: '14 oz denim',      base: '#5f82a8', weft: '#c9d6e2', kind: 0, ink: '#f4f6f7' },
  night:  { name: 'Night denim',      base: '#25272d', weft: '#5a5d66', kind: 0, ink: '#e9e6df' },
  dust:   { name: 'Dust denim',       base: '#6d7470', weft: '#b8b596', kind: 0, ink: '#f3f1e6' },
  moss:   { name: 'Moss rib',         base: '#5c6a3e', weft: '#39431f', kind: 1, ink: '#eef0df' },
  garnet: { name: 'Garnet merino',    base: '#74262c', weft: '#4a1318', kind: 1, ink: '#f6e4dc' },
  cord:   { name: 'Wide cord',        base: '#7a5136', weft: '#442a1a', kind: 2, ink: '#f7e8d3' },
  oat:    { name: 'Oat fleece',       base: '#cdbf9f', weft: '#b1a27f', kind: 3, ink: '#2a251a' },
  sky:    { name: 'Brushed cotton',   base: '#b3c3cb', weft: '#94a7b1', kind: 3, ink: '#1c2a33' },
  marl:   { name: 'Marl fleece',      base: '#a8a9ab', weft: '#74767a', kind: 3, ink: '#17181a' },
  chalk:  { name: 'Heavy jersey',     base: '#dedcd5', weft: '#c5c2b8', kind: 3, ink: '#26262a' },
  wool:   { name: 'Wool flannel',     base: '#4b4c51', weft: '#77787d', kind: 3, ink: '#eceae4' }
};

const VS = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 uv; layout(location=3) in vec2 rest;
uniform mat4 V, L; out vec3 P, N; out vec2 U, R; out vec3 S;
void main(){ P=p; N=n; U=uv; R=rest; vec4 s=L*vec4(p,1.); S=s.xyz*.5+.5; gl_Position=V*vec4(p,1.); }`;

const SVS = `#version 300 es
layout(location=0) in vec3 p; uniform mat4 L; void main(){ gl_Position=L*vec4(p,1.); }`;
const SFS = `#version 300 es
precision mediump float; void main(){}`;

const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 P, N; in vec2 U, R; in vec3 S; out vec4 o;
uniform vec3 A0,A1,B0,B1,IA,IB,eye; uniform float KA,KB,wipe,depth,inkOn,mood; uniform sampler2D ink; uniform sampler2DShadow sh;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
/* returns surface height in w and thread colour mix in x; fades out before it can shimmer */
vec2 weave(float k, vec2 q){
  float fw=max(length(dFdx(q)),length(dFdy(q)));
  if(k<.5){ // twill: diagonal cord with slubs and white weft showing between
    float slub=ns(vec2(q.x*30.,q.y*1.3))*.6+ns(vec2(q.x*9.,q.y*.7))*.4;
    float d=abs(fract(q.x*62.+q.y*62.)-.5)*2.; float v=1.-smoothstep(.22,.62,fw*62.);
    float fl=step(.62,ns(q*vec2(68.,30.)))*v;
    return vec2(mix(.2,smoothstep(.45,1.,d)*.30,v)+(slub-.5)*.42+fl*.16+.06, d*v*.11+slub*.1);
  }
  if(k<1.5){ // rib knit: tall ribs, each a column of v stitches
    float f=q.x*11., r=fract(f)-.5, a=cos(r*6.2832)*.5+.5; float v=1.-smoothstep(.35,1.1,fw*11.);
    float st=fract(q.y*21.+abs(r)*1.6); float w=1.-smoothstep(.3,.9,fw*21.);
    float s=smoothstep(0.,.35,st)*smoothstep(1.,.65,st);
    return vec2((1.-a)*.75*v+(1.-s)*.16*w, a*.62*v+s*.09*w);
  }
  if(k<2.5){ // corduroy: broad wale, dark channel
    float r=abs(fract(q.x*9.)-.5)*2.; float v=1.-smoothstep(.35,1.1,fw*9.);
    float c=smoothstep(.62,1.,r); float nap=ns(q*vec2(60.,22.));
    return vec2(c*.9*v+(nap-.5)*.22,(1.-r*r)*.8*v+nap*.06);
  }
  float a=ns(q*46.),b=ns(q*vec2(17.,21.)),c=ns(q*vec2(120.,95.)); float v=1.-smoothstep(.4,1.4,fw*46.);
  return vec2((a*.4+b*.35+c*.25)*.9*mix(.7,1.,v)+.05, (a+c*.5)*.3*v);
}
float shadow(vec3 n){
  vec3 s=S; s.z-=.0035+.004*(1.-abs(n.z)); if(s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.;
  float a=h(gl_FragCoord.xy)*6.283, t=0.;
  for(int i=0;i<9;i++){ float r=sqrt((float(i)+.5)/9.)*.0075, g=a+float(i)*2.4; t+=texture(sh,vec3(s.xy+vec2(cos(g),sin(g))*r,s.z)); }
  return t/9.;
}
void main(){
  vec3 n=normalize(N), v=normalize(eye-P); if(dot(n,v)<0.) n=-n; vec3 gn=n;
  float edge=wipe*1.3-.15+ (ns(R*vec2(9.,3.))-.5)*.16; bool b=R.x<edge && wipe>0.;
  float k=b?KB:KA; vec3 c0=b?B0:A0, c1=b?B1:A1, ic=b?IB:IA;
  vec2 q=U; vec2 w=weave(k,q);
  /* bump from screen derivatives of the weave height */
  vec3 dx=dFdx(P), dy=dFdy(P); float hx=dFdx(w.y), hy=dFdy(w.y); vec3 r1=cross(dy,n), r2=cross(n,dx); float det=dot(dx,r1);
  vec3 g=sign(det)*(hx*r1+hy*r2); n=normalize(abs(det)*n-g*.009);
  vec3 col=mix(c0,c1,clamp(w.x,0.,1.));
  /* broad wear and dye variation */
  col*=.93+.14*ns(U*vec2(1.7,.9)+3.);
  if(k<.5) col=mix(col,c1,.16*smoothstep(.0,1.,P.z/depth*.5+.5));
  float i=texture(ink,vec2(R.x,1.-R.y)).a*inkOn;
  i*=.93-.22*clamp(w.x,0.,1.)*step(k,2.5); col=mix(col,ic,i);
  vec3 l=normalize(vec3(-.62,.55,.62));
  float nl=dot(n,l), s=shadow(n);
  float ao=mix(.36,1.,smoothstep(-1.05,.75,P.z/depth));
  vec3 lit=vec3(1.,.975,.94)*2.35*max((nl+.08)/1.08,0.)*mix(.12,1.,s);
  lit+=vec3(.50,.56,.64)*.62*ao*(.6+.4*n.y)*(.55+.45*n.z);
  lit+=vec3(.7,.8,1.)*.28*max(dot(n,normalize(vec3(.9,.1,.35))),0.)*ao;
  float fr=pow(1.-max(dot(gn,v),0.),3.); float nap=k>.5?.26:.1;
  vec3 x=col*lit*ao+ mix(col,vec3(1.),.35)*fr*nap*(.3+.7*s)*ao;
  /* stage light: bright through the middle, falling away at head and foot */
  x*=mix(1.,mix(.13,1.,smoothstep(1.0,.52,R.y))*mix(.40,1.,smoothstep(-.02,.20,R.y)),mood);
  x=x*.80; x=mix(x,1.-exp(-x*1.25),.55);
  x=pow(max(x,0.),vec3(1./2.2)); x+=(h(gl_FragCoord.xy+.37)-.5)*.022;
  o=vec4(x,1.);
}`;

const lin = c => [1, 3, 5].map(i => Math.pow(parseInt(c.slice(i, i + 2), 16) / 255, 2.2));
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s } return o };
const look = (e, t) => { const n = v => { const l = Math.hypot(...v); return v.map(x => x / l) }, x = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], d = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; const z = n(e.map((v, i) => v - t[i])), X = n(x([0, 1, 0], z)), Y = x(z, X); return new Float32Array([X[0], Y[0], z[0], 0, X[1], Y[1], z[1], 0, X[2], Y[2], z[2], 0, -d(X, e), -d(Y, e), -d(z, e), 1]) };
const persp = (f, a, n, r) => { const t = 1 / Math.tan(f / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0]) };
const ortho = (w, h, n, f) => new Float32Array([1 / w, 0, 0, 0, 0, 1 / h, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]);

class Cloth {
  /* opts: fabric, folds, print(ctx,w,h) draws alpha artwork, still: no motion */
  constructor(canvas, opts = {}) {
    this.c = canvas; this.o = Object.assign({ fabric: 'denim', folds: 9, still: false, drawn: 0, scale: 1 }, opts);
    const g = this.g = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    if (!g) throw new Error('webgl2 unavailable');
    this.per = 18; this.nx = this.o.folds * this.per + 1; this.ny = 44;
    this.drawn = this.o.drawn; this.a = this.b = this.o.fabric; this.wipe = 0; this.t = 0; this.ptr = null; this.dead = false;
    this.initGL(); this.resize();
    if (!this.o.still) this.tune();
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.dead = true; this.o.onlost?.() });
  }
  prog(v, f) {
    const g = this.g, p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); g.attachShader(p, x) }
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p));
    const u = {}; for (let i = 0, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i < n; i++) { const k = g.getActiveUniform(p, i).name; u[k] = g.getUniformLocation(p, k) } return { p, u };
  }
  initGL() {
    const g = this.g, { nx, ny } = this, n = nx * ny; this.main = this.prog(VS, FS); this.shad = this.prog(SVS, SFS);
    this.pos = new Float32Array(n * 3); this.vel = new Float32Array(n * 2); this.rx = new Float32Array(nx); this.rz = new Float32Array(nx); this.nor = new Float32Array(n * 3); this.uv = new Float32Array(n * 2); this.rest = new Float32Array(n * 2);
    const ix = new Uint32Array((nx - 1) * (ny - 1) * 6); let k = 0;
    for (let j = 0; j < ny - 1; j++)for (let i = 0; i < nx - 1; i++) { const a = j * nx + i; ix.set([a, a + nx, a + 1, a + 1, a + nx, a + nx + 1], k); k += 6 } this.count = k;
    this.vao = g.createVertexArray(); g.bindVertexArray(this.vao); this.buf = {};
    for (const [name, loc, size, dyn] of [['pos', 0, 3, 1], ['nor', 1, 3, 1], ['uv', 2, 2, 0], ['rest', 3, 2, 0]]) { const b = this.buf[name] = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, this[name], dyn ? g.DYNAMIC_DRAW : g.STATIC_DRAW); g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, size, g.FLOAT, false, 0, 0) }
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, ix, g.STATIC_DRAW); g.bindVertexArray(null);
    this.smS = 1024; this.sm = g.createTexture(); g.bindTexture(g.TEXTURE_2D, this.sm); g.texImage2D(g.TEXTURE_2D, 0, g.DEPTH_COMPONENT24, this.smS, this.smS, 0, g.DEPTH_COMPONENT, g.UNSIGNED_INT, null);
    for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE], [g.TEXTURE_COMPARE_FUNC, g.LEQUAL], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b);
    this.fb = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, this.fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, this.sm, 0); g.drawBuffers([g.NONE]); g.readBuffer(g.NONE); g.bindFramebuffer(g.FRAMEBUFFER, null);
    this.ink = g.createTexture(); g.bindTexture(g.TEXTURE_2D, this.ink); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); g.enable(g.DEPTH_TEST);
  }
  /* fold depth that keeps the cloth the same length when it is gathered into width w */
  amp(w) { let lo = 0, hi = this.arc; for (let k = 0; k < 18; k++) { const a = (lo + hi) / 2; this.len(w, a) < this.arc ? lo = a : hi = a } return (lo + hi) / 2 }
  len(w, a) { let s = 0, z = 0; for (let i = 1; i <= 24; i++) { const q = a * Math.sin(i / 24 * 6.2832); s += Math.hypot(w / 24, q - z); z = q } return s }
  resize() {
    const r = this.c.getBoundingClientRect(); if (!r.width) return; const d = Math.min(devicePixelRatio || 1, 1.75) * this.o.scale;
    const W = Math.round(r.width * d), H = Math.round(r.height * d); this.wide = r.width / r.height;
    if (this.c.width === W && this.c.height === H && this.ready) return; this.c.width = W; this.c.height = H;
    const cam = 5.2, f = 2 * Math.atan(1 / cam); this.eye = [0, 0, cam]; this.V = mul(persp(f, this.wide, 1, 20), look(this.eye, [0, 0, 0]));
    this.hw = this.wide * 1.1; this.h = 2.7; this.top = 1.12; const w = 2 * this.hw / this.o.folds;
    this.depth = w * .27; this.arc = 0; this.arc = this.len(w, this.depth); this.segY = this.h / (this.ny - 1);
    const lw = Math.max(this.hw * 1.15, 1.2); this.L = mul(ortho(lw + .9, 2.3, .5, 14), look([-3.1, 2.75, 3.1].map(v => v * 1.3), [0, 0, 0]));
    this.seed(); this.print(); this.ready = true; this.render();
  }
  pin(u, r) { // r: 0 at rail. returns x,z of the pleated rail for the current drawn amount
    const d = this.drawn, W = 2 * this.hw * (1 - d * .86), w = W / this.o.folds; if (this._d !== d) { this._d = d; this._a = this.amp(w) }
    const x = -this.hw + u * W - d * d * (W + .7), ph = u * this.o.folds * 6.2832 + .5; return [x + Math.sin(u * 21) * w * .07 * (1 - d), Math.sin(ph) * this._a * (1 + .16 * Math.sin(u * 17 + 1))];
  }
  seed() {
    const { nx, ny } = this, k0 = this.o.folds * this.arc; for (let j = 0; j < ny; j++)for (let i = 0; i < nx; i++) {
      const u = i / (nx - 1), k = j * nx + i, v = j / (ny - 1), [x, z] = this.pin(u); const s = 1;
      this.pos.set([x + Math.sin(u * 30 + v * 2) * v * .02, this.top - v * this.h, z * s + v * .03 * Math.sin(u * 9 + v * 3)], k * 3); this.uv.set([u * k0 * 2.6, v * this.h * 2.6], k * 2);
      const px = -this.hw + u * 2 * this.hw + Math.sin(u * 21) * (2 * this.hw / this.o.folds) * .07; const cam = this.eye[2] / (this.eye[2] - z);
      this.rest.set([(px * cam / this.wide + 1) / 2, 0], k * 2); this.rest[k * 2 + 1] = 1 - (((this.top - v * this.h) * cam + 1) / 2);
    } this.vel.fill(0); const g = this.g; for (const n of ['uv', 'rest']) { g.bindBuffer(g.ARRAY_BUFFER, this.buf[n]); g.bufferSubData(g.ARRAY_BUFFER, 0, this[n]) }
    if (!this.o.still) for (let i = 0; i < 12; i++) this.step(1 / 60);
  }
  print() {
    const g = this.g; if (!this.o.print) return; const s = Math.min(1, 2048 / Math.max(this.c.width, this.c.height)), c = document.createElement('canvas'); c.width = Math.round(this.c.width * s); c.height = Math.round(this.c.height * s);
    this.o.print(c.getContext('2d'), c.width, c.height); g.bindTexture(g.TEXTURE_2D, this.ink); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, c); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false); g.generateMipmap(g.TEXTURE_2D);
    for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b);
    this.inked = 1;
  }
  setFabric(f) { if (f === this.b && this.wipe) return; if (this.wipe) { this.a = this.b } this.b = f; this.wipe = .001; if (this.o.still) { this.a = f; this.wipe = 0; this.render() } }
  /* x,y in client pixels */
  touch(x, y) {
    const r = this.c.getBoundingClientRect(), X = ((x - r.left) / r.width * 2 - 1) * this.wide, Y = 1 - (y - r.top) / r.height * 2, now = performance.now();
    const p = this.ptr, dt = p ? Math.max(8, now - p.t) : 99; this.ptr = { x: X, y: Y, t: now, vx: p && dt < 90 ? (X - p.x) / dt * 16 : 0, vy: p && dt < 90 ? (Y - p.y) / dt * 16 : 0, on: 1 };
  }
  /* Each column is a string hung from the rail: tension comes from the weight below it, so a
     move at the top travels down as a wave. Height follows from length, so cloth never stretches. */
  step(dt) {
    const { nx, ny, pos: p, vel, segY, h } = this, sub = 2, d = dt / sub, G = 5.2, pt = this.ptr, R2 = .1;
    const gust = (.35 + .65 * Math.max(0, Math.sin(this.t * .37))) * (this.o.wind ?? 1), rx = this.rx, rz = this.rz, keep = Math.exp(-d * 2.3);
    for (let i = 0; i < nx; i++) { const [x, z] = this.pin(i / (nx - 1)); rx[i] = x; rz[i] = z }
    for (let q = 0; q < sub; q++) {
      this.t += d; const t = this.t; if (pt) pt.on *= .94; const on = pt && pt.on > .02;
      for (let i = 0; i < nx; i++) { p[i * 3] = rx[i]; p[i * 3 + 1] = this.top; p[i * 3 + 2] = rz[i] }
      for (let j = 1; j < ny; j++) {
        const v = j / (ny - 1), up = G * (h * (1 - v) + segY * .5) / (segY * segY), dn = j < ny - 1 ? G * (h * (1 - v) - segY * .5) / (segY * segY) : 0, row = j * nx;
        for (let i = 0; i < nx; i++) {
          const k = (row + i) * 3, m = (row + i) * 2, a = k - nx * 3, b = k + nx * 3, x = p[k], y = p[k + 1], z = p[k + 2];
          let ax = up * (p[a] - x), az = up * (p[a + 2] - z); if (dn) { ax += dn * (p[b] - x); az += dn * (p[b + 2] - z) }
          /* neighbours share movement, but keep the shape of the fold they hang from */
          const l = i ? i - 1 : i, r = i < nx - 1 ? i + 1 : i, X = x - rx[i], Z = z - rz[i], kl = (row + l) * 3, kr = (row + r) * 3;
          ax += 420 * (p[kl] - rx[l] + p[kr] - rx[r] - 2 * X); az += 420 * (p[kl + 2] - rz[l] + p[kr + 2] - rz[r] - 2 * Z);
          ax += gust * v * .55 * Math.sin(y * 1.3 + t * .9 + x * .8); az += gust * v * (1.1 * Math.sin(x * 2.1 - t * 1.5 + y * .8) + .6 * Math.sin(x * 4.7 + t * 2.1));
          if (on) { const ex = x - pt.x, ey = y - pt.y, e = Math.exp(-(ex * ex + ey * ey) / R2) * pt.on; az -= e * 11; ax += e * Math.max(-.06, Math.min(.06, pt.vx)) * 300 }
          vel[m] = (vel[m] + ax * d) * keep; vel[m + 1] = (vel[m + 1] + az * d) * keep;
        }
      }
      for (let j = 1; j < ny; j++)for (let i = 0; i < nx; i++) {
        const k = (j * nx + i) * 3, m = (j * nx + i) * 2, a = k - nx * 3; let x = p[k] + vel[m] * d, z = p[k + 2] + vel[m + 1] * d, ex = x - p[a], ez = z - p[a + 2]; const L = Math.hypot(ex, ez), M = segY * .74;
        if (L > M) { ex *= M / L; ez *= M / L; vel[m] *= .9; vel[m + 1] *= .9; x = p[a] + ex; z = p[a + 2] + ez }
        p[k] = x; p[k + 2] = z; p[k + 1] = p[a + 1] - Math.sqrt(segY * segY - ex * ex - ez * ez);
      }
    }
  }
  normals() {
    const { nx, ny, pos: p, nor: n } = this; for (let j = 0; j < ny; j++)for (let i = 0; i < nx; i++) {
      const k = (j * nx + i) * 3, l = i ? k - 3 : k, r = i < nx - 1 ? k + 3 : k, u = j ? k - nx * 3 : k, d = j < ny - 1 ? k + nx * 3 : k;
      const ax = p[r] - p[l], ay = p[r + 1] - p[l + 1], az = p[r + 2] - p[l + 2], bx = p[u] - p[d], by = p[u + 1] - p[d + 1], bz = p[u + 2] - p[d + 2];
      n[k] = ay * bz - az * by; n[k + 1] = az * bx - ax * bz; n[k + 2] = ax * by - ay * bx;
    }
  }
  render() {
    if (this.dead || !this.V) return; const g = this.g; this.normals(); g.bindVertexArray(this.vao);
    for (const k of ['pos', 'nor']) { g.bindBuffer(g.ARRAY_BUFFER, this.buf[k]); g.bufferSubData(g.ARRAY_BUFFER, 0, this[k]) }
    g.bindFramebuffer(g.FRAMEBUFFER, this.fb); g.viewport(0, 0, this.smS, this.smS); g.clear(g.DEPTH_BUFFER_BIT); g.useProgram(this.shad.p); g.uniformMatrix4fv(this.shad.u.L, false, this.L); g.drawElements(g.TRIANGLES, this.count, g.UNSIGNED_INT, 0);
    g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, this.c.width, this.c.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.useProgram(this.main.p); const u = this.main.u, A = FABRICS[this.a], B = FABRICS[this.b];
    g.uniformMatrix4fv(u.V, false, this.V); g.uniformMatrix4fv(u.L, false, this.L); g.uniform3fv(u.eye, this.eye);
    for (const [k, v] of [['A0', A.base], ['A1', A.weft], ['B0', B.base], ['B1', B.weft], ['IA', A.ink], ['IB', B.ink]]) g.uniform3fv(u[k], lin(v));
    g.uniform1f(u.KA, A.kind); g.uniform1f(u.KB, B.kind); g.uniform1f(u.wipe, this.wipe); g.uniform1f(u.mood, this.o.mood ?? 0); g.uniform1f(u.depth, Math.max(this.depth, (this._a || 0) * .8)); g.uniform1f(u.inkOn, this.inked ? 1 : 0);
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.ink); g.uniform1i(u.ink, 0); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, this.sm); g.uniform1i(u.sh, 1); g.activeTexture(g.TEXTURE0);
    g.drawElements(g.TRIANGLES, this.count, g.UNSIGNED_INT, 0);
  }
  /* one displayed frame; fixed 60 Hz physics, never more than four catch-up steps */
  frame(now) {
    const dt = Math.min(.07, (now - (this.last ?? now)) / 1000); this.last = now; if (this.target != null) { const g = this.target - this.drawn; this.drawn = Math.abs(g) < .0008 ? this.target : this.drawn + g * (1 - Math.exp(-dt * 8)) } this.acc = (this.acc || 0) + dt; let s = 0; while (this.acc >= 1 / 60 - .001 && s < 4) { this.step(1 / 60); this.acc -= 1 / 60; s++ } if (s === 4) this.acc = 0;
    if (this.wipe) { this.wipe += dt * 1.15; if (this.wipe >= 1) { this.a = this.b; this.wipe = 0 } }
    this.render();
  }
  /* time real work once, and drop the resolution on devices that need more than 9 ms a frame */
  tune() {
    const g = this.g, px = new Uint8Array(4), go = () => { this.render(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px) }; go();
    for (let k = 0; k < 2; k++) { const t = performance.now(); go(); go(); if ((performance.now() - t) / 2 < 9) break; this.o.scale *= .7; this.rescale(); go() }
  }
  rescale() { const d = Math.min(devicePixelRatio || 1, 1.75) * this.o.scale, r = this.c.getBoundingClientRect(); this.c.width = Math.round(r.width * d); this.c.height = Math.round(r.height * d) }
  /* how far the free hem still trails the rail */
  sway() { const k = (this.nx * this.ny - 1) * 3; return Math.abs(this.pos[k] - this.pin(1)[0]) }
  settle() { this.drawn = this.target ?? this.drawn; this.seed(); this.render() }
  start() { if (this.raf || this.dead) return; this.last = undefined; const f = n => { this.raf = requestAnimationFrame(f); this.frame(n) }; this.raf = requestAnimationFrame(f) }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0 }
}
window.Cloth = Cloth; window.FABRICS = FABRICS;
})();
