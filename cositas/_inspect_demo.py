from pathlib import Path

t = Path(r"C:\Users\ivanb\Documents\IBS\ibs-web\public\demos\hero-ventana-v6.html").read_text(
    encoding="utf-8"
)
idx = t.find('id="st"')
print("st idx", idx)
print(t[idx : idx + 3200])
print("\n--- MARKERS ---")
for marker in ["id=\"crm\"", "id=\"ph\"", "id=\"auto\"", "id=\"flow\"", "id=\"guide\"", "class=\"main\"", "id=\"main\""]:
    print(marker, t.find(marker))
