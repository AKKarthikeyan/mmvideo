#!/usr/bin/python3
"""mm-gold-lenders animatic: rough key frames (PIL) + macOS `say` scratch voice, assembled with ffmpeg.
Director (role 5), 24 Nov 2026. Not the build: the Vox+ builder follows TREATMENT.md, not these frames.
Usage: /usr/bin/python3 build_animatic.py [style|frames|voice|assemble|all]"""
import json, os, re, subprocess, sys, math, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import fitz

ROOT = "/Volumes/DarwinSSD/MMVideo"
PROD = f"{ROOT}/productions/mm-gold-lenders"
OUT = f"{ROOT}/out/productions/mm-gold-lenders"
W, H = 1920, 1080
SX, SY = 96, 54            # 5% safe area
BOT = int(H * 0.88)        # keep bottom 12% clear
FF = "/opt/homebrew/bin/ffmpeg"
FS = "/System/Library/Fonts/Supplemental/"
def font(name, size, idx=0):
    p = {"serif": FS + "Georgia Bold.ttf", "serifi": FS + "Georgia Italic.ttf", "sans": FS + "Arial Bold.ttf",
         "sansr": "/System/Library/Fonts/Supplemental/Arial.ttf", "mono": FS + "Courier New Bold.ttf",
         "marker": "/System/Library/Fonts/MarkerFelt.ttc", "din": FS + "DIN Condensed Bold.ttf"}[name]
    return ImageFont.truetype(p, size, index=idx)


ARROWS = "→↑↓▼"
def rtext(d, xy, text, f, fill):
    """draw text; arrow glyphs (missing in Georgia) fall back to Arial Bold at the same size"""
    x, y = xy; fa = ImageFont.truetype(FS + "Arial Bold.ttf", f.size)
    for ch in text:
        ff = fa if ch in ARROWS else f
        d.text((x, y + (f.size * 0.1 if ch in ARROWS else 0)), ch, font=ff, fill=fill); x += d.textlength(ch, font=ff)
def rlen(d, text, f):
    fa = ImageFont.truetype(FS + "Arial Bold.ttf", f.size)
    return sum(d.textlength(c, font=fa if c in ARROWS else f) for c in text)

PAPER = (232, 221, 198); INK = (34, 30, 26); NAVY = (28, 44, 78); BRASS = (176, 138, 62); BRASS_L = (222, 186, 104)
HILITE = (255, 236, 64); RED = (178, 44, 36); GREY = (110, 102, 92); GREEN = (70, 120, 80); AMBER = (214, 150, 40)
random.seed(7)

def paper():
    im = Image.new("RGB", (W, H), PAPER)
    n = Image.effect_noise((W // 2, H // 2), 22).resize((W, H)).convert("RGB")
    im = Image.blend(im, n, 0.06)
    # lamp vignette
    v = Image.new("L", (W, H), 0); d = ImageDraw.Draw(v)
    for i in range(40):
        r = 1400 - i * 30
        d.ellipse([W * 0.45 - r, H * 0.4 - r * 0.7, W * 0.45 + r, H * 0.4 + r * 0.7], fill=int(i * 4.5))
    v = v.filter(ImageFilter.GaussianBlur(60))
    dark = Image.new("RGB", (W, H), (120, 100, 78))
    return Image.composite(im, dark, v.point(lambda x: min(255, x + 70)))

def chrome(im, chapter="", music="", scratch=True):
    d = ImageDraw.Draw(im)
    d.text((SX, SY), "Educational research, not investment advice · not SEBI-registered", font=font("sansr", 22), fill=GREY)
    if scratch:
        t = "ANIMATIC · SCRATCH VOICE"
        w = d.textlength(t, font=font("sans", 24))
        d.rectangle([W - SX - w - 24, SY - 6, W - SX, SY + 30], fill=INK)
        d.text((W - SX - w - 12, SY - 2), t, font=font("sans", 24), fill=(255, 255, 255))
    if chapter:
        d.text((SX, SY + 34), chapter, font=font("mono", 24), fill=GREY)
    if music:
        t = "SOUND: " + music
        w = d.textlength(t, font=font("mono", 22))
        d.text((W - SX - w, SY + 40), t, font=font("mono", 22), fill=GREY)

def chip(d, x, y, text, fill=INK, bg=(250, 246, 236), size=24):
    f = font("mono", size); w = d.textlength(text, font=f)
    d.rectangle([x, y, x + w + 20, y + size + 14], fill=bg, outline=fill, width=2)
    d.text((x + 10, y + 6), text, font=f, fill=fill)
    return w + 20

def cutout(im, shape_fn, off=(10, 12)):
    """draw a paper cut-out: shadow, white border, then the art"""
    m = Image.new("L", (W, H), 0); shape_fn(ImageDraw.Draw(m), 255)
    border = m.filter(ImageFilter.MaxFilter(15))
    sh = border.filter(ImageFilter.GaussianBlur(10)).point(lambda x: int(x * 0.45))
    im.paste((60, 45, 30), (off[0], off[1]), sh)
    im.paste((252, 250, 244), (0, 0), border)

def bigword(d, cx, cy, text, size=170, fill=INK, hl=True):
    f = font("serif", size); w = rlen(d, text, f)
    if hl: d.rectangle([cx - w / 2 - 20, cy + size * 0.30, cx + w / 2 + 20, cy + size * 0.95], fill=HILITE)
    rtext(d, (cx - w / 2, cy), text, f, fill)

def wrap(d, text, f, maxw):
    lines, cur = [], ""
    for wd in text.split():
        t = (cur + " " + wd).strip()
        if d.textlength(t, font=f) > maxw and cur: lines.append(cur); cur = wd
        else: cur = t
    if cur: lines.append(cur)
    return lines

def caption(im, text):
    d = ImageDraw.Draw(im); f = font("sansr", 30)
    lines = wrap(d, text, f, W - 2 * SX - 200)[-3:]
    y = BOT - 12 - len(lines) * 40
    d.rectangle([SX, y - 12, W - SX, BOT - 4], fill=(250, 246, 236))
    for i, l in enumerate(lines):
        d.text((SX + 20, y + i * 40), l, font=f, fill=(70, 64, 58))

# ---------- motifs ----------
def amma(im, x, y, s=1.0, look="counter"):
    def shape(d, fill):
        d.ellipse([x - 60 * s, y - 330 * s, x + 60 * s, y - 200 * s], fill=fill)            # head
        d.ellipse([x + 20 * s, y - 350 * s, x + 80 * s, y - 290 * s], fill=fill)             # bun
        d.polygon([(x - 120 * s, y), (x - 90 * s, y - 190 * s), (x + 90 * s, y - 190 * s), (x + 130 * s, y)], fill=fill)
    cutout(im, shape)
    d = ImageDraw.Draw(im)
    d.polygon([(x - 120 * s, y), (x - 90 * s, y - 190 * s), (x + 90 * s, y - 190 * s), (x + 130 * s, y)], fill=(128, 30, 46))
    d.polygon([(x - 90 * s, y - 190 * s), (x + 20 * s, y - 190 * s), (x + 130 * s, y), (x + 60 * s, y)], fill=(26, 110, 104))
    d.line([(x - 90 * s, y - 190 * s), (x + 130 * s, y)], fill=BRASS_L, width=int(8 * s))
    d.ellipse([x - 60 * s, y - 330 * s, x + 60 * s, y - 200 * s], fill=(150, 104, 74))
    d.ellipse([x + 20 * s, y - 350 * s, x + 80 * s, y - 290 * s], fill=(40, 30, 28))
    d.chord([x - 62 * s, y - 334 * s, x + 62 * s, y - 240 * s], 180, 360, fill=(40, 30, 28))
    d.ellipse([x - 8 * s, y - 290 * s, x + 2 * s, y - 280 * s], fill=RED)               # bindi

def chain(d, cx, cy, r=170):
    pts = [(cx + r * math.cos(t) * 1.4, cy + r * 0.45 * math.sin(t)) for t in [i * 2 * math.pi / 46 for i in range(46)]]
    for i, (px, py) in enumerate(pts):
        a = 13
        d.ellipse([px - a, py - a * 0.7, px + a, py + a * 0.7], outline=(120, 88, 30), width=7)
        d.ellipse([px - a + 2, py - a * 0.7 + 1, px + a - 2, py + a * 0.7 - 1], outline=BRASS_L, width=3)
    d.polygon([(cx - 20, cy + r * 0.45), (cx + 20, cy + r * 0.45), (cx, cy + r * 0.45 + 46)], fill=BRASS, outline=(120, 88, 30))

def tag(d, x, y, text, sub="", fill=BRASS, tc=INK):
    d.line([(x - 70, y - 60), (x, y)], fill=GREY, width=3)
    d.polygon([(x, y), (x + 40, y - 30), (x + 300, y - 30), (x + 300, y + 70), (x + 40, y + 70)], fill=fill, outline=(110, 84, 40))
    d.ellipse([x + 22, y + 12, x + 38, y + 28], fill=PAPER)
    rtext(d, (x + 60, y - 20), text, font("serif", 56), tc)
    if sub: d.text((x + 60, y + 42), sub, font=font("mono", 20), fill=tc)

def slip(d, x, y, text="LOAN", rot_note=""):
    d.rectangle([x, y, x + 260, y + 150], fill=(250, 248, 240), outline=GREY, width=2)
    for i in range(4): d.line([(x + 20, y + 70 + i * 18), (x + 240, y + 70 + i * 18)], fill=(200, 194, 182), width=2)
    d.text((x + 20, y + 12), text, font=font("marker", 46), fill=NAVY)

def counter(d):
    d.rectangle([0, 700, W, H], fill=(96, 62, 40)); d.rectangle([0, 700, W, 718], fill=(140, 96, 60))

def stack(d, x, base, h, col=(86, 120, 96)):
    n = int(h / 22)
    for i in range(n):
        y = base - i * 22
        d.rectangle([x, y - 20, x + 220, y], fill=col, outline=(40, 60, 46))
        d.rectangle([x + 95, y - 20, x + 125, y], fill=(230, 226, 210))

def shelf(d, x, y, trays, dim=False, missing=None):
    d.rectangle([x - 20, y - 20, x + 520, y + 330], outline=(80, 66, 52), width=6, fill=(70, 58, 48))
    for i in range(trays):
        r, c = divmod(i, 3)
        tx, ty = x + c * 170, y + r * 105
        if missing is not None and i == missing:
            d.rectangle([tx, ty, tx + 150, ty + 80], outline=(140, 120, 90), width=3); continue
        col = (150, 128, 88) if dim else BRASS
        d.rectangle([tx, ty, tx + 150, ty + 80], fill=col, outline=(110, 84, 40), width=3)
        for k in range(4): d.ellipse([tx + 12 + k * 34, ty + 22, tx + 40 + k * 34, ty + 50], outline=BRASS_L if not dim else (180, 160, 120), width=4)

def gauge(d, cx, cy, frac, label=""):
    r = 300
    for i in range(60):
        a0 = 180 + i * 3; f = i / 60
        col = GREEN if f < 0.6 else AMBER if f < 0.85 else RED
        d.arc([cx - r, cy - r, cx + r, cy + r], a0, a0 + 3.2, fill=col, width=46)
    a = math.radians(180 + 180 * frac)
    d.line([(cx, cy), (cx + (r - 30) * math.cos(a), cy + (r - 30) * math.sin(a))], fill=INK, width=12)
    d.ellipse([cx - 26, cy - 26, cx + 26, cy + 26], fill=INK)
    if label: d.text((cx + r + 50, cy - 160), label, font=font("marker", 40), fill=NAVY)

def stairs(d, lit):
    labels = ["1  GROWTH SLOWS", "2  PROFITS SQUEEZED", "3  LOSSES"]
    for i in range(3):
        x0, y0 = 360 + i * 400, 300 + i * 150
        shade = [(236, 224, 196), (160, 146, 126), (70, 60, 54)][i] if i < lit or lit == 0 else (110, 100, 90)
        if i == lit - 1: shade = (250, 240, 200)
        d.rectangle([x0, y0, x0 + 420, y0 + 150], fill=shade, outline=INK, width=3)
        d.text((x0 + 20, y0 + 50), labels[i], font=font("sans", 34), fill=INK if i < 2 else (230, 220, 210))

def coins(d, x, y, gold=3):
    for i in range(100):
        r, c = divmod(i, 10)
        cx, cy = x + c * 62, y + r * 62
        col = BRASS if i < gold else (196, 196, 190)
        d.ellipse([cx, cy, cx + 50, cy + 50], fill=col, outline=(90, 90, 84), width=2)

def beadjar(d, x, y, red):
    d.rounded_rectangle([x, y, x + 520, y + 420], 40, outline=(120, 140, 150), width=8, fill=(228, 232, 226))
    rnd = random.Random(3)
    for i in range(320):
        bx, by = x + 30 + rnd.random() * 460, y + 60 + rnd.random() * 340
        d.ellipse([bx, by, bx + 16, by + 16], fill=(170, 170, 160))
    for i in range(red):
        bx, by = x + 80 + i * 44, y + 200 + (i % 2) * 40
        d.ellipse([bx, by, bx + 30, by + 30], fill=RED, outline=(90, 20, 20), width=2)

def seesaw(d, tilt):
    cx, cy = W // 2, 640
    d.polygon([(cx - 60, cy + 120), (cx + 60, cy + 120), (cx, cy)], fill=GREY)
    dx, dy = 520, 520 * math.tan(math.radians(tilt))
    d.line([(cx - dx, cy + dy), (cx + dx, cy - dy)], fill=INK, width=16)
    d.text((cx - dx - 40, cy + dy - 120), "GRAMS", font=font("serif", 70), fill=BRASS)
    d.text((cx + dx - 160, cy - dy - 120), "₹", font=font("serif", 90), fill=NAVY)

def moat(d):
    d.ellipse([560, 260, 1360, 760], outline=(60, 110, 150), width=40)
    d.rectangle([840, 400, 1080, 620], fill=(200, 180, 150), outline=INK, width=4)
    d.polygon([(820, 400), (1100, 400), (960, 320)], fill=(150, 60, 50))
    for i, t in enumerate(["TRUST", "REACH", "CHEAP MONEY", "DISCIPLINE"]):
        d.text(([420, 1380, 380, 1400][i], [300, 300, 700, 700][i]), t, font=font("sans", 40), fill=NAVY)

def doc_muthoot(im, x, y, width, show=("43%", "209", "204")):
    """Muthoot PR PDF p.9 Business Highlights, real page; everything defocused except row labels and spoken figures."""
    doc = fitz.open(f"{PROD}/research/sources/muthoot_pr_q2fy27.pdf"); p = doc[8]
    clip = fitz.Rect(40, 528, 572, 664); z = 4
    pix = p.get_pixmap(matrix=fitz.Matrix(z, z), clip=clip)
    pg = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    sharp = pg.copy(); blur = pg.filter(ImageFilter.GaussianBlur(14))
    keep = []
    for term in ["Particulars", "Gold Loan Outstanding (Rs. in Crs)", "Total Weight of Gold Jewellery pledged (in tonnes)"] + list(show):
        for r in p.search_for(term, clip=clip):
            if term in ("209", "204") and r.y0 < 640: continue
            if term == "43%" and not (560 < r.y0 < 575): continue
            keep.append(r)
    out = blur.copy()
    for r in keep:
        b = [int((r.x0 - clip.x0) * z) - 6, int((r.y0 - clip.y0) * z) - 4, int((r.x1 - clip.x0) * z) + 6, int((r.y1 - clip.y0) * z) + 4]
        out.paste(sharp.crop(b), b[:2])
    hl = ImageDraw.Draw(out, "RGBA")
    for r in keep:
        if r.width < 40 or "Gold" in "":
            pass
    for r in keep:
        t = p.get_textbox(r).strip()
        if t in ("43%", "209", "204"):
            b = [int((r.x0 - clip.x0) * z) - 8, int((r.y0 - clip.y0) * z) - 6, int((r.x1 - clip.x0) * z) + 8, int((r.y1 - clip.y0) * z) + 6]
            hl.rectangle(b, fill=(255, 236, 64, 110))
    sc = width / out.width
    out = out.resize((int(out.width * sc), int(out.height * sc)))
    sh = Image.new("L", (out.width + 40, out.height + 40), 0); ImageDraw.Draw(sh).rectangle([20, 20, out.width + 20, out.height + 20], fill=120)
    im.paste((50, 40, 30), (x - 6, y + 4), sh.filter(ImageFilter.GaussianBlur(14)))
    im.paste(out, (x, y))
    return out.size

# ---------- style frames ----------
def style_amma():
    im = paper(); d = ImageDraw.Draw(im)
    counter(d)
    amma(im, 520, 760, 1.25)
    d = ImageDraw.Draw(im)
    chain(d, 1130, 790, 150)
    tag(d, 1430, 560, "−14.5%", "gold, since 19 Oct")
    slip(d, 1380, 820, "LOAN")
    d.text((1395, 980 - 10), "same", font=font("marker", 34), fill=RED)
    chrome(im, "01 · THE SAME CHAIN", "counter ambience · music low")
    chip(d, SX, 860, "ILLUSTRATION")
    chip(d, SX + 220, 860, "Gold price: IBJA, gold 999, per 10 g, 19 Oct → 23 Nov 2026", size=20)
    return im

def frame_stack_shelf(rewound=False, label=True):
    im = paper(); d = ImageDraw.Draw(im)
    stack(d, 300, 820, 520)
    d.text((300, 840), "LOANS", font=font("sans", 40), fill=INK)
    shelf(d, 1080, 330, 9, dim=rewound, missing=8)
    d.text((1080, 690), "GOLD PLEDGED", font=font("sans", 40), fill=INK)
    if not rewound:
        tag(d, 640, 250, "PRICE ↑", "", fill=BRASS)
    else:
        tag(d, 640, 520, "PRICE ↓", "", fill=(170, 150, 120))
        for i in range(6):
            d.line([(700 + i * 40, 300), (700 + i * 40, 480)], fill=(255, 255, 255), width=3)
        d.polygon([(1700, 170), (1640, 210), (1700, 250)], fill=INK); d.polygon([(1770, 170), (1710, 210), (1770, 250)], fill=INK)
    return im

def style_rewind():
    im = frame_stack_shelf(rewound=True); d = ImageDraw.Draw(im)
    # ghost of the pre-rewind stack top line: the stack has NOT moved
    d.line([(280, 296), (540, 296)], fill=RED, width=4)
    d.text((560, 280), "loans: same height", font=font("marker", 34), fill=RED)
    f = font("serif", 64); t = "What the gold price gave, it can take back."
    w = d.textlength(t, font=f); d.rectangle([W / 2 - w / 2 - 30, 790, W / 2 + w / 2 + 30, 880], fill=(250, 246, 236))
    d.text((W / 2 - w / 2, 800), t, font=f, fill=INK)
    chrome(im, "07 · SIGNATURE SHOT: THE REWIND", "music PEAK → silence")
    chip(d, SX, 900, "ILLUSTRATION · no figures")
    return im

def style_doc():
    im = paper(); d = ImageDraw.Draw(im)
    sz = doc_muthoot(im, 160, 200, 1600)
    d = ImageDraw.Draw(im)
    chip(d, 160, 140, "MUTHOOT SAYS · standalone · half-year to 30 Sep 2026 · press release p.8", size=24)
    shelf(d, 1300, 200 + sz[1] + 40, 3, missing=2) if False else None
    bigword(d, 1380, 200 + sz[1] + 110, "209 t → 204 t", size=96)
    d.text((160, 200 + sz[1] + 50), "Two rows from one table. Every other figure on the page is out of focus.", font=font("serifi", 34), fill=GREY)
    chrome(im, "03 · THE NUMBER THAT STOPPED ME", "music drop-out")
    chip(d, SX, 900, "Source: Muthoot Finance Q2 FY27 press release, NSE 31 Oct 2026 (PDF p.9)", size=22)
    return im

# ---------- per-beat key frames ----------
CH = {"01": "01 · THE SAME CHAIN", "02": "02 · HOW A GOLD LOAN WORKS", "03": "03 · THE NUMBER THAT STOPPED ME",
      "04": "04 · THE SUM BEHIND THE BOOM", "05": "05 · NOW RUN IT BACKWARDS", "06": "06 · AMMA GETS A LETTER",
      "07": "07 · THE THREE STAGES", "08": "08 · WHAT ABOUT BANKS?", "09": "09 · THE TWIST: JEWELLERS", "10": "10 · GOLD IS NOT THE MOAT"}
def music(k, ch):
    m = {"c01a": "counter ambience", "c01b": "counter ambience", "c01c": "ambience · ding", "c01d": "ambience",
         "c03c": "music DROP-OUT", "c03e": "SILENCE 1", "c06d": "music drop-out", "c07j": "music RISING", "c07k": "PEAK → SILENCE 2",
         "c10e": "music out"}
    return m.get(k, {"01": "music low", "02": "music low", "03": "music low", "04": "music low, brighter", "05": "music thinned",
                     "06": "street ambience", "07": "strings rising slowly", "08": "bank murmur · low", "09": "shop ambience · light",
                     "10": "low"}[ch])

NUM = {  # beat: (big text, source chip)   only figures spoken in that beat
    "c01c": ("−14.5%", "IBJA · gold 999 · 19 Oct → 23 Nov 2026"),
    "c01e": ("≈ ×2", "MANAPPURAM SAYS · IIFL SAYS · SBI SAYS"),
    "c03b": ("+43%", "MUTHOOT SAYS · standalone · 30 Sep 2026"),
    "c03c": ("+43%", "MUTHOOT SAYS · standalone · 30 Sep 2026"),
    "c03d": ("209 t → 204 t", "MUTHOOT SAYS · gold pledged · 30 Sep 2026"),
    "c04c": ("≈ 1½× per gram", "OUR CALCULATION from Muthoot's figures"),
    "c04h": ("≈ ×2", "MANAPPURAM SAYS (group) · IIFL SAYS"),
    "c05b": ("70%  ·  gold −30%", "OUR ARITHMETIC · illustration"),
    "c07h": ("1 → 9 in 1,000", "IIFL SAYS · gold loans gone bad · 30 Sep 2026"),
    "c08b": ("≈ ×2", "SBI SAYS · personal gold loans"),
    "c08c": ("3 in 100", "OUR CALCULATION from SBI's figures"),
    "c09c": ("−29% by weight", "World Gold Council · India · Jul–Sep 2026"),
}
SAYS = {"C1": "MUTHOOT SAYS", "C2": "MUTHOOT SAYS", "C4": "MUTHOOT SAYS", "C5": "MUTHOOT SAYS", "C7": "MUTHOOT SAYS", "C13": "MUTHOOT SAYS",
        "C6": "MANAPPURAM SAYS", "C8": "MANAPPURAM SAYS", "C9": "IIFL SAYS", "C10": "SBI SAYS", "J1": "TITAN SAYS", "J2": "KALYAN SAYS"}

def motif(im, b):
    k, ch = b["key"], b["chapter"]; d = ImageDraw.Draw(im)
    if ch in ("01", "10") or k in ("c02a", "c04f", "c06a", "c08a"):
        counter(d); amma(im, 480, 760, 1.1); d = ImageDraw.Draw(im); chain(d, 1050, 790, 130)
        if k in ("c01c", "c10e"): tag(d, 1380, 560, "−14.5%" if k == "c01c" else "lower", "")
        if k in ("c01d", "c01b", "c04f", "c10e", "c01a"): slip(d, 1380, 820, "LOAN")
        if k == "c06a":
            d.rectangle([1300, 500, 1700, 760], fill=(250, 248, 240), outline=GREY, width=3); d.polygon([(1300, 500), (1500, 640), (1700, 500)], outline=GREY, fill=(240, 236, 224))
        if k == "c08a": d.text((1300, 300), "BANK", font=font("sans", 80), fill=NAVY)
        if k in ("c01e", "c01f"): [d.text((1150, 380 + i * 70), l, font=font("serif", 54), fill=INK) for i, l in enumerate({"c01e": ["every counter", "in India"], "c01f": ["LENDER?", "BANK?", "JEWELLER?"]}[k])]
        if k in ("c10a", "c10b"): im.paste(paper().crop((0, 0, W, H)), (0, 0)); moat(ImageDraw.Draw(im))
        if k == "c10d": d.rectangle([1250, 250, 1800, 650], fill=(250, 248, 240)); [d.text((1280, 280 + i * 60), l, font=font("marker", 40), fill=NAVY) for i, l in enumerate(["If gold stops rising,", "how fast can they grow", "with new customers", "and new gold?"])]
        return "ILLUSTRATION"
    if ch == "02":
        if k == "c02c":
            for i in range(3): d.rectangle([600 + i * 260, 640 - i * 90, 840 + i * 260, 660 - i * 90], fill=NAVY)
            d.text((560, 300), "RBI caps: smaller loans higher, bigger lower", font=font("serif", 46), fill=INK); return "DOC (rebuilt RBI para 19, no figures)"
        d.rectangle([300, 420, 1620, 560], outline=INK, width=4)
        d.rectangle([300, 420, 1160, 560], fill=NAVY); d.text((330, 455), "LOAN", font=font("sans", 56), fill=(255, 255, 255))
        d.rectangle([1160, 420, 1620, 560], fill=(250, 230, 150)); d.text((1200, 455), "CUSHION", font=font("sans", 56), fill=INK)
        d.text((300, 340), "GOLD'S VALUE", font=font("sans", 40), fill=INK)
        if k == "c02d": d.line([(300, 600), (1620, 600)], fill=RED, width=4); [d.rectangle([300 + i * 190, 640, 470 + i * 190, 720], outline=GREY, width=3) for i in range(7)]; d.text((300, 740), "EVERY DAY, NOT JUST DAY ONE", font=font("sans", 40), fill=RED)
        return "MOTION"
    if ch == "03":
        if k == "c03a": doc_muthoot(im, 260, 220, 1400, show=()); return "DOC (Muthoot PR, defocused)"
        if k in ("c03b",): stack(d, 360, 800, 520); d.text((360, 830), "LOANS", font=font("sans", 40), fill=INK); return "MOTION"
        if k == "c03c": shelf(d, 1000, 300, 0); d.text((1180, 380), "?", font=font("serif", 200), fill=INK); stack(d, 360, 800, 520); return "MOTION · 1.5 s hold"
        if k == "c03d": im.paste(style_doc().crop((0, 0, W, H))); return "DOC"
        im.paste(frame_stack_shelf()); return "MOTION · 1 s silence"
    if ch == "04":
        if k == "c04d":
            doc = fitz.open(f"{PROD}/research/sources/muthoot_ip_q2fy27.pdf"); p = doc[29]
            pix = p.get_pixmap(matrix=fitz.Matrix(1.6, 1.6)); pg = Image.frombytes("RGB", (pix.width, pix.height), pix.samples).filter(ImageFilter.GaussianBlur(16))
            pg.thumbnail((1300, 700)); im.paste(pg, (310, 160)); d = ImageDraw.Draw(im)
            d.text((340, 870 - 60), "Muthoot deck: the price row (figures out of focus)", font=font("serifi", 32), fill=GREY)
            return "DOC (Muthoot deck, defocused)"
        if k in ("c04c",):
            d.ellipse([760, 360, 1000, 600], fill=BRASS, outline=(110, 84, 40), width=6); d.text((800, 620), "ONE GRAM", font=font("sans", 40), fill=INK)
            slip(d, 1060, 330, "LOAN"); slip(d, 1100, 380, "LOAN"); return "MOTION"
        if k == "c04e":
            d.rectangle([300, 420, 1620, 560], outline=INK, width=4); d.rectangle([300, 420, 1300, 560], fill=NAVY); d.rectangle([1300, 420, 1620, 560], fill=(250, 230, 150))
            d.text((1310, 455), "CUSHION", font=font("sans", 48), fill=INK); d.text((300, 600), "Muthoot's \"margin of safety\": thinner", font=font("serif", 44), fill=INK); return "MOTION (no figures)"
        if k in ("c04g",): counter(d); [amma(im, 300 + i * 260, 760, 0.6) for i in range(5)]; return "ILLUSTRATION"
        if k == "c04h":
            for i, n in enumerate(["MANAPPURAM SAYS", "IIFL SAYS"]):
                d.rectangle([400 + i * 600, 300, 900 + i * 600, 700], fill=(250, 246, 236), outline=INK, width=3); d.text((430 + i * 600, 330), n, font=font("mono", 30), fill=INK)
                stack(d, 540 + i * 600, 660, 120); stack(d, 540 + i * 600, 530, 120)
            return "MOTION · quick cuts"
        for i, t in enumerate(["GOLD", "PRICE", "LENT PER GRAM"]):
            lvl = [0.45, 0.8, 0.8][i] if k in ("c04b", "c04k") else 0.5
            x = 380 + i * 430; d.rectangle([x, 300, x + 300, 700], outline=INK, width=5)
            d.rectangle([x + 6, 700 - 394 * lvl, x + 294, 694], fill=BRASS if i == 0 else (NAVY if i == 1 else GREEN))
            d.text((x, 720), t, font=font("sans", 40), fill=INK)
            if i < 2: d.text((x + 330, 450), "×", font=font("serif", 80), fill=INK)
        return "MOTION"
    if ch in ("05", "06"):
        if k == "c05a": d.ellipse([760, 360, 1000, 600], fill=BRASS); tag(d, 1060, 520, "PRICE ↓"); slip(d, 1060, 280, "LOAN"); return "MOTION"
        if k == "c05d": gauge(d, W // 2, 700, 0.8, "+ interest"); [d.ellipse([1300 + i * 50, 300 + i * 30, 1340 + i * 50, 340 + i * 30], fill=BRASS) for i in range(4)]; return "MOTION"
        if k == "c05e":
            for i, t in enumerate(["YESTERDAY", "RECENT AVERAGE"]):
                d.rectangle([420 + i * 600, 340, 900 + i * 600, 640], fill=(250, 246, 236) if i else (255, 244, 170), outline=INK, width=4); d.text((450 + i * 600, 460), t, font=font("sans", 44), fill=INK)
            d.text((420, 700), "THE LOWER PRICE WINS", font=font("serif", 60), fill=RED); return "DOC (rebuilt RBI para 17)"
        if k == "c06c":
            d.rectangle([380, 380, 760, 620], fill=(250, 248, 240), outline=GREY, width=3); d.text((400, 640), "NOTICE", font=font("sans", 40), fill=INK)
            d.rectangle([900, 470, 1140, 520], fill=(110, 70, 40)); d.rectangle([1000, 520, 1040, 700], fill=(110, 70, 40)); d.text((880, 720), "AUCTION", font=font("sans", 40), fill=INK)
            d.text((1260, 460), "extra money\ngoes back to her", font=font("marker", 46), fill=NAVY); return "MOTION (no figures)"
        frac = {"c05b": 1.0, "c06a": 1.0, "c06b": 0.65, "c06d": 0.92}.get(k, 0.7)
        gauge(d, W // 2, 760, frac, "ALL of the gold's value" if k == "c05b" else ""); return "MOTION"
    if ch == "07":
        if k == "c07j": im.paste(frame_stack_shelf()); return "SIGNATURE: the boom replays"
        if k == "c07k": im.paste(style_rewind()); return "SIGNATURE: the rewind"
        if k == "c07c":
            d.rectangle([300, 300, 940, 640], fill=(250, 246, 236), outline=INK, width=3); d.text((330, 340), "BANKS", font=font("sans", 56), fill=INK); d.text((330, 440), "slowing, still strong", font=font("serif", 44), fill=INK)
            d.rectangle([980, 300, 1620, 640], fill=(250, 246, 236), outline=INK, width=3); d.text((1010, 340), "BIGGER NBFCs", font=font("sans", 56), fill=INK); d.text((1010, 440), "sped up", font=font("serif", 44), fill=INK)
            d.text((300, 680), "RBI, September data (rebuilt)", font=font("mono", 28), fill=GREY); return "DOC (rebuilt RBI)"
        if k == "c07f":
            d.rectangle([260, 330, 1660, 620], fill=(250, 248, 240), outline=GREY, width=2)
            d.rectangle([300, 400, 1180, 470], fill=HILITE); d.text((310, 400), "\"As gold loan growth moderates…\"", font=font("serif", 54), fill=INK)
            d.text((310, 520), "IIFL Finance results release, Q2 FY27 (whole sentence shown in the build)", font=font("mono", 26), fill=GREY); return "DOC (IIFL p.2)"
        if k == "c07g": d.rectangle([300, 500, 1620, 600], fill=(200, 196, 186)); d.rectangle([300, 500, 314, 600], fill=RED); d.text((300, 420), "MUTHOOT SAYS: credit losses up, still tiny", font=font("serif", 44), fill=INK); return "MOTION (no figures)"
        if k == "c07h": beadjar(d, 700, 300, 9); return "MOTION"
        stairs(d, {"c07a": 0, "c07b": 1, "c07d": 2, "c07e": 3, "c07i": 1}.get(k, 1))
        if k == "c07i": d.text((380, 230), "▼ WE ARE HERE", font=font("sans", 44), fill=RED)
        return "MOTION · long hold" if k == "c07a" else "MOTION"
    if ch == "08":
        if k == "c08b": stack(d, 700, 760, 200); stack(d, 960, 760, 200); return "DOC + MOTION"
        coins(d, 650, 260, 3); return "MOTION"
    if ch == "09":
        if k == "c09a": d.rectangle([400, 260, 1520, 760], fill=(60, 50, 44)); d.text((520, 460), "PHOTO TO FIND: jewellery shop window, no brand", font=font("sans", 40), fill=(230, 220, 200)); return "PHOTO (to find)"
        if k == "c09b": tag(d, 760, 440, "PRICE ↑↑", ""); d.text((640, 640), "far more than a year earlier", font=font("serif", 50), fill=INK); return "MOTION"
        if k == "c09d":
            for i, n in enumerate(["TITAN SAYS: India business income grew", "KALYAN SAYS: revenue grew"]): d.text((300, 380 + i * 140), n, font=font("serif", 54), fill=INK)
            return "DOC (row labels only)"
        if k == "c09h": d.text((380, 400), "count the GRAMS", font=font("serif", 90), fill=BRASS); d.text((380, 540), "not just the RUPEES", font=font("serif", 90), fill=NAVY); return "MOTION"
        seesaw(d, {"c09c": 0, "c09e": -12, "c09f": 12}.get(k, -12)); return "MOTION"
    return "MOTION"

def keyframe(b):
    im = paper()
    kind = motif(im, b)
    d = ImageDraw.Draw(im)
    if b["key"] not in ("c03d", "c07k", "c07j"):
        chrome(im, CH[b["chapter"]], music(b["key"], b["chapter"]))
    else:
        chrome(im, CH[b["chapter"]], music(b["key"], b["chapter"]))
    if b["key"] in NUM and b["key"] != "c03d":
        big, src = NUM[b["key"]]
        f = font("serif", 120); w = rlen(d, big, f)
        x = W - SX - w - 40; y = 150
        d.rectangle([x - 20, y - 10, x + w + 20, y + 150], fill=(250, 246, 236))
        bigword(d, x + w / 2, y, big, size=120)
        sw = d.textlength(src, font=font("mono", 22)); chip(d, W - SX - sw - 20, y + 165, src, size=22)
    else:
        says = sorted({SAYS[c] for c in b["claims"] if c in SAYS})
        if says and b["key"] not in ("c03d",): chip(d, SX, 150, " · ".join(says), size=22)
    note = re.sub(r"\d[\d,.]*", "#", b["see"].replace("**", "").replace("`", ""))
    d.text((SX, BOT - 150), (kind + "  |  " + note)[:150], font=font("mono", 18), fill=GREY)
    caption(im, b["say"])
    return im

def main(step):
    os.makedirs(f"{OUT}/style", exist_ok=True); os.makedirs(f"{OUT}/frames", exist_ok=True); os.makedirs(f"{OUT}/voice", exist_ok=True)
    beats = json.load(open(f"{PROD}/script.json"))["beats"]
    if step in ("style", "all"):
        style_amma().save(f"{OUT}/style/sf1_amma_chain.png"); style_rewind().save(f"{OUT}/style/sf2_rewind.png"); style_doc().save(f"{OUT}/style/sf3_doc_muthoot.png")
    if step in ("frames", "all"):
        for b in beats: keyframe(b).save(f"{OUT}/frames/{b['key']}.png")
    if step in ("voice", "all"):
        for b in beats:
            a = f"{OUT}/voice/{b['key']}.aiff"
            if not os.path.exists(a): subprocess.run(["say", "-v", "Rishi", "-r", "165", "-o", a, b["say"]], check=True)
    if step in ("assemble", "all"):
        segs = []
        for i, b in enumerate(beats):
            a = f"{OUT}/voice/{b['key']}.aiff"
            dur = float(subprocess.check_output(["/opt/homebrew/bin/ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a]).decode())
            pad = b.get("pause", 0.4) + (1.2 if b["key"] == "c07k" else 0)
            seg = f"{OUT}/voice/seg_{i:02d}.mp4"
            subprocess.run([FF, "-y", "-v", "error", "-loop", "1", "-framerate", "30", "-i", f"{OUT}/frames/{b['key']}.png", "-i", a,
                            "-af", f"apad=pad_dur={pad},aresample=48000", "-t", f"{dur + pad:.3f}", "-c:v", "libx264", "-pix_fmt", "yuv420p",
                            "-tune", "stillimage", "-c:a", "aac", "-ac", "2", "-shortest", seg], check=True)
            segs.append(seg)
        with open(f"{OUT}/voice/list.txt", "w") as fh: fh.writelines(f"file '{s}'\n" for s in segs)
        subprocess.run([FF, "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", f"{OUT}/voice/list.txt", "-c", "copy", f"{OUT}/animatic.mp4"], check=True)
        subprocess.run([FF, "-y", "-v", "error", "-i", f"{OUT}/animatic.mp4", "-vf", "fps=1/10,scale=384:216,tile=6x9", "-frames:v", "1", f"{OUT}/animatic_sheet.png"], check=True)

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "all")
