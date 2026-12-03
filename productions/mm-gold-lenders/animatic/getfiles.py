#!/usr/bin/python3
"""Download named wiki files (rendered PNG/JPG thumbnails) with licence metadata. Data only.
Usage: getfiles.py <outdir> <json list of [key, site, "File:..."]>  — appends to <outdir>/files.json"""
import json, os, re, sys, time, urllib.parse, urllib.request
UA = {"User-Agent": "MMVideo-research/1.0 (educational video research)"}
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
def get(url):
    for i in range(6):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read()
        except Exception as e: err = e; time.sleep(10 + 10 * i)
    raise err
mp = f"{out}/files.json"; meta = json.load(open(mp)) if os.path.exists(mp) else {}
for key, site, title in json.loads(sys.argv[2]):
    if site == "search":   # "search" = first Commons/enwiki file hit for a query
        for s in ("en.wikipedia.org", "commons.wikimedia.org"):
            r = json.loads(get(f"https://{s}/w/api.php?action=query&format=json&list=search&srnamespace=6&srlimit=8&srsearch=" + urllib.parse.quote(title)))
            hits = [x["title"] for x in r["query"]["search"]]; print(key, s, hits[:8]); time.sleep(3)
        continue
    w = 1600
    j = json.loads(get(f"https://{site}/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth={w}&titles=" + urllib.parse.quote(title)))
    p = next(iter(j["query"]["pages"].values()))
    if "imageinfo" not in p: print(key, "missing", title); continue
    q = p["imageinfo"][0]; em = q.get("extmetadata", {})
    url = q.get("thumburl") or q["url"]
    ext = os.path.splitext(urllib.parse.urlparse(url).path)[1].lower() or ".jpg"
    if ext == ".svg": ext = ".png"
    open(f"{out}/{key}{ext}", "wb").write(get(url)); time.sleep(4)
    meta[key] = {"title": title, "site": site, "page": q.get("descriptionurl"), "licence": em.get("LicenseShortName", {}).get("value", "non-free / fair use"),
                 "credit": re.sub(r"<[^>]+>", "", em.get("Artist", {}).get("value", ""))[:100], "desc": re.sub(r"<[^>]+>", "", em.get("ImageDescription", {}).get("value", ""))[:160],
                 "saved": f"{key}{ext}", "w": q.get("thumbwidth") or q.get("width"), "h": q.get("thumbheight") or q.get("height")}
    print(key, title, meta[key]["licence"])
json.dump(meta, open(mp, "w"), indent=1, ensure_ascii=False)
