"""GR01 "The Rupees India Wouldn't Take" - 16:9 map story on one engraved map of the Arabian Sea and the Gulf (38 beats, ~3:14).
Script: MMVideo/docs/geo/research/GR01-gulf-rupee/SCRIPT_v1.md (AK OK 8 Dec 2026). Claims: RESEARCH.md. Every date and number on screen comes from there.
GR01_MIX=1 -> the "Map + Vox" version (AK 8 Dec: "Try both"): five Vox-doc cut-ins (RBI report pages, Hansard page, a dark number card)
slide over the map on beats 2, 13-14, 24, 29 and 32-34. GR01_MIX unset -> the pure map story."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
import math, json
import numpy as np, cv2
from lib import *
import figures as fg
import atlas
import scene as base     # timing, cue(), pieces, cards, sfx helpers

MIX = os.environ.get("GR01_MIX") == "1"
cue, STARTS, DUR = base.cue, base.STARTS, base.DUR
SFX = []


def sfx(name, at, vol=1.0): SFX.append((name, int(at), vol))


A = atlas
MIPS = None
PAPER = SPECKS = None
P = base.P

# places (lon, lat)
BOM = (72.88, 19.08); KUW = (47.98, 29.37); BAH = (50.55, 26.05); DOH = (51.53, 25.29); DXB = (55.27, 25.20)
MCT = (58.41, 23.59); JED = (39.17, 21.49); GULF = (51.6, 26.9)
TRUCIAL7 = [(54.37, 24.47), (55.27, 25.20), (55.39, 25.35), (55.44, 25.41), (55.55, 25.56), (55.94, 25.79), (56.33, 25.12)]
LOOP_IN = [(52.2, 26.0), (58.5, 22.0), (66.0, 19.6), (72.4, 18.9)]          # Gulf -> Bombay (notes in)
LOOP_OUT = [(72.5, 19.7), (65.5, 23.6), (58.6, 25.0), (52.6, 26.7)]         # Bombay -> Gulf (pounds out)
GOLD = [(55.4, 25.0), (61.5, 23.4), (68.0, 21.7), (72.5, 19.4)]             # gold, Gulf -> Indian coast
HAJ_RT = [(72.6, 18.8), (60.0, 14.6), (49.0, 12.6), (43.6, 12.8), (41.4, 16.2), (39.5, 21.1)]
ARC = [(72.4, 19.3), (64.0, 23.4), (56.2, 26.3)]


# ------------------------------------------------------------------ camera
def C(lon, lat, z):
    x, y = A.M(lon, lat); return (x, y, z)


HOOK0 = C(72.0, 20.5, 0.62); HOOK1 = C(71.8, 20.6, 0.65)
SEA = C(60.0, 26.0, 0.32); SEA2 = C(60.3, 25.9, 0.335)
GULFZ = C(51.5, 27.6, 0.62); GULFZ2 = C(51.6, 27.5, 0.65)
BOMZ = C(71.5, 20.5, 1.1); BOMZ2 = C(71.6, 20.5, 1.15)
HAJ = C(45.0, 21.5, 0.55); HAJ2 = C(45.2, 21.4, 0.58)
KUWZ = C(48.5, 28.8, 1.0); KUWZ2 = C(48.6, 28.7, 1.05)
DXBZ = C(53.5, 25.5, 0.9); DXBZ2 = C(53.6, 25.45, 0.94)
OMN = C(57.0, 23.5, 0.8); OMN2 = C(57.1, 23.4, 0.84)
FINAL = C(58.0, 26.5, 0.30); FINAL2 = C(58.0, 26.4, 0.31)
MID = C(62.0, 23.5, 0.42)

S_ = STARTS
KEYS = [(0, HOOK0), (S_[3] + 4, HOOK1), (S_[3] + 40, SEA), (S_[5], SEA2), (S_[5] + 24, GULFZ), (S_[6], GULFZ2), (S_[6] + 26, SEA),
        (S_[16], SEA2), (S_[16] + 26, BOMZ), (S_[20], BOMZ2), (S_[20] + 26, SEA), (S_[23], SEA2), (S_[23] + 30, HAJ), (S_[24], HAJ2),
        (S_[24] + 30, SEA), (S_[25], SEA2), (S_[25] + 26, GULFZ), (S_[26], GULFZ2), (S_[26] + 26, KUWZ), (S_[28], KUWZ2),
        (S_[28] + 26, DXBZ), (S_[31], DXBZ2), (S_[31] + 14, BOMZ), (S_[35], BOMZ2), (S_[35] + 14, MID), (S_[35] + 32, DXBZ),
        (S_[36], DXBZ2), (S_[36] + 26, OMN), (S_[37], OMN2), (S_[37] + 40, FINAL), (DUR, FINAL2)]


def cam(f):
    for (f0, a), (f1, b) in zip(KEYS, KEYS[1:]):
        if f0 <= f <= f1:
            t = ease((f - f0) / max(1, f1 - f0))
            z = math.exp(math.log(a[2]) + (math.log(b[2]) - math.log(a[2])) * t)
            return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z)
    return KEYS[-1][1]


def S(lon, lat, c, dx=0, dy=0):
    x, y = A.M(lon, lat)
    return ((x - c[0]) * c[2] + W / 2 + dx, (y - c[1]) * c[2] + H / 2 + dy)


def draw_map(cv, c, f):
    cx, cy, z = c
    L = int(min(3, max(0, math.floor(math.log2(1 / z) + 0.15))))
    sL = 0.5 ** L; Az = z / sL
    Mx = np.float32([[Az, 0, W / 2 - cx * z], [0, Az, H / 2 - cy * z]])
    g = cv2.warpAffine(MIPS[L], Mx, (W, H), flags=cv2.INTER_LINEAR, borderValue=255).astype(np.float32) / 255
    cv[:] = BOARD[None, None] * g[..., None] + INK[None, None] * (1 - g[..., None])


# ------------------------------------------------------------------ elements
def E(kind, at, **k):
    k.update(kind=kind, at=int(at)); return k


def anchor(el, c):
    if "ll" in el: return S(*el["ll"], c, el.get("dx", 0), el.get("dy", 0))
    return el["x"], el["y"]


def bez_point(pts, t):
    sp = spline(pts, 30); L = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(sp, axis=0).T))])
    s = t * L[-1]; i = int(np.clip(np.searchsorted(L, s), 1, len(sp) - 1))
    k = (s - L[i - 1]) / max(1e-6, L[i] - L[i - 1]); p = sp[i - 1] + (sp[i] - sp[i - 1]) * k
    d = sp[i] - sp[i - 1]; return p, math.degrees(math.atan2(-d[1], d[0]))


def draw_el(el, cv, f, c):
    at = el["at"]
    if f < at or f >= el.get("until", 10 ** 9): return
    t = f - at; key = el["id"]
    bx, by, br = boil(key, f, el.get("boil", 1.3))
    k = el["kind"]
    if k in ("piece", "sheet", "fig", "clip"):
        x, y = anchor(el, c)
        if x < -500 or x > W + 500 or y < -500 or y > H + 500: return
        if k == "piece": img = P[el["name"]]["img"]
        elif k == "sheet": img = base.plain_sheet(el["w"], el["h"], el.get("seed", 3), el.get("color", "beige"))
        elif k == "clip": img = base.clipping(el["head"], el["dek"], el["body"], el.get("w", 400), el.get("seed", 4))
        else: img = base.fig_tag(el["text"], el.get("size", 24))
        sc = (slap(t) if el.get("slap", True) else 1.0) * el.get("scale", 1.0)
        place(cv, img, x + bx, y + by, el.get("ang", 0) + br, sc)
    elif k == "paint":   # yellow poster paint, multiplied, sweeping in south -> north
        x, y = anchor(el, c); img = base.block(el["w"], el["h"], el.get("seed", 7), "disc").copy()
        p = min(1.0, (t + 1) / el.get("dur", 16))
        if p < 1:
            hh = img.shape[0]; thr = hh * (1 - p)
            ramp = np.clip((np.arange(hh, dtype=np.float32) - thr) / 30 + 0.5, 0, 1)
            img[..., 3] *= ramp[:, None]
        place(cv, img, x + bx * .4, y + by * .4, el.get("ang", 0), 1.0, mode="multiply", opacity=0.9)
    elif k == "mover":
        pts = [S(lo, la, c) for lo, la in el["path"]]
        p = ease((f - at) / (el["end"] - at)); pos, ang = bez_point(pts, min(1, p))
        img = P[el["name"]]["img"]
        place(cv, img, pos[0] + bx, pos[1] + by, el.get("ang", 0) + math.sin(t / 3) * 4, slap(t))
    elif k == "title":
        x, y = anchor(el, c); n = int(t * el.get("cps", 1.0)) + 1
        draw_text(cv, el["text"], x, y, el.get("font", "serif"), el["size"], n=n, spacing=el.get("sp", 0), anchor=el.get("anchor", "lt"))
    elif k == "note":
        x, y = anchor(el, c); lines = el["text"].split("\n"); n = int(t * 1.3) + 1
        for i, l in enumerate(lines):
            draw_text(cv, l, x + bx * .5, y + i * el["size"] * 1.05 + by * .5, "marker", el["size"], n=n, ang=el.get("ang", 0))
            n -= len(l)
            if n <= 0: break
    elif k == "ink":
        dur = el.get("dur", 12); frac = min(1.0, (t + 1) / dur)
        if "path" in el:
            pts = [S(lo, la, c, el.get("dx", 0), el.get("dy", 0)) for lo, la in el["path"]]
            st = [spline(pts, 30)]
            if el.get("arrow"): st = arrow_strokes(st[0], el.get("head", 26))
        elif "circle" in el:
            x, y = S(*el["circle"], c, el.get("dx", 0), el.get("dy", 0)); rx, ry = el["r"]
            st = [ellipse_pts(x, y, rx, ry, seed=el.get("seed", 1))]
        elif "cross" in el:
            x, y = S(*el["cross"], c, el.get("dx", 0), el.get("dy", 0)); r = el.get("r", 22)
            st = [np.array([(x - r, y - r), (x + r, y + r)]), np.array([(x + r, y - r), (x - r, y + r)])]
        elif "lead" in el:   # leader line from a screen offset to the true point, arrow at the place
            x, y = S(*el["lead"], c); ox, oy = (el["scr"][0] - x, el["scr"][1] - y) if "scr" in el else el["from"]
            st = arrow_strokes(spline([(x + ox, y + oy), (x + ox * 0.45, y + oy * 0.62), (x, y)], 20), el.get("head", 18))
        else:
            st = [spline(el["pts"], 20)]
        ink(cv, st, frac, f, weight=el.get("w", 5), key=key, color=el.get("color", INK), kind=el.get("style", "marker"), dashed=el.get("dashed", False))
    elif k == "ransom":
        x, y = anchor(el, c)
        ransom(cv, el["text"], x, y, el["size"], f, at, seed=el.get("seed", 3), every=el.get("every", 3))


CH = {**{b: (1, "MONEY THAT COULDN'T GO HOME") for b in range(0, 4)}, **{b: (2, "THE RUPEE OF THE GULF") for b in range(4, 9)},
      **{b: (3, "THE LEAK") for b in range(9, 16)}, **{b: (4, "THE FIX") for b in range(16, 25)},
      **{b: (5, "THE GULF GOES ITS OWN WAY") for b in range(25, 37)}, 37: (6, "THE LAST NOTE")}


def card(b, lines, until, h=None, note=None):
    """Title card, top-left: a beige sheet with typed serif lines; the FIG tag names the chapter."""
    s = STARTS[b]; n, name = CH[b]
    h = h or (90 + len(lines) * 78 + (100 if note else 0))
    els = [E("sheet", s, x=330, y=60 + h / 2, w=560, h=h, seed=80 + b, ang=-1.2, until=until),
           E("fig", s + 2, x=88 + text_w(f"FIG. {n:02d} · {name}", "elite", 20) / 2, y=92, text=f"FIG. {n:02d} · {name}", size=20, until=until)]
    for i, (text, at) in enumerate(lines):
        if i == 0: at = min(at, s + 8)   # never leave the card empty: the first line types at once
        els.append(E("title", at, x=78, y=124 + i * 78, text=text, size=64, until=until))
    if note:
        els.append(E("note", note[1], x=90, y=124 + len(lines) * 78 + 4, text=note[0], size=70, ang=-3, until=until))
    return els


def tag(at, text, ll=None, x=None, y=None, dx=0, dy=0, size=24, until=None):
    k = dict(text=text, size=size, until=until if until is not None else 10 ** 9)
    if ll is not None: k.update(ll=ll, dx=dx, dy=dy)
    else: k.update(x=x, y=y)
    return E("fig", at, **k)


def stamp(at, ll, dx, dy, until, size=40):
    """The 'NOT LEGAL TENDER IN INDIA' marker stamp (RBI 1958-59 wording) over a note."""
    return [E("note", at, ll=ll, dx=dx - 150, dy=dy - 40, text="NOT LEGAL TENDER\nIN INDIA", size=size, ang=-8, until=until)]


# ------------------------------------------------------------------ the 38 beats
def build():
    global MIPS
    base.build_pieces()
    for name, pic, sc, kw in [("note10", fg.rupee_note("10"), 0.5, dict(seed=21)), ("note_old", fg.rupee_note("10", foot="OLD ISSUE"), 0.5, dict(seed=22)),
                              ("note_s", fg.rupee_note("10"), 0.36, dict(seed=23)), ("note5", fg.rupee_note("5"), 0.42, dict(seed=24)),
                              ("note10b", fg.rupee_note("10"), 0.42, dict(seed=25)), ("note100", fg.rupee_note("100"), 0.42, dict(seed=26)),
                              ("note1", fg.rupee_note("1"), 0.42, dict(seed=27)), ("note_haj", fg.rupee_note("10", haj=True), 0.48, dict(seed=28)),
                              ("note_small", fg.rupee_note("10"), 0.33, dict(seed=29)),
                              ("gold", fg.gold_bar(), 0.5, dict(seed=30)), ("gold_s", fg.gold_bar(), 0.32, dict(seed=31)),
                              ("pound", fg.coin(2), 0.5, dict(seed=32)), ("dollar", fg.label_coin("$"), 0.55, dict(seed=33)),
                              ("kd", fg.label_coin("KD"), 0.6, dict(seed=34)), ("bd", fg.label_coin("BD"), 0.55, dict(seed=35)),
                              ("bag_full", fg.money_bag(False), 0.5, dict(seed=36)), ("bag_empty", fg.money_bag(True), 0.5, dict(seed=37)),
                              ("quill_m", fg.quill(), 0.5, dict(seed=38))]:
        P[name] = base.piece_from(pic, sc, **kw)
    MIPS = atlas.build()
    els = []
    s = STARTS
    # ---- 0: In 1959, India printed a new set of rupee notes.   (C6)
    e = s[1]
    els += card(0, [("1959:", cue(0, "1959", -4)), ("new rupee", cue(0, "rupee", -4)), ("notes.", cue(0, "notes", -2))], e)
    els += [
        E("paint", cue(0, "india", -2), ll=(77.5, 22.3), w=560, h=520, seed=3, dur=18, until=s[3] + 14),
        E("ransom", cue(0, "1959", -2), x=1480, y=900, text="1959", size=150, seed=5, every=3, until=e + 4),
        E("piece", cue(0, "printed", -2), name="note10", ll=BOM, dx=240, dy=-170, ang=4, until=s[3] + 14),
        E("ink", cue(0, "printed", 4), circle=BOM, r=(34, 30), seed=2, w=5, dur=10, until=s[3]),
    ]
    # ---- 1: Same design as the old ones. Only the colour was different.   (C9)
    e = s[2]
    els += card(1, [("Same design,", s[1] + 4), ("new colour.", cue(1, "colour", -4))], e)
    els += [
        E("piece", cue(1, "old", -4), name="note_old", ll=BOM, dx=-200, dy=-170, ang=-5, until=s[3] + 10),
        tag(cue(1, "old", 2), "OLD", ll=BOM, dx=-200, dy=-60, size=22, until=s[3] + 10),
        tag(cue(1, "colour", -2), "NEW · 1959", ll=BOM, dx=240, dy=-60, size=22, until=s[3] + 10),
        E("paint", cue(1, "colour", 0), ll=BOM, dx=240, dy=-170, w=300, h=180, seed=9, dur=12, until=s[3] + 14),
    ]
    # ---- 2: And by law, you could not spend them in India.   (C7)
    e = s[3]
    els += card(2, [("By law:", s[2] + 4), ("not spendable", cue(2, "spend", -4)), ("in India.", cue(2, "india", -4))], e)
    els += stamp(cue(2, "not", -2), BOM, 240, -170, s[3] + 14)
    els += [tag(cue(2, "india", 0), "RBI, REPORT ON CURRENCY AND FINANCE 1958-59", x=1300, y=1010, size=17, until=e)]
    # ---- 3: So who were they for?   (pull west)
    e = s[4]
    els += card(3, [("Who were", s[3] + 4), ("they for?", cue(3, "for", -4))], e)
    els += [E("note", cue(3, "who", 6), ll=GULF, dx=-30, dy=-40, text="?", size=160, ang=6, until=e + 8)]
    # ---- 4: Across the sea, the Indian rupee had long been everyday money.   (C6b)
    e = s[5]
    els += card(4, [("The Gulf's", s[4] + 4), ("everyday", cue(4, "everyday", -4)), ("money.", cue(4, "money", -2))], e)
    els += [
        E("ink", cue(4, "across", -2), path=ARC, w=5, arrow=True, dashed=True, dur=24, until=s[6] + 20),
        E("mover", cue(4, "indian", -4), name="note_s", path=ARC, end=cue(4, "money", 6), until=e),
        tag(cue(4, "everyday", 0), "THE INDIAN RUPEE", ll=(62.5, 23.0), dy=70, size=24, until=e),
    ]
    # ---- 5: In Kuwait, Bahrain, Qatar, the Trucial States, and parts of Muscat.   (C6b)
    e = s[6]
    els += card(5, [("Kuwait to", s[5] + 4), ("Muscat.", cue(5, "muscat", -4))], e)
    for word, ll, w_, h_, lab, dx, dy in [("kuwait", (47.75, 29.25), 150, 130, "KUWAIT", 90, -50), ("bahrain", BAH, 90, 90, "BAHRAIN", -120, 20),
                                         ("qatar", (51.2, 25.3), 110, 160, "QATAR", -110, 80), ("trucial", (54.9, 24.2), 320, 170, "TRUCIAL STATES (TODAY UAE)", 40, 130),
                                         ("muscat", (57.6, 22.6), 260, 260, "MUSCAT AND OMAN", 60, 170)]:
        at = cue(5, word, -2)
        els += [E("paint", at, ll=ll, w=w_, h=h_, seed=hash(word) % 50, dur=12, until=s[6] + 26),
                tag(at + 4, lab, ll=ll, dx=dx, dy=dy, size=20, until=e)]
    # ---- 6: And banks there had a useful deal with the Reserve Bank of India.   (C6b, S9)
    e = s[7]
    els += card(6, [("A useful deal", cue(6, "useful", -4)), ("with the RBI.", cue(6, "reserve", -2))], e)
    els += [
        tag(cue(6, "banks", 0), "GULF BANKS", ll=GULF, dx=-40, dy=95, size=22, until=s[16]),
        tag(cue(6, "reserve", 0), "RESERVE BANK OF INDIA · BOMBAY", ll=BOM, dx=-60, dy=-80, size=22, until=s[16]),
        E("ink", cue(6, "reserve", 4), circle=BOM, r=(30, 26), seed=5, w=5, dur=10, until=s[16]),
    ]
    # ---- 7: They could send rupee notes back to India, and get British pounds for them.   (S9: "exchange Indian notes ... for sterling")
    e = s[8]
    els += card(7, [("Notes to India,", cue(7, "send", -4)), ("pounds back.", cue(7, "british", -4))], e)
    els += [
        E("mover", cue(7, "send", -2), name="note_s", path=LOOP_IN, end=cue(7, "india", 8), until=cue(7, "british", 4)),
        E("mover", cue(7, "british", -2), name="pound", path=LOOP_OUT, end=cue(7, "them", 14), until=e),
    ]
    # ---- 8: Rupees in. Pounds out.   (S9)
    e = s[9]
    els += card(8, [("Rupees in.", cue(8, "rupees", -4)), ("Pounds out.", cue(8, "pounds", -4))], e)
    els += [
        E("ink", cue(8, "rupees", -2), path=LOOP_IN, w=5, arrow=True, dur=16, until=s[16]),
        E("ink", cue(8, "pounds", -2), path=LOOP_OUT, w=5, arrow=True, dur=16, until=s[16]),
        E("note", cue(8, "out", 0), ll=(63.5, 21.6), dx=-80, dy=-10, text="Rs  >  £", size=70, ang=-4, until=s[9] + 30),
    ]
    # ---- 9: By the late 1950s, that deal had a leak.   (C6c)
    e = s[10]
    els += card(9, [("Late 1950s:", cue(9, "late", -4)), ("a leak.", cue(9, "leak", -4))], e)
    els += [E("note", cue(9, "leak", -2), ll=(62.0, 21.0), dx=-60, dy=40, text="a leak", size=64, ang=5, until=e)]
    for i in range(3):
        els.append(E("ink", cue(9, "leak", 4) + i * 4, path=[(61.6 + i * 0.5, 21.4 - i * 0.1), (61.6 + i * 0.5, 20.4 - i * 0.2)],
                     w=5, dur=8, until=e))
    # ---- 10: Gold was being smuggled into India.   (C6c)
    e = s[11]
    els += card(10, [("Gold,", s[10] + 4), ("smuggled in.", cue(10, "smuggled", -4))], e)
    els += [
        E("ink", cue(10, "gold", -2), path=GOLD, w=4, dashed=True, arrow=True, dur=20, until=s[13]),
        E("mover", cue(10, "gold", 0), name="gold", path=GOLD, end=cue(10, "india", 10), until=s[12]),
    ]
    # ---- 11: It was paid for in rupee notes, carried out of India the other way.   (C6c)
    e = s[12]
    els += card(11, [("Paid for in", cue(11, "paid", -2)), ("rupee notes.", cue(11, "rupee", -4))], e)
    els += [E("mover", cue(11, "carried", -4), name="note_s", path=GOLD[::-1], end=cue(11, "way", 8), until=e + 30)]
    # ---- 12: Those notes reached Gulf banks... and the banks sent them to the Reserve Bank for pounds.   (C6c)
    e = s[13]
    els += card(12, [("Gulf banks", cue(12, "gulf", -4)), ("sent them on.", cue(12, "sent", -4))], e)
    els += [
        E("ink", cue(12, "gulf", 0), circle=GULF, r=(70, 56), seed=6, w=5, dur=10, until=e),
        E("mover", cue(12, "sent", -2), name="note_s", path=LOOP_IN, end=cue(12, "reserve", 10), until=cue(12, "pounds", 2)),
        E("mover", cue(12, "pounds", -2), name="pound", path=LOOP_OUT, end=cue(12, "pounds", 34), until=e + 20),
    ]
    # ---- 13: So smuggling was quietly draining India's reserves of foreign money.   (C6c)
    e = s[14]
    els += card(13, [("Draining", cue(13, "draining", -4)), ("the reserves.", cue(13, "reserves", -4))], e)
    els += [
        E("piece", s[13] + 6, name="bag_full", ll=BOM, dx=150, dy=-190, ang=-3, until=cue(13, "draining", 8)),
        E("piece", cue(13, "draining", 8), name="bag_empty", ll=BOM, dx=150, dy=-170, ang=4, until=e),
        tag(cue(13, "reserves", -2), "FOREIGN EXCHANGE RESERVES", ll=BOM, dx=60, dy=-320, size=22, until=e),
    ]
    # ---- 14: The Reserve Bank's own report put it plainly: there was no way to tell a smuggled note from an honest one.   (C6c)
    QX, QY = 1180, 640
    e = s[15]
    els += card(14, [("The RBI:", s[14] + 4), ("no way", cue(14, "no", -4)), ("to tell.", cue(14, "tell", -4))], s[16])
    els += [
        E("piece", cue(14, "smuggled", -4), name="note10", x=QX - 230, y=QY - 260, ang=-4, until=s[16]),
        E("piece", cue(14, "honest", -4), name="note10", x=QX + 230, y=QY - 260, ang=3, until=s[16]),
        tag(cue(14, "smuggled", 2), "SMUGGLED?", x=QX - 230, y=QY - 150, size=22, until=s[16]),
        tag(cue(14, "honest", 2), "HONEST?", x=QX + 230, y=QY - 150, size=22, until=s[16]),
        E("sheet", cue(14, "report", -6), x=QX, y=QY + 150, w=900, h=250, seed=44, ang=0.8, until=s[16]),
        E("title", cue(14, "plainly", -4), x=QX - 400, y=QY + 70, text="“no means of distinguishing", size=52, cps=1.8, until=s[16]),
        E("title", cue(14, "plainly", 22), x=QX - 400, y=QY + 135, text="smuggled notes …”", size=52, cps=1.8, until=s[16]),
        E("ink", cue(14, "no", -2), pts=[(QX - 395, QY + 112), (QX + 120, QY + 108), (QX + 300, QY + 112)], w=26, color=YEL, style="highlight", dur=12, until=s[16]),
        tag(cue(14, "report", 2), "RBI, REPORT ON CURRENCY AND FINANCE 1958-59", x=QX, y=QY + 245, size=17, until=s[16]),
    ]
    # ---- 15: Same notes. Same banks. No way to sort them.   (recap)
    els += card(15, [("Same notes.", cue(15, "same", -4)), ("Same banks.", cue(15, "same", -4, nth=1)), ("No sorting.", cue(15, "no", -4, nth=1))], s[16])
    els += [E("note", cue(15, "same", -2), x=QX - 30, y=QY - 300, text="=", size=110, ang=0, until=s[16])]
    # ---- 16: So in April 1959, India decided to print new notes, just for the Gulf.   (C6)
    e = s[17]
    els += card(16, [("April 1959:", cue(16, "april", -4)), ("notes just", cue(16, "print", -2)), ("for the Gulf.", cue(16, "gulf", -4))], e)
    els += [
        E("ransom", cue(16, "april", -2), x=1300, y=300, text="APRIL 1959", size=100, seed=7, every=3, until=e + 4),
        E("piece", cue(16, "print", 0), name="note10", ll=BOM, dx=260, dy=-150, ang=5, until=s[18]),
        E("ink", cue(16, "india", 0), circle=BOM, r=(40, 34), seed=7, w=6, dur=10, until=s[20]),
    ]
    # ---- 17: Parliament passed the law by the end of the month.   (C6a)
    e = s[18]
    els += card(17, [("Law passed", s[17] + 4), ("by month's end.", cue(17, "end", -4))], e)
    els += [
        E("sheet", cue(17, "parliament", -6), x=1290, y=330, w=980, h=210, seed=51, ang=-0.7, until=e),
        E("title", cue(17, "parliament", -2), x=1290, y=262, text="LOK SABHA 29 APR · RAJYA SABHA 30 APR", size=38, font="serifb", anchor="mt", cps=2.4, until=e),
        E("title", cue(17, "law", 0), x=1290, y=322, text="PRESIDENT'S ASSENT 1 MAY 1959", size=38, font="serifb", anchor="mt", cps=2.4, until=e),
        tag(cue(17, "month", 0), "RBI (AMENDMENT) ACT 1959", x=1290, y=402, size=18, until=e),
        E("piece", cue(17, "passed", -2), name="quill_m", x=1700, y=520, ang=10, until=e),
    ]
    # ---- 18: Fives, tens and hundreds, plus a one-rupee note.   (C8)
    e = s[19]
    els += card(18, [("Rs 5, 10, 100", cue(18, "fives", -4)), ("and Rs 1.", cue(18, "onerupee", -4))], s[20])
    for i, (nm, word) in enumerate([("note5", "fives"), ("note10b", "tens"), ("note100", "hundreds"), ("note1", "onerupee")]):
        els.append(E("piece", cue(18, word, -4), name=nm, x=900 + i * 250, y=300 + (i % 2) * 40, ang=(-6, 4, -3, 6)[i], until=s[20]))
    # ---- 19: Each one payable only at the Reserve Bank's office in Bombay.   (C11)
    e = s[20]
    els += card(19, [("Payable only", cue(19, "payable", -4)), ("in Bombay.", cue(19, "bombay", -4))], e)
    for i in range(4):
        els.append(E("ink", cue(19, "payable", -2) + i * 3, lead=BOM, **{"from": (900 + i * 250 - 0, 360 + (i % 2) * 40)}, w=4, dur=12, until=e))
    els += [tag(cue(19, "bombay", 0), "PAYABLE AT BOMBAY", ll=BOM, dx=-20, dy=115, size=24, until=e)]
    # fix the leader lines: they start at the notes (screen) and end at Bombay
    for el in els[-5:-1]:
        x0, y0 = el.pop("from"); el["scr"] = (x0, y0)
    # ---- 20: That's our riddle solved. Rupees made for the Gulf, not for India.   (C7 + C6, callback to 3)
    e = s[21]
    els += card(20, [("Riddle solved:", cue(20, "riddle", -4)), ("for the Gulf.", cue(20, "gulf", -4))], e)
    els += [
        E("paint", cue(20, "gulf", -2), ll=GULF, w=380, h=260, seed=12, dur=14, until=e + 10),
        E("piece", cue(20, "rupees", -2), name="note10", ll=GULF, dx=60, dy=190, ang=-4, until=e),
    ]
    els += stamp(cue(20, "not", -2), GULF, 60, 190, e)
    # ---- 21: The Gulf got six weeks to swap its old notes, from the 11th of May to the 21st of June.   (C12)
    e = s[22]
    els += card(21, [("Six weeks", cue(21, "six", -4)), ("to swap.", cue(21, "swap", -4))], e)
    els += [
        E("ransom", cue(21, "six", -2), x=1180, y=560, text="6 WEEKS", size=120, seed=8, every=3, until=e),
        E("sheet", cue(21, "11th", -8), x=1180, y=800, w=760, h=150, seed=62, ang=0.6, until=e),
        E("title", cue(21, "11th", -4), x=1180, y=772, text="11 MAY  —  21 JUNE 1959", size=50, font="serifb", anchor="mt", cps=1.8, until=e),
    ]
    # ---- 22: After that, ordinary rupee notes from the Gulf could no longer be turned into pounds.   (C18)
    e = s[23]
    els += card(22, [("Old notes:", s[22] + 4), ("no pounds.", cue(22, "pounds", -6))], e)
    els += [
        E("ink", s[22] + 4, path=LOOP_IN, w=5, arrow=True, dur=14, until=e),
        E("piece", s[22] + 8, name="note_old", ll=GULF, dx=40, dy=180, ang=-3, until=e),
        E("ink", cue(22, "no", -2, nth=1), cross=(60.5, 21.2), r=46, w=9, dur=10, until=e),
        tag(cue(22, "pounds", 0), "OLD NOTES FOR STERLING: CLOSED", ll=(60.5, 21.2), dy=90, size=22, until=e),
    ]
    # ---- 23: Even Haj pilgrims going to Saudi Arabia got their own notes, with the word "Haj" printed on them.   (C19)
    e = s[24]
    els += card(23, [("Haj pilgrims:", cue(23, "haj", -4)), ("own notes.", cue(23, "own", -4))], e)
    els += [
        E("ink", cue(23, "pilgrims", -4), path=HAJ_RT, w=5, dashed=True, arrow=True, dur=26, until=e),
        E("ink", cue(23, "saudi", 0), circle=JED, r=(36, 30), seed=9, w=5, dur=10, until=e),
        E("piece", cue(23, "notes", -4), name="note_haj", ll=JED, dx=330, dy=-80, ang=4, until=e),
        tag(cue(23, "printed", -2), "HAJ NOTES · Rs 10 AND Rs 100", ll=JED, dx=330, dy=40, size=22, until=e),
    ]
    # ---- 24: A year later, the Reserve Bank reported much less smuggled gold coming in, and named the Gulf notes as one reason.   (C20, S10)
    e = s[25]
    els += card(24, [("A year later:", cue(24, "year", -4)), ("less gold.", cue(24, "less", -4))], e)
    els += [
        E("ink", s[24] + 30, path=GOLD, w=2, dashed=True, dur=16, until=e),
        E("mover", cue(24, "smuggled", -4), name="gold_s", path=GOLD, end=cue(24, "coming", 30), until=e),
        E("sheet", cue(24, "reported", -6), x=1200, y=330, w=820, h=190, seed=66, ang=-0.6, until=e),
        E("title", cue(24, "reported", -2), x=1200, y=275, text="“reduced considerably”", size=56, anchor="mt", cps=1.6, until=e),
        E("ink", cue(24, "less", -2), pts=[(905, 318), (1200, 314), (1495, 318)], w=24, color=YEL, style="highlight", dur=10, until=e),
        tag(cue(24, "named", -2), "RBI, REPORT ON CURRENCY AND FINANCE 1959-60", x=1200, y=390, size=17, until=e),
    ]
    # ---- 25: But the Gulf would not use India's money for much longer.   (bridge)
    e = s[26]
    els += card(25, [("But not", s[25] + 4), ("for long.", cue(25, "longer", -6))], e)
    # ---- 26: Kuwait went first. On the 1st of April 1961, it put its own dinar into circulation.   (C1)
    e = s[27]
    els += card(26, [("Kuwait first:", cue(26, "kuwait", -4)), ("its own dinar.", cue(26, "dinar", -4))], e)
    els += [
        E("paint", cue(26, "kuwait", -2), ll=(47.7, 29.25), w=330, h=260, seed=14, dur=14, until=s[28]),
        E("ransom", cue(26, "1st", -2), x=1250, y=870, text="1 APRIL 1961", size=88, seed=9, every=3, until=e),
        E("piece", cue(26, "dinar", -4), name="kd", ll=KUW, dx=280, dy=60, ang=-6, until=s[28]),
        tag(cue(26, "dinar", 4), "KUWAITI DINAR", ll=KUW, dx=280, dy=170, size=22, until=s[28]),
    ]
    # ---- 27: From that day, Kuwait could no longer send its Gulf notes back to the Reserve Bank.   (C22)
    e = s[28]
    els += card(27, [("Kuwait:", s[27] + 4), ("no more swaps.", cue(27, "no", -4))], e)
    els += [
        E("ink", s[27] + 4, path=[(48.3, 29.0), (49.8, 27.6), (51.6, 26.3)], w=6, arrow=True, dur=14, until=e),
        E("ink", cue(27, "no", -2), cross=(49.85, 27.55), r=40, w=9, dur=10, until=e),
        tag(cue(27, "reserve", -2), "TO THE RBI, BOMBAY", ll=(51.6, 26.3), dx=40, dy=60, size=20, until=e),
    ]
    # ---- 28: In July 1965, nine Gulf rulers met in Dubai.   (C3)
    e = s[29]
    els += card(28, [("July 1965:", cue(28, "july", -4)), ("nine rulers.", cue(28, "nine", -4))], s[30])
    for i, ll in enumerate([BAH, DOH] + TRUCIAL7):
        els.append(E("ink", cue(28, "nine", -4) + i * 3, circle=ll, r=(11, 10), seed=20 + i, w=5, dur=6, until=s[31]))
    els += [
        E("ransom", cue(28, "july", -2), x=1350, y=990, text="JULY 1965", size=86, seed=10, every=3, until=e),
        tag(cue(28, "dubai", -2), "DUBAI · 7-8 JULY 1965", ll=DXB, dx=40, dy=-90, size=22, until=s[31]),
        tag(cue(28, "nine", 4), "BAHRAIN, QATAR + 7 TRUCIAL STATES", ll=(54.0, 24.0), dy=110, size=20, until=e),
    ]
    # ---- 29: They agreed on a new currency, to replace what a British record called the "Indian External Rupee".   (C3, Hansard)
    e = s[30]
    els += card(29, [("A new money", cue(29, "new", -4)), ("to replace", cue(29, "replace", -4)), ("the rupee.", cue(29, "indian", -2))], e)
    els += [
        E("sheet", cue(29, "british", -8), x=1150, y=860, w=1040, h=190, seed=71, ang=0.6, until=e),
        E("title", cue(29, "british", -4), x=1150, y=805, text="“in place of the Indian External Rupee”", size=50, anchor="mt", cps=2.0, until=e),
        E("ink", cue(29, "indian", -2), pts=[(1010, 848), (1290, 845), (1585, 848)], w=24, color=YEL, style="highlight", dur=12, until=e),
        tag(cue(29, "record", 0), "UK HANSARD, HC DEB 19 JULY 1965", x=1150, y=920, size=17, until=e),
    ]
    # ---- 30: Bahrain issued its first dinar that same year.   (C23)
    e = s[31]
    els += card(30, [("Bahrain:", cue(30, "bahrain", -4)), ("a dinar, 1965.", cue(30, "dinar", -4))], e)
    els += [
        E("paint", cue(30, "bahrain", -2), ll=BAH, w=130, h=130, seed=15, dur=10, until=e),
        E("piece", cue(30, "dinar", -4), name="bd", ll=BAH, dx=40, dy=210, ang=5, until=e),
        tag(cue(30, "dinar", 4), "BAHRAINI DINAR · 1965", ll=BAH, dx=40, dy=310, size=22, until=e),
    ]
    # ---- 31: Then, on the 6th of June 1966, India changed the value of the rupee.   (C4, PEAK)
    e = s[32]
    els += card(31, [("6 June 1966:", cue(31, "6th", -4)), ("devaluation.", cue(31, "value", -4))], e)
    els += [
        E("ransom", cue(31, "6th", -2), x=1250, y=330, text="6 JUNE 1966", size=100, seed=11, every=2, until=e + 4),
        E("piece", cue(31, "rupee", -6), name="note10", ll=BOM, dx=-470, dy=-60, ang=-4, until=cue(34, "rupee", -2)),
    ]
    # ---- 32-34: the dollar rate (C4), and a third of the value gone (C5)
    SX, SY = 1330, 560
    els += card(32, [("The day before:", s[32] + 4), ("$1 = Rs 4.76", cue(32, "4", -4))], s[33])
    els += [
        E("sheet", s[32] + 4, x=SX, y=SY, w=820, h=430, seed=77, ang=-0.8, until=s[35]),
        E("piece", cue(32, "dollar", -4), name="dollar", x=SX - 290, y=SY - 110, ang=-6, until=s[35]),
        E("title", cue(32, "4", -6), x=SX - 160, y=SY - 160, text="BEFORE:  Rs 4.76", size=66, font="serifb", cps=1.6, until=s[35]),
        tag(cue(32, "4", 6), "5 JUNE 1966 · PER US DOLLAR", x=SX + 60, y=SY - 60, size=18, until=s[35]),
    ]
    els += card(33, [("Now:", s[33] + 2), ("$1 = Rs 7.50", cue(33, "seven", -4))], s[34])
    els += [
        E("title", cue(33, "seven", -6), x=SX - 160, y=SY - 10, text="AFTER:  Rs 7.50", size=66, font="serifb", cps=1.6, until=s[35]),
        E("ink", cue(33, "half", -2), pts=[(SX - 165, SY + 30), (SX + 120, SY + 26), (SX + 330, SY + 30)], w=26, color=YEL, style="highlight", dur=10, until=s[35]),
        tag(cue(33, "now", 6), "6 JUNE 1966 · IMF PAR VALUE", x=SX + 60, y=SY + 92, size=18, until=s[35]),
    ]
    els += card(34, [("Every note:", s[34] + 4), ("a third less", cue(34, "third", -4)), ("in dollars.", cue(34, "dollars", -4))], s[35])
    els += [
        E("note", cue(34, "third", -4), x=SX - 140, y=SY + 120, text="-36.5%", size=96, ang=-3, until=s[35]),
        tag(cue(34, "dollars", 0), "IMF ANNUAL REPORT 1967", x=SX + 200, y=SY + 175, size=17, until=s[35]),
        E("piece", cue(34, "rupee", -2), name="note_small", ll=BOM, dx=-470, dy=-60, ang=-4, until=s[35]),
    ]
    # ---- 35: Within months, Qatar and Dubai had a riyal of their own, according to Qatar's National Museum.   (C14, hedged)
    e = s[36]
    els += card(35, [("Qatar, Dubai:", cue(35, "qatar", -4)), ("a riyal.", cue(35, "riyal", -4))], e)
    els += [
        E("paint", cue(35, "qatar", -2), ll=(51.2, 25.3), w=150, h=200, seed=16, dur=12, until=e),
        E("paint", cue(35, "dubai", -2), ll=(55.4, 25.1), w=150, h=120, seed=17, dur=12, until=e),
        tag(cue(35, "riyal", -2), "QATAR-DUBAI RIYAL · 1966", ll=(53.3, 24.4), dy=120, size=24, until=e),
        tag(cue(35, "national", -4), "SOURCE: NATIONAL MUSEUM OF QATAR", ll=(53.3, 24.4), dy=165, size=17, until=e),
    ]
    # ---- 36: In Oman, its central bank says, the Gulf Rupee circulated until 1970.   (C16)
    e = s[37]
    els += card(36, [("Oman:", cue(36, "oman", -4)), ("until 1970.", cue(36, "1970", -4))], e)
    els += [
        E("paint", cue(36, "oman", -2), ll=(57.2, 21.8), w=420, h=380, seed=18, dur=16, until=e),
        E("ransom", cue(36, "1970", -2), x=1500, y=860, text="1970", size=130, seed=12, every=3, until=e),
        tag(cue(36, "circulated", -2), "MUSCAT CURRENCY AUTHORITY · 1970", ll=MCT, dx=60, dy=-80, size=22, until=e),
        tag(cue(36, "central", 0), "SOURCE: CENTRAL BANK OF OMAN", ll=MCT, dx=60, dy=-40, size=17, until=e),
    ]
    # ---- 37: Eleven years of rupees, printed in India for the Gulf... and never meant to be spent at home.   (callback)
    els += card(37, [("Eleven years,", cue(37, "eleven", -4)), ("never meant", cue(37, "never", -4)), ("for home.", cue(37, "home", -6))], DUR + 1)
    els += [
        E("paint", cue(37, "gulf", -2), ll=GULF, w=300, h=220, seed=19, dur=14),
        E("piece", cue(37, "printed", -4), name="note10", ll=BOM, dx=-150, dy=-200, ang=-4),
        E("ransom", cue(37, "eleven", -2), x=960, y=960, text="1959-1970", size=120, seed=13, every=3),
    ]
    els += stamp(cue(37, "never", -2), BOM, -150, -200, DUR + 1, size=34)

    els = [e for e in els if e.get("until", 1) > 0]
    for i, e in enumerate(els): e["id"] = ("m", i)
    for e in els:
        k, at = e["kind"], e["at"]
        if e.get("silent"): continue
        if k in ("piece", "clip") and e.get("slap", True): sfx("coin" if e.get("name") in ("pound", "dollar", "kd", "bd") else "slap", at, 0.45)
        elif k in ("sheet", "fig"): sfx("slap", at, 0.32)
        elif k == "title": sfx("type", at, 0.42)
        elif k == "note": sfx("marker", at, 0.5)
        elif k == "ink": sfx("scribble" if e.get("style") == "highlight" else "marker", at, 0.3 if e.get("style") == "highlight" else 0.4)
        elif k == "mover": sfx("slide", at, 0.45)
        elif k == "ransom":
            for i, ch in enumerate(e["text"]):
                if ch not in " .,-": sfx("snip" if i % 2 else "slap", at + i * e.get("every", 3), 0.32 if i % 2 else 0.36)
    for (f0, a), (f1, b) in zip(KEYS, KEYS[1:]):
        if a != b and f1 - f0 < 40: sfx("slide", f0, 0.32)
    if MIX:
        for a, b in CUT_WIN:
            sfx("slide", a, 0.55); sfx("slide", b - 8, 0.4)
    return els


# ------------------------------------------------------------------ "Map + Vox": doc cut-ins (GR01_MIX=1)
DESK = np.array([222, 214, 199], np.float32); PAGE = np.array([248, 245, 237], np.float32)
RBI58 = "RESERVE BANK OF INDIA · REPORT ON CURRENCY AND FINANCE, 1958-59"
CUTS = [
    dict(a=STARTS[2], b=STARTS[3], head=RBI58, foot="Quoted word for word · scan: archive.org, in.ernet.dli.2015.100622 · ch. IX",
         paras=["“The special notes are not legal tender in India. They are, however, freely convertible into Indian rupees and also into sterling …”"],
         hl=[("not legal tender in India.", cue(2, "not", -2))]),
    dict(a=STARTS[13], b=STARTS[15], head=RBI58, foot="Quoted word for word · scan: archive.org, in.ernet.dli.2015.100622 · ch. IX",
         paras=["“… this currency arrangement has, in the last few years, entailed a substantial drain on foreign exchange reserves arising from conversion into sterling of large amounts of India notes smuggled out …”",
                "“… there were no means of distinguishing smuggled notes from currency acquired through legitimate trade transactions.”"],
         hl=[("a substantial drain on foreign exchange reserves", cue(13, "draining", -2)), ("no means of distinguishing smuggled notes", cue(14, "no", -2))]),
    dict(a=STARTS[24], b=STARTS[25], head="RESERVE BANK OF INDIA · REPORT ON CURRENCY AND FINANCE, 1959-60",
         foot="Quoted word for word · scan: archive.org, in.ernet.dli.2015.113039", label="ON THE INFLOW OF SMUGGLED GOLD:",
         paras=["“… was reported to have been reduced considerably during 1959-60 owing to (i) the issue of special notes in the Persian Gulf territories in May-June 1959 …”"],
         hl=[("reduced considerably", cue(24, "less", -2)), ("the issue of special notes in the Persian Gulf territories", cue(24, "named", -4))]),
    dict(a=STARTS[29], b=STARTS[30], head="UK HANSARD · HOUSE OF COMMONS, WRITTEN ANSWERS · 19 JULY 1965",
         foot="HC Deb 19 July 1965 vol 716 cc156-7W", label="THE RULERS OF BAHRAIN, QATAR AND THE TRUCIAL STATES:",
         paras=["“… signed a Currency Agreement providing the introduction of a new Gulf currency in place of the Indian External Rupee.”"],
         hl=[("a new Gulf currency", cue(29, "new", -2)), ("Indian External Rupee.", cue(29, "indian", -2))]),
    dict(a=STARTS[32], b=STARTS[35], num=True),
]
CUT_WIN = [(c["a"], c["b"]) for c in CUTS]
PX, PW = 300, 1320     # page box on the overlay (centred vertically per page)


def _layout(text, size, x0, y0, width, lh):
    """Greedy wrap; returns [(word, x, y, w)] in overlay pixels."""
    out, x, y, sp = [], x0, y0, text_w(" ", "serif", size)
    for wd in text.split(" "):
        ww = text_w(wd, "serif", size)
        if x > x0 and x + ww > x0 + width: x, y = x0, y + lh
        out.append((wd, x, y, ww)); x += ww + sp
    return out, y + lh


def _phrase_rects(words, phrase, size):
    toks = phrase.split(" "); n = len(toks)
    for i in range(len(words) - n + 1):
        if [w[0].strip("“”…") for w in words[i:i + n]] == [t.strip("“”…") for t in toks]:
            rects = []
            for wd, x, y, ww in words[i:i + n]:
                if rects and abs(rects[-1][1] - y) < 2: rects[-1][2] = x + ww - rects[-1][0]
                else: rects.append([x - 4, y, ww + 8, size * 1.18])
            return rects
    raise SystemExit("phrase not found: " + phrase)


def build_cuts():
    for c in CUTS:
        ov = np.empty((H, W, 3), np.float32); ov[:] = DESK
        if c.get("num"):
            ov[:] = INK
            c["base"] = ov; continue
        size, lh = 50, 70
        for PY in (0, None):   # pass 1 measures the page, pass 2 centres it vertically
            if PY is None: PY = int((H - ph) / 2)
            y = PY + 150 + (50 if c.get("label") else 0)
            words_all, hls = [], []
            for ptxt in c["paras"]:
                ws, y = _layout(ptxt, size, PX + 70, y, PW - 140, lh); words_all.append(ws); y += 24
            ph = y - PY + 90
        place(ov, sheet(PW, int(ph), PAGE, 91), PX + PW / 2, PY + ph / 2)
        draw_text(ov, c["head"], PX + 70, PY + 60, "elite", 24, color=(90, 84, 76))
        cv2.line(ov, (PX + 70, PY + 104), (PX + PW - 70, PY + 104), (120, 114, 104), 2)
        if c.get("label"): draw_text(ov, c["label"], PX + 70, PY + 138, "elite", 26, color=(29, 28, 32))
        for ws in words_all:
            for wd, x, yy, ww in ws: draw_text(ov, wd, x, yy, "serif", size)
        draw_text(ov, c["foot"], PX + 70, PY + ph - 62, "elite", 19, color=(120, 114, 104))
        for phrase, at in c["hl"]:
            for ws in words_all:
                try: hls.append((_phrase_rects(ws, phrase, size), at)); break
                except SystemExit: continue
            else: raise SystemExit("phrase not found: " + phrase)
        c["base"], c["hls"] = ov, hls


def _num_frame(ov, f):
    """Dark Vox number card for beats 32-34: Rs 4.76 -> Rs 7.50 per US dollar, then -36.5%."""
    draw_text(ov, "ONE US DOLLAR, IN INDIAN RUPEES", W / 2, 170, "elite", 30, color=(200, 194, 182), anchor="mt")
    t33, t34 = cue(33, "seven", -4), cue(34, "third", -6)
    if f < t34:
        p = 0 if f < t33 else ease(min(1, (f - t33) / 16))
        v = 4.7619 + (7.5 - 4.7619) * p
        col = tuple(int(x) for x in (YEL if f >= t33 else BEIGE))
        draw_text(ov, f"Rs {v:.2f}", W / 2, 330, "anton", 260, color=col, anchor="mt")
        lab = "BEFORE · 5 JUNE 1966" if f < t33 else "AFTER · 6 JUNE 1966"
        draw_text(ov, lab, W / 2, 700, "elite", 34, color=(200, 194, 182), anchor="mt")
        if f >= t33: draw_text(ov, "was Rs 4.76", W / 2, 770, "marker", 60, color=(236, 228, 210), anchor="mt", ang=-3)
    else:
        draw_text(ov, "-36.5%", W / 2, 330, "anton", 260, color=tuple(int(x) for x in YEL), anchor="mt")
        draw_text(ov, "A RUPEE'S VALUE IN US DOLLARS", W / 2, 700, "elite", 34, color=(200, 194, 182), anchor="mt")
    draw_text(ov, "SOURCE: IMF ANNUAL REPORT 1967 · PAR VALUES · Rs 4.7619 TO Rs 7.50", W / 2, 960, "elite", 20, color=(150, 145, 136), anchor="mt")


def draw_cut(cv, f):
    for c in CUTS:
        if not (c["a"] <= f < c["b"]): continue
        ov = c["base"].copy()
        if c.get("num"): _num_frame(ov, f)
        else:
            nib = None
            for rects, at in c["hls"]:
                if f < at: continue
                tot = sum(r[2] for r in rects); g = min(1.0, (f - at) / (6 + tot / 90)) * tot; acc = 0
                for r in rects:
                    wv = max(0, min(r[2], g - acc)); acc += r[2]
                    if wv <= 0: break
                    x0, y0 = int(r[0]), int(r[1] + 4); x1, y1 = int(r[0] + wv), int(r[1] + r[3])
                    ov[y0:y1, x0:x1] *= YEL[None, None] / 255
                    if wv < r[2]: nib = (x1, y1)
            if nib:   # chisel highlighter nib riding the stroke
                x, y = nib
                body = np.array([(x, y - 8), (x + 60, y - 120), (x + 96, y - 98), (x + 30, y + 10)], np.int32)
                cv2.fillPoly(ov, [body], tuple(float(v) for v in INK)); cv2.fillPoly(ov, [np.array([(x - 6, y + 6), (x, y - 10), (x + 30, y + 10), (x + 22, y + 22)], np.int32)], tuple(float(v) for v in YEL))
            # slow push so the page never sits still
            s = 1.0 + 0.035 * (f - c["a"]) / max(1, c["b"] - c["a"])
            Mx = cv2.getRotationMatrix2D((W / 2, H / 2), 0, s)
            ov = cv2.warpAffine(ov, Mx, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        pin, pout = ease(min(1, (f - c["a"] + 1) / 8)), ease(min(1, (c["b"] - f) / 8))
        if pin < 1: off = int(W * (1 - pin))
        elif pout < 1: off = -int(W * (1 - pout))
        else: off = 0
        if off > 0: cv[:, off:] = ov[:, :W - off]
        elif off < 0: cv[:, :W + off] = ov[:, -off:]
        else: cv[:] = ov
        return


ELS = []


def frame(f):
    global PAPER, SPECKS, ELS
    if PAPER is None:
        PAPER = make_paper(); SPECKS = [make_specks(s) for s in (1, 2, 3)]
    sf = (f // 2) * 2
    c = cam(sf)
    cv = np.empty((H, W, 3), np.float32)
    draw_map(cv, c, sf)
    for el in ELS: draw_el(el, cv, sf, c)
    if MIX: draw_cut(cv, sf)
    cv *= PAPER[..., None]
    cv *= SPECKS[(f // 8) % 3][..., None] * 0.35 + 0.65
    return np.clip(cv, 0, 255).astype(np.uint8)


def setup():
    global ELS
    ELS = build()
    if MIX: build_cuts()
