(function(){
var cv=document.createElement("canvas");cv.setAttribute("aria-hidden","true");
cv.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;z-index:36;pointer-events:none";
document.body.appendChild(cv);
var cx=cv.getContext("2d");if(!cx)return;
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var dpr=1,vw=0,vh=0,dh=0,y0=0,amp=0,cur=0,tgt=0,tdir=1,sdir=1,lastS=scrollY,raf=0;
var PER=1150,TAIL=380,TAU=Math.PI*2;
function X(y){return vw/2+amp*Math.cos(TAU*(y-y0)/PER)}
function dX(y){return -amp*TAU/PER*Math.sin(TAU*(y-y0)/PER)}
function target(){
dh=document.documentElement.scrollHeight;
var max=Math.max(1,dh-vh),p=Math.min(1,Math.max(0,scrollY/max));
tgt=.5*vh+p*Math.max(0,dh-70-.5*vh);
}
function size(){
dpr=Math.min(2,devicePixelRatio||1);vw=innerWidth;vh=innerHeight;
cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr);
amp=Math.min(vw*.32,380);y0=.5*vh;
target();if(!raf)cur=tgt;kick();
}
function draw(){
cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,vw,vh);
var sy=scrollY,yh=cur,N=70,L=TAIL*Math.abs(tdir),sg=tdir>=0?1:-1,i,t,y,dx,n,w,pts=[];
for(i=0;i<=N;i++){
t=i/N;y=yh-sg*L*(1-t);dx=dX(y);n=1/Math.hypot(1,dx);w=12*Math.pow(t,1.35)/2;
pts.push([X(y),y-sy,n*w,-dx*n*w]);
}
var a=pts[0],b=pts[N];
var g=cx.createLinearGradient(a[0],a[1],b[0],b[1]);
g.addColorStop(0,"rgba(20,168,255,0)");g.addColorStop(.6,"rgba(20,168,255,.85)");g.addColorStop(1,"#0A4BFF");
cx.fillStyle=g;cx.shadowColor="rgba(20,168,255,.55)";cx.shadowBlur=14;
cx.beginPath();
for(i=0;i<=N;i++)cx.lineTo(pts[i][0]+pts[i][2],pts[i][1]+pts[i][3]);
for(i=N;i>=0;i--)cx.lineTo(pts[i][0]-pts[i][2],pts[i][1]-pts[i][3]);
cx.closePath();cx.fill();
var hdx=dX(yh),ang=Math.atan2(sg,hdx*sg);
cx.save();cx.translate(X(yh),yh-sy);cx.rotate(ang);
var hg=cx.createLinearGradient(-9,-13,20,13);hg.addColorStop(0,"#0A14FF");hg.addColorStop(1,"#14A8FF");
cx.fillStyle=hg;cx.shadowColor="rgba(20,168,255,.7)";cx.shadowBlur=16;
cx.beginPath();cx.moveTo(22,0);cx.lineTo(-9,14);cx.lineTo(-1,0);cx.lineTo(-9,-14);cx.closePath();cx.fill();
cx.restore();
}
function frame(){
raf=0;
var k=reduce?1:.14;
cur+=(tgt-cur)*k;tdir+=(sdir-tdir)*(reduce?1:.12);
draw();
if(Math.abs(tgt-cur)>.4||Math.abs(sdir-tdir)>.01)raf=requestAnimationFrame(frame);
}
function kick(){if(!raf)raf=requestAnimationFrame(frame)}
function onScroll(){
var s=scrollY,d=s-lastS;
if(Math.abs(d)>1)sdir=d>0?1:-1;
lastS=s;target();kick();
}
addEventListener("scroll",onScroll,{passive:true});
addEventListener("resize",size);
addEventListener("load",function(){target();kick()});
if(window.ResizeObserver)new ResizeObserver(function(){target();kick()}).observe(document.body);
size();
})();
