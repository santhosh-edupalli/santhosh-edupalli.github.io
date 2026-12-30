function e(e,t=900){let n=Math.round(e>1?t:t*1.25),r=Math.round(n*e),i=document.createElement(`canvas`);i.width=r,i.height=n;let a=i.getContext(`2d`,{willReadFrequently:!0}),o=e<.9?[`NO`,`ON`]:[`NOON`],s=e=>{a.font=`760 ${e}px "Ysabeau Office Variable"`};s(100);let c=Math.max(...o.map(e=>a.measureText(e).width))/100,l=a.measureText(`N`).actualBoundingBoxAscent/100,u=Math.min(e<.9?.84:.9,1),d=e<.9?.25:.5,f=Math.min(r*u/c,n*d/l),p=f*l*1.2,m=f*l+(o.length-1)*p,h=n*(e<.9?.125:.165)+(n*(e<.9?.52:.5)-m)*.5;s(f),a.fillStyle=`#fff`,a.textAlign=`center`,o.forEach((e,t)=>a.fillText(e,r/2,h+f*l+t*p));let g=a.getImageData(0,0,r,n).data,_=new Float32Array(r*n),v=new Float64Array(r*n).fill(1e20),y=new Int32Array(r*n).map((e,t)=>t);for(let e=0;e<r*n;e++)_[e]=g[e*4+3]/255;for(let e=1;e<n-1;e++)for(let t=1;t<r-1;t++){let n=e*r+t,i=_[n];(i>0&&i<1||i===1&&(!_[n-1]||!_[n+1]||!_[n-r]||!_[n+r]))&&(v[n]=0)}{let e=v,t=y,i=Math.max(r,n),a=new Float64Array(i),o=new Int32Array(i),s=new Int32Array(i),c=new Float64Array(i+1),l=(n,r,i)=>{for(let s=0;s<i;s++)a[s]=e[n+s*r],o[s]=t[n+s*r];let l=0;s[0]=0,c[0]=-1e20,c[1]=1e20;for(let e=1,t=0;e<i;e++){do{let n=s[l];t=(a[e]-a[n]+e*e-n*n)/(e-n)/2}while(t<=c[l]&&--l>-1);l++,s[l]=e,c[l]=t,c[l+1]=1e20}for(let l=0,u=0;l<i;l++){for(;c[u+1]<l;)u++;let i=s[u];e[n+l*r]=a[i]+(l-i)*(l-i),t[n+l*r]=o[i]}};for(let e=0;e<r;e++)l(e,r,n);for(let e=0;e<n;e++)l(e*r,1,r)}let b=new Float32Array(r*n);for(let e=0;e<r*n;e++){let t=_[y[e]]-.5,r=Math.sqrt(v[e]);b[e]=(v[e]===0?-t:_[e]>.5?-r-t:r-t)/n}return{data:function(e,t,n){let r=e.slice();for(let i=1;i<n-1;i++)for(let n=1;n<t-1;n++){let a=i*t+n;r[a]=e[a]*.25+(e[a-1]+e[a+1]+e[a-t]+e[a+t])*.125+(e[a-t-1]+e[a-t+1]+e[a+t-1]+e[a+t+1])*.0625}return r}(b,r,n),w:r,h:n,top:h/n,bottom:(h+m)/n}}var t=`#version 300 es
precision highp float;uniform vec2 R;uniform sampler2D D;out vec4 o;
uniform vec3 G;
#define GAP G.x
#define DEEP G.y
#define EAVE G.z
#define PI 3.14159265
float sd(vec2 p){return texture(D,vec2(p.x*R.y/R.x,p.y)).r;}
float hs(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 seen(vec2 q,float z){vec2 c=vec2(.5*R.x/R.y,.66);return q+(c-q)*z/2.6;}
`,n=class{c;g;prep;light;dist;paint;fb;sun={x:.5,y:.5,z:.7};due=0;deep=[.012,.05,.1];top=0;bottom=0;constructor(e){this.c=e;let n=this.g=e.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!n)throw Error(`no WebGL`);this.prep=this.program(t+`
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(.8,.6,-.6,.8)*p*2.04+3.1;a*=.5;}return s;}
float relief(vec2 p){vec2 w=p+.10*vec2(fb(p*2.3),fb(p*2.3+7.));float trowel=fb(vec2(w.x*2.4+w.y*1.1,w.y*5.2-w.x*1.4));return trowel*.024+fb(p*21.)*.0030+ns(p*230.)*.00030+ns(p*520.)*.00012;}
void main(){vec2 p=gl_FragCoord.xy/R.y;p.y=1.-p.y;bool front=sd(seen(p,GAP+DEEP))<0.;
 float k=front?.25:1.,e=1./900.;vec2 q=front?p*1.3+4.:p;vec2 g=vec2(relief(q+vec2(e,0))-relief(q-vec2(e,0)),relief(q+vec2(0,e))-relief(q-vec2(0,e)))/(2.*e)*k;
 float tone=.90+.15*fb(p*vec2(1.7,1.3)+2.)+.05*fb(p*9.);
 vec2 sky=vec2(0);float z0=front?GAP+DEEP:0.;const int N=72;float r0=hs(gl_FragCoord.xy);
 for(int i=0;i<N;i++){float u=(float(i)+.5)/float(N),a=float(i)*2.39996+r0*6.283,s=sqrt(u);vec3 d=vec3(cos(a)*s,sin(a)*s,sqrt(1.-u));float v=1.;
  if(d.y<0.&&p.y+(EAVE-z0)*d.y/d.z<0.)v=0.;
  if(v>0.&&!front)for(int j=0;j<7;j++){float z=GAP+DEEP*(float(j)+hs(gl_FragCoord.xy+float(i)))/7.;if(sd(p+d.xy/d.z*z)<0.){v=.18;break;}}
  sky+=vec2(d.y<0.?1.:0.,d.y<0.?0.:1.)*v;}
 o=vec4(clamp(g*.5+.5,0.,1.),sky/float(N)*2.*tone);}`),this.light=this.program(t+`
uniform sampler2D P;uniform vec3 S;uniform vec3 C;
float shade(vec2 p,float z0){ // walk from the point towards the sun, through the layer where the letters are
 vec2 s=vec2(S.x,-S.y)/S.z;float v=1.;
 float e=p.y+(EAVE-z0)*s.y,pe=.0009+EAVE/S.z*.006;v=smoothstep(-pe,pe,e);if(v<=0.||z0>=GAP+DEEP-1e-4)return v;
 float a=max(GAP,z0),L=GAP+DEEP,l=max(length(s),.05),z=a;
 for(int i=0;i<72;i++){float d=sd(p+s*(z-z0));float r=.0007+(z-z0)/S.z*.0055;v=min(v,smoothstep(-r,r,d));if(v<=.004||z>=L)break;z=min(L,z+max(abs(d)*.85,.0011)/l);}
 return v;}
vec3 curve(vec3 x){x=max(x-.004,0.);return x*(x*2.2+.09)/(x*(x*2.06+.62)+.115);}
void main(){vec2 q=gl_FragCoord.xy/R.y;q.y=1.-q.y;vec4 t=texture(P,gl_FragCoord.xy/R);vec2 g=t.xy*2.-1.;float px=1./R.y;
 float F=GAP+DEEP;vec2 f=seen(q,F);float df=sd(f);
 // the wall
 vec3 n=normalize(vec3(-g.x,-g.y,1.)),s=vec3(S.x,-S.y,S.z);vec3 sky=vec3(.37,.49,.68)*C.y,gr=vec3(.42,.36,.28)*(C.y*.45+C.x*.10);
 vec3 al=vec3(.70,.685,.645);vec3 amb=t.z*sky+t.w*gr;
 vec3 sun=mix(vec3(1.,.55,.26),vec3(1.,.90,.77),smoothstep(.04,.42,S.y))*C.x;
 vec3 c=al*(amb+sun*max(dot(n,s),0.)*shade(q,0.));
 // edges of the letters, seen because the eye is not infinitely far away
 vec2 b=seen(q,GAP);float db=sd(b),along=clamp(df/max(df-db,1e-5),0.,1.),sz=F-DEEP*along;vec2 sp=mix(f,b,along); // the edge is straight between its front and its back
 float cs=smoothstep(px*.5,-px*.5,db);if(cs>0.){vec2 e=vec2(.007,0);vec2 m=normalize(vec2(sd(sp+e)-sd(sp-e),sd(sp+e.yx)-sd(sp-e.yx))+1e-6);float up=-m.y;vec3 sa=sky*(.42+.38*up)+gr*(.45-.40*up);float l=max(dot(vec3(m,0.),s)-.07,0.);vec3 ec=vec3(.76,.745,.70)*(sa+sun*l*(l>0.?shade(sp+m*.007,sz):0.));c=mix(c,ec,cs);}
 float cf=smoothstep(px*.7,-px*.7,df);if(cf>0.){vec3 fc=vec3(.80,.785,.74)*(amb*1.02+sun*max(dot(n,s),0.)*shade(f,F));float rim=smoothstep(-.0022,0.,df);fc*=1.+.10*rim;c=mix(c,fc,cf);}
 c=curve(c*C.z);c=mix(12.92*c,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
 c+=(hs(gl_FragCoord.xy+.5)+hs(gl_FragCoord.xy+9.7)-1.)*.011;o=vec4(c,1);}`),this.dist=n.createTexture(),this.paint=n.createTexture(),this.fb=n.createFramebuffer()}program(e){let t=this.g,n=t.createProgram();for(let[r,i]of[[t.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`],[t.FRAGMENT_SHADER,e]]){let e=t.createShader(r);if(t.shaderSource(e,i),t.compileShader(e),t.attachShader(n,e),!t.getShaderParameter(e,t.COMPILE_STATUS)&&!t.isContextLost())throw Error(t.getShaderInfoLog(e)??`shader`)}return t.linkProgram(n),n}size(){let{c:t,g:n}=this,r=t.clientWidth,i=t.clientHeight;if(!r||!i)return;let a=Math.min(devicePixelRatio,2,Math.sqrt(42e5/(r*i)));t.width=Math.round(r*a),t.height=Math.round(i*a);let o=r/i,s=e(o);this.top=s.top,this.bottom=s.bottom;let c=s.bottom-s.top,l=o<.9?c*.455:c;this.deep=[l*.035,l*.15,o<.9?.012:.02];let u=(e,t)=>{n.bindTexture(n.TEXTURE_2D,e);for(let[e,r]of[[n.TEXTURE_MIN_FILTER,t],[n.TEXTURE_MAG_FILTER,t],[n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE],[n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE]])n.texParameteri(n.TEXTURE_2D,e,r)};u(this.dist,n.LINEAR),n.texImage2D(n.TEXTURE_2D,0,n.R16F,s.w,s.h,0,n.RED,n.FLOAT,s.data),u(this.paint,n.NEAREST),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,t.width,t.height,0,n.RGBA,n.UNSIGNED_BYTE,null),n.bindFramebuffer(n.FRAMEBUFFER,this.fb),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,this.paint,0),this.use(this.prep),n.bindTexture(n.TEXTURE_2D,this.dist),n.drawArrays(n.TRIANGLES,0,3),n.bindFramebuffer(n.FRAMEBUFFER,null),this.draw()}use(e){let{g:t,c:n}=this,r=n=>t.getUniformLocation(e,n);t.useProgram(e),t.viewport(0,0,n.width,n.height),t.uniform2f(r(`R`),n.width,n.height),t.uniform3fv(r(`G`),this.deep),t.uniform1i(r(`D`),0),t.uniform1i(r(`P`),1),t.activeTexture(t.TEXTURE0)}set(e){this.sun=e,this.due||=requestAnimationFrame(()=>{this.due=0,this.draw()})}draw(){let{g:e}=this,t=this.sun;if(e.isContextLost())return;let n=Math.max(t.y,0),r=5.4*Math.min(1,n/.3+.12)**.7*(t.y>0),i=.75+.35*Math.min(1,n/.4),a=Math.max(t.z,.06),o=.5/(i*.5+r*a*.62)**.7;this.use(this.light);let s=t=>e.getUniformLocation(this.light,t),c=Math.hypot(t.x,t.y,a);e.uniform3f(s(`S`),t.x/c,t.y/c,a/c),e.uniform3f(s(`C`),r,i,o),e.bindTexture(e.TEXTURE_2D,this.dist),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.paint),e.drawArrays(e.TRIANGLES,0,3)}stop(){cancelAnimationFrame(this.due),this.g.getExtension(`WEBGL_lose_context`)?.loseContext()}};export{n as Wall};