#!/usr/bin/python3
"""Search Wikimedia Commons for CC0 / public-domain photos only; save 960px review copies + metadata. Usage: alk_media_search.py "query" ..."""
import json, os, re, sys, time, urllib.parse, urllib.request
UA = {"User-Agent": "MMVideo-research/1.0 (educational video research)"}
out = "out/productions/mm-alkem-forensic/media/cand"; os.makedirs(out, exist_ok=True)
def get(u):
    for i in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read()
        except Exception as e: err = e; time.sleep(5 + 5 * i)
    raise err
meta = json.load(open(out + "/cand.json")) if os.path.exists(out + "/cand.json") else {}
for q in sys.argv[1:]:
    u = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=30&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=960&gsrsearch=" + urllib.parse.quote(q))
    try: pages = json.loads(get(u)).get("query", {}).get("pages", {})
    except Exception as e: print(q, "ERR", e); continue
    n = 0
    for p in pages.values():
        ii = (p.get("imageinfo") or [{}])[0]; em = ii.get("extmetadata", {})
        lic = em.get("LicenseShortName", {}).get("value", "")
        if not re.search(r"^(CC0|Public domain|PD)", lic, re.I) and "CC0" not in lic: continue
        if ii.get("mime") not in ("image/jpeg", "image/png") or min(ii.get("width", 0), ii.get("height", 0)) < 900: continue
        k = "c_" + re.sub(r"\W+", "", p["title"][5:])[:28]
        if k in meta: continue
        try: open(f"{out}/{k}.jpg", "wb").write(get(ii["thumburl"])); time.sleep(1.5)
        except Exception as e: print("skip", k, e); continue
        meta[k] = {"q": q, "title": p["title"], "page": ii["descriptionurl"], "file_url": ii["url"], "licence": lic, "w": ii["width"], "h": ii["height"],
                   "credit": re.sub(r"<[^>]+>", "", em.get("Artist", {}).get("value", ""))[:80], "desc": re.sub(r"<[^>]+>", "", em.get("ImageDescription", {}).get("value", ""))[:120]}
        n += 1
    print(q, n, flush=True)
json.dump(meta, open(out + "/cand.json", "w"), indent=1)
for k, v in meta.items(): print(k, "|", v["licence"], "|", v["w"], v["h"], "|", v["desc"][:70])
