// Layered paper cutout, version 3 (6 Dec 2026): v2 plus thicker paper (deeper shadows, card thickness, mottled stock),
// cards that hinge up one by one inside a print, gold-foil rims, and Cards (coloured paper parts for the chariot).
// Version 2 (6 Dec 2026). Version 1 (torn sheets that slid up) was judged against the papercraft
// rules in github.com/xikhar/papercraft (MIT; ideas applied here, no code copied) and reworked:
//   - cut, not torn: a hand-cut edge that wanders gently, a thin dark warm line on the silhouette and a pale lip only
//     where the edge faces the light (never an even pale band all round);
//   - shadows take the world's colour (deep plum at dusk, never black or grey) and grow with the gap to the sheet behind;
//   - every sheet carries a print: a small layered collage of 3-5 inks, each layer with its own lit lip and short shadow;
//   - sheets swing up on a hinge at their base (a turn about the fold, seen side-on) instead of sliding; they settle
//     with no bounce (Inner Chariot rule: calm motion, nothing bounces or pops).
// House rules kept (README.md): no SVG blur or turbulence filters, no Math.random, everything from the frame.
//   contour  a hand-cut top edge          tufts   chunky cut grass          Sheet   one printed sheet on a hinge
//   Tissue   translucent tissue light     Disc    layered paper discs (the sun)   PaperDefs  fibre texture
//   fold     hinge progress 0..1          step    puppet time (12 fps)      shade   the world-tinted shadow colour
//   prints:  treeline, fieldBands, clouds, armyFlags, lotus, frameRule
import React from "react";
import {interpolate, Easing} from "remotion";
import {mixHex} from "./look";
import {rnd} from "./geom";

export type P2 = [number, number];
export type Print = {d: string; fill: string; lip?: number; shadow?: number; yb?: number; at?: number};
export const PC = {shade: "#1E0C22", ink: "#24110F", lipC: "#FFE4B5", fibre: "#FFF1D6"};
export const shadowDir: P2 = [0.3, -1];      // the toy-theatre lamp: shadows fall up and a little right onto the sheet behind
export const SHADOW_STEPS: [number, number][] = [[0.18, 0.26], [0.4, 0.18], [0.68, 0.12], [1.05, 0.07], [1.5, 0.035]];
const f1 = (v: number) => v.toFixed(1);
const unit = (x: number, y: number): P2 => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };

// A hand-cut edge: hills [amplitude, wavelength, phase] plus a gentle wander (two low sines and a breath of noise).
export const contour = (x0: number, x1: number, y: number, hills: [number, number, number][], wander = 1, seed = 1, step = 6): P2[] => {
  const pts: P2[] = [], n = Math.ceil((x1 - x0) / step);
  for (let i = 0; i <= n; i++) {
    const x = x0 + i * step;
    let yy = y;
    for (const [a, L, ph] of hills) yy -= a * Math.sin((2 * Math.PI * x) / L + ph);
    yy += wander * (1.3 * Math.sin(x / 97 + seed) + 0.8 * Math.sin(x / 41 + seed * 2.3)) + 0.3 * (rnd(i, seed) - 0.5);
    pts.push([x, yy]);
  }
  return pts;
};
export const yAt = (pts: P2[], x: number) => {
  const dx = pts[1][0] - pts[0][0], i = Math.max(0, Math.min(pts.length - 2, Math.floor((x - pts[0][0]) / dx)));
  const t = (x - pts[i][0]) / dx; return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t;
};
// Chunky cut grass: broad blades with soft shoulders, swaying a little with puppet time t.
export const tufts = (x0: number, x1: number, y: number, seed = 3, hMin = 36, hMax = 96, t = 0): P2[] => {
  const pts: P2[] = [];
  let x = x0, i = 0;
  while (x < x1) {
    const w = 20 + rnd(i, seed) * 16, h = hMin + rnd(i, seed + 1) * (hMax - hMin), lean = (rnd(i, seed + 2) - 0.5) * 22 + Math.sin(t / 24 + i * 0.7) * 2.5;
    const b = y + rnd(i, seed + 3) * 6;
    pts.push([x, b], [x + w * 0.3 + lean * 0.4, b - h * 0.55], [x + w * 0.5 + lean, b - h], [x + w * 0.66 + lean * 0.4, b - h * 0.5]);
    x += w * 0.82; i++;
  }
  pts.push([x, y]);
  return pts;
};
export const sheetD = (pts: P2[], bottom = 1320) =>
  `M ${f1(pts[0][0])} ${bottom} ` + pts.map(([x, y]) => `L ${f1(x)} ${f1(y)}`).join(" ") + ` L ${f1(pts[pts.length - 1][0])} ${bottom} Z`;
const lineD = (pts: P2[], dy = 0) => "M " + pts.map(([x, y]) => `${f1(x)} ${f1(y + dy)}`).join(" L ");

// Hinge progress (0 = lying flat, 1 = standing), eased out with no overshoot.
export const fold = (f: number, at: number, dur = 30) =>
  at < 0 ? 1 : interpolate(f, [at, at + dur], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic)});
export const step = (f: number, every = 2.5) => Math.floor(f / every) * every;

// The print: each layer drops a short world-tinted shadow, then is drawn twice (lip colour, then its own colour nudged
// away from the light) so a pale crescent shows only on its lit side.
export const PrintLayers: React.FC<{prints: Print[]; L: P2; lip?: number; f?: number}> = ({prints, L, lip = 1.6, f = 1e9}) => (
  <g>{prints.map((p, i) => {
    const w = lip * (p.lip ?? 1);
    // a print part with a hinge (yb, at) folds up on its own, after its sheet
    const u = p.at !== undefined && p.yb !== undefined ? Math.sin((fold(f, p.at, 16) * Math.PI) / 2) : 1;
    if (u < 0.01) return null;
    return (
      <g key={i} transform={u < 0.999 ? `translate(0 ${p.yb}) scale(1 ${u.toFixed(3)}) translate(0 ${-(p.yb as number)})` : undefined}>
        {p.shadow !== 0 ? <path d={p.d} transform={`translate(${f1(shadowDir[0] * 3)} ${f1(shadowDir[1] * 3)})`} fill={PC.shade} opacity={0.26 * (p.shadow ?? 1)}/> : null}
        {w > 0 ? <path d={p.d} fill={mixHex(p.fill, PC.lipC, 0.55)}/> : null}
        <path d={p.d} fill={p.fill} transform={w > 0 ? `translate(${f1(-L[0] * w)} ${f1(-L[1] * w)})` : undefined}/>
      </g>
    );
  })}</g>
);

// One sheet. pts: its cut top edge (left to right). sun: the light, as a point, for the lip. yb + u: the hinge (the
// sheet turns up about the line y = yb; u 0..1). prints are clipped to the sheet. d overrides the outline (army rows).
export const Sheet: React.FC<{pts: P2[]; id: string; fill: string; fill2?: string; sun: P2; depth?: number; prints?: Print[]; fibre?: number;
  yb?: number; u?: number; d?: string; lipK?: number; edge?: boolean; f?: number}> =
  ({pts, id, fill, fill2, sun, depth = 10, prints, fibre = 0.6, yb, u = 1, d, lipK = 0.9, edge = true, f}) => {
  const s = Math.sin((u * Math.PI) / 2);
  if (s < 0.004) return null;
  const D = d ?? sheetD(pts);
  const top = Math.min(...pts.map((p) => p[1]));
  const tr = yb !== undefined && s < 0.9999 ? `translate(0 ${yb}) scale(1 ${s.toFixed(4)}) translate(0 ${-yb})` : undefined;
  const mid: P2 = [(pts[0][0] + pts[pts.length - 1][0]) / 2, top + 60], L = unit(sun[0] - mid[0], sun[1] - mid[1]);
  // the lip along the top edge, chunk by chunk, as bright as the edge faces the light
  const lips: React.ReactElement[] = [];
  if (edge && lipK > 0) for (let a = 0; a < pts.length - 1; a += 6) {
    const b = Math.min(pts.length - 1, a + 6), [tx, ty] = unit(pts[b][0] - pts[a][0], pts[b][1] - pts[a][1]);
    const n: P2 = [ty, -tx], mx = (pts[a][0] + pts[b][0]) / 2, my = (pts[a][1] + pts[b][1]) / 2;
    const l = unit(sun[0] - mx, sun[1] - my), lit = Math.max(0, n[0] * l[0] + n[1] * l[1]);
    const fall = 1 / (1 + Math.pow(Math.abs(sun[0] - mx) / 1100, 2));
    const o = lipK * Math.pow(lit, 1.4) * (0.35 + 0.65 * fall);
    if (o > 0.03) lips.push(<path key={a} d={lineD(pts.slice(a, b + 1), 1.7)} stroke={mixHex(fill, PC.lipC, 0.62)} strokeWidth={2} fill="none" strokeLinecap="round" opacity={o}/>);
  }
  return (
    <g transform={tr}>
      <defs>
        <linearGradient id={`${id}-g`} gradientUnits="userSpaceOnUse" x1="0" y1={top} x2="0" y2={top + 340}><stop offset="0" stopColor={fill}/><stop offset="1" stopColor={fill2 ?? fill}/></linearGradient>
        {prints ? <clipPath id={`${id}-c`}><path d={D}/></clipPath> : null}
      </defs>
      {depth > 0 ? SHADOW_STEPS.map(([k, o], i) => <path key={i} d={D} transform={`translate(${f1(shadowDir[0] * depth * s * k)} ${f1(shadowDir[1] * depth * s * k)})`} fill={PC.shade} opacity={o}/>) : null}
      <path d={D} fill={`url(#${id}-g)`}/>
      {prints ? <g clipPath={`url(#${id}-c)`}><PrintLayers prints={prints} L={L} f={f}/></g> : null}
      {fibre > 0 ? <><path d={D} fill="url(#pc-mottle)" opacity={0.9}/><path d={D} fill="url(#pc-fibre)" opacity={fibre}/></> : null}
      {lips}
      {edge ? <path d={lineD(pts)} stroke={mixHex(fill, PC.ink, 0.6)} strokeWidth={1.8} fill="none" strokeLinejoin="round" opacity={0.9}/> : null}
      {/* while it turns up from flat it catches less of the light */}
      {s < 0.999 ? <path d={D} fill={PC.shade} opacity={(1 - s) * 0.6}/> : null}
    </g>
  );
};

// ---------- prints ----------
const blob = (cx: number, cy: number, r: number, seed: number, lobes = 3) => {
  // a chunky crown: a few overlapping circles on a flat-ish base
  let d = "";
  for (let k = 0; k < lobes; k++) {
    const ox = (k - (lobes - 1) / 2) * r * 0.75 + (rnd(k, seed) - 0.5) * r * 0.3, oy = -Math.abs(k - (lobes - 1) / 2) * -r * 0.18 - rnd(k, seed + 1) * r * 0.25, rr = r * (0.7 + rnd(k, seed + 2) * 0.35);
    d += `M ${f1(cx + ox + rr)} ${f1(cy + oy)} a ${f1(rr)} ${f1(rr)} 0 1 0 ${f1(-2 * rr)} 0 a ${f1(rr)} ${f1(rr)} 0 1 0 ${f1(2 * rr)} 0 Z `;
  }
  return d;
};
// A tree as cut paper: a domed crown with two or three scallops on a flat base, and a short trunk under it.
const crown = (cx: number, base: number, w: number, h: number, seed: number) => {
  const n = 2 + Math.floor(rnd(seed, 3) * 2), x0 = cx - w / 2;
  let d = `M ${f1(x0)} ${f1(base)} C ${f1(x0 - w * 0.04)} ${f1(base - h * 0.55)} ${f1(x0 + w * 0.1)} ${f1(base - h * 0.85)} ${f1(x0 + w * 0.18)} ${f1(base - h * 0.86)} `;
  for (let k = 0; k < n; k++) {
    const xa = x0 + w * 0.18 + (k * w * 0.64) / n, xb = x0 + w * 0.18 + ((k + 1) * w * 0.64) / n, top = base - h * (0.92 + 0.08 * Math.sin(((k + 0.5) / n) * Math.PI)) - rnd(k, seed) * h * 0.06;
    d += `C ${f1(xa)} ${f1(top - h * 0.16)} ${f1(xb)} ${f1(top - h * 0.16)} ${f1(xb)} ${f1(base - h * 0.86)} `;
  }
  return d + `C ${f1(x0 + w * 0.9)} ${f1(base - h * 0.85)} ${f1(x0 + w * 1.04)} ${f1(base - h * 0.55)} ${f1(x0 + w)} ${f1(base)} Z`;
};
// A row of cut-paper trees standing just under a ridge, in two alternating inks, each on a short trunk.
export const treeline = (ridge: P2[], x0: number, x1: number, below: number, r: number, seed: number, ink1: string, ink2: string, trunk = "#2A1628", at?: number): Print[] => {
  const out: Print[] = [];
  let x = x0, i = 0;
  while (x < x1) {
    const w = r * (1.6 + rnd(i, seed) * 0.9), h = r * (1.3 + rnd(i, seed + 1) * 0.8), base = yAt(ridge, x) + below;
    if (rnd(i, seed + 2) < 0.8) {
      const hinge = at === undefined ? {} : {yb: base + h * 0.42, at: at + ((x - x0) / (x1 - x0)) * 26 + rnd(i, seed + 4) * 4};
      out.push({d: `M ${f1(x - w * 0.06)} ${f1(base - 2)} h ${f1(w * 0.12)} v ${f1(h * 0.42)} h ${f1(-w * 0.12)} Z`, fill: trunk, lip: 0.4, shadow: 0.5, ...hinge});
      out.push({d: crown(x, base, w, h, seed + i * 7), fill: i % 3 === 1 ? ink2 : ink1, lip: 0.55, ...hinge});
    }
    x += w * (0.95 + rnd(i, seed + 3) * 0.6); i++;
  }
  return out;
};
// Field bands on the plain: strips under the horizon, closer together far away, in two value steps.
export const fieldBands = (x0: number, x1: number, y0: number, y1: number, n: number, seed: number, light: string, dark: string): Print[] => {
  const out: Print[] = [];
  for (let j = 0; j < n; j++) {
    const ta = Math.pow(j / n, 1.7), tb = Math.pow((j + 0.45) / n, 1.7), ya = y0 + (y1 - y0) * ta, yb = y0 + (y1 - y0) * tb;
    const top = contour(x0, x1, ya, [[2 + j, 900, seed + j]], 0.6, seed + j, 40), bot = contour(x0, x1, yb, [[2 + j, 900, seed + j + 0.4]], 0.6, seed + j + 9, 40);
    const d = "M " + top.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(" L ") + " L " + bot.reverse().map(([x, y]) => `${f1(x)} ${f1(y)}`).join(" L ") + " Z";
    out.push({d, fill: j % 2 ? dark : light, lip: 0.28, shadow: 0.35});
  }
  return out;
};
// Cloud cards: scalloped tops on a flat base.
export const clouds = (list: [number, number, number][], fill: string, seed: number): Print[] =>
  list.map(([cx, cy, w], i) => {
    const n = 4 + Math.floor(rnd(i, seed) * 3), r = w / (n * 1.5);
    let d = `M ${f1(cx - w / 2)} ${f1(cy)} `;
    for (let k = 0; k < n; k++) { const x = cx - w / 2 + (k + 0.5) * (w / n), rr = r * (1 + 0.5 * Math.sin((k / (n - 1)) * Math.PI)) * (0.85 + rnd(k, seed + i) * 0.3); d += `L ${f1(x - rr)} ${f1(cy)} A ${f1(rr)} ${f1(rr)} 0 0 1 ${f1(x + rr)} ${f1(cy)} `; }
    return {d: d + `L ${f1(cx + w / 2)} ${f1(cy)} Z`, fill, lip: 1.2};
  });
export const clouds2 = (list: [number, number, number][], back: string, front: string, seed: number): Print[] => [
  ...clouds(list.map(([x, y, w]) => [x + w * 0.12, y - 10, w * 0.8] as [number, number, number]), back, seed + 5),
  ...clouds(list, front, seed)];
// Coloured cloth for the army rows: the same banners, pennants, parasols and howdahs as field.tsx armyPath (same seed,
// same positions), printed in accent inks.
export const armyFlags = (y: number, s: number, count: number, seed: number, x0: number, x1: number, wave: number, inks: string[]): Print[] => {
  const out: Print[] = [];
  for (let i = 0; i < count; i++) {
    const x = x0 + rnd(i, seed) * (x1 - x0), h = (18 + rnd(i, seed + 1) * 26) * s, k = rnd(i, seed + 2), fl = Math.sin(wave + i) * 3 * s;
    const ink = inks[Math.floor(rnd(i, seed + 5) * inks.length)];
    if (k < 0.18) out.push({d: `M ${x + s} ${y - h} l ${14 * s} ${3 * s + fl} l ${-14 * s} ${6 * s} Z`, fill: ink, lip: 0.5, shadow: 0});
    else if (k >= 0.45 && k < 0.62) out.push({d: `M ${x + 0.9 * s} ${y - h * 1.7} c ${8 * s} ${-2 * s + fl} ${14 * s} ${2 * s} ${22 * s} ${2 * s + fl} l ${-4 * s} ${7 * s} l ${4 * s} ${7 * s} c ${-8 * s} ${fl} ${-14 * s} ${-3 * s} ${-22 * s} ${-2 * s} Z`, fill: ink, lip: 0.6, shadow: 0});
    else if (k >= 0.71) out.push({d: `M ${x - 12 * s} ${y - h * 0.6 - 1} q ${12 * s} ${-13 * s} ${24 * s} 0 Z`, fill: ink, lip: 0.6, shadow: 0});
    else { const w = 36 * s, eh = 28 * s; out.push({d: `M ${x + w * 0.2} ${y - eh * 0.98} l ${w * 0.5} 0 l ${-w * 0.04} ${-eh * 0.4} l ${-w * 0.42} 0 Z`, fill: ink, lip: 0.5, shadow: 0}); }
  }
  return out;
};
// A cut-paper lotus in three rings of petals and a seed pod (for the flap).
export const lotus = (cx: number, cy: number, r: number, inks: [string, string, string, string]): Print[] => {
  const petal = (a: number, len: number, wid: number) => {
    const ca = Math.cos(a), sa = Math.sin(a), px = (u: number, v: number) => `${f1(cx + ca * u - sa * v)} ${f1(cy + sa * u + ca * v)}`;
    return `M ${px(0, 0)} Q ${px(len * 0.45, -wid)} ${px(len, 0)} Q ${px(len * 0.45, wid)} ${px(0, 0)} Z`;
  };
  const ring = (n: number, len: number, wid: number, off: number, fill: string): Print[] => Array.from({length: n}, (_, i) => ({d: petal(-Math.PI / 2 + ((i + off) / n) * Math.PI * 2, len, wid), fill}));
  return [...ring(12, r, r * 0.26, 0.5, inks[0]), ...ring(8, r * 0.72, r * 0.24, 0, inks[1]), ...ring(8, r * 0.46, r * 0.2, 0.5, inks[2]),
    {d: `M ${cx + r * 0.2} ${cy} a ${r * 0.2} ${r * 0.2} 0 1 0 ${-r * 0.4} 0 a ${r * 0.2} ${r * 0.2} 0 1 0 ${r * 0.4} 0 Z`, fill: inks[3], lip: 1.4}];
};
// A cut frame inset from the edges of a w x h sheet (even-odd ring).
export const frameRule = (w: number, h: number, inset: number, t: number, fill: string): Print => ({
  d: `M ${inset} ${inset} H ${w - inset} V ${h - inset} H ${inset} Z M ${inset + t} ${inset + t} V ${h - inset - t} H ${w - inset - t} V ${inset + t} Z`, fill, lip: 0.8});

// Translucent tissue: a disc or ellipse with a gently irregular rim.
export const Tissue: React.FC<{x: number; y: number; r: number; ry?: number; color?: string; o?: number; seed?: number}> = ({x, y, r, ry, color = "#FFE3A3", o = 0.14, seed = 5}) => {
  const n = 72, pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, k = 1 + 0.008 * Math.sin(a * 3 + seed) + 0.006 * (rnd(i, seed) - 0.5);
    pts.push(`${f1(x + Math.cos(a) * r * k)} ${f1(y + Math.sin(a) * (ry ?? r) * k)}`);
  }
  return <path d={`M ${pts.join(" L ")} Z`} fill={color} opacity={o}/>;
};
// Layered paper discs (the sun): each a cut disc with its shadow and lit lip (light from above: a lamp over the stage).
export const Disc: React.FC<{x: number; y: number; layers: [number, string][]}> = ({x, y, layers}) => (
  <g>{layers.map(([r, c], i) => {
    const d = `M ${x + r} ${y} a ${r} ${r} 0 1 0 ${-2 * r} 0 a ${r} ${r} 0 1 0 ${2 * r} 0 Z`;
    return <g key={i}>
      {SHADOW_STEPS.map(([k, o], j) => <path key={j} d={d} transform={`translate(${f1(shadowDir[0] * 7 * k)} ${f1(shadowDir[1] * 7 * k)})`} fill={PC.shade} opacity={o * (i ? 0.7 : 1)}/>)}
      <path d={d} fill={mixHex(c, "#FFFFFF", 0.5)}/>
      <path d={d} fill={c} transform="translate(0 1.6)"/>
      <path d={d} fill="none" stroke={mixHex(c, PC.ink, 0.45)} strokeWidth={1.4} opacity={0.55}/>
    </g>;
  })}</g>
);
// The fibre texture: short pale fibres on a 320 px tile (one quiet fibre, fixed to the sheets).
export const PaperDefs: React.FC = () => (
  <defs>
    <pattern id="pc-fibre" patternUnits="userSpaceOnUse" width={320} height={320}>
      {Array.from({length: 60}, (_, i) => {
        const x = rnd(i, 71) * 320, y = rnd(i, 72) * 320, l = 8 + rnd(i, 73) * 24, a = rnd(i, 74) * Math.PI, c = (rnd(i, 75) - 0.5) * 8;
        const bx = Math.cos(a) * l, by = Math.sin(a) * l;
        return <path key={i} d={`M ${f1(x)} ${f1(y)} q ${f1(bx / 2 + c)} ${f1(by / 2 - c)} ${f1(bx)} ${f1(by)}`} stroke={PC.fibre} strokeWidth={0.9} fill="none" opacity={0.1 + rnd(i, 76) * 0.18}/>;
      })}
    </pattern>
    {/* mottled stock: big soft patches a shade lighter and darker, so no sheet is one flat colour */}
    <radialGradient id="pc-mlight"><stop offset="0" stopColor="#FFF4E0" stopOpacity={1}/><stop offset="1" stopColor="#FFF4E0" stopOpacity={0}/></radialGradient>
    <radialGradient id="pc-mdark"><stop offset="0" stopColor="#120612" stopOpacity={1}/><stop offset="1" stopColor="#120612" stopOpacity={0}/></radialGradient>
    <pattern id="pc-mottle" patternUnits="userSpaceOnUse" width={540} height={420}>
      {/* soft-edged patches (radial gradients), each drawn again one tile over so none is cut at the tile's edge */}
      {Array.from({length: 26}, (_, i) => [-1, 0, 1].flatMap((ox) => [-1, 0, 1].map((oy) =>
        <ellipse key={`${i}-${ox}-${oy}`} cx={f1(rnd(i, 81) * 540 + ox * 540)} cy={f1(rnd(i, 82) * 420 + oy * 420)} rx={f1(50 + rnd(i, 83) * 100)} ry={f1(30 + rnd(i, 84) * 56)}
          fill={i % 2 ? "url(#pc-mlight)" : "url(#pc-mdark)"} opacity={0.05 + rnd(i, 85) * 0.05}/>)))}
    </pattern>
    {/* gold foil: a bright band that runs across the leaf, for rims, trims and the halo */}
    <linearGradient id="pc-foil" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor="#FFF3CF"/><stop offset="0.28" stopColor="#F3C86E"/><stop offset="0.55" stopColor="#B8862F"/><stop offset="0.78" stopColor="#F0C468"/><stop offset="1" stopColor="#8A5E22"/></linearGradient>
  </defs>
);
// Coloured paper parts (the chariot, the white horses, the halo): each part casts a world-tinted shadow, shows its card
// thickness as a darker sliver on the side away from the light, a pale lip on the side towards it, and a thin dark cut line.
export type CardItem = {d: string; fill: string; t?: string; evenodd?: boolean; lip?: number; edge?: number; thick?: number};
export const Cards: React.FC<{items: CardItem[]; light: P2; depth?: number; lipW?: number; shadow?: number}> = ({items, light, depth = 8, lipW = 2.2, shadow = 1}) => {
  const L = unit(light[0], light[1]);
  const path = (it: CardItem, k: string, fill: string, tr?: string, extra?: React.SVGProps<SVGPathElement>) =>
    <g key={k} transform={tr}><path d={it.d} transform={it.t} fill={fill} fillRule={it.evenodd ? "evenodd" : "nonzero"} {...extra}/></g>;
  return (
    <g>
      {shadow > 0 ? SHADOW_STEPS.map(([k, o], j) => <g key={"s" + j} opacity={o * shadow} transform={`translate(${f1(shadowDir[0] * depth * k)} ${f1(shadowDir[1] * depth * k)})`}>
        {items.map((it, i) => path(it, `s${j}-${i}`, PC.shade))}</g>) : null}
      {items.map((it, i) => {
        const w = lipW * (it.lip ?? 1), th = 2.2 * (it.thick ?? 1);
        return <g key={i}>
          {th > 0 ? path(it, "t", mixHex(it.fill, PC.shade, 0.6), `translate(${f1(-L[0] * th)} ${f1(-L[1] * th + 0.6)})`) : null}
          {w > 0 ? path(it, "l", it.fill.startsWith("url") ? "#FFF3CF" : mixHex(it.fill, PC.lipC, 0.6)) : null}
          {path(it, "f", it.fill, w > 0 ? `translate(${f1(-L[0] * w)} ${f1(-L[1] * w)})` : undefined)}
          {(it.edge ?? 1) > 0 ? path(it, "e", "none", w > 0 ? `translate(${f1(-L[0] * w)} ${f1(-L[1] * w)})` : undefined,
            {stroke: it.fill.startsWith("url") ? "#5A3A14" : mixHex(it.fill, PC.ink, 0.6), strokeWidth: 1.2 * (it.edge ?? 1), strokeLinejoin: "round", opacity: 0.8}) : null}
        </g>;
      })}
    </g>
  );
};
// Kans grass plumes: the white autumn flowers of the plain, as cream paper feathers on a stem.
export const plumes = (list: [number, number, number, number][], fill = "#E8D9B8"): Print[] =>
  list.map(([x, y, h, lean]) => {
    const tx = x + lean * h * 0.4, ty = y - h, bx = x + lean * h * 0.22, by = y - h * 0.55;
    return {d: `M ${f1(x - 1.2)} ${f1(y)} L ${f1(bx - 1)} ${f1(by)} C ${f1(bx - 9)} ${f1(by - h * 0.12)} ${f1(tx - 6)} ${f1(ty + h * 0.12)} ${f1(tx)} ${f1(ty)} C ${f1(tx + 7)} ${f1(ty + h * 0.16)} ${f1(bx + 8)} ${f1(by - h * 0.08)} ${f1(bx + 1)} ${f1(by)} L ${f1(x + 1.2)} ${f1(y)} Z`, fill, lip: 0.6, shadow: 0.7};
  });
// First stars: small four-point cut stars.
export const stars = (n: number, x0: number, x1: number, y0: number, y1: number, seed: number, fill = "#F4E6C4"): Print[] =>
  Array.from({length: n}, (_, i) => {
    const x = x0 + rnd(i, seed) * (x1 - x0), y = y0 + rnd(i, seed + 1) * (y1 - y0), r = 3 + rnd(i, seed + 2) * 5, q = r * 0.28;
    return {d: `M ${f1(x)} ${f1(y - r)} L ${f1(x + q)} ${f1(y - q)} L ${f1(x + r)} ${f1(y)} L ${f1(x + q)} ${f1(y + q)} L ${f1(x)} ${f1(y + r)} L ${f1(x - q)} ${f1(y + q)} L ${f1(x - r)} ${f1(y)} L ${f1(x - q)} ${f1(y - q)} Z`, fill, lip: 0.3, shadow: 0.5};
  });
