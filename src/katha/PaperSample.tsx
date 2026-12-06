// KT-paper-sample, version 3 (6 Dec 2026; v2 code kept beside the samples): a premium chariot (lacquered and gilded paper,
// four white horses as Gita 1.14 and the film script have them), Krishna and Arjuna as dark silhouettes with gold-foil rims
// and a cut-paper halo behind Krishna, thicker paper, richer prints, a warmer palette, trees that pop up one by one.
// Version 2: a 15-second look test of the layered paper cutout style for The Inner Chariot.
// Silent, no narration: a sample of the look for AK to judge, not an episode. Version 1's code is kept in
// Common/Visuals/Samples/Paper cutout (Inner Chariot)/v1 code.
//   Shot 1 (0-7.4 s)  Kurukshetra at dusk: printed paper sheets swing up on their hinges back to front (hills, the plain,
//                     the armies, the grass); the chariot gallops in as a cut-paper puppet; the camera trucks right.
//   Flap   (6.7-8.2 s) a printed flap with a cut-paper lotus folds up from the bottom edge, covers the frame, and folds
//                     back down on the second shot.
//   Shot 2 (7.4-15 s) the chariot stopped between the armies, Krishna turned to Arjuna; a slow push; the opening words of
//                     Gita 1.1 in the Label style (Devanagari + transliteration, so no translator line is needed).
import React from "react";
import {AbsoluteFill, interpolate, Easing, useCurrentFrame} from "remotion";
import {K, W, H, KathaFonts, mixHex} from "./look";
import {Frame, Label, Flock} from "./stage";
import {Rimmed, horseItem, horseAnchor, krishnaTeach, krishnaDrive, arjuna, ratha, wheel, Item} from "./sil";
import {armyPath} from "./field";
import {Sheet, Tissue, Disc, PaperDefs, PrintLayers, Cards, CardItem, contour, tufts, fold, step, PC, SHADOW_STEPS, shadowDir, P2, treeline, fieldBands, clouds2, armyFlags, lotus, frameRule, plumes, stars, Print} from "./paper";
import {rnd} from "./geom";

export const PAPER_N = 450;
const CUT = 218, FLAP: [number, number, number, number] = [200, 216, 220, 240];   // up from, covered at, down from, gone at
const ip = (f: number, a: number, b: number, x: number, y: number, ease = Easing.inOut(Easing.cubic)) =>
  interpolate(f, [a, b], [x, y], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease});

// ---------- the chariot as a paper puppet (same layout as ChariotRig in scenes.tsx; hub at 0,0, ground at y = 118) ----------
export const HS: [number, number, number, number][] = [[716, 106, 1.36, 0.55], [676, 110, 1.4, 0.3], [636, 114, 1.44, 0.8], [596, 118, 1.48, 0.05]];
export const HORSE_FILL = ["#A8977E", "#B9A78C", "#CAB99C", "#DCCCAF"];          // the four white horses, far to near, in dusk light
const flat = (items: Item[], key: string, evenodd = false) =>
  items.map((it, i) => typeof it === "string" ? <path key={key + i} d={it} fillRule={evenodd ? "evenodd" : "nonzero"}/> : <path key={key + i} d={it.d} transform={it.t}/>);
// The chariot's parts in coloured paper: ratha() returns [body, back post, top rail, 10 x (pillar, arch), back finial,
// prow finial, pole, flagstaff, knob, pennant] (figures.ts).
export const LACQ = "#6E2328", WOOD = "#3E1A1C", GOLD = "url(#pc-foil)", CREAM = "#DCC69A", SAFF = "#D47A2C";
export const chariotCards = (car: string[]): CardItem[] => car.map((d, i): CardItem => {
  if (i === 0) return {d, fill: LACQ, lip: 1.2};
  if (i === 1 || i === 2) return {d, fill: WOOD};
  if (i >= 3 && i <= 22) return (i - 3) % 2 === 0 ? {d, fill: GOLD, lip: 0.6, thick: 0.6} : {d, fill: CREAM, lip: 0.7, thick: 0.6};
  if (i === 23 || i === 24 || i === 27) return {d, fill: GOLD, lip: 0.8};
  if (i === 25) return {d, fill: WOOD};
  if (i === 26) return {d, fill: GOLD, lip: 0.5, thick: 0.5};
  return {d, fill: SAFF, lip: 1};
});
// Ornament printed on the body: a gold band, a row of pearls, a lotus medallion on the prow.
export const bodyPrint = (): CardItem[] => [
  {d: "M -232 -31 L 236 -31 L 240 -22 L -232 -22 Z", fill: GOLD, lip: 0.5, thick: 0.4},
  ...Array.from({length: 19}, (_, k): CardItem => { const x = -220 + k * 24; return {d: `M ${x + 4} -9 a 4 4 0 1 0 -8 0 a 4 4 0 1 0 8 0 Z`, fill: CREAM, lip: 0.4, thick: 0.3, edge: 0.6}; }),
  {d: "M 344 -96 a 17 17 0 1 0 -34 0 a 17 17 0 1 0 34 0 Z", fill: GOLD, lip: 0.6},
  {d: "M 336 -96 a 9 9 0 1 0 -18 0 a 9 9 0 1 0 18 0 Z", fill: "#9A2E34", lip: 0.4, thick: 0.4},
];
export const wheelCards = (r: number, spin: number): CardItem[] => [
  {d: wheel(r, spin), fill: WOOD, evenodd: true, lip: 0.8},
  {d: `M ${r} 0 A ${r} ${r} 0 1 0 ${-r} 0 A ${r} ${r} 0 1 0 ${r} 0 Z M ${r - 16} 0 A ${r - 16} ${r - 16} 0 1 1 ${-(r - 16)} 0 A ${r - 16} ${r - 16} 0 1 1 ${r - 16} 0 Z`, fill: GOLD, evenodd: true, lip: 0.6, thick: 0.6},
  {d: "M 30 0 A 30 30 0 1 0 -30 0 A 30 30 0 1 0 30 0 Z", fill: GOLD, lip: 0.7},
  {d: "M 13 0 A 13 13 0 1 0 -13 0 A 13 13 0 1 0 13 0 Z", fill: LACQ, lip: 0.4, thick: 0.4},
];
// Krishna's halo as a cut-paper prabhavali: a ring of flame petals, then three discs, turning very slowly.
export const halo = (cx: number, cy: number, f: number): CardItem[] => {
  const rot = f * 0.0012, petals: CardItem[] = Array.from({length: 28}, (_, i) => {
    const a = rot + (i / 28) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), r0 = 118, r1 = i % 2 ? 150 : 168, w = 0.085;
    const p = (r: number, da: number) => `${(cx + Math.cos(a + da) * r).toFixed(1)} ${(cy + Math.sin(a + da) * r).toFixed(1)}`;
    void ca; void sa;
    return {d: `M ${p(r0, -w)} Q ${p((r0 + r1) / 2, -w * 0.9)} ${p(r1, 0)} Q ${p((r0 + r1) / 2, w * 0.9)} ${p(r0, w)} Z`, fill: i % 2 ? "#C98A3C" : GOLD, lip: 0.5, thick: 0.5, edge: 0.7};
  });
  const disc = (r: number, fill: string): CardItem => ({d: `M ${cx + r} ${cy} a ${r} ${r} 0 1 0 ${-2 * r} 0 a ${r} ${r} 0 1 0 ${2 * r} 0 Z`, fill, lip: 0.8});
  return [...petals, disc(124, "#E0B262"), disc(104, "#F2D08C"), disc(84, "#FBE6B4")];
};
const PaperRig: React.FC<{f: number; pose: "arrive" | "teach"; light: P2; depth?: number}> = ({f, pose, light, depth = 10}) => {
  const ps = step(f), moving = pose === "arrive";
  const spin = moving ? ps * 0.05 : 0, w = Math.sin(ps / 40) * 0.3;
  const kx = 205, ky = -36, ks = 0.95, ax = -95, ay = -36, as = 0.95;
  const kPaths = moving ? krishnaDrive(w, ps) : krishnaTeach(w, ps);
  const kTr = moving ? `translate(${kx + 30} ${ky}) scale(${ks})` : `translate(${kx} ${ky}) scale(${ks})`;
  const aPaths = arjuna(moving ? "resolve" : "listen", w, ps), aTr = `translate(${ax} ${ay}) scale(${as})`;
  const horses = HS.map(([x, y, sc, ph], i) => horseItem(x, y, sc, ps, 1, ph, HORSE_FILL[i], !moving) as {d: string; t: string});
  const car = ratha(ps, w);
  const hand: P2 = moving ? [kx + 30 + 128 * ks, ky - 148 * ks] : [kx + 12 * ks, ky - 186 * ks];
  const hc: P2 = [kx + 2, ky - 380 * ks];
  // dust: small tissue puffs thrown back from the wheel while galloping
  const dust = moving ? Array.from({length: 7}, (_, i) => { const age = ((f + i * 9) % 63) / 63; return {x: -40 - age * 260 + rnd(i, 3) * 30, y: 110 - age * 40 - rnd(i, 4) * 20, r: 18 + age * 50, o: 0.16 * (1 - age)}; }) : [];
  return (
    <g>
      {!moving ? <Cards items={halo(hc[0], hc[1], f)} light={light} depth={6} lipW={1.6}/> : null}
      <g fill={PC.shade}>{SHADOW_STEPS.map(([k, o], j) => (
        <g key={j} opacity={o * 1.2} transform={`translate(${(shadowDir[0] * depth * k).toFixed(1)} ${(shadowDir[1] * depth * k).toFixed(1)})`}>
          {flat(horses, "h")}{flat(car, "c")}<g transform={aTr}>{flat(aPaths, "a")}</g><g transform={kTr}>{flat(kPaths, "k")}</g>{flat([wheel(118, spin)], "w", true)}
        </g>))}</g>
      {dust.map((p, i) => <Tissue key={i} x={p.x} y={p.y} r={p.r} ry={p.r * 0.6} o={p.o} color="#E9C79A" seed={60 + i}/>)}
      <Cards items={horses.map((h, i) => ({d: h.d, t: h.t, fill: HORSE_FILL[i], lip: 1.1}))} light={light} depth={0} shadow={0}/>
      <Cards items={chariotCards(car)} light={light} depth={0} shadow={0}/>
      <Cards items={bodyPrint()} light={light} depth={3} shadow={0.6}/>
      <Rimmed paths={aPaths} transform={aTr} light={light} w={4.5 / as} rim="url(#pc-foil)"/>
      <Rimmed paths={kPaths} transform={kTr} light={light} w={4.5 / ks} rim="url(#pc-foil)"/>
      {HS.map(([x, y, sc, ph], i) => { const [mx, my] = horseAnchor(ps, 1, ph, "mouth", !moving); const bx = x + mx * sc, by = y + my * sc;
        return <path key={i} d={`M ${hand[0]} ${hand[1]} Q ${(hand[0] + bx) / 2} ${(hand[1] + by) / 2 + (moving ? 10 : 40)} ${bx} ${by}`} fill="none" stroke="#E8B65A" strokeWidth={1.8} opacity={0.85}/>; })}
      <Cards items={wheelCards(118, spin)} light={light} depth={4} shadow={0.8}/>
    </g>
  );
};

// ---------- the theatre ----------
export const X0 = -320, X1 = W + 320;
export type Band = [number, string, string, number];
const BANDS: Band[] = [[160, "#2B2052", "#36285E", 11], [290, "#56305F", "#663667", 12], [410, "#93405A", "#A4485A", 13], [505, "#C6553F", "#D3633F", 14], [592, "#EC9A4C", "#F6B65E", 15]];
export const BANDS2: Band[] = [[150, "#2B2052", "#36285E", 11], [338, "#56305F", "#663667", 12], [440, "#93405A", "#A4485A", 13], [522, "#C6553F", "#D3633F", 14], [598, "#EC9A4C", "#F6B65E", 15]];
// clouds per band index: [cx, cy, width] (cy relative to the first-shot band positions)
export const CLOUDS: Record<number, [number, number, number][]> = {1: [[260, 372, 300], [1500, 360, 360]], 2: [[820, 478, 260], [2000, 470, 240]], 3: [[-60, 560, 280], [1260, 566, 220]]};
// Kans grass on the plain (in clumps) and along the near grass (x, y, height, lean); puppet time sways the near ones.
export const plainPlumes = (seed: number): [number, number, number, number][] => {
  const out: [number, number, number, number][] = [];
  for (let c = 0; c < 16; c++) { const cx = X0 + 80 + rnd(c, seed + 300) * (X1 - X0 - 160), cy = 790 + rnd(c, seed + 301) * 190, sc = 0.5 + (cy - 790) / 190;
    for (let k = 0; k < 3; k++) out.push([cx + (k - 1) * 7 * sc, cy, (58 + rnd(k + c * 4, seed + 302) * 30) * sc, (k - 1) * 0.35 + (rnd(k + c * 4, seed + 303) - 0.5) * 0.3]); }
  return out;
};
export const grassPlumes = (seed: number, y: number, t: number): [number, number, number, number][] =>
  Array.from({length: 34}, (_, i) => [X0 - 100 + i * 78 + rnd(i, seed + 310) * 40, y - 10, 70 + rnd(i, seed + 311) * 50, -0.1 + Math.sin(t / 26 + i) * 0.12]);
export const INKS = ["#B9733C", "#C9B48A", "#9C3E36", "#A9843E", "#6E4A7A"];
const L: React.FC<{cam: number; par: number; children: React.ReactNode}> = ({cam, par, children}) =>
  <g transform={`translate(${(-cam * par).toFixed(1)} 0)`}>{children}</g>;

const Army2: React.FC<{y: number; s: number; count: number; seed: number; x0: number; x1: number; color: string; id: string; depth: number; t: number; sun: P2; u: number; muted: number}> =
  ({y, s, count, seed, x0, x1, color, id, depth, t, sun, u, muted}) => {
  // a thin cut strip under the banners, its ends sloping to the plain; the cloth printed in accent inks
  const base = contour(x0, x1, y + 2, [[2, 300, seed]], 0.4, seed).map(([x, yy]) => { const e = Math.min(x - x0, x1 - x) / 140; return [x, yy + (e >= 1 ? 0 : (1 - e) * 18 * s)] as P2; });
  const strip = `M ${base.map(([x, yy]) => `${x.toFixed(1)} ${yy.toFixed(1)}`).join(" L ")} L ${x1 - 30} ${y + 18 * s} L ${x0 + 30} ${y + 18 * s} Z`;
  const d = armyPath(y + 4, s, count, seed, x0 + 20, x1 - 20, t / 18) + " " + strip;
  const inks = INKS.map((c) => mixHex(c, color, muted));
  const top = y - 140 * s, cut = `M ${x0} ${y + 20 * s} C ${x0 + 90} ${y + 6 * s} ${x0 + 140} ${top} ${x0 + 300} ${top} L ${x1 - 300} ${top} C ${x1 - 140} ${top} ${x1 - 90} ${y + 6 * s} ${x1} ${y + 20 * s} Z`;
  return <g><defs><clipPath id={`${id}-end`}><path d={cut}/></clipPath></defs><g clipPath={`url(#${id}-end)`}><Sheet pts={base} d={d} id={id} fill={color} sun={sun} depth={depth} fibre={0.3} edge={false} prints={armyFlags(y + 4, s, count, seed, x0 + 20, x1 - 20, t / 18, inks)} yb={y + 18 * s} u={u}/></g></g>;
};

const Theatre: React.FC<{f: number; cam: number; sun: P2; gap: [number, number]; seed: number; riseAt: number; children?: React.ReactNode; grassY: number; bands?: Band[]; flockY?: number}> =
  ({f, cam, sun, gap, seed, riseAt, children, grassY, bands = BANDS, flockY = 300}) => {
  const ps = step(f);
  const u = (k: number) => fold(f, riseAt < 0 ? -1 : riseAt + k * 9);
  const tat = (k: number) => (riseAt < 0 ? undefined : riseAt + k * 9 + 16);   // trees pop up after their hill
  const fh = contour(X0, X1, 650, [[38, 900, seed], [16, 380, seed * 2]], 1.2, seed + 1);
  const mh = contour(X0, X1, 688, [[26, 640, seed + 3], [11, 250, seed + 4]], 1.2, seed + 2);
  const gd = contour(X0, X1, 706, [[3, 900, seed]], 0.8, seed + 5);
  const grassBack = tufts(X0 - 200, X1 + 400, grassY - 18, seed + 9, 30, 70, ps + 30);
  const grassFront = tufts(X0 - 200, X1 + 400, grassY, seed + 7, 40, 104, ps);
  return (
    <g>
      <PaperDefs/>
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#1B1440"/>
      <L cam={cam} par={0.02}><PrintLayers prints={stars(26, X0, X1, 24, 140, seed + 90)} L={[0, -1]}/></L>
      <L cam={cam} par={0.04}>{bands.map(([y, c1, c2, s], i) => {
        const pts = contour(X0, X1, y, [[9, 760, s + seed], [4, 270, s * 2]], 1, s + seed);
        return <Sheet key={i} id={`bd${seed}-${i}`} pts={pts} fill={c1} fill2={c2} sun={sun} depth={9} fibre={0.45} lipK={0.75}
          prints={CLOUDS[i] ? clouds2(CLOUDS[i].map(([x, cy, w], k) => [x + f * 0.12 * (k + 1), cy + (y - BANDS[i][0]), w] as [number, number, number]), mixHex(c2, "#2B2052", 0.12), mixHex(c2, "#F4E2C4", 0.24), s) : undefined}/>;
      })}</L>
      <L cam={cam} par={0.07}>
        {[[3.0, 0.06], [2.2, 0.08], [1.6, 0.1], [1.3, 0.13]].map(([k, o], i) => <Tissue key={i} x={sun[0]} y={sun[1]} r={86 * k} o={o} color="#FFE0A0" seed={40 + i}/>)}
        <Disc x={sun[0]} y={sun[1]} layers={[[86, "#F2BE62"], [66, "#F9D58E"], [44, "#FFF0C8"]]}/>
        <Flock f={f} light={[0, -1]} y={flockY} count={5} scale={0.26} seed={seed}/>
      </L>
      <L cam={cam} par={0.14}><Sheet id={`fh${seed}`} pts={fh} fill="#A0607A" fill2="#774364" sun={sun} depth={16} yb={730} u={u(0)} f={f}
        prints={[...treeline(fh, X0, X1, 30, 13, seed + 20, "#86506E", "#B0748A", "#5A3048", tat(0)), ...treeline(fh, X0 + 40, X1, 52, 9, seed + 25, "#6E3E5E", "#93597A", "#4A2640", tat(0) === undefined ? undefined : (tat(0) as number) + 6)]}/></L>
      <L cam={cam} par={0.24}><Sheet id={`mh${seed}`} pts={mh} fill="#5A3355" fill2="#43284A" sun={sun} depth={16} yb={740} u={u(1)} f={f}
        prints={[...fieldBands(X0, X1, 712, 760, 3, seed + 30, "#673B5E", "#4E2D4C"), ...treeline(mh, X0, X1, 26, 17, seed + 40, "#3E2342", "#6A3E62", "#2A1630", tat(1))]}/></L>
      <L cam={cam} par={0.32}>
        <Sheet id={`gd${seed}`} pts={gd} fill="#7A4642" fill2="#40222C" sun={sun} depth={14} yb={H} u={u(2)} f={f}
          prints={[...fieldBands(X0, X1, 720, H + 40, 7, seed + 60, "#82504A", "#663A3C"), ...plumes(plainPlumes(seed), "#E4D2AE").map((p) => ({...p, ...(riseAt < 0 ? {} : {yb: H, at: riseAt + 30})}))]}/>
        {u(2) > 0.999 ? [[780, 130, 0.07], [580, 90, 0.08], [400, 58, 0.1], [230, 32, 0.12]].map(([rx, ry, o], i) => <Tissue key={i} x={sun[0] + 60} y={790 - i * 6} r={rx} ry={ry} color={i > 1 ? "#FFD89A" : "#FFB868"} o={o} seed={46 + i}/>) : null}
      </L>
      <L cam={cam} par={0.36}>
        <Army2 y={704} s={0.72} count={240} seed={40} x0={X0} x1={gap[0]} color="#4A2A40" id={`a1${seed}`} depth={5} t={ps} sun={sun} u={u(3)} muted={0.55}/>
        <Army2 y={704} s={0.72} count={240} seed={50} x0={gap[1]} x1={X1} color="#4A2A40" id={`a2${seed}`} depth={5} t={ps} sun={sun} u={u(3)} muted={0.55}/>
      </L>
      <L cam={cam} par={0.44}>
        <Army2 y={748} s={1.35} count={110} seed={60} x0={X0} x1={gap[0] - 180} color="#2E1828" id={`a3${seed}`} depth={8} t={ps + 40} sun={sun} u={u(4)} muted={0.3}/>
        <Army2 y={748} s={1.35} count={110} seed={70} x0={gap[1] + 180} x1={X1} color="#2E1828" id={`a4${seed}`} depth={8} t={ps + 40} sun={sun} u={u(4)} muted={0.3}/>
      </L>
      {children}
      <L cam={cam} par={1.08}>
        <Sheet id={`gb${seed}`} pts={grassBack} fill="#4A2838" fill2="#2A1622" sun={sun} depth={16} fibre={0.4} yb={H} u={u(6)} lipK={0.7}/>
        <g transform={u(6) < 0.999 ? `translate(0 ${H}) scale(1 ${Math.sin((u(6) * Math.PI) / 2).toFixed(3)}) translate(0 ${-H})` : undefined}>
          <PrintLayers prints={plumes(grassPlumes(seed, grassY, ps), "#EADBBA")} L={[sun[0] - 960, sun[1] - 1000]}/></g>
      </L>
      <L cam={cam} par={1.18}><Sheet id={`gr${seed}`} pts={grassFront} fill="#24111B" fill2="#12080E" sun={sun} depth={22} fibre={0.35} yb={H} u={u(7)} lipK={0.6}/></L>
    </g>
  );
};

// ---------- the flap: a printed sheet that folds up from the bottom edge, covers, and folds back down ----------
const Flap: React.FC<{f: number}> = ({f}) => {
  if (f <= FLAP[0] || f >= FLAP[3]) return null;
  const u = f < FLAP[2] ? ip(f, FLAP[0], FLAP[1], 0, 1, Easing.out(Easing.cubic)) : ip(f, FLAP[2], FLAP[3], 1, 0, Easing.in(Easing.cubic));
  const top = contour(-40, W + 40, -6, [[3, 1100, 2]], 0.8, 91, 8);
  const prints: Print[] = [frameRule(W, H, 54, 5, "#B8862F"), frameRule(W, H, 70, 2, "#8E6A34"), ...lotus(W / 2, H / 2 + 20, 190, ["#7A3858", "#A8485A", "#D98C7E", "#E8B65A"])];
  return <Sheet id="flap" pts={top} d={`M -40 ${H + 40} L ${top.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")} L ${W + 40} ${H + 40} Z`}
    fill="#2A1C4A" fill2="#140E2A" sun={[W / 2, -600]} depth={22} fibre={0.4} yb={H} u={u} prints={prints}/>;
};

// ---------- the two shots ----------
const ShotField: React.FC<{f: number}> = ({f}) => {
  const cam = ip(f, 0, CUT + 20, 0, 150, Easing.inOut(Easing.sin)), sun: P2 = [930, 600];
  const cxW = ip(f, 60, CUT + 10, -520, 820, Easing.out(Easing.quad));
  const par = 0.56, cx = cxW - cam * par, light: P2 = [sun[0] - cx, sun[1] - 820];
  return (
    <Frame f={f} zoom={ip(f, 0, CUT, 1, 1.04)} cy={720} vig={0.6} grain={0.04} overlay={<Flap f={f}/>}>
      <Theatre f={f} cam={cam} sun={sun} gap={[760, 1120]} seed={1} riseAt={2} grassY={1018}>
        <g transform={`translate(${cx.toFixed(1)} 842) scale(0.5)`}><PaperRig f={f} pose="arrive" light={light} depth={22}/></g>
      </Theatre>
    </Frame>
  );
};
const ShotChariot: React.FC<{f: number; F: number}> = ({f, F}) => {
  const n = PAPER_N - CUT, cam = ip(f, 0, n, 0, 70, Easing.inOut(Easing.sin)), sun: P2 = [1250, 590], hub: P2 = [700, 812];
  const par = 0.6, hx = hub[0] - cam * par, light: P2 = [sun[0] - (hx + 100), sun[1] - (hub[1] - 200)];
  return (
    <Frame f={f} zoom={ip(f, 0, n, 1, 1.06)} cx={900} cy={640} vig={0.6} grain={0.04}
      overlay={<><Flap f={F}/><Label sa="धर्मक्षेत्रे कुरुक्षेत्रे" en="dharma-kshetre kuru-kshetre · Gita 1.1" hl="क्षेत्र" f={f} at={66} x={W - 112} anchor="end"/></>}>
      <Theatre f={f} cam={cam} sun={sun} gap={[600, 1340]} seed={2} riseAt={-1} grassY={1046} bands={BANDS2} flockY={420}>
        <L cam={cam} par={par}><g transform={`translate(${hub[0]} ${hub[1]})`}><PaperRig f={f} pose="teach" light={light} depth={14}/></g></L>
      </Theatre>
    </Frame>
  );
};
export const PaperSample: React.FC = () => {
  const F = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: K.night}}>
      <KathaFonts/>
      {F < CUT ? <ShotField f={F}/> : <ShotChariot f={F - CUT} F={F}/>}
    </AbsoluteFill>
  );
};
