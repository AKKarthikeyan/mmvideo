"""India's states as paper tiles, for the 3D paper diorama (paper3d.js): one polygon set per state, cut a little
inside its border so the tiles show a seam, plus the national outline for the base card.

usage: paper_states.py <out.js> [--simp 0.03] [--inset 0.035] [--min 0.02]
Reads hyperframes/shared/geo/india_districts.js (window.INDIA, built by india_districts.py from the community
datta07/INDIAN-SHAPEFILES districts: swap in Survey of India boundaries before publishing).
Writes window.STATES = {lon0, lat0, kx, ky, states: [{n, c: [x, y], polys: [[outer, hole, ...], ...]}], outline: [...]}
in km: x east, y north of (lon0, lat0), kx/ky km per degree. Rings are flat [x0, y0, x1, y1, ...]. Needs shapely.
"""
import argparse
import json
import math
from collections import defaultdict
from pathlib import Path

from shapely.geometry import Polygon, MultiPolygon
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parents[1]
LON0, LAT0 = 80.0, 22.0
KY = 110.57
KX = 111.32 * math.cos(math.radians(LAT0))


def rings_of(geom, simp, minarea):
    out = []
    geoms = geom.geoms if isinstance(geom, MultiPolygon) else [geom]
    for g in geoms:
        if g.is_empty or g.area < minarea:
            continue
        g = g.simplify(simp, preserve_topology=True)
        if g.is_empty:
            continue
        def flat(cs, ccw):
            pts = list(cs)[:-1]
            a = sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1]))
            if (a > 0) != ccw:
                pts = pts[::-1]
            return [v for x, y in pts for v in (round((x - LON0) * KX, 1), round((y - LAT0) * KY, 1))]
        rs = [flat(g.exterior.coords, True)] + [flat(h.coords, False) for h in g.interiors if Polygon(h).area > minarea]
        out.append(rs)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("out"); ap.add_argument("--simp", type=float, default=0.03)
    ap.add_argument("--inset", type=float, default=0.035); ap.add_argument("--min", type=float, default=0.02)
    a = ap.parse_args()
    s = (ROOT / "shared" / "geo" / "india_districts.js").read_text()
    I = json.loads(s[s.index("{"): s.rindex("}") + 1])
    by = defaultdict(list)
    for d in I["districts"]:
        for r in d["rings"]:
            p = Polygon(list(zip(r[0::2], r[1::2])))
            if not p.is_valid:
                p = p.buffer(0)
            by[d["s"]].append(p)
    states, allp = [], []
    for name, ps in sorted(by.items()):
        if not name:                                             # unnamed border slivers: only in the outline
            allp.extend(ps); continue
        u = unary_union(ps).buffer(0.004).buffer(-0.004)          # close slivers between districts
        allp.append(u)
        tile = u.buffer(-a.inset, join_style=2)
        polys = rings_of(tile, a.simp, a.min * 0.25)
        if not polys:                                            # too small to inset (Delhi, Chandigarh, islands): keep as is
            polys = rings_of(u, a.simp, 0)
        c = u.representative_point()
        states.append({"n": name, "c": [round((c.x - LON0) * KX, 1), round((c.y - LAT0) * KY, 1)], "polys": polys})
    outline = rings_of(unary_union(allp).buffer(0.01).buffer(-0.01), a.simp, a.min)
    out = {"lon0": LON0, "lat0": LAT0, "kx": round(KX, 4), "ky": KY, "states": states, "outline": outline}
    Path(a.out).write_text("window.STATES = " + json.dumps(out, separators=(",", ":")) + ";\n")
    nv = sum(len(r) // 2 for st in states for p in st["polys"] for r in p)
    print(a.out, len(states), "states,", nv, "vertices,", f"{Path(a.out).stat().st_size / 1e3:.0f} kB")
    for st in states:
        print(" ", st["n"], len(st["polys"]))


if __name__ == "__main__":
    main()
