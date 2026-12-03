import sys,json,subprocess,os
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
d=sys.argv[1]; J={}
for f in ("ov.json","ov2.json"): 
  try: J.update(json.load(open(os.path.join(d,f))))
  except Exception: pass
A="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
meta={}
for k in sys.argv[2:]:
  r=J[k]; o=os.path.join(d,k+".jpg"); raw=o+".raw"
  subprocess.run(["/usr/bin/curl","-sL","-m","90","-A",A,"-o",raw,r["url"]])
  try:
    im=Image.open(raw).convert("RGB"); im.thumbnail((2400,2400)); im.save(o,quality=90); os.remove(raw)
    meta[k]=r; print(k,im.size,r["license"],r["creator"],r["title"][:50])
  except Exception as e: print("FAIL",k,e)
json.dump(meta,open(os.path.join(d,"picked.json"),"w"),indent=1)
