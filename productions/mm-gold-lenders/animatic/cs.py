import sys,json,urllib.request,urllib.parse,time,re
out={}
for q in sys.argv[2:]:
  p={"action":"query","format":"json","generator":"search","gsrsearch":q+" filetype:bitmap","gsrnamespace":"6","gsrlimit":"40","prop":"imageinfo","iiprop":"url|size|extmetadata","iiurlwidth":"1920"}
  u="https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(p)
  try: d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"mm-research/1.0 (educational)"}),timeout=40))
  except Exception as e: print("ERR",q,e); time.sleep(5); continue
  print("##",q)
  for pg in (d.get("query",{}).get("pages",{}) or {}).values():
    ii=pg["imageinfo"][0]; m=ii.get("extmetadata",{})
    lic=m.get("LicenseShortName",{}).get("value","")
    if "SA" in lic or ii["width"]<1500: continue
    if not re.search(r"(CC0|CC BY [0-9]|Public domain|PD)",lic,re.I): continue
    art=re.sub("<[^>]+>","",m.get("Artist",{}).get("value",""))[:40]
    t=pg["title"]; k=re.sub(r"\W","",t[5:])[:24]
    print(k,lic,ii["width"],ii["height"],art,"|",t[5:80])
    out[k]={"title":t,"lic":lic,"artist":art,"url":ii["url"],"thumb":ii.get("thumburl"),"page":ii["descriptionurl"],"w":ii["width"],"h":ii["height"]}
  time.sleep(1.5)
json.dump(out,open(sys.argv[1],"w"),indent=1)
