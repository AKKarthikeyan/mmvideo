import json,urllib.request,urllib.parse,re,sys,os,subprocess,time
from PIL import Image
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
T=["SBI HQ in Mumbai.jpg","State Bank of India Mumbai Main Branch.jpg","State Bank of India, Kothavalasa branch.jpg","Kalyan Jewellers in Thrissur city.jpg","Tanishq jewellers, chaitanyapuri, Dilsukhnagar, Hyderabad.jpg","Bhima Jewellers, Koramangala.jpg","SonaChandisShowroom.jpg","Jewellery shop.jpg","MBS jewellery shop.jpg","Jewelery store (5105277564).jpg","Varanasi 684 - shop display (33805309901).jpg","Golden items.jpg","Golden jewalary.jpg","Jewalary items.jpg","Gold Designs08.jpg","A golden chain.JPG","Black bead golden chain.jpg","A beautiful big chain with locket.JPG","Mangalsutra (Thaali).JPG","Pohar with Lakshmi Pendol.jpg","4 bangles.JPG","Indian Rings.jpg","Josco jewellery, chavakkad,kerala - panoramio.jpg"]
UA={"User-Agent":"MMVideoResearch/1.0 (educational animatic)"}
meta={}
for i in range(0,len(T),10):
    u="https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode({"action":"query","format":"json","titles":"|".join("File:"+t for t in T[i:i+10]),"prop":"imageinfo","iiprop":"url|size|extmetadata","iiurlwidth":"1920"})
    for t in range(6):
        try: d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40)); break
        except Exception as e: print("wait",e); time.sleep(30)
    for p in d["query"]["pages"].values():
        if "imageinfo" not in p: print("MISSING",p["title"]); continue
        ii=p["imageinfo"][0]; m=ii["extmetadata"]; lic=m.get("LicenseShortName",{}).get("value","")
        art=re.sub("<[^>]+>","",m.get("Artist",{}).get("value",""))[:40]
        k=re.sub(r"\W","",p["title"][5:])[:20]
        ok=("SA" not in lic) and re.search(r"CC0|CC BY \d|Public domain|PD",lic,re.I)
        print("OK " if ok else "NO ",k,lic,ii["width"],ii["height"],art)
        if not ok: continue
        f=os.path.join(out,k+".jpg"); tu=ii.get("thumburl") or ii["url"]
        for t in range(4):
            subprocess.run(["/usr/bin/curl","-sL","-m","60","-A",UA["User-Agent"],"-o",f,tu])
            try: Image.open(f).verify(); break
            except Exception: time.sleep(20)
        try: Image.open(f).verify(); meta[k]={"title":p["title"],"lic":lic,"artist":art,"page":ii["descriptionurl"]}
        except Exception: print("  dl fail",k)
        time.sleep(1.5)
json.dump(meta,open(os.path.join(out,"meta.json"),"w"),indent=1)
