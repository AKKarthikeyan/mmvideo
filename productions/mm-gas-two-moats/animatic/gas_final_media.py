#!/usr/bin/python3
"""Final-build media polish (builder, 26 Nov 2026): a crisp IGL logo rendered from the vector artwork on the Notice page of
IGL's Annual Report 2025-26 (PDF p.2, 900 dpi, unaltered), and clean Lanczos upscales with light unsharp for the small MNGL
logo and the factory photo. Rewrites the three entries in src/voxplus/GasMedia.ts. Run from MMVideo root after gas_prep.py."""
import json, fitz
from PIL import Image, ImageChops, ImageFilter
PUB = "public/voxplus/gastwomoats/m/"; SRC = "out/productions/mm-gas-two-moats/media/"
AR = "productions/mm-gas-two-moats/research/sources/IGL1_02092026185625_Notice_and_Annual_Report_2026.pdf"
pix = fitz.open(AR)[1].get_pixmap(dpi=900, clip=fitz.Rect(120, 20, 480, 121), alpha=False)
im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
b = ImageChops.difference(im, Image.new("RGB", im.size, (255, 255, 255))).convert("L").point(lambda v: 255 if v > 20 else 0).getbbox()
im = im.crop((max(0, b[0] - 40), max(0, b[1] - 40), min(im.width, b[2] + 40), min(im.height, b[3] + 40)))
im.thumbnail((1800, 1800), Image.LANCZOS); im.save(PUB + "lg_igl.png")
sizes = {"lg_igl": {"w": im.width, "h": im.height, "f": "m/lg_igl.png"}}

def up(name, src, ext, long_side):
    im = Image.open(src); im = im.convert("RGBA" if ext == ".png" else "RGB")
    f = long_side / max(im.size)
    # two Lanczos steps are cleaner than one big jump; light unsharp on the colour channels only
    mid = im.resize((round(im.width * f ** 0.5), round(im.height * f ** 0.5)), Image.LANCZOS)
    out = mid.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS)
    if ext == ".png":
        r, g, b_, a = out.split(); rgb = Image.merge("RGB", (r, g, b_)).filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
        out = Image.merge("RGBA", (*rgb.split(), a))
    else:
        out = out.filter(ImageFilter.UnsharpMask(radius=1.6, percent=55, threshold=3))
    out.save(PUB + name + ext, **({} if ext == ".png" else {"quality": 90}))
    sizes[name] = {"w": out.width, "h": out.height, "f": "m/" + name + ext}
up("lg_mngl", "out/productions/mm-gas-two-moats/media/cand/logos/web/mngl.png", ".png", 1600)
up("factory", SRC + "factory.jpg", ".jpg", 1800)
p = "src/voxplus/GasMedia.ts"; t = open(p).read(); head, js = t.split("= ", 1)
M = json.loads(js.rstrip().rstrip(";")); M.update(sizes)
open(p, "w").write(head + "= " + json.dumps(M) + ";\n")
print({k: (v["w"], v["h"]) for k, v in sizes.items()})
