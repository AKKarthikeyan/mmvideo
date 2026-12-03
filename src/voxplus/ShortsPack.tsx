// Moat & Margin Shorts pack, LIGHT "paper desk" look v2 (3 Dec 2026, AK: "Visual is not appealing. Use light color.").
// Spec: Moat and Margin/Docs/Shorts pack 2026-12-03/SHORTS_STYLE_v2.md. Dark v1 kept as ShortsPack_dark_v1.tsx.bak.
// Data: public/hand/sp1203/pack.json from scripts/sp1203_pack.py. 1080x1920, 24 fps, voice at speed 1, loop, text inside the 900x1350 safe box.
import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing, spring} from "remotion";
import pack from "../../public/hand/sp1203/pack.json";
import {useVoxFonts} from "./fonts";
import {F} from "./tokens";

export const FPS = 24;
const PAD = 0.22, RATE = 1.0, XF = 4;
type Sc = {[k: string]: any};
type Bt = {key: string; say: string; cap: string; sc: Sc; sec: number};
export type Short = {id: string; series: string; src: string; beats: Bt[]};
export const PACK = pack as unknown as Record<string, Short>;

// [main, tint]
const COL: Record<string, [string, string]> = {gold: ["#F2B630", "#FFE69A"], slate: ["#8A97AB", "#DCE3EE"], red: ["#E0563F", "#FBD0C7"], teal: ["#2FA37A", "#C6EEDD"], blue: ["#4C8DD6", "#CFE2F7"]};
const PAPER = "#F6F1E7", INK = "#1B1712", HL = "#FFD84D", WHITE = "#FFFFFF";
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const cl = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const pr = (p: number, a: number, b: number) => interpolate(p, [a, b], [0, 1], {...cl, easing: ease});
const pop = (f: number, at = 0) => spring({frame: f - at, fps: FPS, config: {damping: 11, stiffness: 170, mass: 0.7}});

export const timing = (s: Short) => {
  const DUR = s.beats.map((b) => b.sec / RATE);
  const LEN = DUR.map((d) => Math.ceil((d + PAD) * FPS));
  const START = LEN.map((_, i) => LEN.slice(0, i).reduce((a, b) => a + b, 0));
  return {DUR, LEN, START, TOTAL: LEN.reduce((a, b) => a + b, 0)};
};

// ---------- captions: white card, yellow highlighter on figures, inside the safe zone ----------
const STOP = /^(the|a|an|of|to|in|by|it|and|with|at|from|his|on|is|for|its|you)$/i;
const chunks = (t: string) => { const w = t.split(" "), out: string[] = []; let cur: string[] = [];
  for (let j = 0; j < w.length; j++) { const x = w[j], nx = w[j + 1] || ""; cur.push(x);
    if (/^(million|billion|crore|percent|a|of|\d)/i.test(nx) && cur.length < 5) continue;
    const end = /[.?!:,→]$/.test(x); if (end || (cur.length >= 3 && !STOP.test(x.replace(/[^A-Za-z]/g, ""))) || cur.length >= 5) { out.push(cur.join(" ")); cur = []; } }
  if (cur.length) out.push(cur.join(" ")); return out; };
const Caption: React.FC<{b: Bt; d: number}> = ({b, d}) => {
  const f = useCurrentFrame() + 4, cs = chunks(b.cap), tot = cs.reduce((a, c) => a + c.length, 0); // +4 frames: text leads the voice slightly
  let acc = 0, cur = cs[cs.length - 1], idx = cs.length - 1;
  for (let i = 0; i < cs.length; i++) { if (f < ((acc + cs[i].length) / tot) * d * FPS) { cur = cs[i]; idx = i; break; } acc += cs[i].length; }
  const start = (acc / tot) * d * FPS, s = pop(f, start);
  const words = cur.split(" ");
  return (
    <div style={{position: "absolute", left: 90, right: 90, top: 1200, display: "flex", justifyContent: "center"}}>
      <div key={idx} style={{padding: "16px 30px", background: WHITE, border: `5px solid ${INK}`, borderRadius: 18, boxShadow: `8px 8px 0 ${INK}`, transform: `scale(${0.9 + 0.1 * s}) rotate(${(idx % 2 ? 0.6 : -0.6)}deg)`,
        fontFamily: F.sans, fontWeight: 900, fontSize: 66, lineHeight: 1.1, color: INK, textAlign: "center", letterSpacing: "-0.01em"}}>
        {words.map((w, i) => /[$%₹]|\d|MOAT|WATCH|LEASED|MATURITY|DREAM/.test(w)
          ? <span key={i} style={{background: `linear-gradient(transparent 18%, ${HL} 18%, ${HL} 88%, transparent 88%)`, padding: "0 6px"}}>{w} </span> : <span key={i}>{w} </span>)}
      </div>
    </div>
  );
};

// ---------- props: flat fills, ink outline, soft paper shadow (sticker look), no words in the art ----------
const Ink: React.FC<{children: React.ReactNode; w?: number}> = ({children, w = 6}) =>
  <g stroke={INK} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" style={{filter: "drop-shadow(0 10px 0 rgba(27,23,18,0.14))"}}>{children}</g>;
const Glyph: React.FC<{g: string; p: number; f: number; sc: Sc; size?: number}> = ({g, p, f, sc, size = 760}) => {
  const [g0, g1] = COL.gold, [s0, s1] = COL.slate, [r0, r1] = COL.red, [b0, b1] = COL.blue, [t0] = COL.teal, bob = Math.sin(f / 14) * 5, on = pop(f, 0);
  const coins = (n: number, x0: number, y0: number) => Array.from({length: n}, (_, i) => {
    const t = ((f / 24 + i * 0.37) % 1); return <circle key={i} cx={x0 + (i % 3 - 1) * 60 + t * 80 * (i % 2 ? 1 : -1)} cy={y0 - t * 240} r={22} fill={HL} stroke={INK} strokeWidth={5} opacity={Math.min(1, (1 - t) * 1.5)}/>; });
  const box = (x: number, y: number, w: number, h: number, c: string, r = 14) => <rect x={x} y={y} width={w} height={h} rx={r} fill={c}/>;
  let el: React.ReactNode = null;
  switch (g) {
    case "candy": el = <g>{sc.tub ? <Ink><path d="M200 260 h200 l-20 220 h-160 z" fill={WHITE}/>{box(185, 225, 230, 46, g0, 10)}<path d="M235 340 h130 M245 390 h110" stroke={g0} strokeWidth={14}/></Ink>
        : <Ink>{box(140, 250, 320, 210, r0, 24)}<path d="M140 325 h320 M300 250 v210" stroke={HL} strokeWidth={16}/><path d="M140 325 h320 M300 250 v210" fill="none"/>
          <path d="M300 250 c-40 -80 -120 -50 -76 0 z M300 250 c40 -80 120 -50 76 0 z" fill={HL}/></Ink>}
      {sc.coins ? coins(6, 300, 250) : null}</g>; break;
    case "pipe": el = <g><Ink>{box(50, 290, 160, 160, sc.out ? b1 : r0, 18)}<rect x={210} y={352} width={200} height={40} fill={s1}/></Ink>
      {Array.from({length: 5}, (_, i) => { const t = (f / 30 + i / 5) % 1; return <circle key={i} cx={225 + t * 180} cy={372} r={15} fill={HL} stroke={INK} strokeWidth={4}/>; })}
      {sc.out ? <Ink><path d="M440 330 l70 -50 l70 50 v140 h-140 z" fill={b1}/></Ink>
        : [0, 1, 2].map((i) => <Ink key={i}><rect x={420 + i * 58} y={300 - i * 50} width={50} height={160 + i * 50} rx={6} fill={[t0, b0, g0][i]} opacity={pr(p, 0.15 + i * 0.15, 0.3 + i * 0.15)}/></Ink>)}</g>; break;
    case "shoe": el = <Ink><path d="M110 420 c0 -60 40 -80 90 -90 l120 -60 c30 -10 50 10 60 40 c20 50 90 60 120 80 c20 14 20 40 0 50 h-370 c-20 0 -20 -20 -20 -20 z" fill={b1}/>
      <rect x={110} y={450} width={400} height={24} rx={10} fill={INK}/><path d="M250 300 l30 30 M280 285 l30 30" fill="none"/></Ink>; break;
    case "shares": el = <Ink>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={140 + i * 14 + interpolate(p, [0.2, 0.9], [0, 200], cl)} y={420 - i * 36} width={300} height={30} rx={6} fill={i % 2 ? WHITE : g0}/>)}</Ink>; break;
    case "market": { const m = sc.mood ?? 0; el = <Ink><path d="M190 410 h220 l40 130 h-300 z" fill={b0}/><circle cx={300} cy={260} r={130} fill={m > 0 ? HL : m < 0 ? b1 : "#F3D9B8"}/>
      <circle cx={255} cy={240} r={12} fill={INK}/><circle cx={345} cy={240} r={12} fill={INK}/>
      <path d={m > 0 ? "M230 295 q70 70 140 0" : m < 0 ? "M230 330 q70 -50 140 0" : "M240 315 h120"} fill="none" strokeWidth={10}/>
      {m !== 0 ? <path d="M450 190 l40 -30 M455 240 h50 M450 290 l40 30" fill="none"/> : null}</Ink>; break; }
    case "shop": el = <Ink><path d="M100 250 h400 l-34 -90 h-332 z" fill={g0}/>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={100 + i * 80} y={250} width={80} height={44} fill={i % 2 ? WHITE : r0}/>)}
      {box(122, 294, 356, 216, b1, 6)}<rect x={298} y={294} width={6} height={216} fill={INK}/>{box(152, 330, 120, 96, HL, 6)}{box(328, 330, 120, 180, WHITE, 6)}</Ink>; break;
    case "mill": { const lit = sc.off ? interpolate(p, [0.2, 0.8], [1, 0.1], cl) : 1; el = <g><Ink><path d="M80 500 v-200 l90 -60 v60 l90 -60 v60 l90 -60 v60 l90 -60 v260 z" fill={sc.off ? s1 : "#C98B5E"}/>
      <rect x={430} y={150} width={50} height={350} fill={sc.off ? s1 : "#B06F45"}/>{[0, 1, 2, 3].map((i) => <rect key={i} x={110 + i * 85} y={390} width={50} height={60} fill={lit > 0.5 ? HL : s0}/>)}</Ink>
      {lit > 0.5 ? [0, 1, 2].map((i) => { const t = (f / 40 + i / 3) % 1; return <circle key={i} cx={455 + t * 40} cy={130 - t * 110} r={20 + t * 30} fill={WHITE} stroke={s0} strokeWidth={4} opacity={(1 - t) * 0.9}/>; }) : null}</g>; break; }
    case "engine": el = <g>{[[220, 300, 110, g0], [385, 225, 70, b0], [395, 390, 80, t0]].map(([x, y, r, c], i) => <Ink key={i}><g transform={`rotate(${(i % 2 ? -1 : 1) * f * 3} ${x} ${y})`}>
      {Array.from({length: 8}, (_, k) => <rect key={k} x={(x as number) - 14} y={(y as number) - (r as number) - 24} width={28} height={34} rx={4} fill={c as string} transform={`rotate(${k * 45} ${x} ${y})`}/>)}
      <circle cx={x as number} cy={y as number} r={r as number} fill={c as string}/><circle cx={x as number} cy={y as number} r={(r as number) * 0.35} fill={PAPER}/></g></Ink>)}</g>; break;
    case "giant": el = <g><Ink><circle cx={300} cy={150} r={60} fill="#F3D9B8"/><rect x={220} y={210} width={160} height={200} rx={30} fill={g0}/><path d="M120 420 h360 l-50 80 h-260 z" fill={b1}/></Ink>
      <path d={`M40 ${510 + bob / 2} q60 -20 120 0 t120 0 t120 0 t120 0`} stroke={b0} strokeWidth={8} fill="none"/></g>; break;
    case "bulb": el = <Ink><circle cx={300} cy={250} r={130} fill={HL}/><rect x={250} y={370} width={100} height={70} rx={10} fill={s1}/><path d="M260 250 l40 60 l40 -60" fill="none"/></Ink>; break;
    case "chart": el = <Ink><rect x={100} y={130} width={420} height={360} rx={16} fill={WHITE}/><polyline points="150,440 240,380 330,400 420,260 480,190" fill="none" stroke={r0} strokeWidth={14}/></Ink>; break;
    case "bowl": el = <g>{Array.from({length: 6}, (_, i) => <path key={i} d={`M${180 + i * 45} 300 q20 -40 0 -80 q-20 -40 0 -80`} stroke={g0} strokeWidth={10} fill="none"/>)}
      <Ink><path d="M110 300 h380 c0 150 -85 210 -190 210 s-190 -60 -190 -210 z" fill={r0}/>{box(100, 286, 400, 30, WHITE, 14)}</Ink>
      {[0, 1].map((i) => <path key={i} d={`M${240 + i * 120} ${130 + bob} q15 -30 0 -60`} stroke={s0} strokeWidth={6} fill="none"/>)}</g>; break;
    case "shelf": { const empty = !!sc.empty; el = <Ink>{[0, 1, 2].map((r) => <g key={r}><rect x={80} y={200 + r * 120} width={440} height={14} fill={"#C98B5E"}/>
      {Array.from({length: 6}, (_, i) => { const show = empty ? interpolate(p, [0.1 + i * 0.08, 0.3 + i * 0.08], [1, 0], cl) : pr(p, 0.05 + (r * 6 + i) * 0.03, 0.2 + (r * 6 + i) * 0.03);
        return <rect key={i} x={100 + i * 70} y={118 + r * 120} width={54} height={80} rx={6} fill={empty || i % 3 ? HL : b1} opacity={show}/>; })}</g>)}</Ink>; break; }
    case "network": { const n = sc.n ?? 3, lit = sc.lit ?? 1, hubs = [[150, 200], [450, 200], [300, 460]];
      el = <g>{Array.from({length: 22}, (_, i) => { const a = i * 2.1, x = 300 + Math.cos(a) * (240 - (i % 3) * 40), y = 320 + Math.sin(a) * (220 - (i % 3) * 40);
        const tgt = lit ? hubs[0] : hubs[i % n], t = pr(p, 0.15, 0.8), cx = x + (tgt[0] - x) * t * 0.7, cy = y + (tgt[1] - y) * t * 0.7;
        return <circle key={i} cx={cx} cy={cy} r={14} fill={i % 2 ? HL : b1} stroke={INK} strokeWidth={4}/>; })}
        {hubs.slice(0, n).map(([x, y], i) => <Ink key={i}><circle cx={x} cy={y} r={i === 0 ? 66 : 48} fill={i === 0 ? t0 : WHITE} opacity={i === 0 || !lit ? 1 : 0.5}/></Ink>)}</g>; break; }
    case "tower": el = <g><Ink w={8}><path d="M300 90 l-110 410 M300 90 l110 410 M230 260 h140 M210 360 h180 M250 170 h100 M300 90 v-30" fill="none"/></Ink>
      <path d="M150 220 q150 -30 300 0" stroke={b0} strokeWidth={5} fill="none"/><circle cx={300} cy={56} r={16 + Math.sin(f / 5) * 4} fill={HL} stroke={INK} strokeWidth={5}/></g>; break;
    case "ac": el = <g><Ink>{box(90, 200, 420, 160, WHITE, 30)}<rect x={120} y={310} width={360} height={14} rx={7} fill={s1}/></Ink>
      {[0, 1, 2].map((i) => <path key={i} d={`M${170 + i * 130} ${380 + ((f * 3 + i * 20) % 60)} q20 30 0 60`} stroke={b0} strokeWidth={7} fill="none"/>)}</g>; break;
    case "vest": el = <Ink><path d="M200 140 q100 70 200 0 l40 30 v320 h-280 v-320 z" fill={WHITE}/><path d="M230 150 q70 60 140 0" fill="none" stroke={r0}/></Ink>; break;
    case "nameplate": el = <g><Ink>{box(110, 170, 380, 170, g0, 18)}{box(132, 192, 336, 126, WHITE, 10)}<path d="M180 255 h240" strokeWidth={16}/></Ink>
      <Ink><circle cx={300} cy={450} r={64} fill={r1}/><path d={`M300 450 l${Math.cos(f / 6) * 44} ${Math.sin(f / 6) * 44}`} fill="none"/></Ink></g>; break;
    case "fridge": el = <Ink>{box(130, 120, 160, 380, WHITE, 16)}<path d="M130 250 h160 M260 170 v50 M260 290 v80" fill="none"/>
      {box(330, 250, 170, 250, WHITE, 16)}<circle cx={415} cy={390} r={60} fill={b1}/><path d={`M415 390 l${Math.cos(f / 4) * 40} ${Math.sin(f / 4) * 40}`} fill="none"/></Ink>; break;
    case "parent": el = <g><Ink>{box(330, 120, 170, 380, b1, 6)}{Array.from({length: 12}, (_, i) => <rect key={i} x={350 + (i % 3) * 50} y={140 + Math.floor(i / 3) * 80} width={30} height={46} fill={WHITE} strokeWidth={3}/>)}</Ink>
      <Ink>{box(70, 330, 180, 90, g0, 12)}</Ink><path d={`M262 375 h${40 + pr(p, 0.2, 0.7) * 20}`} stroke={INK} strokeWidth={10} markerEnd="url(#ar)"/></g>; break;
    case "tub": el = <g><Ink><path d="M200 250 h200 l-20 240 h-160 z" fill={WHITE}/>{box(185, 212, 230, 50, g0, 10)}<path d="M235 330 h130 M245 380 h110" stroke={g0} strokeWidth={14}/></Ink>
      <Ink><path d={`M${430 + bob} 200 l60 -40 l20 30 l-60 40 z`} fill="#C98B5E"/></Ink></g>; break;
    case "wires": el = <g>{Array.from({length: 9}, (_, i) => <path key={i} d={`M90 ${150 + i * 40} C 250 ${520 - i * 40} 350 ${130 + ((i * 53) % 330)} 510 ${170 + ((i * 97) % 300)}`} stroke={[r0, b0, g0][i % 3]} strokeWidth={9} fill="none"/>)}
      <Ink>{box(40, 130, 60, 360, s1, 8)}{box(500, 130, 60, 360, s1, 8)}</Ink></g>; break;
    case "contract": el = <g><Ink>{box(170, 90, 260, 380, WHITE, 10)}{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={200} y={140 + i * 42} width={200 - (i % 2) * 50} height={10} fill={s1} strokeWidth={0}/>)}</Ink>
      <g transform={`rotate(-14 330 400)`} opacity={pr(p, 0.4, 0.5)}><rect x={250} y={360} width={170} height={80} rx={10} fill={WHITE} stroke={r0} strokeWidth={10}/>
        <circle cx={335} cy={400} r={24} fill="none" stroke={r0} strokeWidth={8}/><path d="M335 400 v-14 M335 400 h12" stroke={r0} strokeWidth={6}/></g></g>; break;
    case "vaults": case "vault": { const n = g === "vaults" ? 2 : 1; el = <g>{Array.from({length: n}, (_, i) => { const x = n === 1 ? 300 : 170 + i * 260; return <Ink key={i}>
      {box(x - 110, 170, 220, 260, s1, 18)}<circle cx={x} cy={300} r={72} fill={WHITE}/>
      <g transform={`rotate(${f * 2} ${x} 300)`}>{[0, 1, 2].map((k) => <rect key={k} x={x - 6} y={240} width={12} height={120} fill={g0} transform={`rotate(${k * 60} ${x} 300)`}/>)}</g></Ink>; })}
      {g === "vaults" ? Array.from({length: 10}, (_, i) => { const t = (f / 36 + i / 10) % 1, tx = i % 2 ? 430 : 170; return <rect key={i} x={300 + (tx - 300) * t - 14} y={40 + t * 160} width={28} height={20} rx={4} fill={HL} stroke={INK} strokeWidth={3} opacity={1 - t}/>; }) : null}</g>; break; }
  }
  return (
    <svg width={size} height={size * 0.95} viewBox="0 0 600 570" style={{overflow: "visible", opacity: Math.min(1, on * 1.5), transform: `translateY(${(1 - on) * 40 + bob}px) scale(${0.85 + 0.15 * on})`}}>
      <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill={INK}/></marker></defs>{el}</svg>
  );
};

// ---------- scenes (content box: y 330–1160; captions 1200–1330; footer 1400) ----------
const Center: React.FC<{children: React.ReactNode; top?: number; h?: number}> = ({children, top = 330, h = 840}) =>
  <div style={{position: "absolute", left: 90, right: 90, top, height: h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"}}>{children}</div>;
const Label: React.FC<{t: string}> = ({t}) => <div style={{fontFamily: F.sans, fontWeight: 800, fontSize: 30, letterSpacing: "0.12em", color: INK, opacity: 0.7, textAlign: "center"}}>{t}</div>;
const Card: React.FC<{children: React.ReactNode; bg?: string; rot?: number; s?: number; pad?: string}> = ({children, bg = WHITE, rot = -1.5, s = 1, pad = "26px 50px"}) =>
  <div style={{background: bg, border: `6px solid ${INK}`, borderRadius: 26, boxShadow: `12px 12px 0 ${INK}`, padding: pad, transform: `rotate(${rot}deg) scale(${s})`}}>{children}</div>;
const fmt = (v: number, sc: Sc) => `${v < 0 ? "−" : ""}${sc.pre ?? ""}${Math.abs(v).toLocaleString("en-IN", {minimumFractionDigits: sc.dec ?? 0, maximumFractionDigits: sc.dec ?? 0})}${sc.suf ?? ""}`;

const Castle: React.FC<{mode: string; p: number; f: number; quote?: string}> = ({mode, p, f, quote}) => {
  const rip = Math.sin(f / 9) * 5, rise = mode === "rise" ? pop(f, 0) : 1;
  const fade = mode === "fade" ? interpolate(p, [0.25, 0.85], [1, 0.15], cl) : 1, water = mode === "drain" ? interpolate(p, [0.2, 0.95], [1, 0.2], cl) : 1;
  return (
    <Center>
      <svg width={900} height={760} viewBox="120 260 840 700" style={{overflow: "visible", transform: `scale(${0.85 + 0.15 * rise})`}}>
        <ellipse cx={540} cy={700} rx={(330 + 120 * water) + rip} ry={(120 + 60 * water) + rip / 2} fill={COL.blue[1]} stroke={INK} strokeWidth={6}/>
        <ellipse cx={540} cy={700} rx={(300 + 110 * water)} ry={(105 + 52 * water)} fill={COL.blue[0]} opacity={water}/>
        <ellipse cx={540} cy={690} rx={290} ry={100} fill="#9ACB6B" stroke={INK} strokeWidth={6}/>
        <g opacity={fade} stroke={INK} strokeWidth={6} strokeLinejoin="round" style={{filter: "drop-shadow(0 12px 0 rgba(27,23,18,0.15))"}}>
          <rect x={420} y={470} width={240} height={210} fill="#EBD9B4"/><rect x={370} y={400} width={80} height={280} fill="#E2CA9A"/><rect x={630} y={400} width={80} height={280} fill="#E2CA9A"/>
          {[370, 400, 430, 630, 660, 690].map((x) => <rect key={x} x={x} y={378} width={20} height={24} fill="#E2CA9A"/>)}{[440, 480, 520, 560, 600].map((x) => <rect key={x} x={x} y={448} width={20} height={22} fill="#EBD9B4"/>)}
          <path d="M505 680 V610 a35 35 0 0 1 70 0 V680 Z" fill="#7A4E2A"/><path d="M410 400 v-60 l50 18 l-50 18" fill={COL.red[0]}/></g>
        {mode === "drain" ? <g stroke={INK} strokeWidth={5}><path d="M930 690 h-60 v-40 h-30 v-30 h110 v30 h-20 z" fill={COL.slate[1]}/>
          {Array.from({length: 4}, (_, i) => { const t = (f / 20 + i / 4) % 1; return <circle key={i} cx={905} cy={700 + t * 200} r={12} fill={COL.blue[0]} opacity={1 - t}/>; })}</g> : null}
      </svg>
      {quote ? <div style={{marginTop: -20, opacity: pr(p, 0.3, 0.5)}}><Card bg={COL.red[1]} rot={2}><div style={{fontFamily: F.serif, fontSize: 60, color: INK}}>{quote}</div></Card></div> : null}
    </Center>
  );
};

const Scene: React.FC<{sc: Sc; p: number; f: number}> = ({sc, p, f}) => {
  const [c0, c1] = COL[sc.color ?? "gold"];
  switch (sc.t) {
    case "kin": { const ls = (sc.words as string).split("|"); return <Center>{ls.map((l, i) => { const o = pop(f, i * 5), last = i === ls.length - 1;
      return <div key={i} style={{margin: "8px 0", opacity: Math.min(1, o * 1.4), transform: `translateY(${(1 - o) * 40}px) rotate(${last ? -1.5 : 0}deg)`}}>
        <span style={{fontFamily: F.sans, fontWeight: 900, fontSize: l.length > 16 ? 92 : 112, lineHeight: 1.05, color: INK, padding: "0 14px",
          background: last ? `linear-gradient(transparent 12%, ${HL} 12%, ${HL} 92%, transparent 92%)` : "none"}}>{l}</span></div>; })}</Center>; }
    case "num": { const v = (sc.frm ?? 0) + (sc.to - (sc.frm ?? 0)) * pr(p, 0.05, 0.55), s = pop(f, 0);
      return <Center><Label t={sc.label}/><div style={{marginTop: 34}}><Card bg={c1} s={0.8 + 0.2 * s}>
        <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: fmt(sc.to, sc).length > 9 ? 120 : 190, whiteSpace: "nowrap", color: INK, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums"}}>{fmt(v, sc)}</div></Card></div></Center>; }
    case "bars": { const it = sc.items as {label: string; v: number; show: string; c: string}[], mx = Math.max(...it.map((x) => x.v)), H = 520, w = Math.min(230, 760 / it.length), gap = 36;
      const tot = it.length * w + (it.length - 1) * gap, x0 = (1080 - tot) / 2, FL = 1080;
      return <AbsoluteFill>{sc.unit ? <div style={{position: "absolute", top: 360, left: 0, right: 0}}><Label t={sc.unit}/></div> : null}
        <div style={{position: "absolute", left: 110, right: 110, top: FL, height: 6, background: INK, borderRadius: 3}}/>
        {it.map((x, i) => { const [a, bb] = COL[x.c], gr = pr(p, 0.05 + i * 0.12, 0.45 + i * 0.12), h = Math.max(10, (x.v / mx) * H * gr), l = x0 + i * (w + gap);
          return <div key={i}><div style={{position: "absolute", left: l, width: w, top: FL - h, height: h, borderRadius: "16px 16px 0 0", background: a, border: `6px solid ${INK}`, borderBottom: "none", boxShadow: `10px 0 0 rgba(27,23,18,0.15)`}}/>
            <div style={{position: "absolute", left: l - 40, width: w + 80, top: FL - h - 86, textAlign: "center", fontFamily: F.sans, fontWeight: 900, fontSize: 56, color: INK, opacity: x.show === "?" ? 0 : gr}}>{x.show}</div>
            <div style={{position: "absolute", left: l - 50, width: w + 100, top: FL + 20, textAlign: "center", fontFamily: F.sans, fontWeight: 800, fontSize: 26, letterSpacing: "0.06em", color: INK}}>{x.label}</div></div>; })}
        {sc.ruler ? <div style={{position: "absolute", left: x0 - 30, width: tot + 60, top: FL - H - 3, borderTop: `5px dashed ${COL.red[0]}`, opacity: pr(p, 0.5, 0.7)}}/> : null}</AbsoluteFill>; }
    case "line": { const pts = sc.pts as number[], mx = Math.max(...pts), mn = Math.min(...pts) * 0.8, W = 780, H = 460, d = pr(p, 0.05, 0.75);
      const xy = pts.map((v, i) => [150 + (i / (pts.length - 1)) * W, 1040 - ((v - mn) / (mx - mn)) * H]), n = Math.max(2, Math.ceil(d * pts.length));
      const path = xy.slice(0, n).map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
      return <AbsoluteFill><div style={{position: "absolute", top: 380, left: 0, right: 0}}><Label t={sc.label}/></div>
        <svg width={1080} height={1920} style={{position: "absolute", inset: 0}}><rect x={110} y={450} width={860} height={640} rx={24} fill={WHITE} stroke={INK} strokeWidth={6}/>
          <path d={`${path} L${xy[n - 1][0]} 1060 L150 1060 Z`} fill={c1}/>
          <path d={path} stroke={c0} strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round"/>
          <circle cx={xy[n - 1][0]} cy={xy[n - 1][1]} r={18} fill={c0} stroke={INK} strokeWidth={5}/></svg></AbsoluteFill>; }
    case "tag": { const v = sc.frm + (sc.to - sc.frm) * pr(p, 0.15, 0.7), up = sc.to >= sc.frm, y = interpolate(pr(p, 0.15, 0.7), [0, 1], up ? [30, -30] : [-30, 30]);
      const txt = sc.rupee ? `₹${Math.round(v)}` : `${up ? "+" : "−"}${Math.abs(v - sc.frm).toFixed(1)}%`;
      return <Center><Label t={sc.label}/><div style={{marginTop: 90, transform: `translateY(${y}px) rotate(${up ? -4 : 4}deg) scale(${0.8 + 0.2 * pop(f, 0)})`, display: "flex", alignItems: "center", filter: `drop-shadow(10px 10px 0 ${INK})`}}>
        <div style={{width: 0, height: 0, borderTop: "90px solid transparent", borderBottom: "90px solid transparent", borderRight: `70px solid ${INK}`}}/>
        <div style={{padding: "0 56px", height: 168, display: "flex", alignItems: "center", background: c1, border: `6px solid ${INK}`, borderLeft: "none", borderRadius: "0 22px 22px 0",
          fontFamily: F.sans, fontWeight: 900, fontSize: 108, color: INK}}>{sc.show ?? txt}</div></div>
        <div style={{marginTop: 60, fontSize: 120, color: c0, WebkitTextStroke: `5px ${INK}`, opacity: pr(p, 0.2, 0.4), transform: `translateY(${(up ? -1 : 1) * Math.sin(f / 6) * 10}px)`}}>{up ? "▲" : "▼"}</div></Center>; }
    case "castle": return <Castle mode={sc.mode} p={p} f={f} quote={sc.quote}/>;
    case "stamp": { const one = (text: string, sub: string, tone: string, a: number, rot: number) => { const c = tone === "good" ? COL.teal : tone === "watch" ? COL.gold : COL.red, o = pr(p, a, a + 0.08);
        return <div style={{margin: "24px 0", transform: `rotate(${rot}deg) scale(${interpolate(o, [0, 1], [1.6, 1])})`, opacity: o, textAlign: "center"}}>
          <div style={{display: "inline-block", padding: "16px 44px", background: c[1], border: `10px solid ${c[0]}`, outline: `5px solid ${INK}`, borderRadius: 20, fontFamily: F.sans, fontWeight: 900, fontSize: 96, letterSpacing: "0.05em", color: INK}}>{text}</div>
          <div style={{marginTop: 18, fontFamily: F.sans, fontWeight: 800, fontSize: 38, color: INK}}>{sub}</div></div>; };
      return <Center>{one(sc.text, sc.sub, sc.tone, 0.05, -4)}{sc.text2 ? one(sc.text2, sc.sub2, "watch", 0.35, 3) : null}
        <div style={{marginTop: 14, fontFamily: F.sans, fontWeight: 600, fontSize: 26, color: INK, opacity: 0.6}}>A verdict on the business, not on the stock</div></Center>; }
    case "quote": return <Center><Card rot={-1} pad="40px 50px"><div style={{fontFamily: F.serif, fontSize: 150, color: COL.gold[0], lineHeight: 0.5, height: 70}}>{"“"}</div>
      <div style={{fontFamily: F.serif, fontSize: 68, lineHeight: 1.18, color: INK, textAlign: "center"}}>{(sc.q as string).replace(/^“|”$/g, "")}</div>
      <div style={{margin: "30px auto 0", width: 260 * pr(p, 0.3, 0.6), height: 6, background: HL}}/><div style={{marginTop: 18}}><Label t={sc.src.toUpperCase()}/></div></Card></Center>;
    case "split": return <Center><div style={{display: "flex", gap: 24}}>{[sc.left, sc.right].map((s: Sc, i: number) => { const o = pop(f, i * 8);
      return <div key={i} style={{width: 430, opacity: Math.min(1, o * 1.4), transform: `translateY(${(1 - o) * 40}px)`, textAlign: "center"}}><Glyph g={s.g} p={1} f={f} sc={{...sc, ...s, mood: s.g === "market" ? 1 : undefined}} size={430}/>
        <div style={{marginTop: 14, display: "inline-block", padding: "8px 18px", background: i ? HL : WHITE, border: `5px solid ${INK}`, borderRadius: 12, fontFamily: F.sans, fontWeight: 900, fontSize: 36, color: INK}}>{s.label}</div></div>; })}</div></Center>;
    case "glyph": return <Center><Glyph g={sc.g} p={p} f={f} sc={sc} size={720}/></Center>;
  }
  return null;
};

const Beat: React.FC<{b: Bt; d: number; len: number}> = ({b, d, len}) => {
  const f = useCurrentFrame(), p = f / (d * FPS), o = interpolate(f, [0, XF, len - 3, len], [0, 1, 1, 0], cl);
  return <AbsoluteFill style={{opacity: o, transform: `translateX(${interpolate(f, [0, XF], [30, 0], cl)}px)`}}><Scene sc={b.sc} p={p} f={f}/></AbsoluteFill>;
};

export const ShortPack: React.FC<{id: string}> = ({id}) => {
  useVoxFonts();
  const f = useCurrentFrame(), s = PACK[id], {DUR, LEN, START, TOTAL} = timing(s);
  return (
    <AbsoluteFill style={{background: PAPER}}>
      {/* paper: dot grid + grain + soft vignette */}
      <svg width={1080} height={1920} style={{position: "absolute", inset: 0}}><defs><pattern id="dots" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2.2" fill="#D9CFBD"/></pattern></defs>
        <rect width="100%" height="100%" fill="url(#dots)"/></svg>
      <svg width={1080} height={1920} style={{position: "absolute", inset: 0, opacity: 0.06, mixBlendMode: "multiply"}}>
        <filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed={f % 8}/></filter><rect width="100%" height="100%" filter="url(#gr)"/></svg>
      <div style={{position: "absolute", inset: 0, background: "radial-gradient(120% 80% at 50% 45%, transparent 60%, rgba(120,96,60,0.16) 100%)"}}/>
      {s.beats.map((b, i) => <Sequence key={b.key} from={START[i]} durationInFrames={LEN[i]}><Beat b={b} d={DUR[i]} len={LEN[i]}/></Sequence>)}
      {s.beats.map((b, i) => <Sequence key={"c" + b.key} from={START[i]} durationInFrames={LEN[i]}><Caption b={b} d={DUR[i]}/>
        <Audio src={staticFile(`hand/sp1203/${id}/${b.key}.mp3`)} playbackRate={RATE}/>
        {i > 0 ? <Audio src={staticFile("voxplus/audio/sfx_paper_slide_kingofgamers.wav")} volume={0.18}/> : null}
        {b.sc.t === "stamp" ? <Sequence from={Math.round(0.06 * DUR[i] * FPS)}><Audio src={staticFile("voxplus/audio/sfx_thump_stamp_mpuffenbarger.wav")} volume={0.45}/></Sequence> : null}
        {b.sc.t === "num" ? <Sequence from={Math.round(0.55 * DUR[i] * FPS)}><Audio src={staticFile("voxplus/audio/sfx_coin_ding_greenvwbeetle.wav")} volume={0.22}/></Sequence> : null}</Sequence>)}
      <Audio src={staticFile("voxplus/audio/music_05_mini_fairytales_theme_saschaende.wav")} volume={0.05}/>
      {/* series tag + source, below the top UI */}
      <div style={{position: "absolute", left: 0, right: 0, top: 230, display: "flex", flexDirection: "column", alignItems: "center"}}>
        <div style={{padding: "8px 22px", background: INK, color: PAPER, borderRadius: 10, fontFamily: F.sans, fontWeight: 900, fontSize: 30, letterSpacing: "0.18em", transform: "rotate(-1deg)"}}>{s.series}</div>
        <div style={{marginTop: 14, fontFamily: F.sans, fontWeight: 700, fontSize: 20, letterSpacing: "0.08em", color: INK, opacity: 0.55, textAlign: "center", padding: "0 120px"}}>{s.src}</div></div>
      <div style={{position: "absolute", left: 90, right: 90, top: 1385, textAlign: "center", fontFamily: F.sans, fontWeight: 600, fontSize: 22, color: INK, opacity: 0.55, lineHeight: 1.4}}>
        Moat &amp; Margin · Educational research, not investment advice · Not SEBI-registered · AI voice</div>
    </AbsoluteFill>
  );
};
