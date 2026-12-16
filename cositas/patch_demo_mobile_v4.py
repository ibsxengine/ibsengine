"""Mobile: 2x2 automation nodes, hide connectors."""
from pathlib import Path

path = Path(r"C:\Users\ivanb\Documents\IBS\ibs-web\public\demos\hero-ventana-v6.html")
text = path.read_text(encoding="utf-8")

OLD = """  #aut{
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

NEW = """  #aut{
    width:100%!important;
    height:auto!important;
    min-height:168px!important;
  }
  #aut .cn{display:none!important;}
  #aut div[style*="align-items:stretch"]{
    display:grid!important;
    grid-template-columns:1fr 1fr!important;
    gap:8px!important;
    align-items:stretch!important;
  }
  #aut .nd{min-width:0!important;}
  #aut .fp{font-size:10px!important;padding:2px 6px!important;}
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
    raise SystemExit("block not found")
path.write_text(text.replace(OLD, NEW, 1), encoding="utf-8")
print("ok v4")
