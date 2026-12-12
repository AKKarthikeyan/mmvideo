"""Stepped paper mount around India for the paper look: the national outline from states.js (km units), buffered
outward in steps and cut as flat rings. A design frame, not sea or land: no neighbours, no borders.
usage: paper_mount.py <states.js | region.js> <out.js> [km ...]   (region.js from paper_aeqd.py: India plus its neighbour cards)   (default steps 45 100 170)"""
import json, sys
from shapely.geometry import Polygon, MultiPolygon
from shapely.ops import unary_union

src, out = sys.argv[1], sys.argv[2]
steps = [float(x) for x in sys.argv[3:]] or [45, 100, 170]
txt = open(src, encoding="utf-8").read()
ST = json.loads(txt[txt.index("{"): txt.rindex("}") + 1])
ring = lambda f: [(f[i], f[i + 1]) for i in range(0, len(f), 2)]
polys = [Polygon(ring(p[0]), [ring(h) for h in p[1:]]) for p in ST["outline"]]
polys += [Polygon(ring(p[0]), [ring(h) for h in p[1:]]) for c in ST.get("countries", []) for p in c["polys"]]   # paper_aeqd.py: neighbours too
land = unary_union([p.buffer(0) for p in polys])
levels = []
for km in steps:
    g = land.buffer(km, resolution=16).simplify(km * 0.06)
    gs = list(g.geoms) if isinstance(g, MultiPolygon) else [g]
    lv = []
    for p in gs:
        if p.area < (km * 0.8) ** 2:
            continue
        lv.append([[round(v, 1) for xy in list(p.exterior.coords)[:-1] for v in xy]])
    levels.append({"km": km, "polys": lv})
    print(f"{km:5.0f} km: {len(lv)} piece(s), {sum(len(x[0]) // 2 for x in lv)} points")
open(out, "w", encoding="utf-8").write("window.MOUNT = " + json.dumps(levels, separators=(",", ":")) + ";\n")
