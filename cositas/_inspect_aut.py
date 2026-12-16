from pathlib import Path

t = Path(r"C:\Users\ivanb\Documents\IBS\ibs-web\public\demos\hero-ventana-v6.html").read_text(
    encoding="utf-8"
)
# find how #aut is filled
idx = t.find("id=\"aut\"")
print("aut in html", idx)
# JS that builds aut
for key in ["function drawAut", "const aut", "$('aut')", "getElementById('aut')", "id=\"flow\"", "class=\"nd\""]:
    i = 0
    print("\n==", key)
    while True:
        j = t.find(key, i)
        if j < 0:
            break
        print(t[j : j + 350])
        print("---")
        i = j + len(key)
        if i > j + 2000:
            break
