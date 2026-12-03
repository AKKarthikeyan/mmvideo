#!/usr/bin/python3
"""Builder's one fix round on the final (26 Nov 2026), from REVIEW.md. Run from MMVideo root AFTER gas_mkfinal.py:
  1. new pictures into public/ + GasMedia.ts + media/rights.json (neutral LNG carrier, IGL's own CNG car image, a truck,
     a crowded Indian street, MNGL's own plant image) and the Delhi NCT boundary from Natural Earth (public domain)
  2. GasShotsFinal.ts = GasShots.ts with the reviewer's picture fixes (GasShots.ts itself, used by the approved v1, is untouched)
  3. patches GasFinal.tsx: stickers and centre words end at the picture cut, board logo stamps inside the safe area, call
     page inside 96-1824 px, paper backing on the band and disclaimer, bigger lanes and ships drawings, full-size IGL logo
     inside boards, gap labels kept inside the board, real Delhi map base, drawn pipes under the crowded street.
No wording, voice or order changes."""
import json, os, shutil, sys
from PIL import Image, ImageFilter
ROOT = os.getcwd(); PUB = "public/voxplus/gastwomoats/m/"; MED = "out/productions/mm-gas-two-moats/media/"; C = MED + "cand/"
NOW = "2026-11-26T23:30:00+05:30"

# ---------------------------------------------------------------- 1. media
def put(name, src, long_side, crop=None, upscale_ok=True):
    im = Image.open(src).convert("RGB")
    if crop: im = im.crop(crop)
    f = long_side / max(im.size)
    if f < 1: im = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS)
    elif f > 1 and upscale_ok:
        mid = im.resize((round(im.width * f ** 0.5), round(im.height * f ** 0.5)), Image.LANCZOS)
        im = mid.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.6, percent=50, threshold=3))
    im.save(PUB + name + ".jpg", quality=90); im.save(MED + name + ".jpg", quality=90)
    return {"w": im.width, "h": im.height, "f": "m/" + name + ".jpg"}
truck = json.load(open(C + "fix/truck.json"))
NEW = {
  "lng_bonny": (C + "commons/LNG_BONNY_jpg.jpg", 1800, None, {"source": "https://commons.wikimedia.org/wiki/File:LNG_BONNY.jpg", "basis": "Public domain",
     "credit": "Pline (photo personnelle)", "purpose": "a neutral LNG carrier (not Petronet's) for 'buys a lot from abroad' and 'India kept buying'"}),
  "car_cng": (C + "ar/igl25_p004_x49.png", 1600, None, {"source": "Indraprastha Gas Ltd Annual Report 2024-25, p.4",
     "file_url": "productions/mm-gas-two-moats/research/sources/IGL1_03092025125320_IGLAnnualrerport2425.pdf",
     "basis": "fair dealing s.52(1)(a) Copyright Act (review/reporting); company's own published image", "credit": "Indraprastha Gas Ltd",
     "purpose": "a private car filling up (company image), only under 'IGL says private cars are its biggest CNG buyers'"}),
  "truck": (C + "fix/truck.jpg", 1800, None, {"source": truck["source"], "file_url": truck["file_url"], "basis": truck["licence"], "credit": truck["artist"],
     "purpose": "an Indian goods truck for 'then trucks' (Rohtang Pass, not Delhi)"}),
  "street_city": (C + "commons/Traffic_in_urban_India_jpg.jpg", 1800, None, {"source": "https://commons.wikimedia.org/wiki/File:Traffic_in_urban_India.jpg",
     "basis": "CC0", "credit": "Pexels", "purpose": "a crowded Delhi road (DTC bus) with drawn pipes under it, for 'pipes under a crowded city'"}),
  "mngl_plant": (C + "web/w9-about-img.jpg", 1340, None, {"source": "https://www.mngl.in/ (About page image)", "file_url": "https://mngl.in/storage/104/about-img.jpg",
     "basis": "fair dealing s.52(1)(a) Copyright Act (review/reporting); company's own published image", "credit": "Maharashtra Natural Gas Ltd",
     "purpose": "MNGL's gas station equipment (company image), only under the line naming Maharashtra Natural Gas"}),
}
gp = "src/voxplus/GasMedia.ts"; t = open(gp).read(); head, js = t.split("= ", 1); GM = json.loads(js.rstrip().rstrip(";"))
rp = MED + "rights.json"; R = json.load(open(rp)); have = {r["name"] for r in R}
for n, (src, ls, crop, meta) in NEW.items():
    GM[n] = put(n, src, ls, crop)
    if n not in have: R.append({"name": n, "kind": "photo", "file": n + ".jpg", **meta, "retrieved": NOW, "added": "fix round 26 Nov 2026"})
if "delhi_map" not in have:
    R.append({"name": "delhi_map", "kind": "map", "file": "cand/fix/delhi_ne.json", "source": "Natural Earth 10m admin-1 states and provinces, feature 'Delhi'",
              "file_url": "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson",
              "basis": "Public domain (Natural Earth)", "credit": "Made with Natural Earth", "purpose": "Delhi NCT boundary drawn as the map base on the licence board",
              "retrieved": NOW, "added": "fix round 26 Nov 2026"})
open(gp, "w").write(head + "= " + json.dumps(GM) + ";\n"); json.dump(R, open(rp, "w"), indent=1, ensure_ascii=False)
# Delhi NCT outline, projected (equirectangular, cos-lat) into the board box x 680-1210, y 150-730
g = json.load(open(C + "fix/delhi_ne.json"))["geometry"]; ring = g["coordinates"][0] if g["type"] == "Polygon" else max((p[0] for p in g["coordinates"]), key=len)
import math
lat0 = sum(p[1] for p in ring) / len(ring); xs = [p[0] * math.cos(math.radians(lat0)) for p in ring]; ys = [-p[1] for p in ring]
s = min(530 / (max(xs) - min(xs)), 580 / (max(ys) - min(ys))); cx, cy = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2
DELHI = "M" + " L".join(f"{945 + (x - cx) * s:.0f} {440 + (y - cy) * s:.0f}" for x, y in zip(xs, ys)) + " Z"

# ---------------------------------------------------------------- 2. shots
st = open("src/voxplus/GasShots.ts").read()
pl = st.index("export const P"); pa = st.index("= ", pl) + 2; pz = st.index(";\n", pa)
P = json.loads(st[pa:pz])
def find(k, ph):
    for i, row in enumerate(P):
        if row[0] == k and row[1] == ph: return i
    raise SystemExit(f"shot not found {k} {ph}")
def setpic(k, ph, pic, o=None):
    i = find(k, ph); P[i] = [k, ph, pic] + ([o] if o else [])
def after(k, ph, row):
    P.insert(find(k, ph) + 1, row)
setpic("s02a", "buys a lot", "lng_bonny")                     # 0:32 not a Petronet image on a line about India
setpic("s04b", "private cars", "car_cng")                     # 1:47 private cars (IGL's own image, IGL line)
setpic("s04b", "then trucks", "truck"); after("s04b", "then trucks", ["s04b", "taxis and buses", "taxi_cng"])
setpic("s05a", "Petronet's results", "logos:lg_petronet")     # 2:29 logo on its own card, Ras Laffan alone for Qatar
after("s05a", "Petronet's results", ["s05a", "Qatar's deliveries", "ras_laffan"])
setpic("s05c", "", "lng_bonny")                               # 2:45 neutral carrier for "India kept buying"
after("s07c", "Maharashtra", ["s07c", "kept its profit", "mngl_plant", {"lg": "lg_mngl"}])   # shorter MNGL logo hold
setpic("s08b", "", "logos:lg_igl")                            # 4:12 IGL logo on its own card, petrol pump on "It's petrol"
after("s08b", "", ["s08b", "It's petrol", "petrol_pump"])
setpic("s09b", "", "street_city", {"pipes": True})            # 4:40 crowded city with the pipes drawn under it
setpic("s10f", "The growth is bought", "lng_tanker")          # 5:44 MUST FIX: CC0 carrier, not Petronet's photo
open("src/voxplus/GasShotsFinal.ts", "w").write(
    "// generated by productions/mm-gas-two-moats/animatic/gas_fixround.py from GasShots.ts (fix round, 26 Nov 2026). Do not edit by hand.\n"
    + st[st.index("\n") + 1:pa] + json.dumps(P, ensure_ascii=False) + st[pz:])

# ---------------------------------------------------------------- 3. GasFinal.tsx
p = "src/voxplus/GasFinal.tsx"; s = open(p).read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80]); s = s.replace(a, b)
rep("// mm-gas-two-moats FINAL (builder, 26 Nov 2026)", "// FIX ROUND (builder, 26 Nov 2026, REVIEW.md): gas_fixround.py patches this file after gas_mkfinal.py; shots from GasShotsFinal.ts.\n// mm-gas-two-moats FINAL (builder, 26 Nov 2026)")
rep('import {CH, L, P, SRC, W} from "./GasShots";', 'import {CH, L, P, SRC, W} from "./GasShotsFinal";')
# centre words and logo stickers end at the picture cut (no "LNG" over the bus, no IGL sticker on another company's picture)
rep("  w.z = Math.min(nxt, Math.max(sentEnd(w.k, w.p), w.a + 29));   // held at least 1.2 s\n",
    "  w.z = Math.min(nxt, Math.max(sentEnd(w.k, w.p), w.a + 29));   // held at least 1.2 s\n"
    "  const pi = PICS.findIndex((q) => q.a <= w.a && w.a < q.z), ps = PICS[pi], nx = PICS[pi + 1];   // never across a cut into a photo\n"
    "  if (ps && nx && !/^(b:|logos:|doc:)/.test(nx.pic) && ps.z - w.a >= 12) w.z = Math.min(w.z, ps.z);\n")
rep("const LOGOS = L.map(([k, p, n]) => { const a = at(k, p); return {a, z: Math.max(lineEnd(k), a + 36), n}; })",
    "const LOGOS = L.map(([k, p, n]) => { const a = at(k, p); const ps = PICS.find((q) => q.a <= a && a < q.z);\n"
    "    return {a, z: Math.max(a + 12, Math.min(lineEnd(k), ps ? ps.z : lineEnd(k))), n}; })")
rep("x={boardAt(l.a) ? 1730 : 330}", "x={boardAt(l.a) ? 1800 - logoW(l.n, 130, 280) / 2 - 22 : 330}")
rep("y={boardAt(l.a) ? 790 : 250}", "y={boardAt(l.a) ? 860 : 250}")   # below the drawing, clear of the lanes logos
# document pages inside 96-1824 px even at the end of the push
rep("const s0 = Math.min(1720 / d.w, 780 / d.h);", "const s0 = Math.min(1640 / d.w, 760 / d.h);")
# band and disclaimer on a paper backing, so they read over any print
rep('const st: React.CSSProperties = {position: "absolute", top: 64, fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: INK, opacity: 0.72, fontVariant: "small-caps", letterSpacing: 1};',
    'const st: React.CSSProperties = {position: "absolute", top: 64, fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: "rgba(27,23,18,0.84)", fontVariant: "small-caps", letterSpacing: 1,\n'
    '    background: "rgba(246,241,230,0.95)", padding: "4px 16px 6px", boxShadow: "2px 3px 5px rgba(40,25,10,0.28)", zIndex: 5};')
rep('<div style={{position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", fontFamily: F.sans, fontSize: 17, color: INK, opacity: 0.62}}>Educational research, not investment advice</div>',
    '<div style={{position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", fontFamily: F.sans, fontSize: 17, color: "rgba(27,23,18,0.78)"}}>'
    '<span style={{background: "rgba(246,241,230,0.92)", padding: "3px 14px 4px"}}>Educational research, not investment advice</span></div>')
# no mid-hold re-frame on the wide lanes and ships boards (they are drawn bigger instead); gap re-frames level
rep("const mid = dur > 192 ?", "const mid = dur > 192 && !/^b:(lanes|ships)/.test(seed) ?")
rep("gap: [940, 560]", "gap: [940, 470]")
# lanes: whole drawing 1.2x, owners' logos pulled in
rep("""  const bx = 640 + 820 * pF;
  return (
    <Board>
      <Svg>""", """  const bx = 640 + 820 * pF;
  return (
    <Board>
     <AbsoluteFill style={{transform: "translate(0px, 35px) scale(1.2)", transformOrigin: "860px 470px"}}>
      <Svg>""")
rep("""        <div key={n} style={{opacity: pO * top}}><Sticker name={n} w={logoW(n, 92, 170)} x={1620} y={(o.lane === 1 && o.third === undefined ? 340 : 200) + i * 130} rot={[-3, 2, -2][i]}/></div>) : null)}
    </Board>""", """        <div key={n} style={{opacity: pO * top}}><Sticker name={n} w={logoW(n, 92, 170)} x={1540} y={(o.lane === 1 && o.third === undefined ? 340 : 200) + i * 130} rot={[-3, 2, -2][i]}/></div>) : null)}
     </AbsoluteFill>
    </Board>""")
# ships: bigger icons on a wider grid
rep("""{Array.from({length: 28}, (_, i) => { const x = 330 + (i % 7) * 200, y = 250 + Math.floor(i / 7) * 145;
          const on = lit.has(i) || gone === 0; return i / 28 < p ? <ShipIcon key={i} x={x} y={y} s={0.42} c={on ? ACC : DIM}/> : null; })}
        {Array.from({length: 28}, (_, i) => { const x = 330 + (i % 7) * 200, y = 250 + Math.floor(i / 7) * 145;
          return !lit.has(i) && gone > 0 ? <path key={i} d={`M${x - 70} ${y - 30} L${x + 70} ${y + 30}`} stroke={RED} strokeWidth={4} opacity={gone}/> : null; })}""",
    """{Array.from({length: 28}, (_, i) => { const x = 300 + (i % 7) * 220, y = 240 + Math.floor(i / 7) * 150;
          const on = lit.has(i) || gone === 0; return i / 28 < p ? <ShipIcon key={i} x={x} y={y} s={0.6} c={on ? ACC : DIM}/> : null; })}
        {Array.from({length: 28}, (_, i) => { const x = 300 + (i % 7) * 220, y = 240 + Math.floor(i / 7) * 150;
          return !lit.has(i) && gone > 0 ? <path key={i} d={`M${x - 95} ${y - 40} L${x + 95} ${y + 40}`} stroke={RED} strokeWidth={6} opacity={gone}/> : null; })}""")
# full-size IGL logo inside the streams, licence and stack boards
rep('<Sticker name="lg_igl" w={logoW("lg_igl", 120, 150)} x={1170} y={360} rot={-2}/>', '<Sticker name="lg_igl" w={300} x={1170} y={330} rot={-2}/>')
rep('<Sticker name="lg_igl" w={logoW("lg_igl", 110, 140)} x={420} y={300} rot={-3}/>', '<Sticker name="lg_igl" w={300} x={430} y={260} rot={-3}/>')
rep('<Sticker name="lg_igl" w={logoW("lg_igl", 110, 140)} x={1560} y={300} rot={3}/>', '<Sticker name="lg_igl" w={300} x={1540} y={280} rot={3}/>')
# gap board: baseline raised so its labels stay inside the board through the push
rep("const base = 760, H = 500;", "const base = 700, H = 460;")
# licence board: the real Delhi NCT boundary (Natural Earth) as the map base; network and pumps clipped to it
i0 = s.index('const DELHI = "'); i1 = s.index('";', i0)
s = s[:i0] + '// Delhi NCT boundary: Natural Earth 10m admin-1 (public domain), projected by gas_fixround.py\nconst DELHI = "' + DELHI + s[i1:]
rep("""        <path d={DELHI} strokeWidth={6} {...draw(p)}/>
        {net.map((d, i) => <path key={i} d={d} stroke={ACC} strokeWidth={7} {...draw(clamp01(p * 2 - 1))}/>)}
        {tw > 0 ? net.map((d, i) => <path key={"t" + i} d={d} transform="translate(26 18)" stroke={RED} strokeWidth={5} strokeDasharray="12 12" {...draw(tw)}/>) : null}
        {pumps > 0 ? dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={11} fill={i % 5 === 0 ? ACC : DIM} stroke="none" opacity={clamp01(pumps * 48 - i * 0.6)}/>) : null}""",
    """        <defs><clipPath id="delhiNCT"><path d={DELHI}/></clipPath></defs>
        <path d={DELHI} fill="#2E3540" stroke="none" opacity={p}/>
        <path d={DELHI} strokeWidth={6} {...draw(p)}/>
        <g clipPath="url(#delhiNCT)">
        {net.map((d, i) => <path key={i} d={d} stroke={ACC} strokeWidth={7} {...draw(clamp01(p * 2 - 1))}/>)}
        {tw > 0 ? net.map((d, i) => <path key={"t" + i} d={d} transform="translate(26 18)" stroke={RED} strokeWidth={5} strokeDasharray="12 12" {...draw(tw)}/>) : null}
        {pumps > 0 ? dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={11} fill={i % 5 === 0 ? ACC : DIM} stroke="none" opacity={clamp01(pumps * 48 - i * 0.6)}/>) : null}
        </g>""")
# pipes drawn under the crowded street (s09b)
rep("""const LogoBoard: React.FC""", """/** a torn strip of earth across the bottom of the print with the gas pipes drawn in, flowing: "pipes under a crowded city" */
const Pipes: React.FC<{f: number; name: string; x: number; y: number; bw: number; bh: number}> = ({f, name, x, y, bw, bh}) => {
  const m = GASM[name]; const sc = Math.min(bw / m.w, bh / m.h, 2.3); const w = m.w * sc, h = m.h * sc, sh = h * 0.3;
  const p = clamp01((two(f) - 10) / 30);
  return (
    <div style={{position: "absolute", left: x - w / 2, top: y + h / 2 - sh, width: w, height: sh, opacity: clamp01((two(f) - 6) / 8),
      background: "rgba(52,40,28,0.86)", clipPath: edge(name + "earth")}}>
      <svg width={w} height={sh} style={{position: "absolute", inset: 0}} fill="none" strokeLinecap="round">
        {[0.34, 0.62, 0.86].map((yy, i) => <g key={i}>
          <path d={`M${w * 0.04} ${sh * yy} L${w * 0.96} ${sh * yy}`} stroke={ACC} strokeWidth={i === 0 ? 18 : 12} {...draw(p)}/>
          <path d={`M${w * 0.04} ${sh * yy} L${w * 0.96} ${sh * yy}`} stroke={CREAM} strokeWidth={4} {...flow(f, 4)} opacity={p >= 1 ? 0.9 : 0}/></g>)}
        {[0.22, 0.5, 0.78].map((xx, i) => <path key={"r" + i} d={`M${w * xx} 0 L${w * xx} ${sh * 0.34}`} stroke={ACC} strokeWidth={10} {...draw(clamp01(p * 2 - 1))}/>)}
      </svg>
    </div>
  );
};
const LogoBoard: React.FC""")
rep("""      <Enter f={f} seed={name} rot={rot}><Card name={name} {...main} tape/></Enter>
""", """      <Enter f={f} seed={name} rot={rot}><Card name={name} {...main} tape/></Enter>
      {o.pipes ? <Enter f={f} seed={name} rot={rot}><Pipes f={f} name={name} {...main}/></Enter> : null}
""")
open(p, "w").write(s); print("ok", {k: (v["w"], v["h"]) for k, v in GM.items() if k in NEW}, "shots", len(P))
# regional tracks (27 Nov 2026): optional voice prop (default true, so the approved film is unchanged); voice=false renders the music + SFX stem
s = open(p).read()
rep("export const GasFinal: React.FC = () => {", "export const GasFinal: React.FC<{voice?: boolean}> = ({voice = true}) => {   // voice=false: music + SFX stem for the regional tracks (27 Nov)")
rep('{ORDER.map((k) => <Sequence key={k} from={fr(BEAT[k])}', '{voice && ORDER.map((k) => <Sequence key={k} from={fr(BEAT[k])}')
open(p, "w").write(s); print("voice prop ok")
