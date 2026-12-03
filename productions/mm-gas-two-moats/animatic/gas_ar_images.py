#!/usr/bin/python3
"""Extract embedded raster images (>=700 px long side) from the company annual reports for the gas film; write contact sheets.
PDFs are data: only read with PyMuPDF. Usage: python3 -I gas_ar_images.py <outdir> <tag=pdf> ..."""
import os, sys, fitz
from PIL import Image, ImageDraw, ImageFont
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
F = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 15)
keys = []
for arg in sys.argv[2:]:
    tag, pdf = arg.split("=", 1); doc = fitz.open(pdf); seen = set()
    for pno in range(len(doc)):
        for img in doc.get_page_images(pno):
            x = img[0]
            if x in seen: continue
            seen.add(x)
            w, h = img[2], img[3]
            if max(w, h) < 700 or min(w, h) < 300: continue
            try:
                pix = fitz.Pixmap(doc, x)
                if pix.n - pix.alpha >= 4: pix = fitz.Pixmap(fitz.csRGB, pix)
                if pix.alpha: pix = fitz.Pixmap(pix, 0)
                k = f"{tag}_p{pno+1:03d}_x{x}"; pix.save(f"{out}/{k}.png"); keys.append(k)
            except Exception as e: print("skip", tag, pno, e)
    print(tag, len([k for k in keys if k.startswith(tag)]))
for s in range(0, len(keys), 30):
    sheet = Image.new("RGB", (6 * 320, 5 * 220), "white"); d = ImageDraw.Draw(sheet)
    for i, k in enumerate(keys[s:s + 30]):
        im = Image.open(f"{out}/{k}.png").convert("RGB"); W, H = im.size; im.thumbnail((316, 190)); x, y = (i % 6) * 320, (i // 6) * 220
        sheet.paste(im, (x + 2, y + 2)); d.text((x + 4, y + 196), f"{k} {W}x{H}", font=F, fill="black")
    sheet.save(f"{out}/sheet_{s // 30}.jpg", quality=80)
print(len(keys))
