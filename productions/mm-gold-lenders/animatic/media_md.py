#!/usr/bin/python3
"""Write productions/mm-gold-lenders/MEDIA.md from out/.../media/media.json (run from MMVideo root)."""
import json, collections
P = "out/productions/mm-gold-lenders/media/media.json"
rows = json.load(open(P))
fix = {"bars": ("Stevebidmead", None),
       "rbi_hq": ("DesiBoy101", "https://commons.wikimedia.org/wiki/File:Reserve_Bank_of_India%2C_Mumbai_HQ_in_September_2024.jpg"),
       "chain": ("Unknown author (The Royal Armoury, Sweden)", None)}
for r in rows:
    if r["name"] in fix:
        r["credit"] = fix[r["name"]][0]; r["url"] = fix[r["name"]][1] or r["url"]
json.dump(rows, open(P, "w"), indent=1, ensure_ascii=False)
c = collections.Counter(r["licence"] for r in rows)
L = ["# MEDIA: mm-gold-lenders (animatic v3, 24 Nov 2026)", "",
     "Every photo and clip in the v3 animatic. Rules: PD, CC0 or CC BY only (never BY-SA); no news photos; no logos used as art; "
     "no identifiable private person in a negative context. **All of these need AK's OK before the final film (COMMON §11): listed in STATUS Blocked.**", "",
     "Originals: `out/productions/mm-gold-lenders/media/<name>.*` (all candidates and their metadata: `media/cand/cand.json`, `media/cand2/cand.json`). "
     "Web copies and Vision cut-outs (`cutout.swift` from the vendored kit, run locally on the Mini): `public/voxplus/goldlenders/media/`. "
     "Prepared by `productions/mm-gold-lenders/animatic/gold_media.py` from `picks.json`.", "",
     "Licence count: " + ", ".join(f"{k} {v}" for k, v in sorted(c.items())) + f" (total {len(rows)})", "",
     "| name | file | source | licence | credit | beats | use |", "|---|---|---|---|---|---|---|"]
for r in rows:
    t = r["title"].replace("File:", "")[:60]
    L.append(f"| {r['name']} | {r['file']} | [{t}]({r['url']}) | {r['licence']} | {r['credit']} | {r['beats']} | {r['use']} |")
L += ["",
      "Also on screen, not photos: the India map (Natural Earth 10m admin-0, India point of view, public domain; `src/voxplus/data/gold_india.json`, drawn with d3-geo). "
      "Its red dots are illustration, not branch data, and the source line says so. Document crops (Muthoot, IIFL, SBI) are the companies' own filings, as in v2.", "",
      "Notes for AK: `amma` is a stranger photographed from behind on a Jodhpur street (face not visible), used as Amma's cut-out in neutral scenes only; "
      "if you would rather not use a real person, the fallback is a plain silhouette. `jahangir` is a 17th-century Mughal painting (a prince weighed against gold). "
      "`sbh1955` is an archive photo of the State Bank of Hyderabad hall in 1955 (people small, not identifiable). CC BY items need the credit in the video description."]
open("productions/mm-gold-lenders/MEDIA.md", "w").write("\n".join(L) + "\n")
print(dict(c))
