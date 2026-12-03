#!/usr/bin/python3
"""Find reusable pictures on Wikimedia Commons (PD, CC0, CC BY only; never BY-SA), save 1600-px candidates + metadata,
and a labelled contact sheet for the director to pick from. Usage: media_search.py <outdir> "query" ["query" ...]"""
import json, os, re, sys, time, urllib.parse, urllib.request
from PIL import Image, ImageDraw, ImageFont
UA = {"User-Agent": "MMVideo-research/1.0 (educational video research)"}
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
OK = re.compile(r"^(public domain|pd|cc0|cc0 1\.0|cc by [\d.]+|cc-by-[\d.]+)$", re.I)
def get(url):
    for i in range(4):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read()
        except Exception as e:
            time.sleep(3 + 4 * i); err = e
    raise err
meta = json.load(open(f"{out}/cand.json")) if os.path.exists(f"{out}/cand.json") else {}
for q in sys.argv[2:]:
    vid = q.startswith("video:"); qq = q[6:] if vid else q
    api = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=20&prop=imageinfo"
           "&iiprop=url|extmetadata|size|mime&iiurlwidth=1600&gsrsearch=" + urllib.parse.quote(qq + (" filetype:video" if vid else " filetype:bitmap")))
    pages = json.loads(get(api)).get("query", {}).get("pages", {})
    n = 0
    for p in sorted(pages.values(), key=lambda p: p.get("index", 99)):
        ii = p["imageinfo"][0]; em = ii.get("extmetadata", {})
        lic = em.get("LicenseShortName", {}).get("value", "").strip()
        if not OK.match(lic) or "sa" in lic.lower().replace("usage", ""): continue
        if (ii.get("width", 0) < 1200 and not vid): continue
        key = re.sub(r"[^A-Za-z0-9]+", "_", p["title"][5:])[:60]
        if key in meta: continue
        thumb = ii.get("thumburl") or ii["url"]
        try:
            data = get(thumb); ext = ".jpg" if not vid else ".jpg"
            open(f"{out}/{key}{ext}", "wb").write(data)
        except Exception as e:
            print("skip", key, e); continue
        artist = re.sub(r"<[^>]+>", "", em.get("Artist", {}).get("value", "")).strip()[:120]
        meta[key] = {"title": p["title"], "query": q, "page": ii.get("descriptionurl"), "file_url": ii["url"], "licence": lic, "artist": artist,
                     "desc": re.sub(r"<[^>]+>", "", em.get("ImageDescription", {}).get("value", ""))[:200], "w": ii.get("width"), "h": ii.get("height"), "mime": ii.get("mime")}
        n += 1
        if n >= 7: break
        time.sleep(0.5)
    print(q, n)
json.dump(meta, open(f"{out}/cand.json", "w"), indent=1)
# contact sheet
keys = [k for k in meta if os.path.exists(f"{out}/{k}.jpg")]
f = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 16)
for s in range(0, len(keys), 24):
    sheet = Image.new("RGB", (6 * 320, 4 * 220), "white"); d = ImageDraw.Draw(sheet)
    for i, k in enumerate(keys[s:s + 24]):
        try: im = Image.open(f"{out}/{k}.jpg").convert("RGB")
        except Exception: continue
        im.thumbnail((316, 190)); x, y = (i % 6) * 320, (i // 6) * 220
        sheet.paste(im, (x + 2, y + 2)); d.text((x + 4, y + 196), f"{s + i}: {k[:34]}", font=f, fill="black")
    sheet.save(f"{out}/sheet_{s // 24}.jpg", quality=80)
print(len(keys), "candidates")
# gas film copy of mm-gold-lenders media_search.py (gsrlimit 20, 7 per query)
