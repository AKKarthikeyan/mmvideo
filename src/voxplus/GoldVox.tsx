// mm-gold-lenders ANIMATIC v3 (Director, 24 Nov 2026): Vox collage grammar from the vendored SousekiL/vox-style-video kit
// (src/voxplus/vendor/vox-style-video, MIT, 302bc8d): 24 fps, bold colour fields, halftone photo cut-outs with torn sticker
// borders, printed charts on paper sheets, yellow highlighter, source lines, an India map, a camera that never stops.
// Built from GoldAnimatic.tsx (v2) by productions/mm-gold-lenders/animatic/mkvox.py. Timed to the macOS `say` scratch voice
// (public/voxplus/goldlenders/vo/<beat>.wav, timings in GoldTiming.ts). Shot list: productions/mm-gold-lenders/TREATMENT.md.
// Rough on purpose: it judges story and pacing. Only the 12 spoken numbers appear, each on the beat that says it.
import React from "react";
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, random, staticFile, useCurrentFrame} from "remotion";
import {geoContains, geoMercator, geoPath} from "d3-geo";
import {ColorField, PrintCutout, SLAP, VOX_COLLAGE} from "./vendor/vox-style-video/collagekit";
import {Halftone} from "./vendor/vox-style-video/materials";
import {FilmLook} from "./vendor/vox-style-video/voxbold";
import {CollageFilters} from "./vendor/vox-style-video/filters";
import {GM} from "./GoldMedia";
import INDIA from "./data/gold_india.json";
import {Cam, CamKey, Layer, camAt} from "./Camera";
import {BigNumber, BigWord, PriceTag} from "./BigType";
import {StickerLabel} from "./Collage";
import {DocPage} from "./DocPage";
import {Rect} from "./Marker";
import {MusicBed, SfxTrack, Cue} from "./Sound";
import {Finish, PaperSurface} from "./Texture";
import {useVoxFonts} from "./fonts";
import {C, F, clamp01, ease, inOut, lin, outBack, outQuint, shake, spr, step} from "./tokens";
import {BEAT, DUR, FILM_TOTAL_S, ORDER, SAY} from "./GoldTiming";
import {GDOCS} from "./GoldDocs";

const FPS = 24;
export const GOLDVOX_FRAMES = Math.ceil(FILM_TOTAL_S * FPS);
const fr = (s: number) => Math.round(s * FPS);
/** absolute frame where `phrase` starts inside beat k (spoken time ~ proportional to characters) */
const at = (k: string, phrase?: string, off = 0) => {
  if (!phrase) return fr(BEAT[k]) + off;
  const i = SAY[k].indexOf(phrase);
  if (i < 0) throw new Error(`phrase not found: ${k} "${phrase}"`);
  return fr(BEAT[k] + (DUR[k] * i) / SAY[k].length) + off;
};
const BRASS = "#B08A3E", BRASS_L = "#DEBA68", NAVY = "#1C2C4E", RED = "#B22C24", GREEN = "#467850", AMBER = "#D6962A";
const SAFE_X = 96, SAFE_Y = 54;

// ---------------------------------------------------------------- pieces (world coordinates, 1920x1080)
const Pos: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, o = 1, children}) => (
  <div style={{position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${r}deg) scale(${s})`, opacity: o}}>{children}</div>
);
const pop = (f: number, a: number) => spr(f, a, 12, 170);
const Counter: React.FC<{y?: number}> = ({y = 720}) => (
  <div style={{position: "absolute", left: -600, top: y, width: 3120, height: 1000, background: "#7A5232", filter: "url(#tornFibre)", boxShadow: "0 -6px 18px rgba(0,0,0,0.3)"}}/>
);
/** Amma: a photo-based halftone cut-out (see MEDIA.md), never shown in a negative light; identity not visible. look = small turn */
const Amma: React.FC<{f: number; x: number; y: number; s?: number; enterAt?: number; look?: number; tint?: [string, string]}> =
  ({f, x, y, s = 1, enterAt = -99, look = 0}) => {
    const m = GM["amma"], w = 330 * s, h = (w * m.h) / m.w;
    return <div style={{position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${Math.sin(f / 22) * 3}px) rotate(${look * 1.5}deg)`, transformOrigin: `${x}px ${y}px`}}>
      <Cut f={f} at={enterAt < -50 ? -99 : enterAt} name="amma" w={w} x={x} y={y - h / 2} enter={enterAt < -50 ? "none" : "slide"}/>
    </div>;
  };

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
const Chain: React.FC<{x: number; y: number; r?: number; glow?: number}> = ({x, y, r = 150, glow = 0}) => (
  <div style={{position: "absolute", left: 0, top: 0, width: 1920, height: 1080, filter: glow > 0 ? `drop-shadow(0 0 ${18 * glow}px rgba(255,210,90,${0.8 * glow}))` : undefined}}>
    <Cut f={999} at={0} name="chain" w={r * 1.9} x={x} y={y} rot={-86} enter="none" gold wobble={0.4}/>
  </div>
);
const Slip: React.FC<{f: number; x: number; y: number; at: number; s?: number; r?: number; text?: string}> = ({f, x, y, at: a, s = 1, r = -3, text = "LOAN"}) => {
  const p = pop(f, a); if (f < a) return null;
  return (
    <Pos x={x} y={y + (1 - p) * -160} s={s} r={r} o={clamp01(p * 2)}>
      <div style={{width: 280, height: 170, background: C.white, boxShadow: "0 6px 16px rgba(0,0,0,0.25)", padding: "14px 22px", fontFamily: F.marker, fontSize: 52, color: NAVY}}>
        {text}{[0, 1, 2, 3].map((i) => <div key={i} style={{height: 2, background: "#CFC8B8", marginTop: i ? 16 : 6}}/>)}
      </div>
    </Pos>
  );
};
/** loan stack: bundles of notes; p 0..1 = share of full height */
const Stack: React.FC<{x: number; base: number; p: number; n?: number; w?: number}> = ({x, base, p, n = 22, w = 230}) => {
  const k = Math.round(n * clamp01(p));
  return <>{Array.from({length: k}, (_, i) => (
    <div key={i} style={{position: "absolute", left: x - w / 2, top: base - (i + 1) * 23, width: w, height: 21, background: "#5A7E64", border: "2px solid #2E4A36",
      boxShadow: "0 2px 0 rgba(0,0,0,0.15)"}}>
      <div style={{position: "absolute", left: w / 2 - 16, top: 0, width: 32, height: 17, background: "#ECE6D2"}}/>
    </div>))}</>;
};
/** locker shelf of gold trays; out = 0..1 slide-out of the last tray; glow 0..1; dim 0..1 */
const Shelf: React.FC<{x: number; y: number; trays?: number; out?: number; glow?: number; dim?: number; empty?: boolean}> = ({x, y, trays = 9, out = 0, glow = 0, dim = 0, empty}) => (
  <div style={{position: "absolute", left: x - 270, top: y - 175, width: 540, height: 350, background: "#463A30", border: "8px solid #2E241C"}}>
    {!empty && Array.from({length: trays}, (_, i) => {
      const c = i % 3, r = Math.floor(i / 3), last = i === trays - 1;
      const dx = last ? out * 620 : 0;
      return (
        <div key={i} style={{position: "absolute", left: 22 + c * 170 + dx, top: 22 + r * 108, width: 150, height: 84, opacity: last ? 1 - out * 0.9 : 1,
          background: dim > 0 ? `color-mix(in srgb, ${BRASS} ${100 - dim * 45}%, #6A5E50)` : BRASS, border: "3px solid #6E5428",
          boxShadow: glow > 0 ? `0 0 ${30 * glow}px rgba(255,214,110,${0.9 * glow})` : undefined, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "0 8px"}}>
          {[0, 1, 2, 3].map((j) => <div key={j} style={{width: 24, height: 24, borderRadius: 12, border: `4px solid ${BRASS_L}`}}/>)}
        </div>);
    })}
  </div>
);
const Label: React.FC<{f: number; at: number; text: string; x: number; y: number; size?: number; dark?: boolean; rot?: number; bg?: string; color?: string}> =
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
/** a spoken number as an object: big serif with a highlighter box, and its source chip under it */
const Num: React.FC<{f: number; at: number; text: string; src: string; x: number; y: number; size?: number}> = ({f, at: a, text, src, x, y, size = 150}) => (
  <>
    <BigWord f={f} at={a} text={text} x={x} y={y} size={size} color={C.ink} mark={text.split(" ").map((w) => w.replace(/[^A-Za-z0-9$₹%]/g, ""))} markAt={a + 6} stagger={3} maxWidth={1400}/>
    <Chip f={f} at={a + 8} text={src} x={x} y={y + size * 0.72} center/>
  </>
);
const Chip: React.FC<{f: number; at: number; text: string; x: number; y: number; center?: boolean; size?: number}> = ({f, at: a, text, x, y, center, size = 22}) => {
  const o = ease(f, a, a + 10, outQuint); if (o <= 0) return null;
  return (
    <div style={{position: "absolute", left: x, top: y, transform: `translate(${center ? "-50%" : "0"}, 0) translateY(${(1 - o) * 14}px)`, opacity: o, whiteSpace: "nowrap",
      fontFamily: F.mono, fontWeight: 500, fontSize: size, letterSpacing: 1.5, color: C.inkSoft, background: "rgba(246,242,233,0.95)", padding: "8px 14px",
      boxShadow: "0 2px 6px rgba(30,20,10,0.15)", textTransform: "uppercase"}}>
      <span style={{display: "inline-block", width: 10, height: 10, background: C.highlight, marginRight: 10, boxShadow: "0 0 0 1.5px rgba(0,0,0,0.25)"}}/>{text}
    </div>
  );
};
const Jar: React.FC<{x: number; level: number; label: string; color: string}> = ({x, level, label, color}) => (
  <>
    <div style={{position: "absolute", left: x - 150, top: 280, width: 300, height: 420, border: "6px solid #2B2824", borderTop: "none", borderRadius: "0 0 26px 26px", overflow: "hidden", background: "rgba(255,255,255,0.35)"}}>
      <div style={{position: "absolute", left: 0, bottom: 0, width: "100%", height: `${level * 100}%`, background: color}}/>
    </div>
    <div style={{position: "absolute", left: x - 200, top: 720, width: 400, textAlign: "center", fontFamily: F.sans, fontWeight: 900, fontSize: 40, color: C.ink}}>{label}</div>
  </>
);
const Gauge: React.FC<{frac: number; x?: number; y?: number; jit?: {x: number; y: number}}> = ({frac, x = 960, y = 700, jit = {x: 0, y: 0}}) => {
  const r = 330, a = Math.PI + Math.PI * clamp01(frac);
  return (
    <svg style={{position: "absolute", left: x - r - 40 + jit.x, top: y - r - 40 + jit.y, overflow: "visible"}} width={2 * r + 80} height={r + 80}>
      {Array.from({length: 60}, (_, i) => {
        const a0 = Math.PI + (i / 60) * Math.PI, a1 = Math.PI + ((i + 1.1) / 60) * Math.PI, f0 = i / 60;
        const col = f0 < 0.6 ? GREEN : f0 < 0.85 ? AMBER : RED, cx = r + 40, cy = r + 40;
        return <path key={i} d={`M${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`} stroke={col} strokeWidth={50} fill="none"/>;
      })}
      <line x1={r + 40} y1={r + 40} x2={r + 40 + (r - 40) * Math.cos(a)} y2={r + 40 + (r - 40) * Math.sin(a)} stroke={C.ink} strokeWidth={14} strokeLinecap="round"/>
      <circle cx={r + 40} cy={r + 40} r={28} fill={C.ink}/>
    </svg>
  );
};
const Bar: React.FC<{loan: number; y?: number; cushion?: string}> = ({loan, y = 420, cushion = "CUSHION"}) => (
  <div style={{position: "absolute", left: 300, top: y, width: 1320, height: 150, border: "5px solid #0E0E0E", background: "#FBE8A0"}}>
    <div style={{position: "absolute", left: 0, top: 0, height: "100%", width: `${loan * 100}%`, background: NAVY}}/>
    <div style={{position: "absolute", left: 30, top: 44, fontFamily: F.sans, fontWeight: 900, fontSize: 54, color: C.white}}>LOAN</div>
    <div style={{position: "absolute", right: 30, top: 44, fontFamily: F.sans, fontWeight: 900, fontSize: 54, color: C.ink}}>{cushion}</div>
    <div style={{position: "absolute", left: 0, top: -64, fontFamily: F.sans, fontWeight: 800, fontSize: 38, color: C.ink}}>GOLD'S VALUE</div>
  </div>
);
const Stairs: React.FC<{lit: number[]; here?: number}> = ({lit, here = 0}) => {
  const names = ["1  GROWTH SLOWS", "2  PROFITS SQUEEZED", "3  LOSSES"];
  return <>{names.map((n, i) => {
    const L = clamp01(lit[i]);
    const bg = i === 2 ? `rgb(${60 + 40 * (1 - L)},${52 + 36 * (1 - L)},${46 + 30 * (1 - L)})` : `rgb(${150 + 100 * L},${138 + 100 * L},${120 + 90 * L})`;
    return <div key={i} style={{position: "absolute", left: 330 + i * 420, top: 320 + i * 170, width: 440, height: 170, background: bg, border: "4px solid #0E0E0E",
      fontFamily: F.sans, fontWeight: 900, fontSize: 36, color: i === 2 ? "#EDE4D6" : C.ink, padding: "60px 24px", boxShadow: L > 0.5 && i < 2 ? "0 0 40px rgba(255,236,150,0.8)" : undefined}}>{n}</div>;
  })}
    {here > 0 ? <div style={{position: "absolute", left: 380, top: 250 - (1 - here) * 80, opacity: here, fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: RED}}>▼ WE ARE HERE</div> : null}
  </>;
};
const Coins: React.FC<{f: number; goldAt: number}> = ({f, goldAt}) => <>{Array.from({length: 100}, (_, i) => {
  const r = Math.floor(i / 10), c = i % 10, g = i < 3 ? ease(f, goldAt + i * 5, goldAt + i * 5 + 8) : 0;
  return <div key={i} style={{position: "absolute", left: 650 + c * 64, top: 230 + r * 64, width: 54, height: 54, borderRadius: 27, border: "2px solid #5A5A54",
    background: g > 0 ? `color-mix(in srgb, ${BRASS} ${g * 100}%, #C4C4BE)` : "#C4C4BE", transform: `scale(${1 + 0.25 * Math.sin(g * Math.PI)})`}}/>;
})}</>;
const BeadJar: React.FC<{red: number}> = ({red}) => (
  <div style={{position: "absolute", left: 640, top: 300, width: 640, height: 480, border: "8px solid #7890A0", borderRadius: 40, background: "rgba(228,232,226,0.85)", overflow: "hidden"}}>
    {Array.from({length: 420}, (_, i) => {
      const bx = random("bx" + i) * 600, by = 40 + random("by" + i) * 420, isRed = i < Math.round(red);
      return <div key={i} style={{position: "absolute", left: bx, top: by, width: isRed ? 30 : 15, height: isRed ? 30 : 15, borderRadius: 20, background: isRed ? RED : "#A8A89E",
        boxShadow: isRed ? "0 0 0 3px #FCFAF4" : undefined, zIndex: isRed ? 2 : 1}}/>;
    })}
  </div>
);
const SeeSaw: React.FC<{tilt: number}> = ({tilt}) => (
  <>
    <div style={{position: "absolute", left: 900, top: 640, width: 0, height: 0, borderLeft: "60px solid transparent", borderRight: "60px solid transparent", borderBottom: `120px solid ${C.grey}`}}/>
    <div style={{position: "absolute", left: 420, top: 630, width: 1080, height: 18, background: C.ink, transform: `rotate(${tilt}deg)`, transformOrigin: "50% 50%"}}>
      <div style={{position: "absolute", left: 0, top: -120, fontFamily: F.serif, fontSize: 84, color: BRASS}}>GRAMS</div>
      <div style={{position: "absolute", right: 20, top: -130, fontFamily: F.sans, fontWeight: 900, fontSize: 100, color: NAVY}}>₹</div>
    </div>
  </>
);
/** retired in v3: every slot has real media now (MEDIA.md). Kept only so a stray use fails the build check. */
const Placeholder: React.FC<{f: number; at: number; kind: string; text: string; x?: number; y?: number; w?: number; h?: number; rot?: number}> =
  ({f, at: a, kind, text, x = 960, y = 470, w = 1100, h = 560, rot = -2}) => {
    const p = pop(f, a); if (f < a) return null;
    return (
      <Pos x={x} y={y + (1 - p) * 120} r={rot} o={clamp01(p * 2)}>
        <div style={{width: w, height: h, background: "#3C342E", border: "18px solid #FCFAF4", boxShadow: "0 12px 30px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", color: "#EDE4D6", fontFamily: F.sans, fontWeight: 800, fontSize: 40, textAlign: "center", padding: 40}}>
          <div style={{fontFamily: F.mono, fontSize: 28, color: C.highlight, marginBottom: 18}}>{kind} TO FIND</div>{text}
        </div>
        <div style={{position: "absolute", left: w / 2 - 70, top: -28, width: 140, height: 44, background: "rgba(240,230,190,0.8)", transform: "rotate(3deg)"}}/>
      </Pos>
    );
  };
const Doc: React.FC<{f: number; name: string; x: number; y: number; width: number; rot?: number; enterAt?: number; hl?: [string, number][]; mode?: "drop" | "slide-up" | "slide-right" | "flip"}> =
  ({f, name, x, y, width, rot = -0.6, enterAt = 0, hl = [], mode = "slide-up"}) => {
    const d = GDOCS[name];
    return <DocPage f={f} src={`goldlenders/docs/${name}.png`} imgW={d.w} imgH={d.h} x={x} y={y} width={width} rot={rot} stack={1} enter={{at: enterAt, mode}}
      highlights={hl.filter(([t]) => d.rects[t]).map(([t, a]) => ({rects: d.rects[t] as Rect[], at: a, dur: 10}))}/>;
  };
const Tag: React.FC<{f: number; at: number; x: number; y: number; vals: [string, number][]; scale?: number}> = ({f, at: a, x, y, vals, scale = 1}) =>
  <PriceTag f={f} enterAt={a} x={x} y={y} scale={scale} values={vals.map(([text, t]) => ({text, at: t}))}/>;

// ---------------------------------------------------------------- shots
type Ctx = {f: number; d: number; A: (k: string, p?: string, off?: number) => number};
type Shot = {from: string; chapter: string; sound: string; cam: (c: Ctx) => CamKey[]; draw: (c: Ctx) => React.ReactNode; tone?: "cream" | "kraft"; chip?: string};
const push = (s0: number, s1: number, x = 960, y = 540, x1 = x, y1 = y) => (c: Ctx): CamKey[] => [[0, s0, x, y], [c.d, s1, x1, y1]];
const hold = (s = 1, x = 960, y = 540) => (): CamKey[] => [[0, s, x, y]];
const CH = ["", "01 · THE SAME CHAIN", "02 · HOW A GOLD LOAN WORKS", "03 · THE NUMBER THAT STOPPED ME", "04 · THE SUM BEHIND THE BOOM", "05 · RUN IT BACKWARDS",
  "06 · AMMA GETS A LETTER", "07 · THE THREE STAGES", "08 · WHAT ABOUT BANKS?", "09 · THE TWIST: JEWELLERS", "10 · GOLD IS NOT THE MOAT"];
const MS = "MUTHOOT SAYS · STANDALONE · 30 SEP 2026";

const SHOTS: Shot[] = [
  {from: "c01a", chapter: CH[1], sound: "counter ambience", tone: "kraft", chip: "ILLUSTRATION", cam: push(1.12, 1.0, 900, 560), draw: ({f, A}) => <>
    <Counter/><Amma f={f} x={480} y={740} s={1.15} enterAt={4}/>
    <Chain x={1040 - (1 - ease(f, A("c01a", "pledged"), A("c01a", "pledged") + 24)) * 420} y={800} r={140}/>
    {[["Same weight", 0], ["Same purity", 1], ["Same box", 2]].map(([p, i]) => <Label key={p as string} f={f} at={A("c01b", p as string)} text="SAME" x={1380 + (i as number) * 150} y={420 + (i as number) * 40} rot={-6 + (i as number) * 5} dark/>)}
  </>},
  {from: "c01c", chapter: CH[1], sound: "music low enters · ding on the number", tone: "kraft", chip: "ILLUSTRATION · GOLD PRICE: IBJA, GOLD 999, 19 OCT → 23 NOV 2026", cam: (c) => [[0, 1.0, 960, 540], [c.A("c01d"), 1.0, 960, 540], [c.d, 1.08, 1200, 640]], draw: ({f, A}) => <>
    <Counter/><Amma f={f} x={480} y={740} s={1.15}/><Chain x={1040} y={800} r={140}/>
    <Tag f={f} at={4} x={1500} y={150} vals={[["GOLD'S VALUE", 0], ["−14.5%", A("c01c", "fourteen")]]}/>
    <Slip f={f} at={A("c01d", "loan")} x={1420} y={840}/>
    <Label f={f} at={A("c01d", "at all")} text="NOT CHANGED" x={1420} y={970} size={34} bg={RED} color={C.white}/>
  </>},
  {from: "c01e", chapter: CH[1], sound: "music low", chip: "MAP: NATURAL EARTH, INDIA VIEW · DOTS ARE ILLUSTRATION, NOT BRANCH DATA", cam: (c) => [[0, 1.5, 960, 640], [c.A("c01e", "And gold"), 1.0, 960, 540, outQuint]], draw: ({f, A}) => <>
    <Print f={f} name="street_delhi" w={640} x={600} y={330} rot={-2.5} ht/>
    <IndiaMap f={f} at={0} x={1480} y={330} w={400} dots={26} dotsAt={8}/>
    {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: "absolute", left: 160 + i * 340, top: 640 - i * 6, width: 300, height: 60, background: "#5E3D28", transform: `scale(${1 - i * 0.06})`}}/>)}
    {["MANAPPURAM SAYS", "IIFL SAYS", "SBI SAYS"].map((n, i) => {
      const a = A("c01e", "nearly doubled") + i * 6;
      return <React.Fragment key={n}><Stack x={520 + i * 440} base={880} p={ease(f, a, a + 20) * 0.35 + 0.35} n={14} w={200}/><Label f={f} at={a - 10} text={n} x={520 + i * 440} y={912} size={30}/></React.Fragment>;
    })}
    <Num f={f} at={A("c01e", "nearly doubled")} text="≈ ×2" src="lenders' own figures" x={960} y={520} size={110}/>
  </>},
  {from: "c01f", chapter: CH[1], sound: "music low", chip: "PHOTOS: SEE MEDIA.md", cam: (c) => [[0, 1.0, 760, 540], [c.d, 1.0, 1160, 540]], draw: ({f, A}) => <>
    <Label f={f} at={0} text="WHO GETS HURT?" x={960} y={170} size={64} dark/>
    {[["companies", "LENDERS?"], ["banks", "BANKS?"], ["jewellers", "JEWELLERS?"]].map(([p, t], i) => {
      const a = A("c01f", p), s = pop(f, a);
      return f < a ? null : <Pos key={t} x={500 + i * 460} y={520 + (1 - s) * 200} o={clamp01(s * 2)}><div style={{width: 340, height: 480, background: [NAVY, "#2E5E4E", "#7A2A30"][i], border: "10px solid #FCFAF4",
        boxShadow: "0 12px 26px rgba(0,0,0,0.3)", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 30, fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.white, position: "relative", overflow: "hidden"}}>
        <Img src={MED(["chain_card", "sbh1955", "shop_jaipur"][i] + ".jpg")} style={{position: "absolute", left: 0, top: 0, width: 320, height: 330, objectFit: "cover", filter: "grayscale(1) contrast(1.2)"}}/>
        <div style={{position: "relative"}}>{t}</div></div></Pos>;
    })}
  </>},
  {from: "c01g", chapter: CH[1], sound: "music low · paper", chip: "MUTHOOT FINANCE PRESS RELEASE · OUT OF FOCUS", cam: push(1.0, 1.15, 960, 520), draw: ({f}) => <>
    <div style={{filter: "blur(9px)"}}><Doc f={f} name="tableA" x={960} y={520} width={1500} enterAt={6} mode="drop"/></div>
  </>},
  {from: "c02a", chapter: CH[2], sound: "music low", tone: "kraft", chip: "ILLUSTRATION", cam: (c) => [[0, 1.0, 960, 540], [c.A("c02b"), 1.0, 960, 540], [c.A("c02b") + 20, 1.0, 960, -540]], draw: ({f, A}) => <>
    <Counter/><Amma f={f} x={480} y={740} s={1.15}/>
    <div style={{position: "absolute", left: 950, top: 560, width: 420, height: 30, background: "#2B2824"}}/><div style={{position: "absolute", left: 1145, top: 590, width: 30, height: 130, background: "#2B2824"}}/>
    <Chain x={1160 - (1 - ease(f, A("c02a", "weighs"), A("c02a", "weighs") + 14)) * 200} y={520 - ease(f, A("c02a", "weighs"), A("c02a", "weighs") + 14) * 20} r={110}/>
    <Print f={f} at={A("c02a", "weighs")} name="jahangir" w={300} x={1560} y={300} rot={3}/>
    <Label f={f} at={A("c02a", "part of that value")} text="PART, NEVER ALL" x={1180} y={240}/>
    <div style={{position: "absolute", left: 0, top: -1080, width: 1920, height: 1080}}>
      <Bar loan={ease(f, A("c02b"), A("c02b") + 30) * 0.64}/>
      <Label f={f} at={A("c02b", "loan-to-value")} text="LOAN-TO-VALUE (LTV)" x={720} y={700} size={40}/>
      <Label f={f} at={A("c02b", "safety cushion")} text="THE LENDER'S SAFETY CUSHION" x={1380} y={700} size={36} bg={C.highlight}/>
    </div>
  </>},
  {from: "c02c", chapter: CH[2], sound: "music low", chip: "RESERVE BANK OF INDIA · GOLD-LOAN DIRECTIONS 2025 · REBUILT", cam: push(1.08, 1.0), draw: ({f, A}) => <>
    <Print f={f} name="rbi_hq" w={420} x={330} y={500} rot={-3} ht/>
    <Label f={f} at={2} text="RBI CAPS IT" x={960} y={250} size={64} dark/>
    {[0, 1, 2].map((i) => { const s = pop(f, A("c02c", "Small") + i * 6); return <div key={i} style={{position: "absolute", left: 560 + i * 300, top: 470 + i * 90, width: 260, height: 26, background: NAVY, transform: `scaleX(${s})`}}/>; })}
    <Label f={f} at={A("c02c", "Small")} text="SMALL LOANS: HIGHER" x={620} y={780} size={34}/>
    <Label f={f} at={A("c02c", "bigger")} text="BIGGER: LOWER" x={1360} y={780} size={34}/>
  </>},
  {from: "c02d", chapter: CH[2], sound: "music low", cam: (c) => [[0, 1.0, 760, 540], [c.d, 1.0, 1200, 540, inOut]], draw: ({f, A}) => <>
    <Bar loan={0.64} y={300}/>
    <div style={{position: "absolute", left: 300, top: 280, width: 2000, height: 6, background: RED}}/>
    {Array.from({length: 9}, (_, i) => { const a = A("c02d", "whole life") + i * 5; return <div key={i} style={{position: "absolute", left: 300 + i * 200, top: 560, width: 170, height: 120,
      border: "4px solid #2B2824", background: f > a ? "#E8F0E0" : C.white, fontFamily: F.sans, fontWeight: 800, fontSize: 26, padding: 10}}>DAY {i === 8 ? "…" : i + 1}{f > a ? <div style={{fontSize: 40, color: GREEN}}>✓</div> : null}</div>; })}
    <Label f={f} at={A("c02d", "Remember that")} text="REMEMBER THIS" x={1400} y={820} size={56} bg={C.highlight}/>
  </>},
  {from: "c03a", chapter: CH[3], sound: "music low · paper", chip: MS, cam: push(1.0, 1.1, 960, 470), draw: ({f, A}) => <>
    <Doc f={f} name="tableA" x={960} y={470} width={1560} enterAt={2} mode="slide-up"/>
    <Label f={f} at={A("c03a", "by its own description")} text="LARGEST, BY ITS OWN DESCRIPTION" x={700} y={800} size={32}/>
    <Label f={f} at={A("c03a", "before the fall")} text="30 SEP · BEFORE THE FALL" x={1380} y={860} size={40} bg={RED} color={C.white}/>
  </>},
  {from: "c03b", chapter: CH[3], sound: "music low · highlighter · ding", chip: MS, cam: (c) => [[0, 1.6, 1660, 430], [c.A("c03b", "forty-three") + 16, 1.6, 1660, 430], [c.A("c03b", "huge"), 1.0, 960, 540]], draw: ({f, A}) => <>
    <Doc f={f} name={f < A("c03b", "forty-three") ? "tableA" : "tableB"} x={960} y={500} width={1560} hl={[["43%", A("c03b", "forty-three")]]}/>
    <div style={{position: "absolute", left: 0, top: 0, opacity: ease(f, A("c03b", "huge") - 4, A("c03b", "huge") + 6)}}>
      <div style={{position: "absolute", left: 0, top: 0, width: 1920, height: 1080, background: C.paper}}/>
      <Stack x={520} base={900} p={ease(f, A("c03b", "huge"), A("c03b", "huge") + 25)}/>
      <Num f={f} at={A("c03b", "huge")} text="+43%" src={MS} x={1240} y={420} size={190}/>
    </div>
  </>},
  {from: "c03c", chapter: CH[3], sound: "music DROPS OUT (silence 1 starts)", chip: MS, cam: (c) => [[0, 1.0, 960, 540], [c.d, 1.04, 1200, 540]], draw: ({f, A}) => <>
    <Stack x={520} base={900} p={1}/><Num f={f} at={A("c03c", "forty-three")} text="+43%" src={MS} x={520} y={270} size={110}/>
    <Shelf x={1320} y={560} empty/>
    <div style={{position: "absolute", left: 1250, top: 420, fontFamily: F.serif, fontSize: 240, color: C.white, opacity: ease(f, A("c03c", "how much more gold"), A("c03c", "how much more gold") + 10)}}>?</div>
    <Label f={f} at={A("c03c", "lockers")} text="HOW MUCH MORE GOLD?" x={1320} y={850} size={40} dark/>
  </>},
  {from: "c03d", chapter: CH[3], sound: "silence · highlighter", chip: MS, cam: (c) => [[0, 1.0, 960, 420], [c.A("c03d", "This September") + 18, 1.0, 960, 420], [c.A("c03d", "This September") + 34, 1.0, 960, 1300, inOut]], draw: ({f, A}) => <>
    <Doc f={f} name={f < A("c03d", "two hundred and nine") ? "tableB" : f < A("c03d", "two hundred and four") ? "tableC1" : "tableC"} x={960} y={400} width={1560} hl={[["209", A("c03d", "two hundred and nine")], ["204", A("c03d", "two hundred and four")]]}/>
    <Shelf x={960} y={1300} out={ease(f, A("c03d", "two hundred and four") + 4, A("c03d", "two hundred and four") + 30)}/>
    <Num f={f} at={A("c03d", "two hundred and nine")} text="209 t" src="MUTHOOT SAYS · A YEAR AGO" x={330} y={1150} size={120}/>
    <Num f={f} at={A("c03d", "two hundred and four") + 6} text="204 t" src="MUTHOOT SAYS · 30 SEP 2026" x={1600} y={1150} size={120}/>
  </>},
  {from: "c03e", chapter: CH[3], sound: "SILENCE 1 (voice only)", chip: MS, cam: hold(1.0), draw: ({f, A}) => <>
    <Stack x={520} base={900} p={1}/><Shelf x={1330} y={560} out={1}/>
    <Label f={f} at={A("c03e", "loans went up")} text="LOANS ↑" x={520} y={200} size={60} dark/>
    <Label f={f} at={A("c03e", "gold went down")} text="GOLD ↓" x={1330} y={200} size={60} bg={RED} color={C.white}/>
    <BigWord f={f} at={A("c03e", "How?")} text="How?" x={960} y={960} size={110} color={C.ink}/>
  </>},
  {from: "c04a", chapter: CH[4], sound: "music returns, brighter", cam: (c) => [[0, 1.0, 760, 540], [c.A("c04b"), 1.0, 960, 540]], draw: ({f, A}) => {
    const dip = ease(f, A("c04b", "backwards"), A("c04b", "backwards") + 20), rise = ease(f, A("c04b", "other two"), A("c04b", "other two") + 30);
    return <>
      <Jar x={500} level={(ease(f, A("c04a", "more gold"), A("c04a", "more gold") + 15) * 0.5) - dip * 0.06} label="GOLD" color={BRASS}/>
      <Jar x={960} level={ease(f, A("c04a", "dearer gold"), A("c04a", "dearer gold") + 15) * 0.5 + rise * 0.3} label="PRICE" color={NAVY}/>
      <Jar x={1420} level={ease(f, A("c04a", "more lent"), A("c04a", "more lent") + 15) * 0.5 + rise * 0.3} label="LENT PER GRAM" color={GREEN}/>
      {[730, 1190].map((x) => <div key={x} style={{position: "absolute", left: x - 30, top: 440, fontFamily: F.serif, fontSize: 110, color: C.ink}}>×</div>)}
      <Label f={f} at={A("c04b", "backwards")} text="SLIGHTLY BACKWARDS" x={500} y={210} size={34} bg={RED} color={C.white}/>
      <Label f={f} at={A("c04b")} text="MUTHOOT" x={960} y={140} size={40} dark/>
    </>;
  }},
  {from: "c04c", chapter: CH[4], sound: "music · ding", chip: "OUR CALCULATION FROM MUTHOOT'S FIGURES", cam: (c) => [[0, 1.0, 960, 540], [c.d, 1.06, 960, 560]], draw: ({f, A}) => {
    const g = ease(f, A("c04c", "almost half"), A("c04c", "almost half") + 25, outBack);
    return <>
      <Cut f={f} at={0} name="bars" w={340} x={840} y={520} rot={-4} gold/>
      <Label f={f} at={A("c04c", "each gram")} text="ONE GRAM" x={840} y={700} size={40}/>
      <Slip f={f} at={A("c04c", "carries")} x={1180} y={420} s={0.8 + 0.45 * g} r={4}/>
      <Num f={f} at={A("c04c", "almost half")} text="≈ 1½× per gram" src="our calculation · Muthoot's figures" x={960} y={270} size={110}/>
    </>;
  }},
  {from: "c04d", chapter: CH[4], sound: "music · paper · highlighter", chip: "MUTHOOT INVESTOR PRESENTATION · OUT OF FOCUS", cam: (c) => [[0, 1.0, 960, 520], [c.A("c04d", "Part of it") , 1.0, 960, 520], [c.A("c04d", "Part of it") + 20, 1.9, 590, 330]], draw: ({f, A}) => <>
    <Doc f={f} name="deck" x={960} y={500} width={1380} enterAt={A("c04d", "presentation") - fr(BEAT["c04d"]) > 0 ? 0 : 0} hl={[["Gold Price/gm", A("c04d", "the price")]]}/>
    <Label f={f} at={A("c04d", "much higher")} text="PRICE PER GRAM: MUCH HIGHER" x={960} y={880} size={44} bg={C.highlight}/>
  </>},
  {from: "c04e", chapter: CH[4], sound: "music", chip: "MUTHOOT'S \"MARGIN OF SAFETY\" · NO FIGURES SPOKEN", cam: push(1.0, 1.06), draw: ({f, A}) => <>
    <Bar loan={0.57 + 0.09 * ease(f, A("c04e", "lending more"), A("c04e", "lending more") + 40)}/>
    <Label f={f} at={A("c04e", "thinner")} text="CUSHION: THINNER" x={1400} y={680} size={48} bg={RED} color={C.white}/>
  </>},
  {from: "c04f", chapter: CH[4], sound: "music", tone: "kraft", chip: "ILLUSTRATION", cam: (c) => [[0, 1.2, 700, 600], [c.d, 1.0, 960, 540]], draw: ({f, A}) => <>
    <Counter/><Amma f={f} x={480} y={740} s={1.15} look={ease(f, 0, 20)}/><Slip f={f} at={-10} x={900} y={820} r={-8}/>
    <div style={{position: "absolute", left: 1180, top: 300, width: 640, height: 90, border: "4px solid #0E0E0E", background: "#FBE8A0"}}><div style={{width: "66%", height: "100%", background: NAVY}}/></div>
    <div style={{position: "absolute", left: 1180 + 640 * 0.78, top: 270, width: 6, height: 150, background: RED}}/>
    <Label f={f} at={A("c04f", "wrongdoing")} text="NOT WRONGDOING" x={1500} y={500} size={40}/>
    <Label f={f} at={A("c04f", "well inside")} text="WELL INSIDE RBI LIMITS" x={1500} y={600} size={40} bg={C.highlight}/>
  </>},
  {from: "c04g", chapter: CH[4], sound: "music · pop", tone: "kraft", chip: "ILLUSTRATION · MUTHOOT SAYS", cam: (c) => [[0, 1.0, 760, 540], [c.d, 1.0, 1160, 540]], draw: ({f, A}) => <>
    <Counter/>{[0, 1, 2, 3, 4].map((i) => <Amma key={i} f={f} x={300 + i * 330} y={740} s={0.7} enterAt={A("c04g", "added") - fr(BEAT["c04g"]) * 0 + i * 5} tint={[["#80202E", "#1A6E68"], ["#2E4A7A", "#C08A2E"], ["#5E3A6E", "#2E7A4A"], ["#7A4A1E", "#1E4A7A"], ["#1E6A6A", "#8A2E4A"]][i] as [string, string]}/>)}
    <Label f={f} at={A("c04g", "more active customers")} text="MORE ACTIVE CUSTOMERS" x={960} y={220} size={50} dark/>
  </>},
  {from: "c04h", chapter: CH[4], sound: "music · whoosh · quick cuts", cam: hold(1.0), draw: ({f, A}) => {
    const k = Math.floor(f / 12) % 2, a = A("c04h", "nearly doubled");
    return <>
      <div style={{position: "absolute", left: 520, top: 260, width: 880, height: 520, background: C.white, border: "4px solid #0E0E0E", boxShadow: "0 10px 24px rgba(0,0,0,0.2)",
        transform: `rotate(${k ? 2 : -2}deg)`}}>
        <div style={{position: "absolute", left: 30, top: 24, fontFamily: F.mono, fontSize: 32}}>{f < a - 20 ? (k ? "MANAPPURAM SAYS (GROUP)" : "IIFL SAYS") : "MANAPPURAM SAYS · IIFL SAYS"}</div>
        <Stack x={300} base={480} p={0.5 + 0.5 * ease(f, a, a + 15)} n={14} w={200}/><Stack x={580} base={480} p={0.5 + 0.5 * ease(f, a + 5, a + 20)} n={14} w={200}/>
      </div>
      <Num f={f} at={a} text="≈ ×2 too" src="Manappuram (group) · IIFL" x={960} y={890} size={100}/>
    </>;
  }},
  {from: "c04k", chapter: CH[4], sound: "music", cam: push(1.05, 1.0), draw: ({f, A}) => <>
    <Jar x={500} level={0.44} label="GOLD" color={BRASS}/><Jar x={960} level={0.8} label="PRICE" color={NAVY}/><Jar x={1420} level={0.8} label="LENT PER GRAM" color={GREEN}/>
    <Label f={f} at={A("c04k", "not more gold")} text="NOT MORE GOLD" x={500} y={200} size={44} bg={RED} color={C.white}/>
  </>},
  {from: "c05a", chapter: CH[5], sound: "music thinned", cam: push(1.0, 1.1, 960, 520), draw: ({f, A}) => {
    const up = ease(f, A("c05a", "When gold rises"), A("c05a", "When gold rises") + 20), dn = ease(f, A("c05a", "When gold falls"), A("c05a", "When gold falls") + 20);
    return <>
      <Cut f={f} at={0} name="bars" w={340} x={820} y={540} rot={-4} gold/>
      <Pos x={1240} y={560 - up * 220 + dn * 300} r={-6 + dn * 14}><div style={{fontFamily: F.serif, fontSize: 80, background: "#E3C784", padding: "8px 30px", border: "3px solid #6E5428"}}>PRICE</div></Pos>
      <Slip f={f} at={-5} x={1240} y={300} s={0.9}/>
      <Label f={f} at={A("c05a", "don't shrink")} text="LOANS GIVEN DON'T SHRINK" x={960} y={880} size={44} bg={RED} color={C.white}/>
    </>;
  }},
  {from: "c05b", chapter: CH[5], sound: "music thinned · click at the end stop", chip: "OUR ARITHMETIC · ILLUSTRATION", cam: push(1.0, 1.05, 960, 560), draw: ({f, A}) => {
    const a1 = A("c05b", "seventy"), a2 = A("c05b", "thirty");
    const frac = ease(f, a1, a1 + 18) * 0.7 + ease(f, a2, a2 + 40) * 0.3;
    const jit = shake(f, a2 + 38, 12, "gauge");
    return <>
      <Gauge frac={frac} jit={jit}/>
      <Num f={f} at={a1} text="70%" src="the loan, as share of the gold" x={440} y={310} size={130}/>
      <Num f={f} at={a2} text="gold −30%" src="illustration" x={1440} y={310} size={120}/>
      <Label f={f} at={A("c05b", "all of the gold")} text="ALL OF THE GOLD'S VALUE" x={1460} y={560} size={36} bg={RED} color={C.white}/>
      <Label f={f} at={A("c05b", "cushion is gone")} text="CUSHION: GONE" x={960} y={830} size={56} dark/>
    </>;
  }},
  {from: "c05d", chapter: CH[5], sound: "music thinned · pop per coin", cam: hold(1.04, 960, 560), draw: ({f, A}) => <>
    <Gauge frac={0.82 + 0.1 * ease(f, A("c05d", "counts against"), A("c05d", "counts against") + 30)}/>
    {[0, 1, 2, 3].map((i) => { const a = A("c05d", "interest") + i * 8, y = lin(f, a, a + 14, -100, 360 + i * 10, (t) => t * t); return f < a ? null :
      <div key={i} style={{position: "absolute", left: 1420 + i * 34, top: y, width: 56, height: 56, borderRadius: 28, background: BRASS, border: "3px solid #6E5428"}}/>; })}
    <Label f={f} at={A("c05d", "bullet loan")} text="BULLET LOAN: INTEREST COUNTS" x={960} y={180} size={44} dark/>
  </>},
  {from: "c05e", chapter: CH[5], sound: "music thinned", chip: "RBI DIRECTIONS · VALUATION RULE · REBUILT", cam: (c) => [[0, 1.0, 760, 540], [c.d, 1.0, 1160, 540]], draw: ({f, A}) => {
    const lit = ease(f, A("c05e", "lower number wins"), A("c05e", "lower number wins") + 10);
    return <>
      {["YESTERDAY'S PRICE", "RECENT AVERAGE"].map((t, i) => <div key={t} style={{position: "absolute", left: 420 + i * 600, top: 330 + (i ? 0 : 60 * lit), width: 480, height: 260, border: "5px solid #0E0E0E",
        background: i === 0 ? `color-mix(in srgb, ${C.highlight} ${lit * 100}%, #FFFDF8)` : "#FFFDF8", fontFamily: F.sans, fontWeight: 900, fontSize: 42, padding: 30, display: "flex", alignItems: "center"}}>{t}</div>)}
      <Label f={f} at={A("c05e", "lower number wins")} text="THE LOWER ONE WINS" x={960} y={780} size={56} bg={RED} color={C.white}/>
    </>;
  }},
  {from: "c06a", chapter: CH[6], sound: "street ambience · paper", tone: "kraft", chip: "ILLUSTRATION", cam: (c) => [[0, 1.0, 960, 540], [c.d, 1.12, 1300, 560]], draw: ({f, A}) => {
    const a = A("c06a", "letter"), p = spr(f, a, 14, 110);
    return <>
      <Counter/><Amma f={f} x={480} y={740} s={1.15} look={ease(f, a, a + 20)}/>
      {f >= a ? <Pos x={1900 - p * 600} y={560 - Math.sin(p * Math.PI) * 120} r={-12 + p * 8}><div style={{width: 400, height: 250, background: "#F4EEDC", border: "3px solid #8C877F",
        boxShadow: "0 8px 20px rgba(0,0,0,0.3)", fontFamily: F.marker, fontSize: 40, color: RED, padding: 30}}>LIMIT CROSSED</div></Pos> : null}
      <Label f={f} at={A("c06a", "own policy")} text="EACH LENDER'S OWN POLICY" x={1300} y={250} size={40} dark/>
    </>;
  }},
  {from: "c06b", chapter: CH[6], sound: "street ambience", cam: hold(1.0, 960, 560), draw: ({f, A}) => {
    const back = Math.max(ease(f, A("c06b", "pay part"), A("c06b", "pay part") + 20), ease(f, A("c06b", "add more gold"), A("c06b", "add more gold") + 20));
    return <>
      <Gauge frac={1.0 - 0.38 * back}/>
      <Label f={f} at={A("c06b", "pay part")} text="PAY PART BACK" x={420} y={300} size={44}/>
      <Label f={f} at={A("c06b", "add more gold")} text="ADD MORE GOLD" x={1500} y={300} size={44}/>
      <Label f={f} at={A("c06b", "not a default")} text="NOT A DEFAULT" x={960} y={850} size={60} bg={C.highlight}/>
    </>;
  }},
  {from: "c06c", chapter: CH[6], sound: "street ambience · stamp on the gavel", chip: "RBI DIRECTIONS · AUCTION RULES · REBUILT, NO FIGURES", cam: (c) => [[0, 1.0, 860, 540], [c.d, 1.0, 1060, 540]], draw: ({f, A}) => <>
    <Chain x={960} y={760} r={150}/>
    <Label f={f} at={A("c06c", "adequate notice")} text="NOTICE FIRST" x={520} y={460} size={48}/>
    <Label f={f} at={A("c06c", "reserve price")} text="FAIR RESERVE PRICE" x={960} y={560} size={48}/>
    {f >= A("c06c", "auction") ? <div style={{position: "absolute", left: 880, top: 260, width: 180, height: 60, background: "#6E4628", transform: `rotate(${-30 + 30 * spr(f, A("c06c", "auction"), 10, 200)}deg)`, transformOrigin: "100% 50%"}}/> : null}
    <Label f={f} at={A("c06c", "goes back")} text="EXTRA GOES BACK TO HER" x={1400} y={460} size={44} bg={C.highlight}/>
  </>},
  {from: "c06d", chapter: CH[6], sound: "music DROPS OUT", cam: push(1.0, 1.15, 960, 520), draw: ({f, A}) => <>
    <Gauge frac={0.86 + 0.03 * Math.sin(f / 3) * ease(f, A("c06d", "keeps falling"), A("c06d", "keeps falling") + 10)}/>
    <Label f={f} at={A("c06d", "guard rails")} text="GUARD RAILS" x={960} y={220} size={50} dark/>
  </>},
  {from: "c07a", chapter: CH[7], sound: "strings enter, rising slowly", cam: (c) => [[0, 1.25, 760, 420], [c.d, 1.0, 960, 560]], draw: ({f, A}) => <>
    <Stairs lit={[ease(f, A("c07b", "Stage one"), A("c07b", "Stage one") + 12), 0, 0]}/>
  </>},
  {from: "c07c", chapter: CH[7], sound: "strings", chip: "RBI · SEPTEMBER DATA · REBUILT", cam: push(1.0, 1.05), draw: ({f, A}) => <>
    <Print f={f} name="rbi_hq" w={520} x={960} y={190} rot={1.5} ht/>
    {[["BANKS", "slowing, still strong", "at banks"], ["BIGGER NBFCs", "sped up", "sped up"]].map(([h, s, p], i) => { const a = A("c07c", p); return f < a - 10 ? null :
      <Pos key={h} x={620 + i * 680} y={640} r={i ? 2 : -2} o={ease(f, a - 10, a)}><div style={{width: 600, height: 340, background: C.white, border: "4px solid #0E0E0E", padding: 34,
        boxShadow: "0 10px 24px rgba(0,0,0,0.2)"}}><div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 60}}>{h}</div><div style={{fontFamily: F.serif, fontSize: 56, marginTop: 30, color: i ? GREEN : AMBER}}>{s}</div></div></Pos>; })}
  </>},
  {from: "c07d", chapter: CH[7], sound: "strings", cam: (c) => [[0, 1.0, 960, 540], [c.d, 1.1, 1100, 620]], draw: ({f, A}) => <>
    <Stairs lit={[1, ease(f, A("c07d", "Stage two"), A("c07d", "Stage two") + 12), ease(f, A("c07e", "Stage three"), A("c07e", "Stage three") + 12)]}/>
    <Label f={f} at={A("c07d", "Branches")} text="BRANCHES · STAFF · RENT" x={1000} y={420} size={36}/>
  </>},
  {from: "c07f", chapter: CH[7], sound: "strings · highlighter", chip: "IIFL FINANCE · RESULTS RELEASE · Q2 FY27", cam: (c) => [[0, 1.0, 960, 500], [c.A("c07f", "As gold"), 1.0, 960, 500], [c.d, 1.35, 900, 500]], draw: ({f, A}) => <>
    <Doc f={f} name="iiflq" x={960} y={500} width={1600} enterAt={2} mode="slide-right" hl={[["As gold loan growth moderates, we expect home loans and secured MSME lending to gain momentum", A("c07f", "As gold")]]}/>
    <Label f={f} at={A("c07f", "out loud")} text="IIFL SAYS IT OUT LOUD" x={960} y={830} size={44} dark/>
  </>},
  {from: "c07g", chapter: CH[7], sound: "strings", chip: "MUTHOOT SAYS · NO FIGURES SPOKEN", cam: push(1.0, 1.04), draw: ({f, A}) => <>
    <div style={{position: "absolute", left: 300, top: 480, width: 1320, height: 120, background: "#CFCABE"}}/>
    <div style={{position: "absolute", left: 300, top: 480, width: 6 + 10 * ease(f, A("c07g", "went up"), A("c07g", "went up") + 15), height: 120, background: RED}}/>
    <Label f={f} at={A("c07g", "went up")} text="CREDIT LOSSES: UP" x={500} y={400} size={40}/>
    <Label f={f} at={A("c07g", "still tiny")} text="STILL TINY" x={1300} y={700} size={54} bg={C.highlight}/>
  </>},
  {from: "c07h", chapter: CH[7], sound: "strings · ding per red bead", chip: "IIFL SAYS · GOLD-LOAN GNPA · 30 SEP 2026", cam: (c) => [[0, 1.0, 960, 300], [c.A("c07h", "rose from") , 1.0, 960, 300], [c.A("c07h", "rose from") + 20, 1.0, 960, 1500]], draw: ({f, A}) => {
    const r = 1 + 8 * ease(f, A("c07h", "about nine"), A("c07h", "about nine") + 30, (t) => step(t * 30, 3) / 30);
    return <>
      <Doc f={f} name={f < A("c07h", "one rupee") ? "gnpaA" : "gnpa"} x={960} y={300} width={1600} hl={[["0.12%", A("c07h", "one rupee")], ["0.90%", A("c07h", "about nine")]]}/>
      <div style={{position: "absolute", left: 0, top: 960}}><BeadJar red={f > A("c07h", "one rupee") ? r : 0}/></div>
      <div style={{position: "absolute", left: 0, top: 960}}>
        {f >= A("c07h", "one rupee") && f < A("c07h", "about nine") ? <BigNumber f={f} at={A("c07h", "one rupee")} from={1} to={1} x={1520} y={420} size={190} color={C.ink}/> : null}
        {f >= A("c07h", "about nine") ? <BigNumber f={f} at={A("c07h", "about nine")} from={1} to={9} dur={30} slam={false} x={1520} y={420} size={190} color={RED}/> : null}
        <Label f={f} at={A("c07h", "one rupee") + 4} text="IN EVERY 1,000" x={1520} y={560} size={40}/>
        <Chip f={f} at={A("c07h", "one rupee") + 8} text="IIFL says · gold loans gone bad" x={1520} y={610} center/>
        <Label f={f} at={A("c07h", "September figures")} text="30 SEP · BEFORE THE FALL" x={420} y={160} size={40} bg={RED} color={C.white}/>
      </div>
    </>;
  }},
  {from: "c07i", chapter: CH[7], sound: "strings", cam: push(1.0, 1.08, 760, 460), draw: ({f, A}) => <Stairs lit={[1, 0.15, 0]} here={ease(f, A("c07i", "stage one"), A("c07i", "stage one") + 12)}/>},
  // SIGNATURE: the boom replays (c07j), then the whole desk rewinds on "can take back"; the loan stack does not move.
  {from: "c07j", chapter: "07 · SIGNATURE SHOT: THE REWIND", sound: "strings RISING → PEAK → SILENCE 2", cam: (c) => {
    const r0 = c.A("c07k") + 4;
    return [[0, 1.15, 960, 560], [r0, 1.0, 960, 540], [r0 + 50, 1.04, 960, 540], [c.d, 1.0, 960, 540]];
  }, draw: ({f, A}) => {
    const r0 = A("c07k") + 4, r1 = r0 + 54, title = Math.max(r1 + 8, A("c07k") + fr(DUR["c07k"]) - 4);
    const boom = ease(f, 6, r0 - 10, inOut);                      // 0 -> 1 while the boom replays
    const rw = f < r0 ? 0 : clamp01(step(f - r0, 3) / (r1 - r0));   // stuttered rewind 0 -> 1
    const p = boom * (1 - rw);                                     // price, glow, bead all run back
    const stackP = boom;                                           // the loans never rewind
    const jx = f >= r0 && f < r1 ? (random("rw" + Math.floor(f / 2)) - 0.5) * 26 : 0;
    const dimAll = ease(f, title - 6, title + 8);
    return <>
      <div style={{position: "absolute", left: jx, top: 0, width: 1920, height: 1080, filter: f >= r0 && f < r1 ? "saturate(0.6) contrast(1.15)" : undefined}}>
        <Stack x={420} base={930} p={0.35 + 0.65 * stackP}/>
        <Label f={f} at={A("c07j", "Bigger loans")} text="BIGGER LOANS" x={420} y={300} size={36} dark/>
        <Shelf x={1420} y={520} glow={p} dim={rw}/>
        <Pos x={900} y={760 - 420 * p} r={-8 + 10 * p}><div style={{fontFamily: F.serif, fontSize: 84, background: "#E3C784", padding: "6px 30px", border: "3px solid #6E5428",
          boxShadow: `0 0 ${40 * p}px rgba(255,214,110,0.9)`}}>PRICE</div></Pos>
        <div style={{position: "absolute", left: 830, top: 840, width: 150, height: 150, borderRadius: 75, background: `radial-gradient(circle at 35% 30%, ${BRASS_L}, ${BRASS} 60%, #6E5428)`,
          transform: `scale(${0.8 + 0.4 * p})`, boxShadow: `0 0 ${50 * p}px rgba(255,214,110,0.9)`}}/>
        <Label f={f} at={A("c07j", "looked brilliant")} text="EVERY LENDER LOOKED BRILLIANT" x={1300} y={260} size={34} bg={C.highlight}/>
        {f >= r1 - 6 ? <><div style={{position: "absolute", left: 270, top: 930 - 22 * 23 - 10, width: 300, height: 8, background: RED}}/>
          <Label f={f} at={r1 - 6} text="LOANS: SAME HEIGHT" x={760} y={930 - 22 * 23 - 10} size={34} bg={RED} color={C.white}/></> : null}
      </div>
      {f >= r0 && f < r1 ? <AbsoluteFill style={{background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.09) 0 2px, rgba(0,0,0,0) 2px 6px)"}}>
        <div style={{position: "absolute", right: 140, top: 160, fontFamily: F.sans, fontWeight: 900, fontSize: 120, color: C.ink, opacity: Math.floor(f / 6) % 2 ? 1 : 0.4}}>◀◀</div></AbsoluteFill> : null}
      <AbsoluteFill style={{background: `rgba(243,238,227,${0.88 * dimAll})`}}/>
      <BigWord f={f} at={title} text="What the gold price gave, it can take back." x={960} y={540} size={104} color={C.ink} mark={["take", "back"]} markAt={title + 14} stagger={3} maxWidth={1500}/>
    </>;
  }},
  {from: "c08a", chapter: CH[8], sound: "bank hall murmur · music low", tone: "kraft", chip: "ILLUSTRATION · ARCHIVE PHOTO: STATE BANK OF HYDERABAD HALL, 1955 · RBI: SAME RULES FOR NEW LOANS", cam: (c) => [[0, 1.0, 760, 540], [c.d, 1.0, 1160, 540]], draw: ({f, A}) => <>
    <Print f={f} name="sbh1955" w={760} x={1340} y={330} rot={-1.5} ht/>
    <Counter/><Amma f={f} x={420} y={740} s={1.05}/>
    {[["BANK", NAVY, "banks"], ["GOLD-LOAN CO.", "#7A2A30", "Banks lend"]].map(([t, col, p], i) => <Pos key={t} x={1100 + i * 480} y={600} o={ease(f, A("c08a", p), A("c08a", p) + 8)}>
      <div style={{width: 400, height: 300, background: col, border: "10px solid #FCFAF4", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: C.white}}>{t}</div></Pos>)}
    <Label f={f} at={A("c08a", "same rulebook")} text="ONE RULEBOOK" x={1340} y={840} size={50} bg={C.highlight}/>
  </>},
  {from: "c08b", chapter: CH[8], sound: "music low · ding", chip: "SBI SAYS · INVESTOR PRESENTATION Q2 FY27", cam: (c) => [[0, 1.0, 960, 400], [c.A("c08b", "nearly doubled"), 1.0, 960, 400], [c.A("c08b", "nearly doubled") + 16, 1.0, 960, 1480]], draw: ({f, A}) => <>
    <Doc f={f} name="sbi" x={960} y={420} width={1300} hl={[["Personal Gold", A("c08b", "personal gold loans")]]}/>
    <div style={{position: "absolute", left: 0, top: 940}}>
      <Stack x={760} base={900} p={0.4}/><Stack x={1160} base={900} p={0.4 * ease(f, A("c08b", "nearly doubled") + 16, A("c08b", "nearly doubled") + 40)}/>
      <Num f={f} at={A("c08b", "nearly doubled") + 16} text="≈ ×2" src="SBI says · personal gold loans" x={960} y={260} size={130}/>
      <Label f={f} at={A("c08b", "almost none")} text="ALMOST NONE GONE BAD" x={1500} y={700} size={36}/>
    </div>
  </>},
  {from: "c08c", chapter: CH[8], sound: "music low · three dings", chip: "OUR CALCULATION FROM SBI'S FIGURES", cam: (c) => [[0, 1.6, 960, 300], [c.A("c08c", "three rupees"), 1.0, 960, 540, outQuint], [c.A("c08d") + 1, 1.0, 960, 540], [c.d, 1.05, 900, 540]], draw: ({f, A}) => <>
    <Coins f={f} goldAt={A("c08c", "three rupees")}/>
    <Num f={f} at={A("c08c", "three rupees") + 10} text="3 in 100" src="our calculation · SBI's figures" x={1560} y={230} size={110}/>
    <Label f={f} at={A("c08d", "whether the borrower can repay")} text="CAN THE BORROWER REPAY?" x={960} y={930} size={44} dark/>
  </>},
  {from: "c09a", chapter: CH[9], sound: "whoosh · shop ambience · music light", chip: "PHOTOS: JEWELLERY STALLS, JAIPUR · LOST-WAX CASTING (SEE MEDIA.md)", cam: (c) => [[0, 1.0, 1500, 540], [10, 1.0, 960, 540, outQuint], [c.d, 1.06, 960, 520]], draw: ({f, A}) => <>
    <Print f={f} name="shop_jaipur" w={980} x={720} y={520} rot={-2}/>
    <Print f={f} at={8} name="pour" w={300} x={1500} y={400} rot={3} video/>
    <Label f={f} at={A("c09a", "twist")} text="THE TWIST: JEWELLERS" x={1400} y={790} size={52}/>
  </>},
  {from: "c09b", chapter: CH[9], sound: "music light", chip: "WORLD GOLD COUNCIL · INDIA · JUL–SEP 2026", cam: hold(1.0), draw: ({f, A}) => {
    const c9 = A("c09c");
    return <>
      {f < c9 ? <Tag f={f} at={4} x={960} y={120} scale={1.3} vals={[["PRICE", 0], ["FAR MORE", A("c09b", "far more")]]}/> : null}
      {f >= c9 ? <>
        <div style={{position: "absolute", left: 560, top: 600, width: 800, height: 16, background: C.ink, transform: `rotate(${-10 * ease(f, A("c09c", "twenty-nine"), A("c09c", "twenty-nine") + 25)}deg)`}}>
          <Img src={MED("bars.png")} style={{position: "absolute", left: 20, top: -150, width: 240}}/></div>
        <div style={{position: "absolute", left: 900, top: 616, width: 0, height: 0, borderLeft: "60px solid transparent", borderRight: "60px solid transparent", borderBottom: `110px solid ${C.grey}`}}/>
        <Num f={f} at={A("c09c", "twenty-nine")} text="−29% by weight" src="World Gold Council · India · Jul–Sep 2026" x={960} y={220} size={120}/>
      </> : null}
    </>;
  }},
  {from: "c09d", chapter: CH[9], sound: "music light", chip: "TITAN SAYS · KALYAN SAYS · NO FIGURES SPOKEN", cam: push(1.0, 1.05), draw: ({f, A}) => <>
    <Cut f={f} at={0} name="lakshmi" w={420} x={330} y={560} rot={-6} gold/>
    <Cut f={f} at={4} name="kalitiru" w={430} x={1600} y={600} rot={5} gold/>
    <Label f={f} at={A("c09d", "Titan")} text="TITAN SAYS: INDIA BUSINESS INCOME GREW" x={960} y={420} size={48}/>
    <Label f={f} at={A("c09d", "Kalyan")} text="KALYAN SAYS: REVENUE GREW" x={960} y={600} size={48} rot={2}/>
  </>},
  {from: "c09e", chapter: CH[9], sound: "music light · click on the flip", cam: (c) => [[0, 1.0, 960, 540], [c.d, 1.06, 960, 560]], draw: ({f, A}) => {
    const flip = ease(f, A("c09f", "flip it"), A("c09f", "flip it") + 18, outBack);
    return <>
      <SeeSaw tilt={-12 * ease(f, A("c09e", "Less gold"), A("c09e", "Less gold") + 20) + 24 * flip}/>
      <Label f={f} at={A("c09e", "price-led")} text="PRICE-LED" x={960} y={220} size={56} bg={C.highlight}/>
      <Label f={f} at={A("c09f", "less revenue")} text="MORE GRAMS, LESS REVENUE" x={960} y={880} size={44} dark/>
    </>;
  }},
  {from: "c09h", chapter: CH[9], sound: "music light", cam: push(1.0, 1.1), draw: ({f, A}) =>
    <BigWord f={f} at={A("c09h", "count")} text="Count the grams, not just the rupees." x={960} y={520} size={110} color={C.ink} mark={["grams,"]} stagger={3} maxWidth={1500}/>},
  {from: "c10a", chapter: CH[10], sound: "music low", cam: (c) => [[0, 1.12, 960, 540], [c.d, 1.0, 960, 540]], draw: ({f, A}) => {
    const dr = ease(f, A("c10b", "The real moat"), A("c10b", "The real moat") + 40);
    return <>
      <svg style={{position: "absolute", left: 0, top: 0}} width={1920} height={1080}><ellipse cx={960} cy={540} rx={430} ry={270} fill="none" stroke="#3C6E96" strokeWidth={46} strokeDasharray={2200} strokeDashoffset={2200 * (1 - dr)}/></svg>
      <div style={{position: "absolute", left: 840, top: 440, width: 240, height: 200, background: "#CDB896", border: "4px solid #0E0E0E"}}/><div style={{position: "absolute", left: 820, top: 370, width: 0, height: 0, borderLeft: "140px solid transparent", borderRight: "140px solid transparent", borderBottom: "80px solid #96403A"}}/>
      <Pos x={1600 - 400 * ease(f, A("c10a", "not the moat"), A("c10a", "not the moat") + 20)} y={860}><div style={{width: 200, height: 100, background: BRASS, border: "3px solid #6E5428"}}/></Pos>
      <Label f={f} at={A("c10a", "not the moat")} text="GOLD ≠ THE MOAT" x={1300} y={240} size={46} dark/>
      {[["trust", "TRUST", 380, 300], ["branches", "REACH", 1540, 300], ["cheap money", "CHEAP MONEY", 380, 800], ["discipline", "DISCIPLINE", 1540, 800]].map(([p, t, x, y]) =>
        <Label key={t as string} f={f} at={A("c10b", p as string)} text={t as string} x={x as number} y={y as number} size={44} bg={C.highlight}/>)}
    </>;
  }},
  {from: "c10c", chapter: CH[10], sound: "music thin", cam: push(1.0, 1.06, 1100, 520), draw: ({f, A}) => <>
    <div style={{position: "absolute", left: 1000, top: 220, width: 760, height: 560, background: "#FFFDF4", boxShadow: "0 10px 26px rgba(0,0,0,0.2)", transform: "rotate(-2deg)", padding: 50}}>
      {["If gold stops rising,", "how fast can they grow", "with new customers", "and new gold?"].map((l, i) => { const a = A("c10d", "If gold stops") + i * 18; const n = Math.max(0, Math.floor((f - a) / 1.2));
        return <div key={i} style={{fontFamily: F.marker, fontSize: 52, color: NAVY, height: 90}}>{l.slice(0, n)}</div>; })}
    </div>
    <Label f={f} at={A("c10c", "find out")} text="NOW WE'LL FIND OUT" x={520} y={540} size={48} dark/>
  </>},
  {from: "c10e", chapter: CH[10], sound: "counter ambience · music out", tone: "kraft", chip: "ILLUSTRATION", cam: (c) => [[0, 1.0, 960, 540], [c.A("c10e", "The only thing"), 1.0, 960, 540], [c.d, 1.15, 1000, 700]], draw: ({f, A}) => <>
    <Counter/><Amma f={f} x={480} y={740} s={1.15}/><Chain x={1040} y={800} r={140} glow={0.3}/>
    {[["Same weight", 0], ["Same purity", 1]].map(([p, i]) => <Label key={p as string} f={f} at={A("c10e", p as string)} text="SAME" x={1380 + (i as number) * 150} y={420 + (i as number) * 40} rot={-6 + (i as number) * 5} dark/>)}
    <Tag f={f} at={A("c10e", "The only thing")} x={1450} y={330} vals={[["THE PRICE", 0]]}/>
  </>},
];

// ---------------------------------------------------------------- film
const CHCOL = [VOX_COLLAGE.blue, VOX_COLLAGE.blue, VOX_COLLAGE.rose, VOX_COLLAGE.wine, VOX_COLLAGE.blue, VOX_COLLAGE.purple, VOX_COLLAGE.rose,
  VOX_COLLAGE.wine, VOX_COLLAGE.blue, VOX_COLLAGE.purple, VOX_COLLAGE.red];
const shotStart = (i: number) => (i === 0 ? 0 : at(SHOTS[i].from) - 6);
const Chrome: React.FC<{f: number; s: Shot}> = ({f, s}) => (
  <>
    <div style={{position: "absolute", left: SAFE_X, top: SAFE_Y, fontFamily: F.sans, fontSize: 20, color: INK, background: "rgba(243,238,226,0.9)", padding: "2px 8px"}}>Educational research, not investment advice · not SEBI-registered</div>
    <div style={{position: "absolute", left: SAFE_X, top: SAFE_Y + 30, fontFamily: F.mono, fontSize: 22, color: INK, letterSpacing: 2, background: YEL, padding: "1px 8px"}}>{s.chapter}</div>
    {s.chip ? <div style={{position: "absolute", left: SAFE_X, top: SAFE_Y + 64, maxWidth: 1180, fontFamily: F.mono, fontSize: 21, color: INK, background: "#F3EEE2", padding: "5px 12px",
      boxShadow: "0 3px 8px rgba(0,0,0,0.3)"}}>SOURCE · {s.chip}</div> : null}
    <div style={{position: "absolute", right: SAFE_X, top: SAFE_Y - 4, fontFamily: F.sans, fontWeight: 900, fontSize: 24, color: C.white, background: C.ink, padding: "6px 14px"}}>ANIMATIC · SCRATCH VOICE</div>
    <div style={{position: "absolute", right: SAFE_X, top: SAFE_Y + 40, fontFamily: F.mono, fontSize: 19, color: INK, textAlign: "right", background: "rgba(243,238,226,0.9)", padding: "2px 8px"}}>SOUND: {s.sound}</div>
  </>
);
const ShotView: React.FC<{s: Shot; d: number; start: number; i: number}> = ({s, d, start, i}) => {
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
};
const VOICE: [number, number][] = ORDER.map((k) => [fr(BEAT[k]), fr(BEAT[k] + DUR[k])]);
const Bed: React.FC<{src: string; a: number; z: number; gain: number; off?: number}> = ({src, a, z, gain, off = 0}) => (
  <Sequence from={a} durationInFrames={Math.max(1, z - a)} layout="none">
    <MusicBed src={src} total={z - a} voice={VOICE.map(([s, e]) => [s - a, e - a] as [number, number])} duck={0.16 * gain} open={0.3 * gain} startFrom={fr(off)} fadeIn={30} fadeOut={30}/>
  </Sequence>
);
const M6 = "audio/music_06_curious_ambience_reg1n0ld.wav", M7 = "audio/music_07_strings_with_percussion_buythefield.wav";
const CUES: Cue[] = [
  [at("c01b", "Same weight"), "stamp"], [at("c01b", "Same purity"), "stamp"], [at("c01b", "Same box"), "stamp"], [at("c01c", "fourteen"), "ding"],
  [at("c01g"), "paper"], [at("c03a"), "paper"], [at("c03b", "forty-three"), "highlighter"], [at("c03b", "huge"), "ding"],
  [at("c03d", "two hundred and nine"), "highlighter"], [at("c03d", "two hundred and four"), "highlighter"], [at("c04c", "almost half"), "ding"],
  [at("c04d"), "paper"], [at("c04h"), "whoosh"], [at("c05b", "thirty") + 38, "click"], [at("c06a", "letter"), "paper"], [at("c06c", "auction"), "stamp"],
  [at("c07f"), "paper"], [at("c07h", "about nine"), "ding"], [at("c07k") + 4, "whooshDeep"], [at("c08b"), "paper"],
  [at("c08c", "three rupees"), "ding"], [at("c09a"), "whoosh"], [at("c09c", "twenty-nine"), "ding"], [at("c09f", "flip it"), "click"],
];
export const GoldVox: React.FC = () => {
  useVoxFonts();
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <CollageFilters/>
      {SHOTS.map((s, i) => {
        const a = shotStart(i), z = i + 1 < SHOTS.length ? shotStart(i + 1) : GOLDVOX_FRAMES;
        return <Sequence key={s.from} from={a} durationInFrames={z - a}><ShotView s={s} d={z - a} start={a} i={i}/></Sequence>;
      })}
      {ORDER.map((k) => <Sequence key={k} from={fr(BEAT[k])} durationInFrames={fr(DUR[k] + 0.4)} layout="none"><Audio src={staticFile("voxplus/goldlenders/vo/" + k + ".wav")}/></Sequence>)}
      <Bed src={M6} a={at("c01c")} z={at("c03c")} gain={0.9}/>
      <Bed src={M6} a={at("c04a")} z={at("c06d", "keeps falling")} gain={0.9} off={40}/>
      <Bed src={M7} a={at("c07a")} z={at("c07k") + 60} gain={0.8} off={20}/>
      <Bed src={M6} a={at("c08a")} z={at("c10e", "The only thing")} gain={0.8} off={90}/>
      <SfxTrack cues={CUES}/>
    </AbsoluteFill>
  );
};
