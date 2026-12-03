import sys,json,urllib.request,urllib.parse,time
out={}
for q in sys.argv[2:]:
  u="https://api.openverse.org/v1/images/?license=cc0,by,pdm&page_size=14&q="+urllib.parse.quote(q)
  for t in range(3):
    try:
      d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"mm-research/1.0"}),timeout=40));break
    except Exception as e: print("retry",q,e); time.sleep(8); d={"results":[]}
  print("##",q)
  for r in d["results"]:
    if (r.get("width") or 0)<1400: continue
    print(r["id"][:8],r["license"],r["width"],r["height"],r["source"],r["creator"],"|",r["title"][:60])
    out[r["id"][:8]]={k:r.get(k) for k in("url","title","creator","license","license_version","foreign_landing_url","width","height","source")}
  time.sleep(2)
json.dump(out,open(sys.argv[1],"w"),indent=1)
