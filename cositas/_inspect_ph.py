from pathlib import Path
import re

t = Path(r"C:\Users\ivanb\Documents\IBS\ibs-web\public\demos\hero-ventana-v6.html").read_text(
    encoding="utf-8"
)
for m in re.finditer(r"#ph[^{]*\{[^}]+\}|#crm[^{]*\{[^}]+\}|getElementById\(['\"]ph['\"]\)[^;]{0,200}", t):
    s = m.group()
    if len(s) > 400:
        s = s[:400]
    print(s)
    print("---")

# find media query block
idx = t.find("@media (max-width:520px)")
print("MEDIA BLOCK:\n", t[idx : idx + 1200])
