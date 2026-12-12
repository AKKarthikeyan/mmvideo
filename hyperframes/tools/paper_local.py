"""A local paper map for the 3D paper look: India's states near one point, clipped to a disc around it, with finer
detail for named states. Made for W5-06 (Chandigarh, a 12 km-wide Union Territory between Punjab and Haryana), where
paper_aeqd.py's whole-India settings (3 km simplification, 3.5 km inset) would erase the city.

usage: paper_local.py <out.js> --center 76.78,30.73 --radius 380 [--fine Chandigarh:0.05,Punjab:0.25,...] [--simp 1.2]
       [--inset 0.004] [--near "Chandigarh>Himachal Pradesh"]
Projection: azimuthal equidistant centred on --center (paper_aeqd.aeqd), units km, x east, y north. States come from
hyperframes/shared/geo/india_districts.js (community datta07 data showing India's full official outline: swap in Survey
of India boundaries before publishing), dissolved, clipped to the disc and inset so a seam shows between tiles. No
neighbouring country is drawn. --near writes the closest pair of points between two states (for a paper ruler).
Writes window.REGION = {center, states: [{n, c, area, polys}], outline, near: [{a, b, km, pa, pb}]}. Needs shapely.
"""
import argparse, json, math, sys
from collections import defaultdict
from pathlib import Path
from shapely.geometry import Point, Polygon
from shapely.ops import nearest_points, transform, unary_union

sys.path.insert(0, str(Path(__file__).resolve().parent))
from paper_aeqd import aeqd, pt, rings_of  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("out")
    ap.add_argument("--center", default="76.7781,30.7219", help="lon,lat (default: Chandigarh, Natural Earth point)")
    ap.add_argument("--radius", type=float, default=380, help="km")
    ap.add_argument("--fine", default="Chandigarh:0.05,Punjab:0.25,Haryana:0.25,Himachal Pradesh:0.3")
    ap.add_argument("--simp", type=float, default=1.2, help="km, for states not in --fine")
    ap.add_argument("--inset", type=float, default=0.004, help="degrees")
    ap.add_argument("--near", default="Chandigarh>Himachal Pradesh")
    a = ap.parse_args()
    lon0, lat0 = map(float, a.center.split(","))
    P = aeqd(lon0, lat0)
    fine = {k: float(v) for k, v in (x.rsplit(":", 1) for x in a.fine.split(",") if x)}
    disc = Point(0, 0).buffer(a.radius, resolution=64)

    s = (ROOT / "shared" / "geo" / "india_districts.js").read_text()
    I = json.loads(s[s.index("{"): s.rindex("}") + 1])
    by = defaultdict(list)
    for d in I["districts"]:
        for r in d["rings"]:
            p = Polygon(list(zip(r[0::2], r[1::2])))
            by[d["s"]].append(p if p.is_valid else p.buffer(0))
    states, whole, allp = [], {}, []
    for name, ps in sorted(by.items()):
        u = unary_union(ps).buffer(0.002).buffer(-0.002)
        km = transform(P, u)
        if not km.intersects(disc):
            continue
        whole[name] = km
        allp.append(km.intersection(disc))
        tile = transform(P, u.buffer(-a.inset, join_style=2)).intersection(disc)
        sp = fine.get(name, a.simp)
        polys = rings_of(tile, sp, 0.5) if not tile.is_empty else []
        if polys:
            states.append({"n": name, "c": pt(km.intersection(disc)), "area": round(km.area, 1), "polys": polys})
    outline = rings_of(unary_union(allp).buffer(0.3).buffer(-0.3), 0.6, 2)
    near = []
    for pair in a.near.split(";"):
        if not pair:
            continue
        x, y = pair.split(">")
        pa, pb = nearest_points(whole[x], whole[y])
        near.append({"a": x, "b": y, "km": round(pa.distance(pb), 2), "pa": [round(pa.x, 2), round(pa.y, 2)], "pb": [round(pb.x, 2), round(pb.y, 2)]})
    out = {"center": [lon0, lat0], "radius": a.radius, "states": states, "outline": outline, "near": near}
    Path(a.out).write_text("window.REGION = " + json.dumps(out, separators=(",", ":"), ensure_ascii=False) + ";\n")
    nv = sum(len(r) // 2 for st in states for p in st["polys"] for r in p)
    print(a.out, len(states), "states,", nv, "vertices,", f"{Path(a.out).stat().st_size / 1e3:.0f} kB")
    for st in states:
        print(f"  {st['n']:22s} centre {st['c']}  area {st['area']:9.1f} km2  pieces {len(st['polys'])}")
    for n in near:
        print(f"  nearest {n['a']} -> {n['b']}: {n['km']} km  {n['pa']} -> {n['pb']}")


if __name__ == "__main__":
    main()
