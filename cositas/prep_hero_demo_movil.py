"""Build public/demos/hero-ventana-movil.html from the validated mobile prototype."""
from pathlib import Path

src = Path(r"C:\Users\ivanb\Documents\IBS\ibs-web\cositas\IBS-hero-demo-movil-prototipo.html")
dst = Path(r"C:\Users\ivanb\Documents\IBS\ibs-web\public\demos\hero-ventana-movil.html")

t = src.read_text(encoding="utf-8")

# Embed: no body padding; stage fills iframe; transparent bg
t = t.replace(
    "body{margin:0;background:transparent;padding:16px}",
    "body{margin:0;background:transparent;padding:0;overflow:hidden}",
)
t = t.replace(
    "#st{position:relative;max-width:358px;margin:0 auto;",
    "#st{position:relative;max-width:100%;width:100%;margin:0;",
)
t = t.replace(
    "#sh{position:absolute;left:10px;bottom:0;width:24px;height:5px;border-radius:50%;background:#000;filter:blur(2px);",
    "#sh{position:absolute;left:10px;bottom:0;width:24px;height:5px;border-radius:50%;background:rgba(13,30,58,.4);filter:blur(2px);",
)

# Guide flash (parity with desktop)
if "#win.hero-guide-flash" not in t:
    t = t.replace(
        "@media (prefers-reduced-motion: reduce){#cf,#sh,.wm.nw,.fi.nw,#cw *,.dot{animation:none!important}}",
        "@media (prefers-reduced-motion: reduce){#cf,#sh,.wm.nw,.fi.nw,#cw *,.dot{animation:none!important}}\n"
        "#win.hero-guide-flash{box-shadow:0 0 0 1px rgba(200,170,112,.55),0 0 28px rgba(200,170,112,.35)!important;"
        "transition:box-shadow .25s ease}",
    )

POST = """
window.addEventListener('message',function(ev){
  var d=ev.data||{};
  if(d.type!=='ibs-hero-guided') return;
  try{
    var msg=d.message||'Te lo enseño en 30 segundos';
    goGuided(typeof d.sector==='number'?d.sector:undefined, msg);
    var win=$('win'); if(win){ win.classList.add('hero-guide-flash'); setTimeout(function(){ win.classList.remove('hero-guide-flash'); }, 1200); }
    var cw=$('cw'); if(cw){ cw.classList.remove('poke'); void cw.offsetWidth; cw.classList.add('poke'); setTimeout(function(){ cw.classList.remove('poke'); }, 800); }
  }catch(err){ console.error(err); }
});
"""

needle = "window.addEventListener('resize',()=>{$('thr').innerHTML='';lastTg=null});init(0);render();requestAnimationFrame(tick);T(()=>guided(0),700);"
if "ibs-hero-guided" not in t:
    if needle not in t:
        raise SystemExit("init needle not found")
    t = t.replace(
        needle,
        "window.addEventListener('resize',()=>{$('thr').innerHTML='';lastTg=null});"
        + POST
        + "init(0);render();requestAnimationFrame(tick);T(()=>guided(0),700);",
        1,
    )

dst.write_text(t, encoding="utf-8")
print("wrote", dst, "bytes", dst.stat().st_size)
