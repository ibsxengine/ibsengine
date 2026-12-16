from pathlib import Path

p = Path(__file__).resolve().parents[1] / "public" / "demos" / "hero-ventana-v6.html"
t = p.read_text(encoding="utf-8")

override = """
html,body,#vis-container,#st{
  background:transparent!important;
  background-color:transparent!important;
  color-scheme:only light!important;
}
html,body{background:transparent!important;}
#win{background:#f4f1ea!important;}
#st{padding-left:52px!important;}
"""

if "ibs-transparent" not in t:
    t = t.replace("</head>", f'<style id="ibs-transparent">{override}</style></head>', 1)
    print("override added")
else:
    # refresh existing
    import re
    t = re.sub(
        r'<style id="ibs-transparent">[\s\S]*?</style>',
        f'<style id="ibs-transparent">{override}</style>',
        t,
        count=1,
    )
    print("override refreshed")

p.write_text(t, encoding="utf-8")
print("bytes", len(t))
