(function(){
var cv=document.createElement("canvas");cv.setAttribute("aria-hidden","true");
cv.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;z-index:36;pointer-events:none";
document.body.appendChild(cv);
var cx=cv.getContext("2d");if(!cx)return;
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var dpr=1,vw=0,vh=0,dh=0,lx=0,ly=0,phi=0,c0=0,amp=0,cur=0,tgt=0,tdir=1,sdir=1,lastS=scrollY,raf=0,rects=[],st=0;
var PER=1150,TAIL=380,TAU=Math.PI*2,MINA=.1;
function cl(v,a,b){return v<a?a:v>b?b:v}
function X0(y){return vw/2+amp*Math.cos(TAU*(y-ly)/PER+phi)+c0*cl(1-(y-ly)/450,0,1)}
function X(y){return X0(y)}
function dX(y){return (X0(y+1)-X0(y-1))/2}
function anchor(){
var el=document.querySelector(".orb img");
if(el){var r=el.getBoundingClientRect();lx=r.left+r.width/2+scrollX;ly=r.top+r.height/2+scrollY}
else{lx=vw*.75;ly=.5*vh}
amp=Math.min(vw*.32,380);
var ratio=cl((lx-vw/2)/amp,-1,1);phi=Math.acos(ratio);
c0=lx-(vw/2+amp*Math.cos(phi));
}
function target(){
dh=document.documentElement.scrollHeight;
var max=Math.max(1,dh-vh),p=cl(scrollY/max,0,1);
tgt=ly+p*Math.max(0,dh-70-ly);
}
function scan(){
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
if(!/\S/.test(n.nodeValue))return NodeFilter.FILTER_REJECT;
var p=n.parentNode;
if(!p||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.nodeName)||(p.closest&&p.closest("header")))return NodeFilter.FILTER_REJECT;
return NodeFilter.FILTER_ACCEPT}});
var out=[],rg=document.createRange(),n,sx=scrollX,sy=scrollY,i,rs,r;
while((n=w.nextNode())){rg.selectNodeContents(n);rs=rg.getClientRects();
for(i=0;i<rs.length;i++){r=rs[i];if(r.width>2&&r.height>2)out.push([r.left+sx,r.top+sy,r.right+sx,r.bottom+sy])}}
rects=out;
}
function rescan(){clearTimeout(st);st=setTimeout(function(){anchor();scan();target();kick()},120)}
function size(){
dpr=Math.min(2,devicePixelRatio||1);vw=innerWidth;vh=innerHeight;
cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr);
anchor();target();if(!raf)cur=tgt;kick();rescan();
}
function draw(){
cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,vw,vh);
var sy=scrollY,yh=cur,N=70,sg=tdir>=0?1:-1,L=TAIL*Math.abs(tdir),i,t,y,dx,n,w,pts=[];
if(sg>0)L=Math.min(L,Math.max(0,yh-ly));
var aIn=cl((yh-ly)/150,0,1),aOut=cl((dh-70-yh)/360,0,1),G=aIn*aOut;
if(G<=.002)return;
for(i=0;i<=N;i++){
t=i/N;y=yh-sg*L*(1-t);dx=dX(y);n=1/Math.hypot(1,dx);w=12*Math.pow(t,1.35)/2;
pts.push([X(y),y-sy,n*w,-dx*n*w]);
}
var a=pts[0],b=pts[N];
cx.globalAlpha=G;
var g=cx.createLinearGradient(a[0],a[1],b[0],b[1]);
g.addColorStop(0,"rgba(20,168,255,0)");g.addColorStop(.6,"rgba(20,168,255,.85)");g.addColorStop(1,"#0A4BFF");
cx.fillStyle=g;
cx.beginPath();
for(i=0;i<=N;i++)cx.lineTo(pts[i][0]+pts[i][2],pts[i][1]+pts[i][3]);
for(i=N;i>=0;i--)cx.lineTo(pts[i][0]-pts[i][2],pts[i][1]-pts[i][3]);
cx.closePath();cx.fill();
var hdx=dX(yh),ang=Math.atan2(sg,hdx*sg),hx=X(yh),hy=yh-sy;
cx.save();cx.translate(hx,hy);cx.rotate(ang);
var hg=cx.createLinearGradient(-9,-13,20,13);hg.addColorStop(0,"#0A14FF");hg.addColorStop(1,"#14A8FF");
cx.fillStyle=hg;cx.shadowColor="rgba(20,168,255,.7)";cx.shadowBlur=16;
cx.beginPath();cx.moveTo(22,0);cx.lineTo(-9,14);cx.lineTo(-1,0);cx.lineTo(-9,-14);cx.closePath();cx.fill();
cx.restore();
cx.globalAlpha=1;cx.shadowBlur=0;
var x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
for(i=0;i<=N;i+=5){x0=Math.min(x0,pts[i][0]);x1=Math.max(x1,pts[i][0]);y0=Math.min(y0,pts[i][1]);y1=Math.max(y1,pts[i][1])}
x0=Math.min(x0,hx)-40;x1=Math.max(x1,hx)+40;y0=Math.min(y0,hy)-40;y1=Math.max(y1,hy)+40;
cx.globalCompositeOperation="destination-out";
cx.fillStyle="rgba(0,0,0,"+(1-MINA)+")";cx.shadowColor="rgba(0,0,0,.6)";cx.shadowBlur=8;
for(i=0;i<rects.length;i++){
var r=rects[i],rt=r[1]-sy,rb=r[3]-sy;
if(rb<y0||rt>y1||r[2]<x0||r[0]>x1)continue;
cx.beginPath();cx.rect(r[0]-4,rt-3,r[2]-r[0]+8,rb-rt+6);cx.fill();
}
cx.globalCompositeOperation="source-over";cx.shadowBlur=0;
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
addEventListener("load",rescan);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(rescan);
if(window.ResizeObserver)new ResizeObserver(rescan).observe(document.body);
size();
})();
