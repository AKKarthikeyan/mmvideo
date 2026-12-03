from PIL import Image, ImageFilter
import json,re
ts=open("src/voxplus/GoldDocs.ts").read(); D=json.loads(re.search(r"GDOCS[^=]*= (\{.*\});", ts, re.S).group(1))
p="public/voxplus/goldlenders/docs/gnpa.png"; im=Image.open(p).convert("RGB")
for key in ["0.12%","0.90%"]:
    for x,y,w,h in D["gnpa"]["rects"][key]:
        b=(int(x)-6,int(y)-4,int(x+w)+6,int(y+h)+4); im.paste(im.crop(b).filter(ImageFilter.GaussianBlur(9)),b)
im.save("public/voxplus/goldlenders/docs/gnpa_blur.png"); print("blurred")
