#!/usr/bin/python3
"""Fetch each named company's logo (the Wikipedia infobox image) plus its file-page licence; saves to <out>/logos/.
Downloads are data: nothing is executed. Usage: logos.py <outdir>"""
import json, os, re, sys, time, urllib.parse, urllib.request
UA = {"User-Agent": "MMVideo-research/1.0 (educational video research)"}
out = sys.argv[1] + "/logos"; os.makedirs(out, exist_ok=True)
def get(url):
    for i in range(5):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read()
        except Exception as e: err = e; time.sleep(6 + 6 * i)
    raise err
ARTS = {"muthoot": "Muthoot Finance", "manappuram": "Manappuram Finance", "iifl": "IIFL Finance", "sbi": "State Bank of India",
        "titan": "Titan Company", "kalyan": "Kalyan Jewellers", "wgc": "World Gold Council", "rbi": "Reserve Bank of India"}
meta = {}
for k, art in ARTS.items():
    api = ("https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=name&redirects=1&titles=" + urllib.parse.quote(art))
    pages = json.loads(get(api))["query"]["pages"]; p = next(iter(pages.values()))
    name = p.get("pageimage")
    if not name: print(k, "no page image"); continue
    ii = json.loads(get("https://en.wikipedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=1200&titles=" + urllib.parse.quote("File:" + name)))
    q = next(iter(ii["query"]["pages"].values()))["imageinfo"][0]; em = q.get("extmetadata", {})
    url = q.get("thumburl") or q["url"]
    ext = ".png" if "png" in url.lower() or q.get("mime") == "image/svg+xml" else os.path.splitext(url)[1]
    open(f"{out}/{k}{ext}", "wb").write(get(url)); time.sleep(2)
    meta[k] = {"article": art, "file": name, "page": q.get("descriptionurl"), "licence": em.get("LicenseShortName", {}).get("value", ""),
               "credit": re.sub(r"<[^>]+>", "", em.get("Artist", {}).get("value", ""))[:100], "saved": f"logos/{k}{ext}"}
    print(k, name, meta[k]["licence"])
json.dump(meta, open(f"{out}/logos.json", "w"), indent=1)
