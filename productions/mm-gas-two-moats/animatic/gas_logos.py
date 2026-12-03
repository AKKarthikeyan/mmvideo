#!/usr/bin/python3
"""Gas film logos: Wikipedia infobox image + file-page licence, PNG rendered by Wikimedia at 1200 px (SVG keeps transparency).
Adapted from mm-gold-lenders/animatic/logos.py. Usage: gas_logos.py <outdir>"""
import json, os, re, sys, time, urllib.parse, urllib.request
UA = {"User-Agent": "MMVideo-research/1.0 (educational video research)"}
out = sys.argv[1] + "/logos"; os.makedirs(out, exist_ok=True)
def get(url):
    for i in range(5):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read()
        except Exception as e: err = e; time.sleep(6 + 6 * i)
    raise err
ARTS = {"lg_igl": "Indraprastha Gas", "lg_petronet": "Petronet LNG", "lg_gail": "GAIL", "lg_ioc": "Indian Oil Corporation",
        "lg_bpcl": "Bharat Petroleum", "lg_mngl": "Maharashtra Natural Gas", "lg_pngrb": "Petroleum and Natural Gas Regulatory Board", "lg_ongc": "Oil and Natural Gas Corporation"}
meta = {}
for k, art in ARTS.items():
    try:
        pages = json.loads(get("https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=name&redirects=1&titles=" + urllib.parse.quote(art)))["query"]["pages"]
        p = next(iter(pages.values())); name = p.get("pageimage")
        if not name: print(k, "no page image"); continue
        r = json.loads(get("https://en.wikipedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=1200&titles=" + urllib.parse.quote("File:" + name)))
        q = next(iter(r["query"]["pages"].values()))["imageinfo"][0]; em = q.get("extmetadata", {})
        url = q.get("thumburl") or q["url"]
        ext = ".png" if ("png" in url.lower() or q.get("mime") == "image/svg+xml") else os.path.splitext(url)[1]
        open(f"{out}/{k}{ext}", "wb").write(get(url)); time.sleep(2)
        meta[k] = {"article": art, "file": name, "page": q.get("descriptionurl"), "file_url": q["url"], "thumb": url, "mime": q.get("mime"),
                   "licence": em.get("LicenseShortName", {}).get("value", ""), "credit": re.sub(r"<[^>]+>", "", em.get("Artist", {}).get("value", ""))[:100],
                   "usage": re.sub(r"<[^>]+>", "", em.get("UsageTerms", {}).get("value", ""))[:200], "saved": f"logos/{k}{ext}"}
        print(k, name, meta[k]["mime"], "|", meta[k]["licence"], "|", meta[k]["page"])
    except Exception as e: print(k, "ERR", e)
json.dump(meta, open(f"{out}/logos.json", "w"), indent=1)
