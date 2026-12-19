"""Build src/facts.json (per-county facts) from public sources downloaded into DIR.
Sources: Census Vintage 2024 county population estimates (co-est2024-alldata.csv),
Census SAIPE 2023 poverty/income (est23all.txt), Wikipedia "List of counties in Kentucky"
(seat, year established, land area), NCES Common Core of Data 2022 via Urban Institute (schools.json)."""
import csv, json, re, sys
from collections import defaultdict
D, OUT = sys.argv[1], sys.argv[2]
f = defaultdict(dict)
with open(f"{D}/co-est2024-alldata.csv", encoding="latin-1") as fh:
    for r in csv.DictReader(fh):
        if r["SUMLEV"] == "050" and r["STATE"] == "21":
            f["21" + r["COUNTY"]]["pop"] = int(r["POPESTIMATE2024"])
for line in open(f"{D}/est23all.txt", encoding="latin-1"):
    t = line.split()
    if t[0] == "21" and t[1] != "0":
        fips = "21%03d" % int(t[1])
        f[fips].update(poverty=float(t[5]), childPoverty=float(t[11]), income=int(t[20]))
w = json.load(open(f"{D}/wiki.json"))["parse"]["wikitext"]
for m in re.finditer(r"\{\{Countyrow\|(.*?)\}\}\s*\n", w):
    row = m.group(1)
    g = lambda k: (re.search(r"\|\s*%s\s*=\s*([^|]*)" % k, "|" + row) or [None, ""])[1].strip()
    num = g("Num"); est = re.search(r"Data2\s*=\s*\{\{dts\|(\d{4})", row)
    if num:
        f["21" + num.zfill(3)].update(seat=re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", g("Seat")),
                                       est=int(est.group(1)) if est else None, area=int(re.sub(r"\D", "", g("Area")) or 0))
schools = json.load(open(f"{D}/schools.json"))["results"]
for s in schools:
    if s.get("school_status") in (1, 3, 4, 5, 8) and str(s.get("county_code", "")).startswith("21"):
        c = f[str(s["county_code"])]
        c["schools"] = c.get("schools", 0) + 1
        c["students"] = c.get("students", 0) + max(s.get("enrollment") or 0, 0)
missing = [k for k, v in f.items() if not {"pop", "poverty", "seat", "schools"} <= v.keys()]
json.dump(dict(sorted(f.items())), open(OUT, "w"), separators=(",", ":"))
print(len(f), "counties; incomplete:", missing)
for k in ("21067", "21151", "21011", "21109"): print(k, f[k])
