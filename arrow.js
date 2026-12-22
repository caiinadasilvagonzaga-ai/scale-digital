(function(){
var SETA_SRC="seta.png",BASE_SRC="logo-mark-sem-seta.png";
var MW=526,AW=526,AH=414,TX=525,TY=1,AX=0,TH=-0.9025;
var logo=document.querySelector(".orb img");if(!logo)return;
var spr=new Image(),base=new Image(),ok=0,NF=12,FS=.7,FX=(274+TX)*FS,FY=TY*FS,fr=[],i0;
for(i0=0;i0<NF;i0++){var fi=new Image();fi.src="seta-"+(i0<10?"0":"")+i0+".png";fr.push(fi)}
function ready(){
if(++ok<2)return;
logo.src=BASE_SRC;
(logo.decode?logo.decode():Promise.resolve()).then(start,start);
}
spr.onload=ready;base.onload=ready;
spr.src=SETA_SRC;base.src=BASE_SRC;
function start(){
var cv=document.createElement("canvas");cv.setAttribute("aria-hidden","true");
cv.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;z-index:36;pointer-events:none";
document.body.appendChild(cv);
var cx=cv.getContext("2d");if(!cx)return;
cx.imageSmoothingQuality="high";
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var dpr=1,vw=0,vh=0,dh=0,lx=0,ly=0,kL=1,kT=.4,phi=0,c0=0,amp=0,cur=0,tgt=0,sdir=1,hang=TH,lastS=scrollY,raf=0,rects=[],st=0;
var PER=1150,TAU=Math.PI*2,MINA=.1;
function cl(v,a,b){return v<a?a:v>b?b:v}
function wrap(a){return a-TAU*Math.round(a/TAU)}
function X(y){return vw/2+amp*Math.cos(TAU*(y-ly)/PER+phi)+c0*cl(1-(y-ly)/450,0,1)}
function dX(y){return (X(y+1)-X(y-1))/2}
function psi(){return Math.atan2(sdir,dX(cur)*sdir)}
function anchor(){
var r=logo.getBoundingClientRect();
if(r.width>0){kL=r.width/MW;lx=r.left+scrollX+(AX+TX)*kL;ly=r.top+scrollY+TY*kL}
kT=cl(vw*.14,110,190)/AW;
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
anchor();target();if(!raf){cur=tgt;hang=psi()}kick();rescan();
}
function draw(){
cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,vw,vh);
var sy=scrollY,yh=cur,G=cl((dh-70-yh)/360,0,1);
if(G<=.002)return;
var t=cl((yh-ly)/260,0,1);t=t*t*(3-2*t);
var ang=TH+wrap(hang-TH)*t,k=kL+(kT-kL)*t,hx=X(yh),hy=yh-sy,rot=ang-TH;
cx.globalAlpha=G;
cx.save();cx.translate(hx,hy);cx.rotate(rot);cx.scale(k,k);

var fi=Math.round((NF-1)*cl((yh-ly)/900,0,1)*(.4+.6*cl(Math.abs(tgt-cur)/70,0,1))),im=fr[fi];
if(im&&im.complete&&im.naturalWidth){cx.scale(1/FS,1/FS);cx.drawImage(im,-FX,-FY)}else cx.drawImage(spr,-TX,-TY);
cx.restore();
cx.globalAlpha=1;cx.shadowBlur=0;
var c=Math.cos(rot),s=Math.sin(rot),cs=[[-TX,-TY],[AW-TX,-TY],[AW-TX,AH-TY],[-TX,AH-TY]],x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,i,px,py;
for(i=0;i<4;i++){px=hx+k*(cs[i][0]*c-cs[i][1]*s);py=hy+k*(cs[i][0]*s+cs[i][1]*c);x0=Math.min(x0,px);x1=Math.max(x1,px);y0=Math.min(y0,py);y1=Math.max(y1,py)}
x0-=30;x1+=30;y0-=30;y1+=30+260*k;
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
cur+=(tgt-cur)*(reduce?1:.14);
var d=wrap(psi()-hang);hang+=d*(reduce?1:.2);
draw();
if(Math.abs(tgt-cur)>.4||Math.abs(wrap(psi()-hang))>.01)raf=requestAnimationFrame(frame);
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
}
})();