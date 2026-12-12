"""India and its neighbours as paper tiles in an azimuthal equidistant projection centred on one city, for the 3D paper
diorama (paper3d.js). In this projection the straight line from the centre to any point is its true great-circle
distance, so a paper ring of radius r around the centre is exactly "everything within r km". Made for W5-05 (capitals
closer to Chennai than Delhi).

usage: paper_aeqd.py <out.js> [--center 80.2781,13.0919] [--iso LKA,MDV,BGD,NPL,BTN,MMR] [--places Colombo,...]
India's states come from hyperframes/shared/geo/india_districts.js (community datta07 data: swap in Survey of India
boundaries before publishing), dissolved and inset like paper_states.py. Neighbours come from Natural Earth 10m
admin-0, India point-of-view edition (ne_10m_admin_0_countries_ind, public domain), with India's outline cut out of
them so no neighbour card ever covers India's official outline. Places are Natural Earth 10m populated places.
Writes window.REGION = {center, R, states: [{n, c, polys}], outline, countries: [{iso, n, c, polys}],
places: [{n, x, y, km}]}; units km, x east, y north. Rings are flat [x0, y0, ...]. Needs shapely.
"""
import argparse
import json
import math
from collections import defaultdict
from pathlib import Path

from shapely.geometry import MultiPolygon, Polygon, shape
from shapely.ops import transform, unary_union

ROOT = Path(__file__).resolve().parents[1]
NE = Path("/Volumes/DarwinSSD/MMVideo/sources/geo")
R = 6371.0088


def aeqd(lon0, lat0):
    p1, l0 = math.radians(lat0), math.radians(lon0)
    def f(lon, lat, z=None):
        def one(lo, la):
            p, dl = math.radians(la), math.radians(lo) - l0
            cc = max(-1.0, min(1.0, math.sin(p1) * math.sin(p) + math.cos(p1) * math.cos(p) * math.cos(dl)))
            c = math.acos(cc)
            k = 1.0 if c < 1e-12 else c / math.sin(c)
            return (R * k * math.cos(p) * math.sin(dl),
                    R * k * (math.cos(p1) * math.sin(p) - math.sin(p1) * math.cos(p) * math.cos(dl)))
        if isinstance(lon, (float, int)):
            return one(lon, lat)
        xs, ys = zip(*(one(a, b) for a, b in zip(lon, lat)))
        return xs, ys
    return f


def gc(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[1], a[0], b[1], b[0]))
    d = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 2 * R * math.asin(math.sqrt(d))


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
            return [round(v, 1) for x, y in pts for v in (x, y)]
        out.append([flat(g.exterior.coords, True)] + [flat(h.coords, False) for h in g.interiors if Polygon(h).area > minarea])
    return out


def pt(g):
    c = g.representative_point()
    return [round(c.x, 1), round(c.y, 1)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("out")
    ap.add_argument("--center", default="80.2781,13.0919", help="lon,lat (default: Chennai, Natural Earth point)")
    ap.add_argument("--iso", default="LKA,MDV,BGD,NPL,BTN,MMR")
    ap.add_argument("--places", default="Chennai,New Delhi,Colombo,Sri Jayawardenepura Kotte,Malé,Dhaka,Kathmandu,Thimphu,Naypyidaw")
    ap.add_argument("--simp", type=float, default=3.0, help="km")
    ap.add_argument("--inset", type=float, default=0.035, help="degrees, as paper_states.py")
    ap.add_argument("--min", type=float, default=40.0, help="smallest piece kept, km^2")
    a = ap.parse_args()
    lon0, lat0 = map(float, a.center.split(","))
    P = aeqd(lon0, lat0)

    s = (ROOT / "shared" / "geo" / "india_districts.js").read_text()
    I = json.loads(s[s.index("{"): s.rindex("}") + 1])
    by = defaultdict(list)
    for d in I["districts"]:
        for r in d["rings"]:
            p = Polygon(list(zip(r[0::2], r[1::2])))
            by[d["s"]].append(p if p.is_valid else p.buffer(0))
    states, allp = [], []
    for name, ps in sorted(by.items()):
        if not name:
            allp.extend(ps); continue
        u = unary_union(ps).buffer(0.004).buffer(-0.004)
        allp.append(u)
        tile = u.buffer(-a.inset, join_style=2)
        polys = rings_of(transform(P, tile), a.simp, a.min * 0.25) if not tile.is_empty else []
        if not polys:
            polys = rings_of(transform(P, u), a.simp, 0)
        states.append({"n": name, "c": pt(transform(P, u)), "polys": polys})
    india = unary_union(allp).buffer(0.01).buffer(-0.01)
    outline = rings_of(transform(P, india), a.simp, a.min)

    ne = json.loads((NE / "ne_10m_admin_0_countries_ind.geojson").read_text())
    cut = india.buffer(0.02)
    countries = []
    for iso in a.iso.split(","):
        f = next(f for f in ne["features"] if f["properties"].get("ADM0_A3") == iso)
        g = shape(f["geometry"]).buffer(0).difference(cut)
        tile = g.buffer(-a.inset, join_style=2)
        polys = rings_of(transform(P, tile), a.simp, a.min * 0.25)
        if not polys:                                  # atolls (Maldives) are too small to inset: keep them whole, tiny
            polys = rings_of(transform(P, g), a.simp * 0.3, 0)
        countries.append({"iso": iso, "n": f["properties"]["NAME"], "c": pt(transform(P, g)), "polys": polys})

    pp = json.loads((NE / "ne_10m_populated_places_simple.geojson").read_text())
    places = []
    for n in a.places.split(","):
        f = next((f for f in pp["features"] if f["properties"]["name"] == n and
                  ("capital" in f["properties"].get("featurecla", "") or n == "Chennai")), None)
        if not f:
            print("NO PLACE", n); continue
        lo, la = f["geometry"]["coordinates"][:2]
        x, y = P(lo, la)
        places.append({"n": n, "x": round(x, 1), "y": round(y, 1), "km": round(gc((lon0, lat0), (lo, la)))})

    out = {"center": [lon0, lat0], "R": R, "states": states, "outline": outline, "countries": countries, "places": places}
    Path(a.out).write_text("window.REGION = " + json.dumps(out, separators=(",", ":"), ensure_ascii=False) + ";\n")
    nv = sum(len(r) // 2 for st in states + countries for p in st["polys"] for r in p)
    print(a.out, len(states), "states,", len(countries), "countries,", nv, "vertices,", f"{Path(a.out).stat().st_size / 1e3:.0f} kB")
    print("check: model distance from the centre = great-circle distance")
    for q in places:
        print(f"  {q['n']:28s} model {math.hypot(q['x'], q['y']):7.1f} km   great circle {q['km']:5d} km")
    for c in countries:
        print(" ", c["iso"], c["n"], len(c["polys"]), "pieces")


if __name__ == "__main__":
    main()
