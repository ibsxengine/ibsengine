"""Patch hero demo: kill residual black stage, responsive mobile layout."""
from pathlib import Path

path = Path(r"C:\Users\ivanb\Documents\IBS\ibs-web\public\demos\hero-ventana-v6.html")
text = path.read_text(encoding="utf-8")

OLD_OVERRIDE = """html,body,#vis-container,#st{
  background:transparent!important;
  background-color:transparent!important;
  color-scheme:only light!important;
}
html,body{background:transparent!important;}
#win{background:#f4f1ea!important;}
#st{padding-left:52px!important;}
</style>"""

NEW_OVERRIDE = """html,body,#vis-container,#st{
  background:transparent!important;
  background-color:transparent!important;
  color-scheme:only light!important;
}
html,body{background:transparent!important;}
#win{background:#f4f1ea!important;}
#st{padding-left:52px!important;}
#sh{background:rgba(13,30,58,.35)!important;}

/* Móvil: layout nativo vertical, legible sin scale agresivo */
@media (max-width:520px){
  #st{
    padding:4px 2px 18px 36px!important;
  }
  #cw{transform:scale(.85);transform-origin:left top;}
  #win{
    border-radius:10px!important;
  }
  /* CRM + teléfono en columna; teléfono protagonista */
  #win > div:nth-child(2) > div:first-child{
    display:grid!important;
    grid-template-columns:1fr!important;
    height:auto!important;
    gap:10px!important;
  }
  #win > div:nth-child(2) > div:first-child > div:nth-child(2){
    display:none!important;
  }
  #crm{
    max-height:210px!important;
    order:2;
  }
  #ph{
    order:1;
    width:min(100%,220px)!important;
    margin:0 auto!important;
    min-height:280px!important;
  }
  #aut{
    height:auto!important;
    min-height:150px!important;
  }
  #win > div:nth-child(3){
    grid-template-columns:1fr!important;
    gap:8px!important;
  }
  #bub{
    margin-left:0!important;
    min-height:40px!important;
  }
}
</style>"""

if OLD_OVERRIDE not in text:
    raise SystemExit("OLD_OVERRIDE block not found — abort")

text = text.replace(OLD_OVERRIDE, NEW_OVERRIDE, 1)

# Also force original #st rule background transparent (already is) and soften #sh in main CSS
text = text.replace(
    "#sh{position:absolute;left:13px;bottom:0;width:38px;height:7px;border-radius:50%;background:#000;filter:blur(2px);animation:shd 3.4s ease-in-out infinite}",
    "#sh{position:absolute;left:13px;bottom:0;width:38px;height:7px;border-radius:50%;background:rgba(13,30,58,.4);filter:blur(2px);animation:shd 3.4s ease-in-out infinite}",
    1,
)

path.write_text(text, encoding="utf-8")
print("patched", path)
print("mobile css ok", "@media (max-width:520px)" in path.read_text(encoding="utf-8"))
