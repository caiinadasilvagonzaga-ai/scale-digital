(function(){
var css=".arrow-track{position:fixed;z-index:35;right:4px;top:calc(env(safe-area-inset-top,0px) + 96px);bottom:28px;width:20px;pointer-events:none}"
+".arrow-track::before{content:'';position:absolute;left:50%;top:0;bottom:0;width:2px;margin-left:-1px;border-radius:2px;background:rgba(10,75,255,.22)}"
+".arrow-track .trail{display:block;position:absolute;left:50%;top:0;width:3px;margin-left:-1.5px;height:var(--y,0px);border-radius:3px;background:linear-gradient(180deg,rgba(20,168,255,0),#14A8FF 55%,#0A4BFF)}"
+".arrow-track svg{position:absolute;left:50%;top:0;width:20px;height:24px;margin-left:-10px;transform:translateY(calc(var(--y,0px) - 100%));filter:drop-shadow(0 2px 8px rgba(10,75,255,.55))}"
+"@media (max-width:900px){.arrow-track{width:18px;right:3px;top:calc(env(safe-area-inset-top,0px) + 88px)}.arrow-track svg{width:18px;height:22px;margin-left:-9px}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var tr=document.createElement("div");tr.className="arrow-track";tr.setAttribute("aria-hidden","true");
tr.innerHTML='<i class="trail"></i><svg viewBox="0 0 40 48"><defs><linearGradient id="ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0A14FF"/><stop offset="1" stop-color="#14A8FF"/></linearGradient></defs><path d="M20 47 L37 14 L20 22 L3 14 Z" fill="url(#ag)"/></svg>';
document.body.appendChild(tr);
var ticking=false;
function upd(){ticking=false;var h=tr.clientHeight,max=document.documentElement.scrollHeight-innerHeight,p=max>0?Math.min(1,Math.max(0,scrollY/max)):0;tr.style.setProperty("--y",(p*h)+"px")}
function req(){if(!ticking){ticking=true;requestAnimationFrame(upd)}}
addEventListener("scroll",req,{passive:true});addEventListener("resize",req);addEventListener("load",req);
if(window.ResizeObserver)new ResizeObserver(req).observe(document.body);
upd();
})();
