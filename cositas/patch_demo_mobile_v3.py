"""Simplify mobile demo: phone + automations only (hide cramped CRM)."""
from pathlib import Path

path = Path(r"C:\Users\ivanb\Documents\IBS\ibs-web\public\demos\hero-ventana-v6.html")
text = path.read_text(encoding="utf-8")

OLD = """/* Móvil: layout nativo vertical, legible sin scale agresivo */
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

NEW = """/* Móvil: teléfono + automatizaciones (sin CRM apretado) */
@media (max-width:520px){
  #st{
    padding:6px 4px 16px 34px!important;
  }
  #cw{transform:scale(.8);transform-origin:left top;}
  #win{border-radius:10px!important;}
  #tabs{gap:10px!important;overflow:hidden;}
  #win > div:nth-child(2) > div:first-child{
    display:flex!important;
    flex-direction:column!important;
    align-items:center!important;
    height:auto!important;
    gap:12px!important;
  }
  #win > div:nth-child(2) > div:first-child > div:nth-child(2){
    display:none!important;
  }
  #crm{display:none!important;}
  #ph{
    width:min(100%,236px)!important;
    min-height:320px!important;
    flex:none!important;
  }
  #aut{
    width:100%!important;
    height:auto!important;
    min-height:168px!important;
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

if OLD not in text:
    raise SystemExit("OLD mobile block not found")

path.write_text(text.replace(OLD, NEW, 1), encoding="utf-8")
print("ok mobile v3")
