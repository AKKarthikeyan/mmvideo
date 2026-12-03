import json, os, sys
from PIL import Image, ImageDraw, ImageFont
out = sys.argv[1]
meta = json.load(open(out + "/cand.json"))
F = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 14)
keys = [k for k in meta if os.path.exists(f"{out}/{k}.jpg")]
for s0 in range(0, len(keys), 24):
    sheet = Image.new("RGB", (6 * 320, 4 * 220), "white"); d = ImageDraw.Draw(sheet)
    for i, k in enumerate(keys[s0:s0 + 24]):
        try: im = Image.open(f"{out}/{k}.jpg").convert("RGB")
        except Exception: continue
        im.thumbnail((316, 190)); x, y = (i % 6) * 320, (i // 6) * 220; sheet.paste(im, (x + 2, y + 2))
        v = meta[k]
        d.text((x + 4, y + 196), f"{s0+i}:{k} {v['licence']} {v['w']}x{v['h']} {v['q'][:14]}", font=F, fill="black")
    sheet.save(f"{out}/sheet_{s0//24}.jpg", quality=80)
for i, k in enumerate(keys):
    v = meta[k]; print(i, k, v["licence"], v["creator"], v["w"], v["h"], v["source"], v["page"], (v["title"] or "")[:50])
