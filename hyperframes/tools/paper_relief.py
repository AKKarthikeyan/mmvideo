"""Paper relief layers: real elevation cut into stacked contour sheets, for the 3D paper look (paper3d.js).

usage: paper_relief.py <lat0> <lat1> <lon0> <lon1> <out.js> [--zoom 13] [--step 150] [--res 15] [--base 0]
Writes window.RELIEF = {step, res, lat0..lon1, latc, lonc, kx, ky (metres per degree), x0, x1, y0, y1 (metres, east and
north of the centre), base, layers: [{e, polys: [[outer, hole, ...], ...]}], grid: {w, h, dem (base64 Int16, row 0 = north)}}.
Each layer is the land at or above e, cut from the elevation grid with rasterio, simplified (Ramer-Douglas-Peucker)
and rounded (Chaikin) so it reads as a hand-cut sheet. Rings are in metres, outer rings counter-clockwise.
Elevation: AWS Terrain Tiles (terrarium; SRTM and other public sources), cached in out/hyperframes/cache/.
"""
import argparse
import base64
import json
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from rasterio import features

sys.path.insert(0, str(Path(__file__).resolve().parent))
from terrain_dem import CACHE, TILE, fetch, tile_xy  # noqa: E402


def mosaic(lat0, lat1, lon0, lon1, z):
    x0, y0 = tile_xy(lat1, lon0, z)
    x1, y1 = tile_xy(lat0, lon1, z)
    mos = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), np.float32)
    for x in range(x0, x1 + 1):
        for y in range(y0, y1 + 1):
            png = fetch(TILE.format(z=z, x=x, y=y), CACHE / f"terrarium/{z}_{x}_{y}.png")
            t = np.asarray(Image.open(png).convert("RGB")).astype(np.float32)
            mos[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = t[..., 0] * 256 + t[..., 1] + t[..., 2] / 256 - 32768
    return mos, x0, y0


def sample(mos, x0, y0, z, lats, lons):
    n = 2 ** z
    gx, gy = np.meshgrid((lons + 180) / 360 * n * 256 - x0 * 256,
                         (1 - np.arcsinh(np.tan(np.radians(lats))) / math.pi) / 2 * n * 256 - y0 * 256)
    ix, iy = np.floor(gx).astype(int), np.floor(gy).astype(int)
    fx, fy = gx - ix, gy - iy
    at = lambda yy, xx: mos[np.clip(yy, 0, mos.shape[0] - 1), np.clip(xx, 0, mos.shape[1] - 1)]
    return at(iy, ix) * (1 - fx) * (1 - fy) + at(iy, ix + 1) * fx * (1 - fy) + at(iy + 1, ix) * (1 - fx) * fy + at(iy + 1, ix + 1) * fx * fy


def blur(a, k=1):
    p = np.pad(a, k, mode="edge")
    out = np.zeros_like(a)
    for dy in range(-k, k + 1):
        for dx in range(-k, k + 1):
            out += p[k + dy:k + dy + a.shape[0], k + dx:k + dx + a.shape[1]]
    return out / (2 * k + 1) ** 2


def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    a, b = pts[0], pts[-1]
    ab = b - a
    nrm = np.hypot(*ab)
    v = pts - a
    d = np.abs(ab[0] * v[:, 1] - ab[1] * v[:, 0]) / nrm if nrm > 0 else np.hypot(*v.T)
    i = int(np.argmax(d))
    if d[i] > eps:
        return np.vstack([rdp(pts[:i + 1], eps)[:-1], rdp(pts[i:], eps)])
    return np.vstack([a, b])


def ring_clean(ring, eps, chaikin=2):
    pts = np.asarray(ring, float)[:-1]
    if len(pts) < 4:
        return None
    # split the closed ring at its two farthest points so RDP keeps both
    j = int(np.argmax(np.hypot(*(pts - pts[0]).T)))
    s = np.vstack([rdp(np.vstack([pts[:j + 1]]), eps)[:-1], rdp(np.vstack([pts[j:], pts[:1]]), eps)[:-1]])
    if len(s) < 4:
        return None
    for _ in range(chaikin):
        nxt = np.roll(s, -1, axis=0)
        s = np.empty((len(s) * 2, 2))
        s[0::2] = 0.75 * np.roll(nxt, 1, axis=0) + 0.25 * nxt
        s[1::2] = 0.25 * np.roll(nxt, 1, axis=0) + 0.75 * nxt
    return s


def area(r):
    x, y = r[:, 0], r[:, 1]
    return 0.5 * (np.dot(x, np.roll(y, -1)) - np.dot(y, np.roll(x, -1)))


def main():
    ap = argparse.ArgumentParser()
    for k in ("lat0", "lat1", "lon0", "lon1"):
        ap.add_argument(k, type=float)
    ap.add_argument("out")
    ap.add_argument("--zoom", type=int, default=13)
    ap.add_argument("--step", type=float, default=150)
    ap.add_argument("--res", type=float, default=15)
    ap.add_argument("--base", type=float, default=0, help="lowest layer (default: the first level above the grid minimum)")
    a = ap.parse_args()
    latc, lonc = (a.lat0 + a.lat1) / 2, (a.lon0 + a.lon1) / 2
    ky, kx = 110574.0, 111320.0 * math.cos(math.radians(latc))
    xw, yh = (a.lon1 - a.lon0) * kx, (a.lat1 - a.lat0) * ky
    W, Hh = int(xw / a.res) + 1, int(yh / a.res) + 1
    mos, x0, y0 = mosaic(a.lat0, a.lat1, a.lon0, a.lon1, a.zoom)
    dem = sample(mos, x0, y0, a.zoom, np.linspace(a.lat1, a.lat0, Hh), np.linspace(a.lon0, a.lon1, W))
    dem = blur(blur(dem.astype(np.float32)))
    lo = a.base or math.ceil(dem.min() / a.step) * a.step
    levels = np.arange(lo, dem.max(), a.step)
    px = lambda r: np.column_stack([r[:, 0] * a.res - xw / 2, yh / 2 - r[:, 1] * a.res])
    layers, nv = [], 0
    for e in levels:
        m = (dem >= e).astype(np.uint8)
        polys = []
        for geom, v in features.shapes(m, mask=m.astype(bool), connectivity=8):
            rings = []
            for k, ring in enumerate(geom["coordinates"]):
                r = ring_clean(ring, 0.9)
                if r is None:
                    if k == 0:
                        break
                    continue
                r = px(r)
                ar = area(r)
                if k == 0 and abs(ar) < (4 * a.res) ** 2 * 2:
                    break
                if k > 0 and abs(ar) < (4 * a.res) ** 2:
                    continue
                if (k == 0) != (ar > 0):
                    r = r[::-1]
                rings.append(np.round(r).astype(int).tolist())
            if rings:
                polys.append(rings)
                nv += sum(len(r) for r in rings)
        if polys:
            layers.append({"e": int(e), "polys": polys})
    g = dem[::2, ::2]
    out = {"step": a.step, "res": a.res, "lat0": a.lat0, "lat1": a.lat1, "lon0": a.lon0, "lon1": a.lon1, "latc": latc, "lonc": lonc,
           "kx": round(kx, 3), "ky": ky, "x0": round(-xw / 2), "x1": round(xw / 2), "y0": round(-yh / 2), "y1": round(yh / 2),
           "base": int(lo - a.step), "layers": layers,
           "grid": {"w": g.shape[1], "h": g.shape[0], "dem": base64.b64encode(np.round(g).astype(np.int16).tobytes()).decode()}}
    Path(a.out).write_text("window.RELIEF = " + json.dumps(out, separators=(",", ":")) + ";\n")
    print(a.out, f"{W}x{Hh} px at {a.res} m;", f"{dem.min():.0f}-{dem.max():.0f} m;", len(layers), "layers;", nv, "vertices;",
          f"{Path(a.out).stat().st_size / 1e6:.2f} MB")


if __name__ == "__main__":
    main()
