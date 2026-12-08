"""GR01: one engraved map of the Arabian Sea, the Gulf and western India (16:9).
Coasts, rivers and borders come from Natural Earth 1:10m (public domain); simplified.
Borders: today's lines as a stand-in, dashed; none drawn north of 30N east of 66E (India's north is left
border-free rather than risk a wrong line). Labels use 1959-66 names (TRUCIAL STATES, MUSCAT AND OMAN)."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
import math, json
import numpy as np, cv2
from PIL import Image, ImageDraw
from lib import font

LON0, LON1, LAT0, LAT1 = 30.0, 86.0, 4.0, 38.0
COS = math.cos(math.radians(22))
K = 160.0                                              # px per degree latitude
MW = int(round((LON1 - LON0) * COS * K)); MH = int(round((LAT1 - LAT0) * K))


def M(lon, lat):
    return ((lon - LON0) * COS * K, (LAT1 - lat) * K)


CITIES = {"bombay": (72.88, 19.08), "kuwait": (47.98, 29.37), "manama": (50.59, 26.22), "doha": (51.53, 25.29),
          "dubai": (55.27, 25.20), "muscat": (58.41, 23.59), "jeddah": (39.17, 21.49)}
RIVER_MAIN = ("Indus", "Tigris", "Euphrates")


def _rings(holes=False):
    land = json.load(open(os.path.join(HERE, "geo/ne_10m_land.geojson")))
    out = []
    for ft in land["features"]:
        g = ft["geometry"]; polys = [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]
        for poly in polys:
            for ring in (poly[1:] if holes else poly[:1]):
                ring = np.array(ring, np.float64)
                if ring[:, 0].max() < LON0 - 2 or ring[:, 0].min() > LON1 + 2 or ring[:, 1].max() < LAT0 - 2 or ring[:, 1].min() > LAT1 + 2: continue
                out.append(np.stack([(ring[:, 0] - LON0) * COS * K, (LAT1 - ring[:, 1]) * K], 1))
    return out


def build(cache=None):
    cache = cache or os.path.join(HERE, "atlas_cache")
    os.makedirs(cache, exist_ok=True)
    f0 = f"{cache}/map0.png"
    if os.path.exists(f0):
        return load(cache)
    w, h = MW, MH
    rings = _rings(); hl = _rings(True)
    land = Image.new("L", (w, h), 0); d = ImageDraw.Draw(land)
    for r in rings: d.polygon([tuple(p) for p in r], fill=255)
    for r in hl: d.polygon([tuple(p) for p in r], fill=0)
    land = np.asarray(land) > 127
    inkm = np.zeros((h, w), np.float32)
    dist = cv2.distanceTransform((~land).astype(np.uint8), cv2.DIST_L2, 5)
    for d0, wd in [(8, 2.2), (19, 1.8), (32, 1.5), (48, 1.3)]:
        inkm = np.maximum(inkm, np.clip(1 - np.abs(dist - d0) / wd, 0, 1) * 0.85)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    wav = np.abs(((yy + 4 * np.sin(xx / 46)) % 22) - 11) < 1.1
    inkm = np.maximum(inkm, wav * (dist > 64) * 0.42); del wav, dist
    inkm = np.maximum(inkm, land * (np.abs(((xx + yy * 0.3) % 22) - 11) < 1.0) * 0.38)
    del xx, yy
    im = Image.fromarray((inkm * 255).astype(np.uint8)); del inkm
    d = ImageDraw.Draw(im)

    def dash(q, wd, on_len=22, period=40):
        res = np.asarray(q, np.float64); seg = np.hypot(*np.diff(res, axis=0).T); L = np.concatenate([[0], np.cumsum(seg)])
        s = np.arange(0, L[-1], 2.0); px, py = np.interp(s, L, res[:, 0]), np.interp(s, L, res[:, 1]); on = (s % period) < on_len
        for i in range(1, len(s)):
            if on[i]: d.line([(px[i - 1], py[i - 1]), (px[i], py[i])], fill=255, width=wd)
    for lon in range(35, 86, 5): dash([M(lon, LAT0), M(lon, LAT1)], 2)
    for lat in range(5, 38, 5): dash([(0, M(0, lat)[1]), (w, M(0, lat)[1])], 2)
    def runs(q, pad=400):
        ok = (q[:, 0] > -pad) & (q[:, 0] < w + pad) & (q[:, 1] > -pad) & (q[:, 1] < h + pad)
        i = 0
        while i < len(q):
            if ok[i]:
                j = i
                while j < len(q) and ok[j]: j += 1
                if j - i > 1: yield q[max(0, i - 1):min(len(q), j + 1)]
                i = j
            else: i += 1
    for r in rings + hl:
        if len(r) < 4: continue
        for q in runs(np.vstack([r, r[:1]])): d.line([tuple(p) for p in q], fill=255, width=6, joint="curve")
    # rivers (NE 10m centrelines): main rivers heavier
    rv = json.load(open(os.path.join(HERE, "geo/ne_10m_rivers_lake_centerlines.geojson")))
    for ft in rv["features"]:
        g = ft["geometry"]; nm = ft["properties"].get("name"); rk = ft["properties"].get("scalerank") or 9
        if nm not in RIVER_MAIN: continue
        for i, c in enumerate(g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]):
            heavy = False
            q = np.array([M(lo, la) for lo, la in c])
            for qq in runs(q): d.line([tuple(p) for p in qq], fill=255, width=8 if heavy else 4, joint="curve")
    # today's land borders, dashed
    bl = json.load(open(os.path.join(HERE, "geo/ne_10m_admin_0_boundary_lines_land.geojson")))
    for ft in bl["features"]:
        g = ft["geometry"]
        for c in (g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]):
            c = [p for p in c if not (p[1] > 30.0 and p[0] > 66.0)]
            if len(c) < 2: continue
            q = np.array([M(lo, la) for lo, la in c])
            for qq in runs(q, 0): dash(qq, 5, 26, 46)
    for c in CITIES.values():
        x, y = M(*c); d.ellipse([x - 11, y - 11, x + 11, y + 11], fill=255)
    # compass rose in the Arabian Sea
    cx, cy = M(64.0, 9.0); R = 130
    d.ellipse([cx - R, cy - R, cx + R, cy + R], outline=255, width=4); d.ellipse([cx - R * .8, cy - R * .8, cx + R * .8, cy + R * .8], outline=255, width=2)
    for k in range(8):
        a = k * math.pi / 4 - math.pi / 2; rr = R * (1.3 if k % 2 == 0 else 0.8)
        tip = (cx + math.cos(a) * rr, cy + math.sin(a) * rr)
        l = (cx + math.cos(a + 0.35) * R * .2, cy + math.sin(a + 0.35) * R * .2); r_ = (cx + math.cos(a - 0.35) * R * .2, cy + math.sin(a - 0.35) * R * .2)
        d.polygon([tip, l, (cx, cy)], fill=255); d.line([tip, r_, (cx, cy)], fill=255, width=3)

    def label(text, lon, lat, fname, size, sp, anchor="m"):
        f = font(fname, size); x, y = M(lon, lat)
        tw = sum(f.getlength(c) for c in text) + sp * (len(text) - 1)
        x -= tw / 2 if anchor == "m" else (tw if anchor == "r" else 0)
        for c in text:
            d.text((x, y), c, font=f, fill=235); x += f.getlength(c) + sp
    label("ARABIAN  SEA", 64.0, 15.2, "italic", 120, 24)
    label("PERSIAN  GULF", 51.6, 27.75, "italic", 46, 9)
    label("GULF  OF  OMAN", 58.9, 25.2, "italic", 40, 8)
    label("RED  SEA", 38.2, 19.6, "italic", 56, 12)
    label("INDIA", 77.6, 23.0, "serif", 150, 40)
    label("PAKISTAN", 69.0, 28.4, "serif", 80, 20)
    label("IRAN", 55.5, 31.8, "serif", 110, 30)
    label("IRAQ", 43.6, 33.0, "serif", 80, 20)
    label("SAUDI  ARABIA", 45.0, 23.8, "serif", 110, 26)
    label("KUWAIT", 47.55, 29.1, "serif", 30, 5, "r")
    label("BAHRAIN", 50.2, 26.0, "serif", 26, 4, "r")
    label("QATAR", 51.2, 25.75, "serif", 24, 3, "m")
    label("TRUCIAL  STATES", 54.4, 23.45, "serif", 30, 5)
    label("MUSCAT  AND  OMAN", 56.6, 20.3, "serif", 46, 9)
    label("BOMBAY", 73.15, 19.0, "serif", 36, 6, "l")
    label("DUBAI", 55.45, 25.45, "serif", 24, 4, "l")
    label("MUSCAT", 58.6, 23.75, "serif", 26, 4, "l")
    label("JEDDAH", 39.0, 21.65, "serif", 26, 4, "r")
    a = np.asarray(im, np.float32) / 255
    gray = (255 - a * 230).astype(np.uint8)
    cv2.imwrite(f0, gray)
    return load(cache)


def load(cache=None):
    cache = cache or os.path.join(HERE, "atlas_cache")
    g0 = cv2.imread(f"{cache}/map0.png", cv2.IMREAD_GRAYSCALE)
    mips = [g0]
    for _ in range(3): mips.append(cv2.resize(mips[-1], (mips[-1].shape[1] // 2, mips[-1].shape[0] // 2), interpolation=cv2.INTER_AREA))
    return mips


if __name__ == "__main__":
    import time; t = time.time()
    mips = build(); print(MW, MH, time.time() - t)
    cv2.imwrite(os.path.join(HERE, "out_atlas_preview.png"), mips[3])
