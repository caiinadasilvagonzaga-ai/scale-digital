window.__fallbackGlobe=function(){
var cv=document.getElementById("globe");if(!cv)return;
var gl=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return;
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,TAU=6.2831853;
var VS="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
var FS=`precision highp float;
uniform vec2 uC,uSh;uniform float uR,uD,uCl,uT;uniform mat3 uRot;uniform vec3 uL;
const vec3 A=vec3(.078,.33,1.);
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){
vec2 fc=gl_FragCoord.xy,p=(fc-uC)/uR;float r=length(p);
if(r>1.07){vec2 q0=(fc+uSh)/(7.*uD),i0=floor(q0);float k0=hash(i0);vec3 g=vec3(0.);if(k0<.1){vec2 o0=vec2(hash(i0+17.3),hash(i0+41.9))*.7+.15;float d0=length(fract(q0)-o0)*7.,m0=pow(hash(i0+7.1),5.);g=vec3(exp(-d0*d0/(.25+.6*m0))*(.15+.85*m0)*(.7+.3*sin(uT*(.6+2.*hash(i0+3.3))+k0*80.)));}gl_FragColor=vec4(g,max(g.r,max(g.g,g.b)));return;}
vec2 s=r>.999?p/r*.999:p;vec3 n=vec3(s,sqrt(max(0.,1.-dot(s,s))));
vec3 q=uRot*n,L=uRot*uL,H=uRot*normalize(uL+vec3(0.,0.,1.));
float el=fbm(q*1.6+3.),land=smoothstep(.5,.54,el),hgt=smoothstep(.54,.75,el),lat=abs(q.y);
vec3 ocean=mix(vec3(.01,.05,.16),vec3(.02,.12,.30),vn(q*6.));
vec3 grass=mix(vec3(.10,.22,.08),vec3(.38,.33,.18),smoothstep(0.,.8,fbm(q*3.+9.)));
vec3 lc=mix(grass,vec3(.35,.30,.25),hgt);
lc=mix(lc,vec3(.9,.93,.97),smoothstep(.78,.92,lat+hgt*.1));
vec3 alb=mix(ocean,lc,land);
float ca=uCl;vec3 qc=vec3(q.x*cos(ca)-q.z*sin(ca),q.y,q.x*sin(ca)+q.z*cos(ca));
float cloud=smoothstep(.52,.78,fbm(qc*2.4+20.));
float ndl=dot(q,L);
vec3 sun=mix(vec3(1.,.45,.22),vec3(1.),smoothstep(0.,.3,ndl));
float dark=1.-smoothstep(-.16,.06,ndl);
vec3 moon=vec3(.008,.012,.024);
vec3 col=alb*sun*smoothstep(-.08,.12,ndl)*max(ndl,0.)+alb*moon*dark;
float nh=max(dot(q,H),0.);
col+=sun*(1.-land)*(pow(nh,240.)*.22+pow(nh,24.)*.025)*smoothstep(0.,.25,ndl);
float ci=land*(1.-hgt)*smoothstep(.66,.82,fbm(q*11.+5.))*(1.-smoothstep(.7,.9,lat));
vec3 lamp=mix(vec3(1.,.46,.13),vec3(1.,.84,.62),ci);
col+=lamp*ci*1.8*dark*(1.-.85*cloud)*(.35+.65*n.z);
float cd=smoothstep(-.12,.25,ndl)*(.2+.8*max(ndl,0.));
col=mix(col,vec3(.92,.94,.97)*(sun*cd+moon*dark),cloud);
float lit=smoothstep(-.35,.5,ndl),rim=1.-n.z;
col=mix(col,A*.35*lit,pow(rim,3.)*.55);
col+=A*(pow(rim,1.6)*.05+pow(rim,6.)*.8)*lit;
col+=vec3(1.,.38,.12)*pow(rim,3.)*exp(-ndl*ndl/.012)*.22;
float ia=clamp((1.-r)*uR+.5,0.,1.),t=max(r-1.,0.)/.07;
float halo=exp(-t*3.5)*(1.-smoothstep(0.,1.,t));
float hl=smoothstep(-.5,.7,dot(vec3(p/max(r,1e-4),0.),uL));
vec3 x=(col*ia+A*halo*hl*.9*(1.-ia))*1.7;
vec3 rgb=pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.),vec3(1./2.2));
vec2 sp=(fc+uSh)/(7.*uD),id=floor(sp);float h0=hash(id);
if(h0<.1){vec2 ps=vec2(hash(id+17.3),hash(id+41.9))*.7+.15;float d=length(fract(sp)-ps)*7.,mag=pow(hash(id+7.1),5.);
float tw=.7+.3*sin(uT*(.6+2.*hash(id+3.3))+h0*80.);
rgb+=vec3(exp(-d*d/(.25+.6*mag))*(.15+.85*mag)*tw)*(1.-ia)*(1.-clamp(halo*1.5,0.,1.));}
gl_FragColor=vec4(rgb,max(ia,max(rgb.r,max(rgb.g,rgb.b))));}`;
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
var al=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
var U={};["uC","uSh","uR","uD","uCl","uT","uRot","uL"].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
function mm(a,b){return a.map(function(r){return[0,1,2].map(function(j){return r[0]*b[0][j]+r[1]*b[1][j]+r[2]*b[2][j]})})}
function rx(a){var c=Math.cos(a),s=Math.sin(a);return[[1,0,0],[0,c,-s],[0,s,c]]}
function ry(a){var c=Math.cos(a),s=Math.sin(a);return[[c,0,s],[0,1,0],[-s,0,c]]}
function rz(a){var c=Math.cos(a),s=Math.sin(a);return[[c,-s,0],[s,c,0],[0,0,1]]}
function tp(m){return m[0].map(function(_,c){return m.map(function(r){return r[c]})})}
function cl(v,a,b){return v<a?a:v>b?b:v}
var yaw=0,pitch=0,vy=0,vp=0,hx=0,hy=0,L=[-.67,-.01,.74],over=false,drag=false,px=0,py=0,lx=0,ly=0,R=1,t=0,cr=0,last=0;
function loc(e){var b=cv.getBoundingClientRect();px=(e.clientX-b.left)*cv.clientWidth/b.width-cv.clientWidth/2;py=(e.clientY-b.top)*cv.clientHeight/b.height-cv.clientHeight/2}
cv.addEventListener("pointermove",function(e){loc(e);over=true;if(drag){var dx=(px-lx)/R,dy=(py-ly)/R;yaw+=dx;pitch=cl(pitch+dy,-1.1,1.1);vy=dx*60;vp=dy*60;lx=px;ly=py}});
cv.addEventListener("pointerleave",function(){if(!drag)over=false});
cv.addEventListener("pointerdown",function(e){loc(e);drag=true;lx=px;ly=py;vy=vp=0;cv.setPointerCapture(e.pointerId);cv.style.cursor="grabbing"});
function up(){drag=false;cv.style.cursor=""}
cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
function frame(now){requestAnimationFrame(frame);
var dt=Math.min(.05,(now-last)/1000||0);last=now;t+=dt;
var d=Math.min(3,Math.max(devicePixelRatio||1,1.5)),cw=cv.clientWidth,ch=cv.clientHeight;if(cw*ch*d*d>9e6)d=Math.sqrt(9e6/(cw*ch));var w=Math.round(cw*d),h=Math.round(ch*d);
if(!w||!h)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
R=Math.min(cv.clientWidth,cv.clientHeight)/2.48;
if(!drag){yaw+=((reduce?0:.2)+(reduce?0:vy))*dt;pitch=cl(pitch+(reduce?0:vp)*dt,-1.1,1.1);vy*=Math.exp(-dt/.9);vp*=Math.exp(-dt/.9);pitch*=Math.exp(-dt/1.6)}
if(!reduce)cr+=dt*.02;
var gx=0,gy=0;if(over&&!reduce&&!drag){gx=Math.tanh(px/(cv.clientWidth/2))*.27;gy=-Math.tanh(py/(cv.clientHeight/2))*.27}
var k=1-Math.exp(-dt/.12);hx+=(gx-hx)*k;hy+=(gy-hy)*k;
var T=[-.67,-.01,.74];if(over){T=[cl(px/R,-2.5,2.5),cl(-py/R,-2.5,2.5),.55]}
var tl=Math.hypot(T[0],T[1],T[2]),k2=1-Math.exp(-dt/.35);
for(var i=0;i<3;i++)L[i]+=(T[i]/tl-L[i])*k2;
var ll=Math.hypot(L[0],L[1],L[2]),view=mm(ry(hx),rx(-hy));
var m=mm(mm(mm(ry(-yaw),rx(-pitch)),rz(-.4091)),tp(view)),o=new Float32Array(9);
for(var c=0;c<3;c++)for(var r=0;r<3;r++)o[c*3+r]=m[r][c];
gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
gl.uniform2f(U.uC,w/2,h/2);gl.uniform1f(U.uR,R*d);gl.uniform1f(U.uD,d);gl.uniformMatrix3fv(U.uRot,false,o);
gl.uniform1f(U.uCl,cr);gl.uniform3f(U.uL,L[0]/ll,L[1]/ll,L[2]/ll);gl.uniform1f(U.uT,reduce?0:t);
gl.uniform2f(U.uSh,hx*R*d*.35,hy*R*d*.35);
gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
requestAnimationFrame(frame);
};

(function(){
var cv=document.getElementById("globe");if(!cv)return;
function fb(){if(window.__fallbackGlobe)window.__fallbackGlobe()}
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,TAU=6.2831853;
var A="https://unpkg.com/three-globe@2.31.0/example/",TW=2048,TH=1024,NW=4096;
function img(src,w,ch){return new Promise(function(ok){var i=new Image();i.crossOrigin="anonymous";
i.onerror=function(){ok(null)};
i.onload=function(){try{var c=document.createElement("canvas");c.width=w;c.height=w/2;var x=c.getContext("2d");
x.imageSmoothingQuality="high";x.drawImage(i,0,0,w,w/2);
if(ch<0){x.getImageData(0,0,1,1);ok(c);return}
var d=x.getImageData(0,0,TW,TH).data,o=new Uint8Array(TW*TH);for(var k=0;k<o.length;k++)o[k]=d[k*4+ch];ok(o)}catch(e){ok(null)}};
i.src=src})}
Promise.all([img(A+"img/earth-blue-marble.jpg",TW,-1),img(A+"img/earth-night.jpg",NW,-1),img(A+"img/earth-water.png",TW,0),img(A+"img/earth-topology.png",TW,0),img(A+"clouds/clouds.png",TW,3)]).then(start);

var VS="attribute vec2 aPos;void main(){gl_Position=vec4(aPos,0.0,1.0);}";
var FS=`
#ifdef GL_OES_standard_derivatives
#extension GL_OES_standard_derivatives : enable
#endif
precision highp float;
uniform vec2 uCenter;uniform float uRadius;uniform float uDpr;uniform mat3 uRot;uniform float uCloudRot;
uniform vec3 uLight;uniform vec3 uAtmo;uniform float uClouds;uniform float uLights;uniform float uStars;
uniform float uTime;uniform vec2 uStarShift;uniform vec4 uHave;
uniform sampler2D uDay;uniform sampler2D uNight;uniform sampler2D uAux;
const float PI=3.14159265;const float TAU=6.28318531;const float GLOW=0.07;const float BUMP=2.2;
const float SHADOW_REACH=0.012;const float EXPOSURE=1.7;
const vec3 MOON=vec3(0.008,0.012,0.024);const float STAR_CELL=7.0;const float STAR_SHARE=0.16;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec2 equi(vec3 q,float shift){
float u1=fract(atan(q.x,q.z)/TAU+0.5+shift);
float u2=fract(u1+0.5)-0.5;
#ifdef GL_OES_standard_derivatives
float u=fwidth(u1)<fwidth(u2)-0.001?u1:u2;
#else
float u=u1;
#endif
return vec2(u,acos(clamp(q.y,-1.0,1.0))/PI);}
void main(){
vec2 frag=gl_FragCoord.xy;
vec2 p=(frag-uCenter)/uRadius;
float r=length(p);
if(r>1.0+GLOW){vec3 g0=vec3(0.0);
if(uStars>0.0){vec2 sp0=(frag+uStarShift)/(STAR_CELL*uDpr);vec2 id0=floor(sp0);float h00=hash(id0);
if(h00<uStars*STAR_SHARE){vec2 ps0=vec2(hash(id0+17.3),hash(id0+41.9))*0.7+0.15;float d0=length(fract(sp0)-ps0)*STAR_CELL;
float m0=pow(hash(id0+7.1),5.0);
g0=vec3(exp(-d0*d0/(0.25+0.6*m0))*(0.15+0.85*m0)*(0.7+0.3*sin(uTime*(0.6+2.0*hash(id0+3.3))+h00*80.0)));}}
gl_FragColor=vec4(g0,max(g0.r,max(g0.g,g0.b)));return;}
vec2 s=r>0.999?p/r*0.999:p;
vec3 n=vec3(s,sqrt(max(0.0,1.0-dot(s,s))));
vec3 q=uRot*n;
vec3 L=uRot*uLight;
vec3 H=uRot*normalize(uLight+vec3(0.0,0.0,1.0));
float cl=max(length(q.xz),1e-4);
vec3 east=vec3(q.z,0.0,-q.x)/cl;
vec3 north=cross(q,east);
vec2 uv=equi(q,0.0);
vec2 uvc=equi(q,-uCloudRot/TAU);
vec3 day=texture2D(uDay,uv).rgb;
vec3 night=texture2D(uNight,uv).rgb;
float nightGlow=texture2D(uNight,uv,3.0).r;
vec4 aux=texture2D(uAux,uv);
float hE=texture2D(uAux,uv+vec2(1.5/2048.0,0.0)).g;
float hN=texture2D(uAux,uv-vec2(0.0,1.5/1024.0)).g;
vec2 toSun=vec2(dot(L,east)/(TAU*cl),-dot(L,north)/PI)*SHADOW_REACH;
float cloud=texture2D(uAux,uvc).b;
float shadow=texture2D(uAux,uvc+toSun).b;
float water=aux.r*uHave.z;
float dry=1.0-water;
vec3 nb=normalize(q-BUMP*uHave.z*dry*((hE-aux.g)*east+(hN-aux.g)*north));
float ndlS=dot(q,L);
float ndl=dot(nb,L);
float mu=n.z;
vec3 sun=mix(vec3(1.0,0.45,0.22),vec3(1.0),smoothstep(0.0,0.3,ndlS));
vec3 alb=mix(vec3(0.010,0.016,0.030),pow(day,vec3(2.2)),uHave.x);
float diff=max(ndl,0.0)*smoothstep(-0.08,0.12,ndlS);
vec3 col=alb*sun*diff;
float nh=max(dot(q,H),0.0);
col+=sun*water*(pow(nh,240.0)*0.22+pow(nh,24.0)*0.025)*smoothstep(0.0,0.25,ndlS);
float cov=clamp(cloud*uClouds,0.0,1.0)*uHave.w;
float shade=clamp(shadow*uClouds,0.0,1.0)*uHave.w;
col*=1.0-0.55*shade;
float dark=1.0-smoothstep(-0.16,0.06,ndlS);
col+=alb*MOON*dark;
float li=clamp((night.r-0.035)/0.40,0.0,1.0);
float lg=clamp((nightGlow-0.035)/0.40,0.0,1.0);
vec3 lamp=mix(vec3(1.0,0.46,0.13),vec3(1.0,0.84,0.62),smoothstep(0.35,0.9,li));
vec3 city=lamp*li*li*2.4+vec3(1.0,0.42,0.12)*lg*0.45;
col+=city*uLights*dark*(1.0-0.85*cov)*(0.35+0.65*mu)*uHave.y;
float cdiff=smoothstep(-0.12,0.25,ndlS)*(0.2+0.8*max(ndlS,0.0));
col=mix(col,vec3(0.92,0.94,0.97)*(sun*cdiff+MOON*dark),cov);
float lit=smoothstep(-0.35,0.5,ndlS);
float rim=1.0-mu;
col=mix(col,uAtmo*0.35*lit,pow(rim,3.0)*0.55);
col+=uAtmo*(pow(rim,1.6)*0.05+pow(rim,6.0)*0.8)*lit;
col+=vec3(1.0,0.38,0.12)*pow(rim,3.0)*exp(-ndlS*ndlS/0.012)*0.22;
float ia=clamp((1.0-r)*uRadius+0.5,0.0,1.0);
float t=max(r-1.0,0.0)/GLOW;
float halo=exp(-t*3.5)*(1.0-smoothstep(0.0,1.0,t));
float hl=smoothstep(-0.5,0.7,dot(vec3(p/max(r,1e-4),0.0),uLight));
vec3 lin=col*ia+uAtmo*halo*hl*0.9*(1.0-ia);
vec3 x=lin*EXPOSURE;
vec3 rgb=pow(clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0),vec3(1.0/2.2));
if(uStars>0.0){vec2 sp=(frag+uStarShift)/(STAR_CELL*uDpr);vec2 id=floor(sp);float h0=hash(id);
if(h0<uStars*STAR_SHARE){vec2 pos=vec2(hash(id+17.3),hash(id+41.9))*0.7+0.15;float d=length(fract(sp)-pos)*STAR_CELL;
float mag=pow(hash(id+7.1),5.0);float tw=0.7+0.3*sin(uTime*(0.6+2.0*hash(id+3.3))+h0*80.0);
float star=exp(-d*d/(0.25+0.6*mag))*(0.15+0.85*mag)*tw;
rgb+=vec3(star)*(1.0-ia)*(1.0-clamp(halo*1.5,0.0,1.0));}}
gl_FragColor=vec4(rgb,max(ia,max(rgb.r,max(rgb.g,rgb.b))));}`;

function mm(a,b){return a.map(function(r){return[0,1,2].map(function(j){return r[0]*b[0][j]+r[1]*b[1][j]+r[2]*b[2][j]})})}
function rx(a){var c=Math.cos(a),s=Math.sin(a);return[[1,0,0],[0,c,-s],[0,s,c]]}
function ry(a){var c=Math.cos(a),s=Math.sin(a);return[[c,0,s],[0,1,0],[-s,0,c]]}
function rz(a){var c=Math.cos(a),s=Math.sin(a);return[[c,-s,0],[s,c,0],[0,0,1]]}
function tp(m){return m[0].map(function(_,c){return m.map(function(r){return r[c]})})}
function ap(m,v){return[0,1,2].map(function(r){return m[r][0]*v[0]+m[r][1]*v[1]+m[r][2]*v[2]})}
function cl(v,a,b){return v<a?a:v>b?b:v}

function start(r){
if(!r[0]){fb();return}
var gl=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false,depth:false});if(!gl){fb();return}
gl.getExtension("OES_standard_derivatives");var an=gl.getExtension("EXT_texture_filter_anisotropic");
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){fb();return}
gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
var al=gl.getAttribLocation(pr,"aPos");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
var U={};["uCenter","uRadius","uDpr","uRot","uCloudRot","uLight","uAtmo","uClouds","uLights","uStars","uTime","uStarShift","uHave","uDay","uNight","uAux"].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
var T=[];
for(var i=0;i<3;i++){var tx=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tx);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);T.push(tx)}
gl.uniform1i(U.uDay,0);gl.uniform1i(U.uNight,1);gl.uniform1i(U.uAux,2);
function up(slot,src){gl.activeTexture(gl.TEXTURE0+slot);gl.bindTexture(gl.TEXTURE_2D,T[slot]);
if(src instanceof Uint8Array)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,TW,TH,0,gl.RGBA,gl.UNSIGNED_BYTE,src);
else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
gl.generateMipmap(gl.TEXTURE_2D)}
up(0,r[0]);if(r[1])up(1,r[1]);
var aux=new Uint8Array(TW*TH*4);
for(var a=0,k=0;a<TW*TH;a++,k+=4){aux[k]=r[2]?r[2][a]:0;aux[k+1]=r[3]?r[3][a]:0;aux[k+2]=r[4]?r[4][a]:0;aux[k+3]=255}
up(2,aux);
var tg=[1,r[1]?1:0,r[2]?1:0,r[4]?1:0],have=[0,0,0,0];

var yaw=0,pitch=0,vY=0,vP=0,dragging=false,dragId=-1,over=false,px=0,py=0,lX=0,lY=0,lT=0,R=1,time=0,cloudRot=0,last=-1;
var hov={x:0,vx:0,y:0,vy:0,l:0,vl:0},L=null;
function loc(e){var b=cv.getBoundingClientRect();px=(e.clientX-b.left)*(b.width?cv.clientWidth/b.width:1);py=(e.clientY-b.top)*(b.height?cv.clientHeight/b.height:1)}
cv.addEventListener("pointermove",function(e){loc(e);over=true;if(!dragging||e.pointerId!==dragId)return;
var now=performance.now(),dts=Math.max(.001,(now-lT)/1000),dY=(px-lX)/R,dP=(py-lY)/R;
yaw+=dY;pitch=cl(pitch+dP,-1.1,1.1);vY+=(dY/dts-vY)*.4;vP+=(dP/dts-vP)*.4;lX=px;lY=py;lT=now});
cv.addEventListener("pointerenter",function(e){loc(e);over=true});
cv.addEventListener("pointerleave",function(){if(!dragging)over=false});
cv.addEventListener("pointerdown",function(e){loc(e);over=true;if(e.pointerType==="mouse"&&e.button!==0)return;
dragging=true;dragId=e.pointerId;lX=px;lY=py;lT=performance.now();vY=vP=0;cv.setPointerCapture(e.pointerId);cv.style.cursor="grabbing"});
function up2(e){if(!dragging||e.pointerId!==dragId)return;dragging=false;if(performance.now()-lT>80){vY=vP=0}cv.style.cursor="";if(e.type==="pointercancel")over=false}
cv.addEventListener("pointerup",up2);cv.addEventListener("pointercancel",up2);

function frame(now){requestAnimationFrame(frame);
var dt=last<0?0:Math.min(.05,(now-last)/1000);last=now;time+=dt;
var d=Math.min(3,Math.max(devicePixelRatio||1,1.5)),cw=cv.clientWidth,ch=cv.clientHeight;
if(!cw||!ch)return;
if(cw*ch*d*d>9e6)d=Math.sqrt(9e6/(cw*ch));
var w=Math.round(cw*d),h=Math.round(ch*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
R=Math.min(cw,ch)/2.48;
var fk=1-Math.exp(-dt/.6);for(var i=0;i<4;i++)have[i]+=(tg[i]-have[i])*fk;
var spd=9.4/5,om=reduce?0:TAU*spd/60;
if(!dragging){var dc=Math.exp(-dt/.9);yaw+=(om+(reduce?0:vY))*dt;pitch=cl(pitch+(reduce?0:vP)*dt,-1.1,1.1);vY*=dc;vP*=dc;pitch*=Math.exp(-dt/1.6)}
cloudRot+=dt*spd*.012*(reduce?0:1);
var cx=cw/2,cy=ch/2,hk=reduce?0:6.8/5;
function soft(v){return Math.tanh(1.4*cl(v,-1.5,1.5))/Math.tanh(1.4)}
var gx=0,gy=0,gl2=0;
if(dragging){gx=hov.x;gy=hov.y;gl2=1}
else if(over&&hk>0){gx=soft((px-cx)/Math.max(1,cx))*.2*hk;gy=-soft((py-cy)/Math.max(1,cy))*.2*hk;gl2=Math.hypot(px-cx,py-cy)<R*1.1?1:0}
var steps=Math.ceil(dt*120);
for(var j=0;j<steps;j++){var hs=dt/steps;
hov.vx+=(60*(gx-hov.x)-11*hov.vx)*hs;hov.x+=hov.vx*hs;
hov.vy+=(60*(gy-hov.y)-11*hov.vy)*hs;hov.y+=hov.vy*hs;
hov.vl+=(60*(gl2-hov.l)-11*hov.vl)*hs;hov.l+=hov.vl*hs}
var view=mm(ry(hov.x),rx(-hov.y));
var m=mm(mm(mm(ry(-yaw),rx(-pitch)),rz(-.40911)),tp(view)),o=new Float32Array(9);
for(var c=0;c<3;c++)for(var q=0;q<3;q++)o[c*3+q]=m[q][c];
var Rd=R*(1+.025*hov.l*Math.min(1,hk));
var ang=181*Math.PI/180,tz0=cl(87/50-1,-.98,1),flat=Math.sqrt(1-tz0*tz0);
var tx=Math.cos(ang)*flat,ty=Math.sin(ang)*flat,tz=tz0;
if(over){var wv=ap(rx(hov.y),ap(ry(-hov.x),[cl((px-cx)/R,-2.5,2.5),cl(-(py-cy)/R,-2.5,2.5),.55]));tx=wv[0];ty=wv[1];tz=wv[2]}
var tl=Math.hypot(tx,ty,tz);
if(!L)L=[tx/tl,ty/tl,tz/tl];else{var lk=1-Math.exp(-dt/.35);L[0]+=(tx/tl-L[0])*lk;L[1]+=(ty/tl-L[1])*lk;L[2]+=(tz/tl-L[2])*lk}
var ll=Math.hypot(L[0],L[1],L[2])||1,Lv=ap(view,[L[0]/ll,L[1]/ll,L[2]/ll]);
gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
gl.uniform2f(U.uCenter,w/2,h/2);gl.uniform1f(U.uRadius,Rd*d);gl.uniform1f(U.uDpr,d);gl.uniformMatrix3fv(U.uRot,false,o);
gl.uniform1f(U.uCloudRot,cloudRot);gl.uniform3f(U.uLight,Lv[0],Lv[1],Lv[2]);gl.uniform3f(U.uAtmo,.076,.334,1);
gl.uniform1f(U.uClouds,1);gl.uniform1f(U.uLights,1);gl.uniform1f(U.uStars,.5);gl.uniform1f(U.uTime,reduce?0:time);
gl.uniform2f(U.uStarShift,hov.x*R*d*.35,hov.y*R*d*.35);gl.uniform4f(U.uHave,have[0],have[1],have[2],have[3]);
gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
requestAnimationFrame(frame)}
})();
