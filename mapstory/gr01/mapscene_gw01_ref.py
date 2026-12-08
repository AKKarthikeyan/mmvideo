"""GW01 "One River, Ten-Day Turns" - 9:16 map story on one engraved map of the Ganga basin and Bengal delta.
Claims: MMVideo/docs/geo/research/GW01-ganga-treaty/RESEARCH.md (C1-C10). Script: SCRIPT_v1.md. Every number on screen comes from there."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
import math, json
import numpy as np, cv2
from lib import *
import figures as fg
import atlas
import scene as base     # timing, cue(), pieces, cards, sfx helpers

cue, STARTS, DUR = base.cue, base.STARTS, base.DUR
SFX = []


def sfx(name, at, vol=1.0): SFX.append((name, int(at), vol))


A = atlas
MIPS = None
PAPER = SPECKS = None
P = base.P

# places (lon, lat)
FK = (87.92, 24.80); KOL = (88.36, 22.57); DHK = (90.41, 23.81); GOAL = (89.75, 23.84)


def _rivers():
    J = json.load(open(os.path.join(HERE, "geo/ne_10m_rivers_lake_centerlines.geojson")))
    g = next(ft["geometry"]["coordinates"] for ft in J["features"] if ft["properties"].get("name") == "Ganges")
    up = [tuple(p) for p in g[0] if 85.3 <= p[0] <= 87.94][::6]                     # upstream, into Farakka
    main = [tuple(p) for p in g[0] if p[0] >= 87.94][::5] + [tuple(p) for p in g[4]][::4] + [tuple(g[4][-1])]   # Farakka -> Goalundo
    hoog = [tuple(p) for p in g[1]][::6] + [tuple(p) for p in g[10]][::5]            # Farakka -> Kolkata and on (NE line)
    feeder = [p for p in hoog if p[1] >= 24.40]                                      # first ~38 km south of the barrage
    tokol = [p for p in hoog if p[1] >= KOL[1] - 0.02]
    return up, main, hoog, feeder, tokol


UP, MAIN, HOOG, FEED, TOKOL = _rivers()


# ------------------------------------------------------------------ camera
def C(lon, lat, z):
    x, y = A.M(lon, lat); return (x, y, z)


HOOK0 = C(88.9, 23.9, 0.52); HOOK1 = C(88.9, 23.8, 0.56)
FKZ = C(88.15, 24.35, 1.5); FKZ2 = C(88.12, 24.30, 1.58)
FEEDC = C(88.25, 23.70, 1.2)
MAINC = C(89.0, 24.0, 0.95); MAIN2 = C(88.95, 23.95, 0.9)
SPLIT = C(88.4, 24.3, 1.15); SPLIT2 = C(88.4, 24.25, 1.2)
CAL = C(88.7, 24.3, 0.9); CAL2 = C(88.7, 24.25, 0.95)
WIDE = C(88.8, 23.4, 0.44); WIDE2 = C(88.8, 23.4, 0.46)
FINAL = C(88.9, 23.6, 0.5); FINAL2 = C(88.9, 23.6, 0.52)

KEYS = [(0, HOOK0), (STARTS[1], HOOK1), (STARTS[1] + 26, FKZ), (STARTS[2], FKZ2), (STARTS[2] + 24, FEEDC), (STARTS[3], FEEDC),
        (STARTS[3] + 22, MAINC), (STARTS[4], MAIN2), (STARTS[5], MAIN2), (STARTS[5] + 22, SPLIT), (STARTS[7], SPLIT2),
        (STARTS[7] + 22, CAL), (STARTS[9], CAL2), (STARTS[9] + 26, WIDE), (STARTS[11], WIDE2), (STARTS[11] + 24, FINAL), (DUR, FINAL2)]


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
            x, y = S(*el["lead"], c); ox, oy = el["from"]
            st = arrow_strokes(spline([(x + ox, y + oy), (x + ox * 0.45, y + oy * 0.62), (x, y)], 20), el.get("head", 18))
        else:
            st = [spline(el["pts"], 20)]
        ink(cv, st, frac, f, weight=el.get("w", 5), key=key, color=el.get("color", INK), kind=el.get("style", "marker"), dashed=el.get("dashed", False))
    elif k == "ransom":
        x, y = anchor(el, c)
        ransom(cv, el["text"], x, y, el["size"], f, at, seed=el.get("seed", 3), every=el.get("every", 3))


def card(b, lines, until, h=None, note=None, fig=None):
    """Title card, top-left: a beige sheet with typed serif lines."""
    s = STARTS[b]
    h = h or (90 + len(lines) * 78 + (100 if note else 0))
    els = [E("sheet", s, x=330, y=60 + h / 2, w=560, h=h, seed=80 + b, ang=-1.2, until=until),
           E("fig", s + 2, x=110, y=92, text=fig or f"FIG. {b + 1:02d}", until=until)]
    for i, (text, at) in enumerate(lines):
        els.append(E("title", at, x=78, y=120 + i * 78, text=text, size=68, until=until))
    if note:
        els.append(E("note", note[1], x=90, y=120 + len(lines) * 78 + 4, text=note[0], size=74, ang=-3, until=until))
    return els


def build():
    global MIPS
    base.build_pieces()
    for name, pic, sc, kw in [("treaty_m", fg.declaration(), 0.3, dict(ht=False, tint=CREAM)), ("barrage_m", fg.barrage(), 0.52, {}),
                              ("ship_m", fg.ship(), 0.44, {}), ("pot_m", fg.water_pot(), 0.62, {}), ("clock_m", fg.clock(), 0.55, {}),
                              ("quill_m", fg.quill(), 0.5, {})]:
        P[name] = base.piece_from(pic, sc, **kw)
    MIPS = atlas.build()
    els = []
    # ---- 0: In December 1996, India and Bangladesh signed a deal to share one river.   (C1)
    e = STARTS[1]
    els += card(0, [("1996:", cue(0, "1996", -4)), ("one river,", cue(0, "signed", -4)), ("two countries.", cue(0, "share", 4))], e)
    els += [
        E("ransom", cue(0, "december", -2), x=560, y=1520, text="DEC 1996", size=130, seed=5, every=3, until=e + 4),
        E("fig", cue(0, "india", -2), ll=(86.0, 24.0), text="INDIA", size=30, until=e),
        E("fig", cue(0, "bangladesh", -2), ll=(89.6, 23.2), text="BANGLADESH", size=30, until=e),
        E("piece", cue(0, "signed", -2), name="treaty_m", x=900, y=1300, ang=6, until=e + 4),
        E("ink", cue(0, "river", -6), path=UP + MAIN, w=24, color=YEL, style="highlight", dur=20, until=STARTS[3]),
    ]
    # ---- 1: The place is Farakka, a barrage on the Ganga in West Bengal.   (C10)
    e = STARTS[2]; s = STARTS[1]
    els += card(1, [("The place:", s + 6), ("Farakka.", cue(1, "farakka", -4))], e)
    els += [
        E("ink", cue(1, "farakka", 2), circle=FK, r=(60, 50), seed=3, w=6, dur=10, until=e + 10),
        E("piece", cue(1, "barrage", -2), name="barrage_m", ll=FK, dx=190, dy=330, ang=-2, until=e),
        E("fig", cue(1, "barrage", 6), ll=FK, dx=190, dy=460, text="FARAKKA BARRAGE", size=28, until=e),
        E("fig", cue(1, "west", -2), ll=FK, dx=190, dy=505, text="MURSHIDABAD, WEST BENGAL", size=20, until=e),
        E("ink", cue(1, "ganga", -6), path=UP[-8:] + [FK], w=6, arrow=True, dur=12, until=e),
        E("fig", cue(1, "ganga", 0), ll=UP[-8], dy=-60, text="GANGA", size=26, until=e),
    ]
    # ---- 2: Its feeder canal takes 40,000 cusecs, mainly to keep Kolkata's port working.   (C8)
    e = STARTS[3]; s = STARTS[2]
    els += card(2, [("Feeder canal:", s + 4), ("40,000 cusecs.", cue(2, "40000", -4))], e)
    els += [
        E("ink", cue(2, "feeder", -4), path=TOKOL, w=22, color=YEL, style="highlight", dur=cue(2, "kolkatas", 0) - cue(2, "feeder", -4), until=STARTS[4]),
        E("fig", cue(2, "canal", -2), ll=FEED[len(FEED) // 2], dx=-230, dy=10, text="FEEDER CANAL", size=26, until=e),
        E("fig", cue(2, "canal", 6), ll=FEED[len(FEED) // 2], dx=-230, dy=48, text="38.38 KM", size=20, until=e),
        E("ink", cue(2, "kolkatas", 0), circle=KOL, r=(52, 44), seed=4, w=6, dur=10, until=e),
        E("piece", cue(2, "port", -4), name="ship_m", ll=KOL, dx=170, dy=170, ang=-3, until=e),
        E("fig", cue(2, "port", 4), ll=KOL, dx=170, dy=285, text="KOLKATA PORT", size=26, until=e),
        E("fig", cue(2, "working", -2), x=540, y=1830, text="FARAKKA BARRAGE PROJECT, MINISTRY OF JAL SHAKTI", size=16, until=e),
    ]
    # ---- 3: The main river flows on into Bangladesh.   (map)
    e = STARTS[4]; s = STARTS[3]
    els += card(3, [("The main river:", s + 4), ("into Bangladesh.", cue(3, "bangladesh", -6))], e)
    els += [
        E("ink", cue(3, "main", -2), path=MAIN, w=26, color=YEL, style="highlight", dur=cue(3, "bangladesh", 2) - cue(3, "main", -2), until=STARTS[5] + 4),
        E("fig", cue(3, "bangladesh", 0), ll=GOAL, dx=-40, dy=110, text="TOWARDS GOALUNDO", size=22, until=e),
        E("fig", cue(3, "into", -2), ll=FK, dx=-10, dy=-120, text="FARAKKA", size=24, until=e),
    ]
    # ---- 4: The treaty shares that water only from January to May, in ten-day turns.   (C3)
    e = STARTS[5]; s = STARTS[4]
    SX, SY = 540, 1560
    els += card(4, [("Shared only:", s + 4), ("Jan to May.", cue(4, "january", -6))], e)
    els += [
        E("sheet", cue(4, "shares", -6), x=SX, y=SY, w=900, h=300, seed=44, ang=0.8, until=e),
        E("title", cue(4, "january", -4), x=SX, y=SY - 100, text="1 JANUARY  -  31 MAY", size=56, font="serifb", anchor="mt", cps=1.5, until=e),
        E("piece", cue(4, "only", -2), name="clock_m", x=900, y=1240, ang=8, until=e),
        E("fig", cue(4, "tenday", 4), x=SX, y=SY + 105, text="TEN-DAY PERIODS  ·  ART. II", size=22, until=e),
    ]
    for i in range(15):
        x = SX - 392 + i * 56
        els.append(E("ink", cue(4, "tenday", -4) + i, pts=[(x, SY + 10), (x, SY + 58)], w=5, dur=4, until=e))
    # ---- 5: When the river runs low, it is split half and half.   (C4)
    s = STARTS[5]; e6 = STARTS[7]
    PY = 1470
    els += card(5, [("Low flow:", cue(5, "low", -6)), ("half each.", cue(5, "half", -4))], STARTS[6])
    els += [
        E("ink", cue(5, "river", -4), path=TOKOL, w=22, color=YEL, style="highlight", dur=14, until=e6),
        E("ink", cue(5, "runs", 0), path=MAIN, w=22, color=YEL, style="highlight", dur=14, until=e6),
        E("sheet", cue(5, "river", -6), x=540, y=PY, w=900, h=560, seed=71, ang=-0.8, until=e6),
        E("piece", cue(5, "river", -2), name="pot_m", x=320, y=PY - 90, ang=-4, until=e6),
        E("piece", cue(5, "runs", 0), name="pot_m", x=760, y=PY - 90, ang=5, until=e6),
        E("fig", cue(5, "river", 4), x=320, y=PY + 70, text="INDIA", size=30, until=e6),
        E("fig", cue(5, "runs", 6), x=760, y=PY + 70, text="BANGLADESH", size=30, until=e6),
        E("note", cue(5, "half", -2), x=230, y=PY + 110, text="50%", size=84, ang=-4, until=STARTS[6]),
        E("note", cue(5, "half", -2, nth=1), x=680, y=PY + 110, text="50%", size=84, ang=3, until=STARTS[6]),
        E("fig", cue(5, "split", 0), x=540, y=PY + 258, text="ANNEXURE I: 70,000 CUSECS OR LESS", size=18, until=STARTS[6]),
    ]
    # ---- 6: When it runs high, India takes 40,000 cusecs, and Bangladesh gets the rest.   (C4)
    s = STARTS[6]
    els += card(6, [("High flow:", cue(6, "high", -6)), ("India 40,000.", cue(6, "40000", -4))], e6)
    els += [
        E("note", cue(6, "40000", -2), x=170, y=PY + 110, text="40,000", size=74, ang=-4, until=e6),
        E("fig", cue(6, "cusecs", 0), x=320, y=PY + 200, text="CUSECS", size=22, until=e6),
        E("note", cue(6, "rest", -4), x=630, y=PY + 110, text="the rest", size=74, ang=3, until=e6),
        E("fig", cue(6, "high", 0), x=540, y=PY + 258, text="ANNEXURE I: 75,000 CUSECS OR MORE", size=18, until=e6),
    ]
    # ---- 7: And from the eleventh of March to the tenth of May...   (C5)
    s = STARTS[7]; e9 = STARTS[9]
    CX, CY = 540, 1560
    cells = [("11-20", "MAR", "BANGLADESH"), ("21-31", "MAR", "INDIA"), ("1-10", "APR", "BANGLADESH"),
             ("11-20", "APR", "INDIA"), ("21-30", "APR", "BANGLADESH"), ("1-10", "MAY", "INDIA")]
    els += card(7, [("11 March", cue(7, "eleventh", -4)), ("to 10 May.", cue(7, "tenth", -4))], STARTS[8])
    els += [E("sheet", cue(7, "eleventh", -8), x=CX, y=CY, w=960, h=330, seed=57, ang=-0.6, until=e9)]
    for i, (d, m, who) in enumerate(cells):
        x = CX - 400 + i * 160
        els += [E("title", cue(7, "march", -6) + i * 5, x=x, y=CY - 120, text=d, size=40, font="serifb", anchor="mt", cps=2, until=e9),
                E("title", cue(7, "march", -6) + i * 5 + 3, x=x, y=CY - 72, text=m, size=34, anchor="mt", cps=2, until=e9),
                E("fig", cue(8, "alternate", -2) + i * 7, x=x, y=CY + 40, text=who, size=15, until=e9)]
        if i: els.append(E("ink", cue(7, "march", -6) + i * 5, pts=[(x - 80, CY - 130), (x - 80, CY + 80)], w=3, dur=4, until=e9))
        if who == "BANGLADESH":
            els.append(E("ink", cue(8, "alternate", 0) + i * 7, pts=[(x - 70, CY + 40), (x + 70, CY + 42)], w=22, color=YEL, style="highlight", dur=6, until=e9))
    # ---- 8: each side is guaranteed 35,000 cusecs, in alternate ten-day turns.   (C5)
    s = STARTS[8]
    els += card(8, [("Guaranteed,", s + 4), ("each side:", cue(8, "guaranteed", 0))], e9)
    els += [
        E("ransom", cue(8, "35000", -6), x=540, y=1150, text="35,000", size=170, seed=4, every=3, until=e9),
        E("title", cue(8, "cusecs", -2), x=540, y=1300, text="CUSECS", size=56, font="serifb", anchor="mt", cps=1.4, sp=8, until=e9),
        E("fig", cue(8, "tenday", 4), x=540, y=1790, text="ANNEXURE I AND II, GANGA WATER TREATY 1996", size=17, until=e9),
    ]
    # ---- 9: The treaty ran for thirty years from the day it was signed.   (C2)
    s = STARTS[9]; e = STARTS[10]
    els += card(9, [("Thirty years", cue(9, "thirty", -6)), ("from signing.", cue(9, "years", -2))], e)
    els += [
        E("sheet", cue(9, "treaty", -4), x=540, y=1540, w=860, h=360, seed=61, ang=0.9, until=e),
        E("ransom", cue(9, "thirty", -4), x=540, y=1480, text="30 YEARS", size=120, seed=6, every=3, until=e),
        E("title", cue(9, "years", 0), x=540, y=1585, text="SIGNED 12 DEC 1996", size=50, font="serifb", anchor="mt", cps=2, until=e),
        E("fig", cue(9, "signed", -6), x=540, y=1690, text="ARTICLE XII", size=22, until=e),
        E("piece", cue(9, "treaty", 0), name="treaty_m", ll=FK, dx=40, dy=-10, ang=-6, until=e),
    ]
    # ---- 10: Renewing it needs both countries to agree.   (C2)
    s = STARTS[10]; e = STARTS[11]
    QX, QY = 540, 1500
    els += card(10, [("Renewal:", s + 4), ("both must agree.", cue(10, "both", -4))], e)
    els += [
        E("sheet", cue(10, "renewing", -6), x=QX, y=QY, w=920, h=460, seed=66, ang=-0.7, until=e),
        E("title", cue(10, "renewing", -2), x=QX - 400, y=QY - 175, text="“renewable on the basis", size=54, cps=1.8, until=e),
        E("title", cue(10, "renewing", 22), x=QX - 400, y=QY - 105, text="of mutual consent”", size=54, cps=1.8, until=e),
        E("ink", cue(10, "needs", -2), pts=[(QX - 300, QY - 35), (QX - 40, QY - 39), (QX + 80, QY - 33)], w=28, color=YEL, style="highlight", dur=10, until=e),
        E("ink", cue(10, "both", -2), pts=[(QX - 380, QY + 95), (QX - 60, QY + 92)], w=4, dur=8, until=e),
        E("ink", cue(10, "both", 4), pts=[(QX + 60, QY + 95), (QX + 380, QY + 92)], w=4, dur=8, until=e),
        E("fig", cue(10, "countries", -4), x=QX - 220, y=QY + 135, text="INDIA", size=24, until=e),
        E("fig", cue(10, "countries", 2), x=QX + 220, y=QY + 135, text="BANGLADESH", size=24, until=e),
        E("piece", cue(10, "agree", -4), name="quill_m", x=QX + 300, y=QY + 30, ang=8, until=e),
        E("fig", cue(10, "renewing", 6), x=QX, y=QY + 195, text="ARTICLE XII", size=20, until=e),
    ]
    # ---- 11: The next sharing season would begin on the first of January.   (C3, loop)
    s = STARTS[11]
    els += card(11, [("Next season:", s + 4), ("1 January.", cue(11, "january", -6))], DUR + 1)
    els += [
        E("ink", cue(11, "sharing", -4), path=UP + MAIN, w=24, color=YEL, style="highlight", dur=20),
        E("piece", cue(11, "season", -2), name="clock_m", x=880, y=1200, ang=-6),
        E("sheet", cue(11, "begin", -8), x=540, y=1560, w=820, h=250, seed=90, ang=0.8),
        E("ransom", cue(11, "first", -4), x=540, y=1560, text="1 JAN", size=140, seed=6, every=3),
        E("fig", cue(11, "january", 6), x=540, y=1720, text="ART. II: 1 JANUARY - 31 MAY", size=20),
    ]
    els = [e for e in els if e.get("until", 1) > 0]
    for i, e in enumerate(els): e["id"] = ("m", i)
    for e in els:
        k, at = e["kind"], e["at"]
        if e.get("silent"): continue
        if k == "piece" and e.get("name") == "coin_m": sfx("coin", at, 0.5)
        elif k in ("piece", "clip") and e.get("slap", True): sfx("slap", at, 0.45)
        elif k in ("sheet", "fig"): sfx("slap", at, 0.35)
        elif k == "title": sfx("type", at, 0.45)
        elif k == "note": sfx("marker", at, 0.55)
        elif k == "ink": sfx("scribble" if e.get("style") == "highlight" else "marker", at, 0.35 if e.get("style") == "highlight" else 0.45)
        elif k == "mover": sfx("slide", at, 0.5)
        elif k == "ransom":
            for i, ch in enumerate(e["text"]):
                if ch not in " .,": sfx("snip" if i % 2 else "slap", at + i * e.get("every", 3), 0.34 if i % 2 else 0.38)
    for (f0, a), (f1, b) in zip(KEYS, KEYS[1:]):
        if a != b and f1 - f0 < 40: sfx("slide", f0, 0.35)
    return els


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
    cv *= PAPER[..., None]
    cv *= SPECKS[(f // 8) % 3][..., None] * 0.35 + 0.65
    return np.clip(cv, 0, 255).astype(np.uint8)


def setup():
    global ELS
    ELS = build()
