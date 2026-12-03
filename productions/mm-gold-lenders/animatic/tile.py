import sys,os
from PIL import Image,ImageDraw
d=sys.argv[1]; out=sys.argv[2]
fs=sorted(f for f in os.listdir(d) if f.split('.')[-1].lower() in('jpg','jpeg','png','webp'))
W,H=300,200; cols=6; rows=(len(fs)+cols-1)//cols
S=Image.new('RGB',(W*cols,(H+18)*rows),'white'); dr=ImageDraw.Draw(S)
for i,f in enumerate(fs):
  try:
    im=Image.open(os.path.join(d,f)).convert('RGB'); sz=im.size; im.thumbnail((W,H))
    x,y=(i%cols)*W,(i//cols)*(H+18); S.paste(im,(x,y)); dr.text((x+2,y+H+2),f"{f} {sz[0]}x{sz[1]}",fill='black')
  except Exception as e: print(f,e)
S.save(out)
