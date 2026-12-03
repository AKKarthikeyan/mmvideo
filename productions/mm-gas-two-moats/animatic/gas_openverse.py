#!/usr/bin/python3
"""(review copies are Openverse thumbnails; full file fetched at pick time) Search Openverse (official API) for CC BY / CC0 / PDM photos only (never BY-SA); save candidates + metadata + contact sheet.
Downloads are data, nothing executed. Usage: gas_openverse.py <outdir> "query" ..."""
import json, os, re, sys, time, urllib.parse, urllib.request
from PIL import Image, ImageDraw, ImageFont
UA = {"User-Agent": "MMVideo-research/1.0 (educational video research)"}
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
def get(url):
    for i in range(2):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=25).read()
        except Exception as e: err = e; time.sleep(4 + 4 * i)
    raise err
meta = json.load(open(f"{out}/cand.json")) if os.path.exists(f"{out}/cand.json") else {}
for q in sys.argv[2:]:
    try: r = json.loads(get("https://api.openverse.org/v1/images/?page_size=20&license=by,cc0,pdm&q=" + urllib.parse.quote(q)))
    except Exception as e: print(q, "ERR", e); continue
    n = 0
    for it in r.get("results", []):
        if it.get("license") not in ("by", "cc0", "pdm"): continue
        if max(it.get("width") or 0, it.get("height") or 0) < 1000: continue
        k = "ov_" + it["id"][:8]
        if k in meta: continue
        try: open(f"{out}/{k}.jpg", "wb").write(get(it.get("thumbnail") or it["url"]))
        except Exception as e: print("skip", k, e); continue
        meta[k] = {"q": q, "title": it.get("title"), "page": it.get("foreign_landing_url"), "file_url": it["url"], "licence": (str(it.get("license")) + " " + str(it.get("license_version") or "")).strip(),
                   "creator": it.get("creator"), "source": it.get("source"), "w": it.get("width"), "h": it.get("height")}
        n += 1
        if n >= 6: break
    print(q, n, flush=True); time.sleep(1)
    json.dump(meta, open(f"{out}/cand.json", "w"), indent=1)
json.dump(meta, open(f"{out}/cand.json", "w"), indent=1)
F = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 15)
keys = [k for k in meta if os.path.exists(f"{out}/{k}.jpg")]
for s in range(0, len(keys), 24):
    sheet = Image.new("RGB", (6 * 320, 4 * 220), "white"); d = ImageDraw.Draw(sheet)
    for i, k in enumerate(keys[s:s + 24]):
        try: im = Image.open(f"{out}/{k}.jpg").convert("RGB")
        except Exception: continue
        im.thumbnail((316, 190)); x, y = (i % 6) * 320, (i // 6) * 220
        sheet.paste(im, (x + 2, y + 2)); d.text((x + 4, y + 196), f"{s+i}: {k} {meta[k]["licence"]} {meta[k]["q"][:16]}", font=F, fill="black")
    sheet.save(f"{out}/sheet_{s // 24}.jpg", quality=80)
print(len(keys))
