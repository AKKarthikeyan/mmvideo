import sys,json,subprocess,os,re,time,urllib.parse
from PIL import Image
d=sys.argv[1]; J={}
for f in ("ov.json","ov2.json"): J.update(json.load(open(os.path.join(d,f))))
meta=json.load(open(os.path.join(d,"picked.json")))
UA="MMVideoResearch/1.0 (educational animatic; contact via site) python-curl"
for k in sys.argv[2:]:
  r=J[k]; u=r["url"]; m=re.match(r"https://upload.wikimedia.org/wikipedia/commons/(\w)/(\w\w)/(.+)$",u)
  if m: u=f"https://upload.wikimedia.org/wikipedia/commons/thumb/{m[1]}/{m[2]}/{m[3]}/1920px-{m[3]}"
  o=os.path.join(d,k+".jpg"); raw=o+".raw"
  for t in range(3):
    subprocess.run(["/usr/bin/curl","-sL","-m","90","-A",UA,"-o",raw,u])
    try:
      im=Image.open(raw).convert("RGB"); im.thumbnail((2400,2400)); im.save(o,quality=90); os.remove(raw); meta[k]=r; print(k,im.size,r["license"],r["creator"],r["title"][:50]); break
    except Exception as e: print("retry",k,open(raw,"rb").read(200)[:80]); time.sleep(6)
  time.sleep(2)
json.dump(meta,open(os.path.join(d,"picked.json"),"w"),indent=1)
