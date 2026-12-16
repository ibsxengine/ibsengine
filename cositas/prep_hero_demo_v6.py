from pathlib import Path

src = Path(__file__).with_name("ibs_hero_ventana_guiada_5_sectores_v6.html")
dst = Path(__file__).resolve().parents[1] / "public" / "demos" / "hero-ventana-v6.html"
dst.parent.mkdir(parents=True, exist_ok=True)

t = src.read_text(encoding="utf-8")
t = t.replace(
    "body { padding: 16px; background: var(--surface-1); }",
    "html,body{margin:0;padding:0;background:transparent;overflow:hidden;}#vis-container{max-width:100%;}",
)
t = t.replace(
    "#st{position:relative;overflow:hidden;background:#0d1e3a;border-radius:12px;padding:16px 14px 34px 50px;",
    "#st{position:relative;overflow:visible;background:transparent;border-radius:0;padding:8px 6px 28px 50px;",
)
if "ibs-transparent" not in t:
    t = t.replace(
        "</head>",
        """<style id="ibs-transparent">
html,body,#vis-container,#st{background:transparent!important;background-color:transparent!important;color-scheme:only light!important;}
html,body{background:transparent!important;}
#win{background:#f4f1ea!important;}
#st{padding-left:52px!important;}
</style></head>""",
        1,
    )

css = (
    "#win.hero-guide-flash{box-shadow:0 0 0 1px rgba(200,170,112,.55),"
    "0 0 28px rgba(200,170,112,.35)!important;transition:box-shadow .25s ease}"
)
for marker in ('</style>\n<h2 class="sr-only">', '</style><h2 class="sr-only">'):
    if marker in t:
        t = t.replace(marker, css + marker, 1)
        break
else:
    print("WARN: style marker not found")

hook = """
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

idx = t.rfind("init(0);render();requestAnimationFrame(tick);")
if idx < 0:
    raise SystemExit("init call not found")
t = t[:idx] + hook + t[idx:]
dst.write_text(t, encoding="utf-8")
print("wrote", dst, "bytes", len(t))
