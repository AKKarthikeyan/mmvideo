#!/usr/bin/python3
"""Make src/voxplus/GoldVox.tsx (24 fps, vendored vox-style-video grammar) from GoldAnimatic.tsx. Usage: mkvox.py <in> <out>"""
import re, sys
s = open(sys.argv[1]).read()
def rep(old, new, count=1):
    global s
    n = s.count(old)
    if n < count or (count == 1 and n != 1):
        raise SystemExit(f"replace failed ({n}x): {old[:80]!r}")
    s = s.replace(old, new)

# ---- header
rep("""// mm-gold-lenders ANIMATIC (Director, 24 Nov 2026). Vox Motion+ kit, 30 fps, timed to the macOS `say` scratch voice""",
"""// mm-gold-lenders ANIMATIC v3 (Director, 24 Nov 2026): Vox collage grammar from the vendored SousekiL/vox-style-video kit
// (src/voxplus/vendor/vox-style-video, MIT, 302bc8d): 24 fps, bold colour fields, halftone photo cut-outs with torn sticker
// borders, printed charts on paper sheets, yellow highlighter, source lines, an India map, a camera that never stops.
// Built from GoldAnimatic.tsx (v2) by productions/mm-gold-lenders/animatic/mkvox.py. Timed to the macOS `say` scratch voice""")
rep('import {AbsoluteFill, Audio, Sequence, random, staticFile, useCurrentFrame} from "remotion";',
'''import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, random, staticFile, useCurrentFrame} from "remotion";
import {geoContains, geoMercator, geoPath} from "d3-geo";
import {ColorField, PrintCutout, SLAP, VOX_COLLAGE} from "./vendor/vox-style-video/collagekit";
import {Halftone} from "./vendor/vox-style-video/materials";
import {FilmLook} from "./vendor/vox-style-video/voxbold";
import {CollageFilters} from "./vendor/vox-style-video/filters";
import {GM} from "./GoldMedia";
import INDIA from "./data/gold_india.json";''')
rep("const FPS = 30;\nexport const GOLD_FRAMES", "const FPS = 24;\nexport const GOLDVOX_FRAMES")
s = s.replace("GOLD_FRAMES", "GOLDVOX_FRAMES").replace("export const GOLDVOX_FRAMES = Math.ceil", "export const GOLDVOX_FRAMES = Math.ceil")

# ---- new pieces, inserted before Chain
NEW = r'''
// ---------------------------------------------------------------- vox collage pieces (vendored kit)
const MED = (n: string) => staticFile("voxplus/goldlenders/media/" + n);
const INK = VOX_COLLAGE.ink, YEL = "#FFF200";
/** collage clock: one drawing every 2 frames (12 drawings a second at 24 fps) */
const stepOf = (f: number, a: number) => (f < a ? -1 : Math.floor((f - a) / 2));
/** printed halftone cut-out of a real photo (PNG with alpha from cutout.swift), centred on x,y (world px) */
const Cut: React.FC<{f: number; at: number; name: string; w: number; x: number; y: number; rot?: number; enter?: "slap" | "drop" | "slide" | "none"; gold?: boolean; wobble?: number}> =
  ({f, at: a, name, w, x, y, rot = 0, enter = "slap", gold, wobble = 0.8}) => {
    const m = GM[name]; const h = (w * m.h) / m.w;
    return <PrintCutout src={MED(name + ".png")} aspect={m.w / m.h} widthPx={w} x={((x - w / 2) / 1920) * 100} y={((y - h / 2) / 1080) * 100} rot={rot}
      step={stepOf(f, a)} enter={enter} wobble={wobble} ink={gold ? "#4A3008" : INK} paperColor={gold ? "#E8BC48" : "#F2EEE4"} pitchPctH={0.55}/>;
  };
/** archival print: the photo keeps its tone in a cream border, tilted, pushing in 1.00 -> 1.06; ht = halftone it */
const Print: React.FC<{f: number; at?: number; name: string; w: number; x: number; y: number; rot?: number; dur?: number; ht?: boolean; video?: boolean; grey?: boolean}> =
  ({f, at: a = 0, name, w, x, y, rot = -1.5, dur = 240, ht, video, grey}) => {
    if (f < a) return null;
    const m = GM[name]; const h = (w * m.h) / m.w, st = stepOf(f, a), sc = SLAP[Math.min(st, 3)];
    const kb = 1 + 0.06 * clamp01((f - a) / dur);
    const img = video
      ? <OffthreadVideo src={MED(name + ".mp4")} muted style={{width: w, height: h, objectFit: "cover", transform: `scale(${kb})`, filter: grey ? "grayscale(1) contrast(1.2)" : undefined}}/>
      : <Img src={MED(name + ".jpg")} style={{width: w, height: h, objectFit: "cover", display: "block", transform: `scale(${kb})`, filter: grey || ht ? "grayscale(1) contrast(1.25)" : "saturate(0.85) contrast(1.05)"}}/>;
    return (
      <div style={{position: "absolute", left: x - w / 2 - 22, top: y - h / 2 - 22, padding: 22, background: "#F3EEE2", transform: `rotate(${rot}deg) scale(${sc})`,
        boxShadow: "0 8px 22px rgba(0,0,0,0.38)", filter: "url(#stickerTorn)"}}>
        <div style={{width: w, height: h, overflow: "hidden", lineHeight: 0, background: "#F3EEE2"}}>
          {img}
          {ht ? <div style={{position: "absolute", left: 22, top: 22, width: w, height: h, mixBlendMode: "multiply", opacity: 0.55,
            backgroundImage: "radial-gradient(circle, rgba(20,20,20,0.9) 30%, transparent 34%)", backgroundSize: "7px 7px", transform: "rotate(0.001deg)"}}/> : null}
        </div>
      </div>
    );
  };
/** India (Natural Earth, India point of view, PD), drawn with d3-geo; neighbours as pale paper */
const IndiaMap: React.FC<{f: number; at: number; x: number; y: number; w: number; dots?: number; dotsAt?: number}> = ({f, at: a, x, y, w, dots = 0, dotsAt = 0}) => {
  const h = w * 1.05;
  const india = (INDIA as any).features.find((q: any) => q.properties.name === "India");
  const proj = geoMercator().fitSize([w, h], india);
  const path = geoPath(proj);
  const o = clamp01((f - a) / 8);
  const rng = (i: number, k: string) => random(`dot-${k}-${i}`);
  const pts: [number, number][] = [];
  for (let i = 0; pts.length < dots && i < dots * 6; i++) {
    const lon = 69 + rng(i, "x") * 22, lat = 9 + rng(i, "y") * 22;
    if (!geoContains(india, [lon, lat])) continue;
    const p = proj([lon, lat]); if (p) pts.push(p as [number, number]);
  }
  return (
    <svg style={{position: "absolute", left: x - w / 2, top: y - h / 2, overflow: "visible", opacity: o, filter: "drop-shadow(0 8px 12px rgba(0,0,0,0.35))"}} width={w} height={h}>
      {(INDIA as any).features.filter((q: any) => q.properties.name !== "India").map((q: any) => <path key={q.properties.name} d={path(q) || ""} fill="#E6DCC6" stroke="#B8AC94" strokeWidth={1.5}/>)}
      <path d={path(india) || ""} fill="#F7F1E1" stroke={INK} strokeWidth={4}/>
      <g>{pts.map(([px, py], i) => { const t = dotsAt + i * 0.6; return f < t ? null :
        <circle key={i} cx={px} cy={py} r={9 * Math.min(1, (f - t) / 4) * (f - t < 4 ? 1.4 : 1)} fill={VOX_COLLAGE.red} stroke={INK} strokeWidth={2}/>; })}</g>
    </svg>
  );
};
'''
rep("const Chain: React.FC<", NEW + "const Chain: React.FC<")

# ---- Counter: torn kraft strip
rep('''<div style={{position: "absolute", left: -600, top: y, width: 3120, height: 1000, background: "#5E3D28", borderTop: "18px solid #8C6040"}}/>''',
'''<div style={{position: "absolute", left: -600, top: y, width: 3120, height: 1000, background: "#7A5232", filter: "url(#tornFibre)", boxShadow: "0 -6px 18px rgba(0,0,0,0.3)"}}/>''')

# ---- Amma: photo-based halftone cut-out (or silhouette) instead of the SVG clip-art
s = re.sub(r"/\*\* Amma: illustrated paper cut-out.*?\n  \};\n", r'''/** Amma: a photo-based halftone cut-out (see MEDIA.md), never shown in a negative light; identity not visible. look = small turn */
const Amma: React.FC<{f: number; x: number; y: number; s?: number; enterAt?: number; look?: number; tint?: [string, string]}> =
  ({f, x, y, s = 1, enterAt = -99, look = 0}) => {
    const m = GM["amma"], w = 330 * s, h = (w * m.h) / m.w;
    return <div style={{position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${Math.sin(f / 22) * 3}px) rotate(${look * 1.5}deg)`, transformOrigin: `${x}px ${y}px`}}>
      <Cut f={f} at={enterAt < -50 ? -99 : enterAt} name="amma" w={w} x={x} y={y - h / 2} enter={enterAt < -50 ? "none" : "slide"}/>
    </div>;
  };
''', s, count=1, flags=re.S)
assert 'GM["amma"]' in s

# ---- Chain: real chain cut-out
s = re.sub(r"const Chain: React.FC<\{x: number; y: number; r\?: number; glow\?: number\}> = \(\{x, y, r = 150, glow = 0\}\) => \(\n.*?\n\);\n",
r'''const Chain: React.FC<{x: number; y: number; r?: number; glow?: number}> = ({x, y, r = 150, glow = 0}) => (
  <div style={{position: "absolute", left: 0, top: 0, width: 1920, height: 1080, filter: glow > 0 ? `drop-shadow(0 0 ${18 * glow}px rgba(255,210,90,${0.8 * glow}))` : undefined}}>
    <Cut f={999} at={0} name="chain" w={r * 1.9} x={x} y={y} rot={-86} enter="none" gold wobble={0.4}/>
  </div>
);
''', s, count=1, flags=re.S)
assert 'name="chain"' in s

# ---- Label: Vox headline strip (yellow highlighter box, black text, slaps in on the collage clock)
s = re.sub(r"const Label: React.FC<.*?enter=\{\{at: a, mode: \"pop\"\}\}/>;\n",
r'''const Label: React.FC<{f: number; at: number; text: string; x: number; y: number; size?: number; dark?: boolean; rot?: number; bg?: string; color?: string}> =
  ({f, at: a, text, x, y, size = 40, dark, rot = -2, bg, color}) => {
    if (f < a) return null;
    const sc = SLAP[Math.min(stepOf(f, a), 3)];
    const B = bg === C.highlight || !bg ? (dark ? INK : YEL) : bg, Fg = color ?? (dark ? "#FFFFFF" : INK);
    return (
      <div style={{position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${sc})`, filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.4))"}}>
        <div style={{position: "absolute", inset: 0, background: B, clipPath: "polygon(0.6% 3%, 99% 0%, 100% 94%, 1% 100%)"}}/>
        <div style={{position: "relative", padding: `${size * 0.12}px ${size * 0.38}px`, fontFamily: F.sans, fontWeight: 900, fontSize: size, lineHeight: 1.1, color: Fg, whiteSpace: "nowrap", letterSpacing: 0.5}}>{text}</div>
      </div>
    );
  };
''', s, count=1, flags=re.S)
assert "clipPath: \"polygon(0.6% 3%" in s

# ---- Placeholder must not appear any more: make it throw if used
rep('''/** labelled placeholder print for PHOTO/VIDEO slots still to be found (licence: PD, CC0 or CC BY only; AK's OK first) */''',
'''/** retired in v3: every slot has real media now (MEDIA.md). Kept only so a stray use fails the build check. */''')

# ---- shots: real media
rep('''<Placeholder f={f} at={0} kind="VIDEO" text="gold-loan shopfronts on an Indian street, no logos" x={960} y={330} w={900} h={380}/>''',
'''<Print f={f} name="street_delhi" w={640} x={600} y={330} rot={-2.5} ht/>
    <IndiaMap f={f} at={0} x={1480} y={330} w={400} dots={26} dotsAt={8}/>''')
rep('''{from: "c01e", chapter: CH[1], sound: "music low", chip: "ILLUSTRATION · VIDEO SLOT",''',
'''{from: "c01e", chapter: CH[1], sound: "music low", chip: "MAP: NATURAL EARTH, INDIA VIEW · DOTS ARE ILLUSTRATION, NOT BRANCH DATA",''')
rep('''{from: "c09a", chapter: CH[9], sound: "whoosh · shop ambience · music light", chip: "PHOTO SLOT", cam: (c) => [[0, 1.0, 1500, 540], [10, 1.0, 960, 540, outQuint], [c.d, 1.06, 960, 520]], draw: ({f}) =>
    <Placeholder f={f} at={0} kind="PHOTO" text="a jewellery shop window in India, no brand visible"/>},''',
'''{from: "c09a", chapter: CH[9], sound: "whoosh · shop ambience · music light", chip: "PHOTOS: JEWELLERY STALLS, JAIPUR · LOST-WAX CASTING (SEE MEDIA.md)", cam: (c) => [[0, 1.0, 1500, 540], [10, 1.0, 960, 540, outQuint], [c.d, 1.06, 960, 520]], draw: ({f, A}) => <>
    <Print f={f} name="shop_jaipur" w={980} x={720} y={520} rot={-2}/>
    <Print f={f} at={8} name="pour" w={300} x={1500} y={400} rot={3} video/>
    <Label f={f} at={A("c09a", "twist")} text="THE TWIST: JEWELLERS" x={1400} y={790} size={52}/>
  </>},''')
# c09d was the empty frame at ~470 s in v2 (labels only, waiting for their words): real necklaces from the first frame
rep('''{from: "c09d", chapter: CH[9], sound: "music light", cam: push(1.0, 1.05), draw: ({f, A}) => <>''',
'''{from: "c09d", chapter: CH[9], sound: "music light", chip: "TITAN SAYS · KALYAN SAYS · NO FIGURES SPOKEN", cam: push(1.0, 1.05), draw: ({f, A}) => <>
    <Cut f={f} at={0} name="lakshmi" w={420} x={330} y={560} rot={-6} gold/>
    <Cut f={f} at={4} name="kalitiru" w={430} x={1600} y={600} rot={5} gold/>''')
# c01f: title question on the first frame, then the three doors with real prints
rep('''{from: "c01f", chapter: CH[1], sound: "music low", cam: (c) => [[0, 1.0, 760, 540], [c.d, 1.0, 1160, 540]], draw: ({f, A}) => <>''',
'''{from: "c01f", chapter: CH[1], sound: "music low", chip: "PHOTOS: SEE MEDIA.md", cam: (c) => [[0, 1.0, 760, 540], [c.d, 1.0, 1160, 540]], draw: ({f, A}) => <>
    <Label f={f} at={0} text="WHO GETS HURT?" x={960} y={170} size={64} dark/>''')
rep('''display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 30, fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.white}}>{t}</div></Pos>;''',
'''display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 30, fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.white, position: "relative", overflow: "hidden"}}>
        <Img src={MED(["chain_card", "sbh1955", "shop_jaipur"][i] + ".jpg")} style={{position: "absolute", left: 0, top: 0, width: 320, height: 330, objectFit: "cover", filter: "grayscale(1) contrast(1.2)"}}/>
        <div style={{position: "relative"}}>{t}</div></div></Pos>;''')
# c02a: the weighing, with the Mughal painting of a prince weighed against gold as a print
rep('''<Label f={f} at={A("c02a", "part of that value")} text="PART, NEVER ALL" x={1480} y={330}/>''',
'''<Print f={f} at={A("c02a", "weighs")} name="jahangir" w={300} x={1560} y={300} rot={3}/>
    <Label f={f} at={A("c02a", "part of that value")} text="PART, NEVER ALL" x={1180} y={240}/>''')
# c02c / c07c: the RBI building print
rep('''<Label f={f} at={2} text="RBI CAPS IT" x={960} y={250} size={64} dark/>''',
'''<Print f={f} name="rbi_hq" w={420} x={330} y={500} rot={-3} ht/>
    <Label f={f} at={2} text="RBI CAPS IT" x={960} y={250} size={64} dark/>''')
rep('''{from: "c07c", chapter: CH[7], sound: "strings", chip: "RBI · SEPTEMBER DATA · REBUILT", cam: push(1.0, 1.05), draw: ({f, A}) => <>''',
'''{from: "c07c", chapter: CH[7], sound: "strings", chip: "RBI · SEPTEMBER DATA · REBUILT", cam: push(1.0, 1.05), draw: ({f, A}) => <>
    <Print f={f} name="rbi_hq" w={520} x={960} y={190} rot={1.5} ht/>''')
rep('''<Pos key={h} x={620 + i * 680} y={520} r={i ? 2 : -2}''', '''<Pos key={h} x={620 + i * 680} y={640} r={i ? 2 : -2}''')
# c08a: banks — an archival bank hall print behind the doors
rep('''<Counter/><Amma f={f} x={420} y={740} s={1.05}/>
    {[["BANK", NAVY, "banks"]''', '''<Print f={f} name="sbh1955" w={760} x={1340} y={330} rot={-1.5} ht/>
    <Counter/><Amma f={f} x={420} y={740} s={1.05}/>
    {[["BANK", NAVY, "banks"]''')
rep('''<Pos key={t} x={1100 + i * 480} y={480} o=''', '''<Pos key={t} x={1100 + i * 480} y={600} o=''')
rep('''<Label f={f} at={A("c08a", "same rulebook")} text="ONE RULEBOOK" x={1340} y={240} size={50} bg={C.highlight}/>''',
'''<Label f={f} at={A("c08a", "same rulebook")} text="ONE RULEBOOK" x={1340} y={840} size={50} bg={C.highlight}/>''')
rep('''{from: "c08a", chapter: CH[8], sound: "bank hall murmur · music low", tone: "kraft", chip: "ILLUSTRATION · RBI: SAME RULES FOR NEW LOANS",''',
'''{from: "c08a", chapter: CH[8], sound: "bank hall murmur · music low", tone: "kraft", chip: "ILLUSTRATION · ARCHIVE PHOTO: STATE BANK OF HYDERABAD HALL, 1955 · RBI: SAME RULES FOR NEW LOANS",''')
# c06c: the chain on the auction table from the first frame
rep('''<Label f={f} at={A("c06c", "adequate notice")} text="NOTICE FIRST" x={520} y={460} size={48}/>''',
'''<Chain x={960} y={760} r={150}/>
    <Label f={f} at={A("c06c", "adequate notice")} text="NOTICE FIRST" x={520} y={460} size={48}/>''')
# one gram of gold = a real bar cut-out
rep('''<div style={{position: "absolute", left: 720, top: 400, width: 240, height: 240, borderRadius: 120, background: `radial-gradient(circle at 35% 30%, ${BRASS_L}, ${BRASS} 60%, #6E5428)`, boxShadow: "0 12px 24px rgba(0,0,0,0.3)"}}/>''',
'''<Cut f={f} at={0} name="bars" w={340} x={840} y={520} rot={-4} gold/>''')
rep('''<div style={{position: "absolute", left: 700, top: 420, width: 240, height: 240, borderRadius: 120, background: `radial-gradient(circle at 35% 30%, ${BRASS_L}, ${BRASS} 60%, #6E5428)`}}/>''',
'''<Cut f={f} at={0} name="bars" w={340} x={820} y={540} rot={-4} gold/>''')
# c09b: gold bars on the seesaw instead of a brass block
rep('''<div style={{position: "absolute", left: 40, top: -140, width: 200, height: 130, background: BRASS, border: "3px solid #6E5428"}}/></div>''',
'''<Img src={MED("bars.png")} style={{position: "absolute", left: 20, top: -150, width: 240}}/></div>''')

# c01e layout (v3 check): the number sits between the print and the counters; the "<lender> says" labels under the stacks
rep('''<Num f={f} at={A("c01e", "nearly doubled")} text="≈ ×2" src="lenders' own figures" x={1500} y={300} size={130}/>''',
'''<Num f={f} at={A("c01e", "nearly doubled")} text="≈ ×2" src="lenders' own figures" x={960} y={520} size={110}/>''')
rep('''<Label f={f} at={a - 10} text={n} x={520 + i * 440} y={700} size={30}/><Stack x={520 + i * 440} base={900}''',
'''<Stack x={520 + i * 440} base={880}''')
rep('''p={ease(f, a, a + 20) * 0.35 + 0.35} n={14} w={200}/></React.Fragment>;''',
'''p={ease(f, a, a + 20) * 0.35 + 0.35} n={14} w={200}/><Label f={f} at={a - 10} text={n} x={520 + i * 440} y={912} size={30}/></React.Fragment>;''')
# ---- background, camera that never freezes, film finish, source line chrome
rep('''const shotStart = (i: number) =>''', '''const CHCOL = [VOX_COLLAGE.blue, VOX_COLLAGE.blue, VOX_COLLAGE.rose, VOX_COLLAGE.wine, VOX_COLLAGE.blue, VOX_COLLAGE.purple, VOX_COLLAGE.rose,
  VOX_COLLAGE.wine, VOX_COLLAGE.blue, VOX_COLLAGE.purple, VOX_COLLAGE.red];
const shotStart = (i: number) =>''')
rep('''    {s.chip ? <div style={{position: "absolute", left: SAFE_X, top: SAFE_Y + 64, fontFamily: F.mono, fontSize: 19, color: C.inkSoft, background: "rgba(246,242,233,0.92)", padding: "5px 10px"}}>{s.chip}</div> : null}''',
'''    {s.chip ? <div style={{position: "absolute", left: SAFE_X, top: SAFE_Y + 64, maxWidth: 1180, fontFamily: F.mono, fontSize: 21, color: INK, background: "#F3EEE2", padding: "5px 12px",
      boxShadow: "0 3px 8px rgba(0,0,0,0.3)"}}>SOURCE · {s.chip}</div> : null}''')
rep('''<div style={{position: "absolute", left: SAFE_X, top: SAFE_Y, fontFamily: F.sans, fontSize: 20, color: C.inkSoft, opacity: 0.85}}>''',
'''<div style={{position: "absolute", left: SAFE_X, top: SAFE_Y, fontFamily: F.sans, fontSize: 20, color: INK, background: "rgba(243,238,226,0.9)", padding: "2px 8px"}}>''')
rep('''<div style={{position: "absolute", left: SAFE_X, top: SAFE_Y + 30, fontFamily: F.mono, fontSize: 22, color: C.inkSoft, letterSpacing: 2}}>{s.chapter}</div>''',
'''<div style={{position: "absolute", left: SAFE_X, top: SAFE_Y + 30, fontFamily: F.mono, fontSize: 22, color: INK, letterSpacing: 2, background: YEL, padding: "1px 8px"}}>{s.chapter}</div>''')
rep('''<div style={{position: "absolute", right: SAFE_X, top: SAFE_Y + 40, fontFamily: F.mono, fontSize: 19, color: C.inkSoft, textAlign: "right"}}>SOUND: {s.sound}</div>''',
'''<div style={{position: "absolute", right: SAFE_X, top: SAFE_Y + 40, fontFamily: F.mono, fontSize: 19, color: INK, textAlign: "right", background: "rgba(243,238,226,0.9)", padding: "2px 8px"}}>SOUND: {s.sound}</div>''')
rep('''const ShotView: React.FC<{s: Shot; d: number; start: number}> = ({s, d, start}) => {
  const f = useCurrentFrame();
  const c: Ctx = {f, d, A: (k, p, off = 0) => at(k, p, off) - start};
  const cam: Cam = camAt(f, s.cam(c));
  return (
    <AbsoluteFill style={{overflow: "hidden", background: C.paper}}>
      <Layer cam={cam} depth={0.85}><PaperSurface tone={s.tone ?? "cream"} drift={f / Math.max(1, d)}/></Layer>
      <Layer cam={cam}>{s.draw(c)}</Layer>
      <Finish f={f} grain={0.05} vignette={0.2}/>
      <Chrome f={f} s={s}/>
    </AbsoluteFill>
  );
};''',
'''const ShotView: React.FC<{s: Shot; d: number; start: number; i: number}> = ({s, d, start, i}) => {
  const f = useCurrentFrame();
  const c: Ctx = {f, d, A: (k, p, off = 0) => at(k, p, off) - start};
  const k = camAt(f, s.cam(c));
  // V5: the camera is always alive: a slow 3% push across every shot plus a small drift, on top of the shot's own moves
  const cam: Cam = {...k, s: k.s * (1 + 0.03 * clamp01(f / Math.max(1, d))), x: k.x + 10 * Math.sin(f / 47 + i), y: k.y + 6 * Math.cos(f / 59 + i)};
  const col = CHCOL[Math.max(0, CH.indexOf(s.chapter))] ?? VOX_COLLAGE.purple;
  const cut = s.tone === "kraft";   // Amma/illustration boards sit straight on the colour field; charts and documents on a printed sheet
  return (
    <AbsoluteFill style={{overflow: "hidden", background: col}}>
      <AbsoluteFill style={{transform: `scale(${1.04 + 0.02 * Math.sin(f / 70)}) translate(${4 * Math.sin(f / 50)}px, 0)`}}>
        <ColorField color={col} dots={(["br", "tl", "tr", "bl"] as const)[i % 4]} disc={cut ? {x: 26, y: 56, r: 34} : undefined} seed={i + 1}/>
      </AbsoluteFill>
      {!cut ? <Layer cam={cam}><div style={{position: "absolute", left: 70, top: -1300, width: 1780, height: 3700, background: "#F3EEE2", transform: "rotate(-0.5deg)",
        boxShadow: "0 0 0 2px rgba(0,0,0,0.06), 0 14px 40px rgba(0,0,0,0.45)"}}/></Layer> : null}
      <Layer cam={cam}>{s.draw(c)}</Layer>
      <FilmLook frame={f} grain={0.08} vignette={0.35}/>
      <Chrome f={f} s={s}/>
    </AbsoluteFill>
  );
};''')
rep('''<Sequence key={s.from} from={a} durationInFrames={z - a}><ShotView s={s} d={z - a} start={a}/></Sequence>''',
'''<Sequence key={s.from} from={a} durationInFrames={z - a}><ShotView s={s} d={z - a} start={a} i={i}/></Sequence>''')
rep('''export const GoldAnimatic: React.FC = () => {
  useVoxFonts();
  return (
    <AbsoluteFill style={{background: C.paper}}>''', '''export const GoldVox: React.FC = () => {
  useVoxFonts();
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <CollageFilters/>''')
# no Placeholder left in shots
assert "<Placeholder" not in s, "placeholder still used"
open(sys.argv[2], "w").write(s)
print("ok", len(s))
