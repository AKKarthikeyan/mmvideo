// mm-alkem-forensic animatic v2 (boards restyled to the night-stage look, AK "Yes, restyle all", 1 Dec 2026; v1 kept for reference)
// mm-alkem-forensic animatic v1 (director, 1 Dec 2026). Built on the approved gold v5 / gas grammar (GoldV5.tsx, GasV1.tsx, copied and adapted, never edited):
// big layered prints on AK's paper scans, top band (chapter, source), disclaimer, Alkem logo stamp, one spoken word at a time, mechanisms as
// self-drawing cream line art on a dark board, hard cuts. Shot list: AlkShots.ts (alk_shots.py). Voice: MiniMax scratch, AlkTiming.ts. Rights: MEDIA.md.
import React from "react";
import {AbsoluteFill, Audio, Img, Sequence, interpolate, random, staticFile, useCurrentFrame} from "remotion";
import {useVoxFonts} from "./fonts";
import {F} from "./tokens";
import {ALKDOCS} from "./AlkDocs";
import {ALKM} from "./AlkMedia";
import {CH, L, P, SRC, W} from "./AlkShots";
import {BEAT, DUR, FILM_TOTAL_S, ORDER, SAY} from "./AlkTiming";
import IND from "./data/gold_india.json";

const FPS = 24;
export const ALKV2_FRAMES = Math.ceil(FILM_TOTAL_S * FPS);
const fr = (s: number) => Math.round(s * FPS);
const M = (f: string) => staticFile("voxplus/alkemforensic/" + f);
const TX = (t: string) => M("tex/" + t);
const YEL = "#FFF200", INK = "#1B1712", CREAM = "#F3EAD3", ACC = "#4F93E0", OR = "#EC8A3C", RED = "#E0644C", DIM = "#8C8371", GRN = "#6FBF8E";
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const two = (f: number) => f - (f % 2);
const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

const at = (k: string, phrase = "") => {
  if (!phrase) return fr(BEAT[k]);
  const i = SAY[k].indexOf(phrase);
  if (i < 0) throw new Error(`phrase not found: ${k} "${phrase}"`);
  return fr(BEAT[k] + (DUR[k] * i) / SAY[k].length);
};
const sentEnd = (k: string, phrase = "") => {
  const s = SAY[k], i = Math.max(0, s.indexOf(phrase));
  const m = s.slice(i + phrase.length).search(/[.?!:;]( |$)/);
  const j = m < 0 ? s.length : i + phrase.length + m + 1;
  return fr(BEAT[k] + (DUR[k] * j) / s.length) + 6;
};
const lineEnd = (k: string) => fr(BEAT[k] + DUR[k]) + 6;

// ---------------------------------------------------------------- timeline
type Span = {a: number; z: number; pic: string; k: string; o: any};
const PICS: Span[] = P.map(([k, p, pic, o], i) => ({a: i === 0 ? 0 : at(k, p), z: 0, pic, k, o: o ?? {}}));
PICS.forEach((s, i) => (s.z = i + 1 < PICS.length ? PICS[i + 1].a : ALKV2_FRAMES));
const WORDS = W.map(([k, p, t, num]) => ({a: at(k, p), z: 0, t, num: !!num, k, p}));
WORDS.forEach((w, i) => {
  const nxt = i + 1 < WORDS.length ? WORDS[i + 1].a : ALKV2_FRAMES;
  w.z = Math.min(nxt, Math.max(sentEnd(w.k, w.p), w.a + 29));
});
const picAt = (f: number) => PICS.find((p) => p.a <= f && f < p.z);
const isBoard = (pic: string) => pic.startsWith("b:") && pic !== "b:label";
const boardAt = (f: number) => { const s = picAt(f); return !!s && isBoard(s.pic); };
const LOGOS = L.map(([k, p, n]) => ({a: at(k, p), z: Math.max(lineEnd(k), at(k, p) + 36), n}));
const chapterAt = (f: number) => { let c = "01"; for (const k of ORDER) if (fr(BEAT[k]) - 3 <= f) c = k.slice(1, 3); return c; };
const lineAt = (f: number) => { let l = ORDER[0]; for (const k of ORDER) if (fr(BEAT[k]) - 3 <= f) l = k; return l; };

// ---------------------------------------------------------------- paper pieces (as gold v5 / gas)
const edge = (seed: string) => {
  const pts: string[] = [], n = 14;
  const j = (i: number, t: string) => (random(`${seed}${t}${i}`) - 0.5) * 1.2;
  for (let i = 0; i <= n; i++) pts.push(`${(i / n) * 100}% ${0.6 + j(i, "t")}%`);
  for (let i = 0; i <= n; i++) pts.push(`${99.4 + j(i, "r")}% ${(i / n) * 100}%`);
  for (let i = n; i >= 0; i--) pts.push(`${(i / n) * 100}% ${99.4 + j(i, "b")}%`);
  for (let i = n; i >= 0; i--) pts.push(`${0.6 + j(i, "l")}% ${(i / n) * 100}%`);
  return `polygon(${pts.join(",")})`;
};
const Enter: React.FC<{f: number; seed: string; children: React.ReactNode; rot?: number; delay?: number}> = ({f, seed, children, rot = 0, delay = 0}) => {
  const g = f - delay; if (g < 0) return null;
  const d = Math.floor(two(g) / 2);
  const drop = [-34, -10, 3, 0][Math.min(d, 3)], sc = [1.06, 1.015, 0.998, 1][Math.min(d, 3)];
  const jit = (random(`${seed}-${Math.floor(two(g) / 6)}`) - 0.5) * 0.5;
  return <div style={{position: "absolute", inset: 0, transform: `translateY(${drop}px) rotate(${rot + jit}deg) scale(${sc})`}}>{children}</div>;
};
const Tape: React.FC<{x: number; y: number; rot: number}> = ({x, y, rot}) => (
  <div style={{position: "absolute", left: x - 90, top: y - 28, width: 180, height: 56, overflow: "hidden", transform: `rotate(${rot}deg)`, opacity: 0.92, boxShadow: "1px 2px 3px rgba(0,0,0,0.18)"}}>
    <Img src={TX("kraft_scrap.png")} style={{width: 520, marginLeft: -160, marginTop: -120}}/>
  </div>
);
const Card: React.FC<{name: string; x: number; y: number; bw: number; bh: number; tape?: boolean; border?: number}> = ({name, x, y, bw, bh, tape, border = 14}) => {
  const m = ALKM[name]; const s = Math.min(bw / m.w, bh / m.h, 2.3); const w = m.w * s, h = m.h * s;
  return (
    <>
      <div style={{position: "absolute", left: x - w / 2 - border, top: y - h / 2 - border, filter: "drop-shadow(8px 10px 7px rgba(40,25,10,0.45))"}}>
        <div style={{background: "#F4EFE4", padding: border, clipPath: edge(name + x)}}><Img src={M(m.f)} style={{width: w, height: h, objectFit: "cover", display: "block"}}/></div>
      </div>
      {tape ? <Tape x={x + (random(name + "tx") - 0.5) * w * 0.4} y={y - h / 2 - 4} rot={(random(name + "tr") - 0.5) * 10}/> : null}
    </>
  );
};
const Sticker: React.FC<{name: string; w: number; x: number; y: number; rot?: number}> = ({name, w, x, y, rot = -3}) => {
  const m = ALKM[name]; const h = (w * m.h) / m.w;
  return (
    <div style={{position: "absolute", left: x - w / 2 - 22, top: y - h / 2 - 22, padding: 22, background: "#FFFDF7", transform: `rotate(${rot}deg)`, clipPath: edge(name + "s"),
      filter: "drop-shadow(6px 7px 5px rgba(40,25,10,0.42))"}}>
      <Img src={M(m.f)} style={{width: w, height: h, display: "block"}}/>
    </div>
  );
};
const logoW = (n: string, h: number, max: number) => Math.min(max, (h * ALKM[n].w) / ALKM[n].h);
const Camera: React.FC<{f: number; dur: number; seed: string; children: React.ReactNode}> = ({f, dur, seed, children}) => {
  const p = clamp01(f / Math.max(72, dur));
  const dir = random(seed + "d") < 0.5 ? -1 : 1, dy = (random(seed + "y") - 0.5) * 30;
  return <AbsoluteFill style={{transform: `translate(${dir * 44 * p}px, ${dy * p}px) scale(${1 + 0.075 * p})`}}>{children}</AbsoluteFill>;
};
/** torn-paper label strip (the CISO label) */
const LabelStrip: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = -5, s = 1}) => (
  <div style={{position: "absolute", left: x - 330 * s, top: y - 70 * s, width: 660 * s, height: 140 * s, transform: `rotate(${rot}deg)`, clipPath: edge("ciso"),
    background: "#E7D6B0", filter: "drop-shadow(6px 8px 6px rgba(20,12,5,0.55))", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center"}}>
    <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 44 * s, lineHeight: 1.08, color: INK, letterSpacing: 1}}>CHIEF INFORMATION<br/>SECURITY OFFICER</div>
  </div>
);
const Tag: React.FC<{t: string}> = ({t}) => (
  <div style={{position: "absolute", left: 96, top: 100, padding: "6px 20px", background: YEL, color: INK, fontFamily: F.sans, fontWeight: 900, fontSize: 28, letterSpacing: 2, transform: "rotate(-1.5deg)",
    boxShadow: "3px 4px 5px rgba(0,0,0,0.3)"}}>{t}</div>
);
const useEv = (f: number, a: number, k: string) => (ph: string | undefined, d = 12) => ph === undefined ? 1 : clamp01((two(f) - (at(k, ph) - a)) / d);

// ---------------------------------------------------------------- prints
const Photo: React.FC<{f: number; dur: number; a: number; k: string; o: any}> = ({f, dur, a, k, o}) => {
  const ev = useEv(f, a, k);
  const lab = o.label ? ev(o.label, 8) : 0;
  const off = o.off ? ev(o.off, 36) : 0;
  return (
    <>
      <Camera f={f} dur={dur} seed={k + "ph"}>
        <Enter f={f} seed={k} rot={-1}><Card name="server_room" x={860} y={490} bw={1400} bh={800} tape/></Enter>
        {o.label && lab > 0 ? <div style={{position: "absolute", inset: 0, transform: `translateY(${(1 - ease(lab)) * -90}px)`, opacity: lab}}><LabelStrip x={860} y={300}/></div> : null}
      </Camera>
      {o.off ? <div style={{position: "absolute", inset: 0, background: "#0B0A08", opacity: 0.94 * off}}/> : null}
    </>
  );
};
const Doc: React.FC<{f: number; a: number; k: string; name: string; o: any}> = ({f, a, k, name, o}) => {
  const d = ALKDOCS[name]; const s0 = Math.min(1720 / d.w, 780 / d.h); const w = d.w * s0, h = d.h * s0;
  const pan = k === "s04a";
  const push = pan ? 1.22 : interpolate(f, [0, 240], [1, 1.05], {extrapolateRight: "clamp"});
  const tx = pan ? interpolate(f, [0, Math.max(60, lineEnd(k) - a)], [260, -260], {extrapolateRight: "clamp"}) : 0;
  const top = 470 - h / 2;
  return (
    <AbsoluteFill style={{transform: `translateX(${tx}px) scale(${push})`}}>
      <Enter f={f} seed={name}>
        <div style={{position: "absolute", left: 960 - w / 2, top, width: w, height: h, background: "#fff", filter: "drop-shadow(8px 10px 7px rgba(40,25,10,0.42))"}}>
          <Img src={M(`docs/${name}.png`)} style={{width: w, height: h, display: "block"}}/>
          {(o.hl ?? []).map(([key, phrase, dur]: [string, string, number]) => {
            const rs = d.rects[key]; if (!rs) return null;
            const pt = clamp01((two(f) - (at(k, phrase) - a)) / (dur ?? 12));
            return rs.map((r: number[], i: number) => {
              const pi = clamp01(pt * rs.length - i);
              return <div key={key + i} style={{position: "absolute", left: r[0] * s0, top: r[1] * s0, width: (r[2] - r[0]) * s0 * pi, height: (r[3] - r[1]) * s0, background: YEL, mixBlendMode: "multiply", opacity: 0.9}}/>;
            });
          })}
          {o.sign ? (() => { const p = clamp01((two(f) - (at(k, o.sign) - a)) / 30);
            return <svg width={w} height={h} style={{position: "absolute", left: 0, top: 0, overflow: "visible"}}><path d={`M${w * 0.55} ${h + 40} q30 -50 60 0 t60 0 t60 -10 q40 -20 80 10 t90 -6 L${w * 0.97} ${h + 30}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" {...draw(p)}/></svg>; })() : null}
        </div>
        {o.cal ? <div style={{position: "absolute", left: 160, top: 170, width: 250, height: 150, background: "#FFFDF7", transform: "rotate(-4deg)", filter: "drop-shadow(6px 7px 5px rgba(40,25,10,0.42))", clipPath: edge("cal"),
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"}}><div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 24, letterSpacing: 3, color: RED}}>CALENDAR</div><div style={{fontFamily: F.serif, fontSize: 70, color: INK}}>{o.cal}</div></div> : null}
        {(o.ticks ?? []).map(([ph, t]: [string, string], i: number) => { const p = clamp01((two(f) - (at(k, ph) - a)) / 8); if (p <= 0) return null;
          return <div key={i} style={{position: "absolute", left: 140 + i * 420, top: 700, width: 380, padding: "10px 0", background: "#FFFDF7", transform: `rotate(${[-2, 1.5, -1, 2][i]}deg) scale(${0.8 + 0.2 * p})`, textAlign: "center",
            fontFamily: F.sans, fontWeight: 900, fontSize: 28, color: INK, filter: "drop-shadow(4px 5px 4px rgba(40,25,10,0.4))"}}><span style={{color: "#2E9E5B"}}>✔ </span>{t}</div>; })}
      </Enter>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- night stage (diagram look v2, AK "Yes, restyle all", 1 Dec 2026)
// Look set in the Hyperframes motion test (productions/mm-alkem-forensic/hf_boards): full-bleed night-ink stage with depth, lit objects with
// gradients and rim light, warm lamp vs cold system blue, frosted labels OUTSIDE the art (HTML over SVG), film grain + vignette, slow push.
const draw = (p: number): any => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p, opacity: p > 0 ? 1 : 0});
const NDefs: React.FC = () => (
  <defs>
    <filter id="nNoise"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7}/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 0"/></filter>
    <filter id="nSoft"><feGaussianBlur stdDeviation={18}/></filter>
    <filter id="nSoft6"><feGaussianBlur stdDeviation={6}/></filter>
    <filter id="nGlow"><feGaussianBlur stdDeviation={5} result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="nShadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx={0} dy={24} stdDeviation={22} floodColor="#000" floodOpacity={0.6}/></filter>
    <linearGradient id="nWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b4429"/><stop offset="1" stopColor="#2a170c"/></linearGradient>
    <linearGradient id="nWoodEdge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2213"/><stop offset="1" stopColor="#140a04"/></linearGradient>
    <linearGradient id="nChair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2c3a4f"/><stop offset="1" stopColor="#0d141f"/></linearGradient>
    <linearGradient id="nChairLit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a6a3a"/><stop offset="0.5" stopColor="#4a3420"/><stop offset="1" stopColor="#17100a"/></linearGradient>
    <linearGradient id="nCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe7a8" stopOpacity={0.55}/><stop offset="1" stopColor="#ffd27a" stopOpacity={0}/></linearGradient>
    <radialGradient id="nPool" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffd98a" stopOpacity={0.65}/><stop offset="1" stopColor="#ffd98a" stopOpacity={0}/></radialGradient>
    <radialGradient id="nWall" cx="0.5" cy="0.25" r="0.75"><stop offset="0" stopColor="#1d3352"/><stop offset="1" stopColor="#070c14"/></radialGradient>
    <linearGradient id="nFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1522"/><stop offset="1" stopColor="#03060a"/></linearGradient>
    <linearGradient id="nPaper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7f0de"/><stop offset="1" stopColor="#d9ccab"/></linearGradient>
    <linearGradient id="nFolder" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9dcbc"/><stop offset="1" stopColor="#b9a47c"/></linearGradient>
    <linearGradient id="nBldFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22395a"/><stop offset="1" stopColor="#0e1a2b"/></linearGradient>
    <linearGradient id="nBldSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16263d"/><stop offset="1" stopColor="#080f1a"/></linearGradient>
    <linearGradient id="nBldTop" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3b5f8f"/><stop offset="1" stopColor="#2a4670"/></linearGradient>
    <linearGradient id="nPipe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4f93e0" stopOpacity={0.2}/><stop offset="1" stopColor="#9fd0ff" stopOpacity={0.9}/></linearGradient>
    <linearGradient id="nCoinSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a5a12"/><stop offset="0.35" stopColor="#f6c75a"/><stop offset="0.6" stopColor="#ffe39a"/><stop offset="1" stopColor="#7a4c0c"/></linearGradient>
    <linearGradient id="nCoinTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b8"/><stop offset="1" stopColor="#e0a83a"/></linearGradient>
    <linearGradient id="nRedSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6e1f12"/><stop offset="0.45" stopColor="#e0644c"/><stop offset="1" stopColor="#5a180d"/></linearGradient>
    <linearGradient id="nRedTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb3a3"/><stop offset="1" stopColor="#c8442c"/></linearGradient>
    <linearGradient id="nVault" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b2f4c"/><stop offset="1" stopColor="#0a1322"/></linearGradient>
    <linearGradient id="nTile" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2d5a8e"/><stop offset="1" stopColor="#15304f"/></linearGradient>
    <linearGradient id="nTileG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3f9a6a"/><stop offset="1" stopColor="#17442e"/></linearGradient>
    <linearGradient id="nTileY" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffbb0"/><stop offset="1" stopColor="#f2d900"/></linearGradient>
    <linearGradient id="nBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe3a0"/><stop offset="0.5" stopColor="#c8902e"/><stop offset="1" stopColor="#6e4a12"/></linearGradient>
    <linearGradient id="nAmber" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a2a08"/><stop offset="0.4" stopColor="#c8701e"/><stop offset="0.7" stopColor="#f0a04a"/><stop offset="1" stopColor="#5a2a08"/></linearGradient>
    <linearGradient id="nRack" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0d141f"/><stop offset="0.5" stopColor="#24344b"/><stop offset="1" stopColor="#0d141f"/></linearGradient>
    <linearGradient id="nIndia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24456f"/><stop offset="1" stopColor="#10233c"/></linearGradient>
    <linearGradient id="nBoard" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7a4e2a"/><stop offset="1" stopColor="#3a220f"/></linearGradient>
    <linearGradient id="nSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b7686"/><stop offset="0.5" stopColor="#dfe6ee"/><stop offset="1" stopColor="#6b7686"/></linearGradient>
  </defs>
);
/** full-bleed stage: wall glow, optional floor, slow push, grain, vignette. HTML labels go in `over` (outside the camera so they stay sharp). */
const Stage: React.FC<{f: number; children: React.ReactNode; over?: React.ReactNode; floor?: boolean; grid?: boolean; push?: number; origin?: string}> = ({f, children, over, floor, grid, push = 0.05, origin = "960px 520px"}) => {
  const p = clamp01(f / 300);
  return (
    <AbsoluteFill style={{background: "#05080d"}}>
      <AbsoluteFill style={{transform: `scale(${1 + push * p})`, transformOrigin: origin}}>
        <svg width={1920} height={1080} style={{position: "absolute", inset: 0}}>
          <NDefs/>
          <rect width={1920} height={1080} fill="url(#nWall)"/>
          {grid ? <g opacity={0.16} stroke="#2f5f93" strokeWidth={1}><path d={Array.from({length: 25}, (_, i) => `M${i * 80} 0V1080`).join("") + Array.from({length: 14}, (_, i) => `M0 ${i * 80}H1920`).join("")}/></g> : null}
          {floor ? <><rect x={0} y={610} width={1920} height={470} fill="url(#nFloor)"/><path d="M0 610 H1920" stroke="#2a4466" strokeWidth={2} opacity={0.6}/></> : null}
          {children}
        </svg>
      </AbsoluteFill>
      <svg width={1960} height={1120} style={{position: "absolute", left: -20, top: -20, opacity: 0.16, mixBlendMode: "overlay"}}><rect width={1960} height={1120} filter="url(#nNoise)"/></svg>
      <AbsoluteFill style={{background: "radial-gradient(ellipse 75% 70% at 50% 48%, transparent 55%, rgba(0,0,0,0.72) 100%)"}}/>
      {over}
    </AbsoluteFill>
  );
};
/** frosted label: HTML, outside the art. anchor: left edge (start) or centre (middle). */
const FTag: React.FC<{x: number; y: number; t: React.ReactNode; sub?: string; p?: number; v?: "y" | "r" | "g" | "b"; anchor?: "start" | "middle"; size?: number}> = ({x, y, t, sub, p = 1, v, anchor = "start", size = 26}) => {
  if (p <= 0) return null;
  const e = ease(p);
  const bg = v === "y" ? "linear-gradient(180deg,#fff86a,#f4e200)" : "linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.05))";
  const col = v === "y" ? "#1b1712" : v === "r" ? "#ffb3a3" : v === "g" ? "#a8e6c0" : v === "b" ? "#a9d2ff" : CREAM;
  const bd = v === "y" ? "#fffbb0" : v === "r" ? "rgba(224,100,76,0.75)" : v === "g" ? "rgba(111,191,142,0.7)" : v === "b" ? "rgba(79,147,224,0.75)" : "rgba(255,255,255,0.22)";
  return (
    <div style={{position: "absolute", left: x, top: y + (1 - e) * 14, opacity: e, transform: anchor === "middle" ? "translateX(-50%)" : undefined, padding: "14px 22px 13px", borderRadius: 14, whiteSpace: "nowrap",
      background: bg, border: `1px solid ${bd}`, backdropFilter: "blur(14px)", boxShadow: "0 18px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.25)",
      fontFamily: F.sans, fontWeight: 800, fontSize: size, lineHeight: 1.15, letterSpacing: "0.06em", textTransform: "uppercase", color: col, textAlign: anchor === "middle" ? "center" : "left"}}>
      {t}{sub ? <div style={{marginTop: 8, fontWeight: 600, fontSize: Math.round(size * 0.66), letterSpacing: "0.1em", color: v === "y" ? "rgba(27,23,18,0.7)" : "rgba(243,234,211,0.62)"}}>{sub}</div> : null}
    </div>
  );
};
/** big condensed number, HTML */
const BigN: React.FC<{x: number; y: number; t: string; u?: string; p?: number; c?: string; size?: number; anchor?: "start" | "middle"}> = ({x, y, t, u, p = 1, c = CREAM, size = 120, anchor = "start"}) => p <= 0 ? null : (
  <div style={{position: "absolute", left: x, top: y + (1 - ease(p)) * 16, opacity: ease(p), transform: anchor === "middle" ? "translateX(-50%)" : undefined, whiteSpace: "nowrap",
    fontFamily: F.sans, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: "-0.02em", color: c, textShadow: "0 10px 40px rgba(0,0,0,0.6)"}}>
    {t}{u ? <span style={{fontSize: size * 0.5, color: "rgba(243,234,211,0.7)", marginLeft: 12}}>{u}</span> : null}
  </div>
);
const rise = (p: number, dy = 24): any => ({opacity: ease(p), transform: `translate(0px, ${(1 - ease(p)) * dy}px)`});
const Coin3: React.FC<{x: number; y: number; s?: number; red?: boolean; ghost?: boolean}> = ({x, y, s = 1, red, ghost}) => (
  <g opacity={ghost ? 0.32 : 1}>
    <rect x={x - 46 * s} y={y - 12 * s} width={92 * s} height={14 * s} fill={red ? "url(#nRedSide)" : "url(#nCoinSide)"}/>
    <ellipse cx={x} cy={y + 2 * s} rx={46 * s} ry={14 * s} fill={red ? "#5a180d" : "#6e440a"}/>
    <ellipse cx={x} cy={y - 12 * s} rx={46 * s} ry={14 * s} fill={red ? "url(#nRedTop)" : "url(#nCoinTop)"} stroke={ghost ? "#fff0b8" : "none"} strokeDasharray={ghost ? "6 6" : undefined} strokeWidth={2}/>
  </g>
);
const Stack3: React.FC<{x: number; base: number; n: number; s?: number; red?: boolean; ghost?: boolean; step?: number}> = ({x, base, n, s = 1, red, ghost, step = 14}) => (
  <g filter={ghost ? undefined : "url(#nShadow)"}>{Array.from({length: Math.max(0, Math.round(n))}, (_, i) => <Coin3 key={i} x={x} y={base - i * step * s} s={s} red={red} ghost={ghost}/>)}</g>
);
const Bld: React.FC<{x: number; y: number; w: number; h: number; d: number; seed: string; dim?: number}> = ({x, y, w, h, d, seed, dim = 1}) => (
  <g filter="url(#nShadow)" opacity={dim}>
    <polygon points={`${x},${y} ${x + w},${y} ${x + w + d},${y - d * 0.6} ${x + d},${y - d * 0.6}`} fill="url(#nBldTop)"/>
    <rect x={x} y={y} width={w} height={h} fill="url(#nBldFront)"/>
    <polygon points={`${x + w},${y} ${x + w + d},${y - d * 0.6} ${x + w + d},${y + h - d * 0.6} ${x + w},${y + h}`} fill="url(#nBldSide)"/>
    {Array.from({length: Math.max(0, Math.floor(h / 34) - 1)}, (_, r) => Array.from({length: Math.floor(w / 30)}, (_, c) =>
      <rect key={r + "-" + c} x={x + 12 + c * 30} y={y + 16 + r * 34} width={14} height={18} fill={random(`${seed}${r}${c}`) > 0.55 ? "#ffd98a" : "#24415f"} opacity={0.85}/>))}
  </g>
);
const Sheet: React.FC<{x: number; y: number; w: number; h: number; rot?: number; lines?: number; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, lines = 6, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} filter="url(#nShadow)">
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="url(#nPaper)"/>
    {Array.from({length: lines}, (_, i) => <rect key={i} x={-w / 2 + w * 0.1} y={-h / 2 + h * 0.18 + i * (h * 0.11)} width={w * (i % 3 === 2 ? 0.55 : 0.8)} height={Math.max(3, h * 0.018)} rx={2} fill="#9a8a6a" opacity={0.55}/>)}
    {children}
  </g>
);

/** the tender room: three chairs, one lit; a copied proposal slides to the lit seat; coins into "linked to him" */
const ROOM_X = [610, 960, 1310];
const Tbl: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f);
  const chairsP = o.chairs ? ev(o.chairs, 30) : clamp01(g / 10);
  const litP = o.lit ? ev(o.lit, 8) : o.chairs ? 0 : clamp01((g - 6) / 6);
  const slide = o.folder ? ease(ev(o.folder, 30)) : o.env ? ease(ev(o.env, 30)) : 0;
  const coins = o.coins ? ev(o.coins, 30) : 0, box = o.box ? ev(o.box, 10) : 0;
  const lamp = litP > 0 ? (litP < 0.34 ? 0.4 : litP < 0.67 ? 0.15 : 1) * Math.min(1, litP * 1.4) : 0;
  const motes = Array.from({length: 22}, (_, i) => ({x: 1130 + random("mx" + i) * 360, y: 220 + random("my" + i) * 480 - ((g * (0.3 + random("ms" + i) * 0.5)) % 80), r: 1.5 + random("mr" + i) * 2.5}));
  return (
    <Stage f={f} floor push={0.08} origin="1100px 520px" over={<>
      {o.folder ? <FTag x={1450} y={300} t="Influence" sub="over IT & cyber buying" p={ev(o.folder, 10)}/> : null}
      {o.env ? <FTag x={470} y={920} t="Competing proposal" sub="“sharing or replication”" p={ev(o.env, 10)}/> : null}
      {o.chairs ? <FTag x={960} y={150} t="Former security chief" sub="one of the people choosing vendors" p={ev(o.chairs, 10)} anchor="middle"/> : null}
      {o.lit ? <FTag x={1450} y={300} t="Helped certain vendors" p={ev(o.lit, 10)} v="y"/> : null}
      {o.coins ? <FTag x={1490} y={760} t="Accounts linked to him" sub="and related persons" p={box || ev(o.coins, 10)} v="b"/> : null}
    </>}>
      <g opacity={0.5} stroke="#1f3350" strokeWidth={2}><path d="M260 120 V610 M520 120 V610 M780 120 V610 M1140 120 V610 M1400 120 V610 M1660 120 V610"/></g>
      <g opacity={0.55}><rect x={1460} y={170} width={300} height={330} rx={6} fill="#0f2a48"/>
        <g stroke="#2f5f93" strokeWidth={7} opacity={0.7}><path d={Array.from({length: 9}, (_, i) => `M1460 ${200 + i * 35}H1760`).join("")}/></g></g>
      {ROOM_X.map((x, i) => { const p = clamp01(chairsP * 3 - i); const lit = i === 2 ? lamp : 0;
        return <g key={i} style={rise(p)} filter="url(#nShadow)">
          <path d={`M${x - 90} 330 q90 -26 180 0 v250 h-180z`} fill="url(#nChair)"/>
          <path d={`M${x - 90} 330 q90 -26 180 0 v250 h-180z`} fill="url(#nChairLit)" opacity={0.85 * lit}/>
          <path d={`M${x - 84} 334 q84 -24 168 0`} stroke="#5f7fa8" strokeWidth={3} fill="none" opacity={0.7}/>
          <rect x={x - 70} y={360} width={140} height={120} rx={18} fill="#000" opacity={0.18}/>
          <rect x={x - 104} y={500} width={22} height={70} rx={8} fill="#1a2638"/><rect x={x + 82} y={500} width={22} height={70} rx={8} fill="#1a2638"/>
          <rect x={x - 80} y={580} width={160} height={40} rx={12} fill="#121c2a"/>
        </g>; })}
      <path d="M1310 0 V150" stroke="#2b2b2b" strokeWidth={4}/><path d="M1255 150 h110 l-22 -40 h-66z" fill="#1a1a1a"/>
      <ellipse cx={1310} cy={152} rx={40} ry={8} fill="#ffe7a8" opacity={0.2 + 0.8 * lamp}/>
      <polygon points="1262,152 1358,152 1560,760 1060,760" fill="url(#nCone)" opacity={lamp} style={{mixBlendMode: "screen"}}/>
      <polygon points="300,640 1620,640 1800,860 120,860" fill="url(#nWood)"/>
      <polygon points="120,860 1800,860 1800,900 120,900" fill="url(#nWoodEdge)"/>
      <path d="M300 640 H1620" stroke="#a47a52" strokeWidth={3} opacity={0.6}/>
      <ellipse cx={1310} cy={730} rx={330} ry={90} fill="url(#nPool)" opacity={lamp} style={{mixBlendMode: "screen"}}/>
      <rect x={170} y={900} width={34} height={180} fill="#120904"/><rect x={1716} y={900} width={34} height={180} fill="#120904"/>
      {ROOM_X.map((x, i) => <g key={i} filter="url(#nShadow)"><polygon points={`${x - 70},700 ${x + 70},700 ${x + 86},770 ${x - 86},770`} fill="url(#nFolder)"/>
        <rect x={x - 22} y={694} width={44} height={10} rx={3} fill={i === 2 ? YEL : "#c9b48a"}/></g>)}
      {(o.folder || o.env) ? <g transform={`translate(${slide * 700} ${-8 * slide}) rotate(${3 * slide} 610 725)`} filter="url(#nShadow)">
        <polygon points="540,690 680,690 696,760 520,760" fill="#f7f0de" opacity={0.96}/><path d="M560 708 h110 M564 722 h96 M568 736 h104" stroke="#9a8a6a" strokeWidth={3}/></g> : null}
      <g fill="#ffe7a8">{lamp > 0.5 ? motes.map((m, i) => <circle key={i} cx={m.x} cy={m.y} r={m.r} opacity={0.25 + 0.5 * random("mo" + i)}/>) : null}</g>
      {o.coins ? <g>
        <g style={rise(box || clamp01(g / 10))} filter="url(#nShadow)"><rect x={1470} y={520} width={300} height={220} rx={24} fill="url(#nVault)" stroke="#4f93e0" strokeOpacity={0.7} strokeWidth={2}/></g>
        {Array.from({length: 8}, (_, i) => { const p = clamp01(coins * 8 - i * 0.7); if (p <= 0) return null; const y = Math.min(700 - i * 14, 380 + ease(p) * 400);
          return <Coin3 key={i} x={1620} y={y} s={0.9}/>; })}
      </g> : null}
    </Stage>
  );
};

/** money board: vendors → accounts linked to him (direct and via intermediaries), ~₹7 cr ghost, ₹5 cr back to Alkem; the flip; the unknown */
const PATH_D = "M330 300 C 700 200, 1000 260, 1330 420";
const PATH_I = ["M330 540 C 560 540, 640 610, 860 610", "M330 780 C 560 780, 600 640, 860 610", "M1020 610 C 1150 610, 1200 560, 1330 560"];
const qb = (p0: number[], p1: number[], p2: number[], p3: number[], t: number) => { const u = 1 - t;
  return [0, 1].map((j) => u * u * u * p0[j] + 3 * u * u * t * p1[j] + 3 * u * t * t * p2[j] + t * t * t * p3[j]); };
const parseC = (d: string) => { const n = d.match(/-?\d+(\.\d+)?/g)!.map(Number); return [[n[0], n[1]], [n[2], n[3]], [n[4], n[5]], [n[6], n[7]]]; };
const onPath = (d: string, t: number) => { const c = parseC(d); return qb(c[0], c[1], c[2], c[3], clamp01(t)); };
const Money: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), st: number = o.stage;
  const ghost = st === 7, base = clamp01(g / 10);
  const n = st === 1 ? 16 * ev(o.stack, 30) : 16;
  const boxP = st === 1 ? ev(o.box, 10) : 1;
  const dirP = st === 2 ? ev(o.direct, 14) : 1;
  const indP = st === 2 ? ev(o.indirect, 20) : st >= 3 ? 1 : 0;
  const sevP = st === 3 ? ev(o.seven, 20) : st === 4 ? 1 : 0;
  const backP = st === 4 ? ev(o.back, 36) : 0;
  const flipP = st === 5 ? ev(o.flip, 10) : st === 6 ? 1 : 0;
  const tagP = st === 6 ? ev(o.tagcue, 12) : 0;
  const hqP = st === 4 ? ev(o.back, 12) : st >= 5 ? 1 : 0;
  const hot = flipP > 0.5;
  const amt = st === 1 ? 15.81 * clamp01(n / 16) : 15.81;
  const coinsOn = (d: string, cnt: number, speed: number, seed: string) => Array.from({length: cnt}, (_, i) => {
    const t = ((g * speed) / 100 + i / cnt + random(seed + i) * 0.02) % 1; const [x, y] = onPath(d, t);
    return <Coin3 key={seed + i} x={x} y={y} s={0.32}/>; });
  const flipSc = Math.abs(Math.cos(flipP * Math.PI));
  if (ghost) {
    const up = ev(o.up, 20), down = ev(o.down, 20);
    return (
      <Stage f={f} grid over={<>
        <BigN x={960} y={300} t="₹15.81" u="CR" anchor="middle" size={96}/>
        <FTag x={520} y={240} t="Or less?" p={down} anchor="middle"/>
        <FTag x={1400} y={170} t="More than ₹15 cr?" p={up} anchor="middle"/>
        <FTag x={960} y={900} t="What it cost Alkem: not stated" p={Math.max(up, down)} v="y" anchor="middle"/>
      </>}>
        <ellipse cx={960} cy={780} rx={700} ry={60} fill="#000" opacity={0.4} filter="url(#nSoft)"/>
        <Stack3 x={960} base={760} n={16} s={1.4} step={20}/>
        <Stack3 x={520} base={760} n={9 * down} s={1.2} ghost step={20}/>
        <Stack3 x={1400} base={760} n={26 * up} s={1.2} ghost step={20}/>
      </Stage>
    );
  }
  return (
    <Stage f={f} grid push={0.04} over={<>
      <FTag x={130} y={150} t="Vendors" sub="of IT & cyber services" p={base}/>
      <FTag x={1500} y={206} t="Accounts linked to him" sub="and related persons" p={boxP} v="b" anchor="middle"/>
      <BigN x={1500} y={104} t={`₹${amt.toFixed(2)}`} u="CR" p={boxP} anchor="middle" c={hot ? YEL : CREAM} size={84}/>
      {st === 2 ? <FTag x={800} y={210} t="Paid directly" p={dirP}/> : null}
      {indP > 0 ? <FTag x={940} y={700} t="Intermediary" sub="entities" p={indP} anchor="middle"/> : null}
      {sevP > 0 ? <FTag x={1500} y={720} t="~₹7 cr more" sub="still being corroborated" p={sevP} anchor="middle"/> : null}
      {st === 4 ? <FTag x={1300} y={880} t="₹5 cr refunded" sub="by him, to Alkem" p={clamp01(backP * 2)} v="r"/> : null}
      {hqP > 0 ? <FTag x={1735} y={1000} t="Alkem" p={hqP} anchor="middle" size={20}/> : null}
      {st === 5 || st === 6 ? <div style={{position: "absolute", left: 960, top: 100, transform: `translateX(-50%) scaleY(${flipSc})`}}>
        <FTag x={0} y={0} t={hot ? "From vendors → to him" : "Who paid whom?"} v={hot ? "y" : undefined} anchor="middle" size={34}/></div> : null}
      {st === 5 ? <FTag x={140} y={900} t="Alkem: not on the arrow" p={flipP}/> : null}
      {st === 6 ? <FTag x={140} y={900} t="Alkem's own loss: not stated" p={tagP} v="y"/> : null}
    </>}>
      {[0, 1, 2].map((i) => <g key={i} style={rise(clamp01(base * 3 - i * 0.5))}><Bld x={170} y={210 + i * 240} w={140} h={150} d={40} seed={"v" + i}/></g>)}
      <g fill="none" strokeLinecap="round">
        <path d={PATH_D} stroke={hot ? YEL : "url(#nPipe)"} strokeWidth={hot ? 16 : 10} {...draw(dirP)} filter={hot ? "url(#nGlow)" : undefined}/>
        {PATH_I.map((d, i) => <path key={i} d={d} stroke={i === 2 ? "#9fd0ff" : "url(#nPipe)"} strokeOpacity={i === 2 ? 0.8 : 1} strokeWidth={10} {...draw(clamp01(indP * 1.5 - i * 0.25))}/>)}
        {sevP > 0 ? <path d="M330 900 C 800 980, 1300 860, 1640 700" stroke="#9fd0ff" strokeOpacity={0.4 * sevP} strokeWidth={6} strokeDasharray="4 18"/> : null}
      </g>
      {indP > 0 ? <g style={rise(indP)} filter="url(#nShadow)"><rect x={860} y={540} width={160} height={140} rx={22} fill="#1a2c46" stroke="#5d86b8" strokeWidth={2}/>
        <rect x={876} y={556} width={128} height={108} rx={14} fill="#0f1d31"/><path d="M898 590h84M898 610h84M898 630h84" stroke="#4f93e0" strokeWidth={3} opacity={0.8}/></g> : null}
      <g style={rise(base)} filter="url(#nShadow)"><rect x={1340} y={310} width={320} height={370} rx={28} fill="url(#nVault)" stroke={hot ? YEL : "#4f93e0"} strokeOpacity={0.7} strokeWidth={hot ? 4 : 2}/>
        <circle cx={1500} cy={390} r={46} fill="#0a1322" stroke="#4f93e0" strokeWidth={4}/><circle cx={1500} cy={390} r={8} fill="#4f93e0"/>
        <path d="M1500 344v-12M1500 448v-12M1454 390h-12M1558 390h-12" stroke="#4f93e0" strokeWidth={4}/></g>
      <Stack3 x={1500} base={660} n={Math.min(n, 16) * 0.9} s={1}/>
      {sevP > 0 ? <Stack3 x={1640} base={660} n={7 * sevP} s={0.7} ghost/> : null}
      {dirP > 0.5 ? coinsOn(PATH_D, 6, 1.2, "cd") : null}
      {indP > 0.8 ? <>{coinsOn(PATH_I[0], 4, 1.1, "c0")}{coinsOn(PATH_I[1], 4, 1.1, "c1")}{coinsOn(PATH_I[2], 4, 1.3, "c2")}</> : null}
      {hqP > 0 ? <g style={rise(hqP)} opacity={st >= 5 ? 0.55 : 1}><Bld x={1650} y={870} w={160} h={110} d={40} seed="hq"/></g> : null}
      {st === 4 && backP > 0 ? <>
        <path d="M1560 690 C 1560 780, 1640 800, 1720 850" fill="none" stroke={RED} strokeWidth={10} filter="url(#nGlow)" {...draw(clamp01(backP * 1.6))}/>
        {(() => { const [x, y] = onPath("M1560 690 C 1560 780, 1640 800, 1720 850", ease(backP)); return <><Coin3 x={x} y={y} s={0.6} red/><Coin3 x={x} y={y - 9} s={0.6} red/></>; })()}
      </> : null}
      {st === 6 ? <g transform="translate(1600 900) rotate(-10)" opacity={tagP} filter="url(#nShadow)"><path d="M-60 -10 L40 -10 L70 20 L40 50 L-60 50 Z" fill="#E7D6B0"/><circle cx={-40} cy={20} r={7} fill="#1A222B"/>
        <text x={8} y={38} textAnchor="middle" fill={INK} style={{fontFamily: F.serif, fontSize: 46}}>?</text></g> : null}
    </Stage>
  );
};

/** the scale of the money: a wall of 288 tiles = Q2 revenue; one tile = ₹15.81 cr (our arithmetic, 4552 / 15.81 = 287.9); net cash wall */
const Wall: React.FC<{x: number; y: number; tw: number; th: number; cols: number; count: number; fill: string; hot?: number; seed: string; dash?: number}> = ({x, y, tw, th, cols, count, fill, hot = -1, seed, dash}) => (
  <g>{Array.from({length: count}, (_, i) => { const c = i % cols, r = Math.floor(i / cols), h = i === hot;
    return <rect key={i} x={x + c * tw + tw * 0.05} y={y + r * th + th * 0.06} width={tw * 0.9} height={th * 0.88} rx={tw * 0.1} fill={h ? "url(#nTileY)" : dash !== undefined ? "none" : fill}
      stroke={dash !== undefined && !h ? "#6fa8e8" : "none"} strokeOpacity={0.9} strokeWidth={2} strokeDasharray={dash ? `${dash} ${dash}` : undefined} opacity={h ? 1 : 0.55 + 0.35 * random(seed + i)}/>; })}</g>
);
const HOT = 5 * 24 + 14;
const Scale: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), mode: string = o.mode;
  const TW = 62, TH = 52, GX = 960 - 12 * TW, GY = 210;
  const HX = GX + 14 * TW + TW / 2, HY = GY + 5 * TH + TH / 2;
  if (mode === "outline") {
    const dot = ev(o.dot, 24), q = ev(o.q, 8), lay = clamp01(g / 16);
    const cx = 960 + (HX - 960) * ease(dot), cy = 520 + (HY - 520) * ease(dot), cs = 3.2 - 2.6 * ease(dot);
    return (
      <Stage f={f} over={<>
        <FTag x={960} y={120} t="Alkem's quarterly revenue" p={lay} anchor="middle" v="b"/>
        <FTag x={960} y={900} t="Small change. Why does it matter?" p={q} anchor="middle" v="y" size={32}/>
      </>}>
        <ellipse cx={960} cy={560} rx={900} ry={420} fill="#1f4675" opacity={0.18} filter="url(#nSoft)"/>
        <g opacity={lay}><Wall x={GX} y={GY} tw={TW} th={TH} cols={24} count={288} fill="url(#nTile)" seed="w" dash={6}/></g>
        <g transform={`translate(${cx} ${cy}) scale(${cs})`}><Coin3 x={0} y={0} s={0.5}/></g>
      </Stage>
    );
  }
  const z = mode === "pull" ? ease(clamp01((g - 6) / 90)) : 1, sc = mode === "pull" ? 7 - 6 * z : 1;
  const cash = mode === "cash" ? (o.cash ? ev(o.cash, 16) : 1) : 0, sl = mode === "sliver" ? ev(o.sl, 14) : mode === "cash" ? 1 : 0;
  const shrink = ease(cash), ws = 1 - 0.45 * shrink, wx = (GX - 120) * shrink, wy = -40 * shrink;
  const pulse = 0.35 + 0.55 * Math.abs(Math.sin(g / 10));
  return (
    <Stage f={f} over={<>
      {mode !== "pull" || z > 0.6 ? <FTag x={mode === "cash" ? 120 : 96} y={mode === "cash" ? 860 : 930} t="Q2 FY27 revenue: ₹4,552 cr" sub="Alkem says · consolidated · Jul–Sep 2026" p={mode === "pull" ? (z - 0.6) / 0.4 : 1}/> : null}
      {mode === "pull" && z < 0.25 ? <FTag x={960} y={600} t="₹15.81 cr" v="y" anchor="middle" p={1 - z * 4}/> : null}
      {mode === "sliver" ? <><FTag x={HX + 70} y={HY - 130} t="0.35% of one quarter" v="y" p={sl}/><BigN x={1180} y={900} t="1 tile" u="in 288" p={sl} size={92}/></> : null}
      {mode === "cash" ? <FTag x={1040} y={860} t="Net cash: ₹4,905 cr" sub="Alkem says · 30 Sep 2026" v="g" p={cash}/> : null}
    </>}>
      <ellipse cx={960} cy={560} rx={900} ry={420} fill="#1f4675" opacity={0.18} filter="url(#nSoft)"/>
      <g>
        <g style={{transform: `translate(${((960 - HX) * (sc - 1)) / 6}px, ${((540 - HY) * (sc - 1)) / 6}px) scale(${sc})`, transformOrigin: `${HX}px ${HY}px`}}>
          <g style={{transform: `translate(${-wx}px, ${wy}px) scale(${ws})`, transformOrigin: `${GX}px ${GY}px`}}>
            <Wall x={GX} y={GY} tw={TW} th={TH} cols={24} count={288} fill="url(#nTile)" hot={HOT} seed="w"/>
            <rect x={HX - 46} y={HY - 40} width={92} height={80} rx={14} fill={YEL} opacity={mode === "sliver" || mode === "pull" ? pulse : 0.3} filter="url(#nSoft6)"/>
          </g>
        </g>
      </g>
      {cash > 0 ? <g opacity={ease(cash)}><Wall x={1000} y={GY - 40} tw={TW * 0.55} th={TH * 0.55} cols={24} count={310} fill="url(#nTileG)" seed="c"/></g> : null}
    </Stage>
  );
};

/** desk calendars on a glowing rail: 21 Oct, 12 Nov, 30 Nov 2026 */
const Cal: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), mode: string = o.mode, blue = mode === "blue", c = blue ? ACC : YEL;
  const X = (d: number) => 360 + (d / 40) * 1200;
  const second = mode === "flip" ? ev(o.flip, 14) : blue ? ev(o.b, 14) : 1;
  const midP = mode === "three" ? ev(o.b, 14) : 0, endP = mode === "three" ? ev(o.c, 14) : second;
  const capA = blue ? "Ordered outside audit" : mode === "three" ? "Audit starts" : "Audit approved", capC = blue ? "Disclosed a summary" : mode === "three" ? "Report" : "Report filed";
  const rail = clamp01(g / 16);
  const Cd: React.FC<{x: number; t: string; p: number}> = ({x, t, p}) => p <= 0 ? null : (
    <g style={rise(p, -40)} filter="url(#nShadow)">
      <rect x={x - 130} y={250} width={260} height={210} rx={14} fill="url(#nPaper)"/><rect x={x - 130} y={250} width={260} height={56} rx={14} fill={blue ? ACC : RED}/><rect x={x - 130} y={290} width={260} height={16} fill={blue ? ACC : RED}/>
      {[-70, 70].map((dx) => <rect key={dx} x={x + dx - 6} y={232} width={12} height={36} rx={6} fill="url(#nSteel)"/>)}
      <text x={x} y={290} textAnchor="middle" fill="#fff" style={{fontFamily: F.sans, fontWeight: 900, fontSize: 24, letterSpacing: 4}}>2026</text>
      <text x={x} y={410} textAnchor="middle" fill={INK} style={{fontFamily: F.serif, fontSize: 76}}>{t}</text>
    </g>);
  return (
    <Stage f={f} over={<>
      <FTag x={X(0)} y={640} t={capA} p={clamp01(g / 14)} anchor="middle"/>
      {mode === "three" ? <FTag x={X(22)} y={640} t="Results" p={midP} anchor="middle"/> : null}
      <FTag x={X(40)} y={640} t={capC} p={endP} anchor="middle" v={blue ? "b" : undefined}/>
      {mode !== "three" ? <BigN x={960} y={330} t="40" u="DAYS" p={endP} anchor="middle" c={c}/> : null}
    </>}>
      <path d={`M${X(0)} 560 L${X(40)} 560`} stroke={c} strokeWidth={6} strokeLinecap="round" opacity={0.85} filter="url(#nGlow)" {...draw(rail)}/>
      {[0, 22, 40].map((d) => <circle key={d} cx={X(d)} cy={560} r={12} fill={c} opacity={rail} filter="url(#nGlow)"/>)}
      {endP > 0 && mode !== "three" ? <path d={`M${X(0)} 560 L${X(40)} 560`} stroke="#fff" strokeWidth={3} opacity={0.6} {...draw(endP)}/> : null}
      <Cd x={X(0)} t="21 OCT" p={clamp01(g / 12)}/>
      {mode === "three" ? <Cd x={X(22)} t="12 NOV" p={midP}/> : null}
      <Cd x={X(40)} t="30 NOV" p={endP}/>
    </Stage>
  );
};
const Orders: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), cp = ev(o.card, 12);
  return (
    <Stage f={f} floor over={<>
      <FTag x={620} y={860} t="Purchase orders" p={clamp01(g / 16)} anchor="middle"/>
      {cp > 0 ? <div style={{position: "absolute", left: 1010, top: 330, ...rise(cp, -30)}}>
        <div style={{padding: "40px 46px", borderRadius: 18, background: "linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0.06))", border: "1px solid rgba(255,255,255,0.25)",
          backdropFilter: "blur(14px)", boxShadow: "0 30px 60px rgba(0,0,0,0.5)"}}>
          <div style={{fontFamily: F.sans, fontWeight: 800, fontSize: 24, letterSpacing: "0.2em", color: YEL}}>THE AUDITOR</div>
          <div style={{fontFamily: F.serif, fontSize: 70, lineHeight: 1.08, color: CREAM, marginTop: 10}}>Grant Thornton<br/>Bharat LLP</div></div></div> : null}
    </>}>
      <ellipse cx={620} cy={560} rx={420} ry={300} fill="#ffd98a" opacity={0.12} filter="url(#nSoft)"/>
      {[0, 1, 2, 3, 4].map((i) => <g key={i} style={rise(clamp01(g / 8 - i * 0.35), -30)}><Sheet x={560 + i * 26} y={500 + i * 14} w={360} h={460} rot={-9 + i * 4} lines={7}>
        <text x={-150} y={-180} fill="#6b5a3a" style={{fontFamily: F.sans, fontWeight: 900, fontSize: 22, letterSpacing: 3}}>PURCHASE ORDER</text></Sheet></g>)}
    </Stage>
  );
};
const Invoice: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), sw = ease(ev(o.swell, 24));
  return (
    <Stage f={f} over={<>{sw > 0.9 ? <FTag x={1300} y={300} t="Our reading" v="r" p={(sw - 0.9) * 10}/> : null}</>}>
      <polygon points="900,0 1020,0 1300,1080 620,1080" fill="url(#nCone)" opacity={0.5} style={{mixBlendMode: "screen"}}/>
      <g style={rise(clamp01(g / 10), 30)}><Sheet x={960} y={480} w={620} h={700} rot={-1.5} lines={0}>
        <text x={0} y={-250} textAnchor="middle" fill={INK} style={{fontFamily: F.sans, fontWeight: 900, fontSize: 50, letterSpacing: 8}}>INVOICE</text>
        <text x={-260} y={-190} fill="#7a6a4a" style={{fontFamily: F.sans, fontWeight: 900, fontSize: 24, letterSpacing: 2}}>TO: ALKEM</text>
        {[-120, -50, 20, 90].map((y, i) => <g key={y}><rect x={-260} y={y} width={300} height={10} rx={4} fill="#9a8a6a" opacity={0.6}/><rect x={150} y={y} width={110} height={10} rx={4} fill="#9a8a6a" opacity={0.6}/></g>)}
        <g transform={`translate(0 230) scale(${1 + 0.25 * sw})`}><rect x={-270} y={-38} width={540} height={76} rx={8} fill={YEL} filter={sw > 0.2 ? "url(#nGlow)" : undefined}/>
          <text x={-245} y={14} fill={INK} style={{fontFamily: F.sans, fontWeight: 900, fontSize: 38}}>TOTAL</text>
          <text x={245} y={14} textAnchor="end" fill={INK} style={{fontFamily: F.sans, fontWeight: 900, fontSize: 38}}>₹ ?</text></g>
      </Sheet></g>
    </Stage>
  );
};
const Scales: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), t = ease(ev(o.tip, 30)), ang = -9 + 18 * t;
  const arm = (s: number) => [960 + s * 360 * Math.cos((ang * Math.PI) / 180), 300 + s * 360 * Math.sin((ang * Math.PI) / 180)];
  const [lx, ly] = arm(-1), [rx, ry] = arm(1);
  const Pan: React.FC<{x: number; y: number}> = ({x, y}) => <g>
    <path d={`M${x} ${y} L${x - 110} ${y + 170} M${x} ${y} L${x + 110} ${y + 170}`} stroke="url(#nBrass)" strokeWidth={4}/>
    <path d={`M${x - 140} ${y + 170} Q${x} ${y + 250} ${x + 140} ${y + 170} Z`} fill="url(#nBrass)" filter="url(#nShadow)"/></g>;
  return (
    <Stage f={f} over={<>
      <FTag x={lx} y={ly + 280} t="The concern" anchor="middle" v="r"/>
      <FTag x={rx} y={ry + 280} t="The other reading" anchor="middle" v="b" p={Math.max(0.6, ev(o.tip, 10))}/>
    </>}>
      <ellipse cx={960} cy={300} rx={500} ry={300} fill="#ffd98a" opacity={0.1} filter="url(#nSoft)"/>
      <g style={rise(clamp01(g / 12))}>
        <rect x={948} y={300} width={24} height={460} rx={8} fill="url(#nBrass)"/><path d="M820 800 Q960 740 1100 800 Z" fill="url(#nBrass)" filter="url(#nShadow)"/>
        <path d={`M${lx} ${ly} L${rx} ${ry}`} stroke="url(#nBrass)" strokeWidth={14} strokeLinecap="round"/>
        <circle cx={960} cy={300} r={22} fill="url(#nBrass)"/>
        <Pan x={lx} y={ly}/><Pan x={rx} y={ry}/>
      </g>
    </Stage>
  );
};
const Clip: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f);
  // G6 fix (1 Dec): row 2 reads "IT & CYBER BUYING", not "ONE CORNER".
  const rows: [string, number][] = [["The money is small", ev(o.c1, 10)], ["The scheme: IT & cyber buying", ev(o.c2, 10)], ["Admitted in writing · paid some back", ev(o.c3, 10)]];
  const base = clamp01(g / 12);
  return (
    <Stage f={f} over={<>{rows.map(([t, p], i) => <div key={i} style={{position: "absolute", left: 720, top: 314 + i * 170, fontFamily: F.sans, fontWeight: 800, fontSize: 25, letterSpacing: "0.04em",
      textTransform: "uppercase", color: INK, opacity: base * (p > 0 ? 1 : 0.35), whiteSpace: "nowrap"}}>{t}</div>)}</>}>
      <ellipse cx={960} cy={480} rx={600} ry={420} fill="#ffd98a" opacity={0.1} filter="url(#nSoft)"/>
      <g style={rise(base, 30)}>
        <g filter="url(#nShadow)"><rect x={560} y={140} width={820} height={720} rx={28} fill="url(#nBoard)"/></g>
        <rect x={600} y={200} width={740} height={630} rx={8} fill="url(#nPaper)"/>
        <rect x={840} y={110} width={260} height={80} rx={18} fill="url(#nSteel)" filter="url(#nShadow)"/>
        {rows.map(([, p], i) => <g key={i}><rect x={640} y={300 + i * 170} width={56} height={56} rx={10} fill="#fff" stroke="#9a8a6a" strokeWidth={3}/>
          <path d={`M650 ${330 + i * 170} L668 ${348 + i * 170} L706 ${292 + i * 170}`} fill="none" stroke="#2E9E5B" strokeWidth={11} strokeLinecap="round" {...draw(p)}/></g>)}
      </g>
    </Stage>
  );
};
const MoatB: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), lp = ev(o.line, 20), base = clamp01(g / 12);
  return (
    <Stage f={f} floor over={<>
      <FTag x={600} y={860} t="Medicines" p={base} anchor="middle"/><FTag x={1320} y={860} t="IT systems" p={base} anchor="middle" v="b"/>
    </>}>
      <ellipse cx={600} cy={560} rx={300} ry={280} fill="#f0a04a" opacity={0.14} filter="url(#nSoft)"/>
      <ellipse cx={1320} cy={560} rx={300} ry={300} fill="#4f93e0" opacity={0.16} filter="url(#nSoft)"/>
      <g style={rise(base)} filter="url(#nShadow)">
        <rect x={500} y={330} width={200} height={420} rx={36} fill="url(#nAmber)"/>
        <rect x={510} y={290} width={180} height={70} rx={12} fill="#f3f0ea"/><rect x={510} y={338} width={180} height={10} fill="#d6d0c4"/>
        <rect x={520} y={460} width={160} height={170} rx={8} fill="#f7f0de"/><rect x={540} y={500} width={120} height={14} rx={4} fill="#c8701e"/><rect x={540} y={530} width={90} height={10} rx={4} fill="#9a8a6a"/>
        <rect x={520} y={350} width={18} height={380} rx={9} fill="#fff" opacity={0.25}/>
      </g>
      <g style={rise(clamp01(base * 1.4 - 0.2))} filter="url(#nShadow)">
        <rect x={1180} y={270} width={280} height={480} rx={14} fill="url(#nRack)" stroke="#2f4a6e" strokeWidth={2}/>
        {Array.from({length: 7}, (_, i) => <g key={i}><rect x={1200} y={292 + i * 64} width={240} height={50} rx={6} fill="#0b1320" stroke="#1f3350"/>
          {[0, 1, 2].map((j) => <circle key={j} cx={1400 + j * 14} cy={317 + i * 64} r={4} fill={random(`led${i}${j}${Math.floor(g / 8)}`) > 0.45 ? "#6FBF8E" : "#1f3350"}/>)}
          <rect x={1214} y={312 + i * 64} width={120} height={8} rx={3} fill="#24415f"/></g>)}
      </g>
      <path d="M720 520 Q960 400 1170 520" fill="none" stroke={YEL} strokeWidth={8} strokeLinecap="round" filter="url(#nGlow)" {...draw(lp)}/>
      <text x={960} y={620} textAnchor="middle" fill={YEL} opacity={lp} filter="url(#nGlow)" style={{fontFamily: F.serif, fontSize: 130}}>?</text>
    </Stage>
  );
};
const PRJ = (lon: number, lat: number) => [660 + (lon - 68) * 27, 110 + (37.6 - lat) * 27];
const INDIA_D: string = (() => {
  const geo = IND.features[0].geometry; const polys = geo.type === "MultiPolygon" ? geo.coordinates : [geo.coordinates];
  return polys.filter((p: any) => p[0].length > 40).map((p: any) => "M" + p[0].map(([x, y]: number[]) => PRJ(x, y).map((v) => v.toFixed(1)).join(" ")).join("L") + "Z").join("");
})();
const CITIES: [number, number][] = [[77.2, 28.6], [88.36, 22.57], [80.27, 13.08], [77.6, 12.97], [78.48, 17.38], [72.57, 23.02], [80.95, 26.85], [85.1, 25.6], [91.7, 26.1], [75.8, 26.9], [77.4, 23.25], [76.27, 9.93], [85.8, 20.3], [76.78, 30.73], [79.09, 21.15], [73.86, 18.52]];
const India: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), bp = ev(o.brands, 10), rp = ev(o.reach, 40), base = clamp01(g / 14);
  const [hx, hy] = PRJ(72.88, 19.08);
  return (
    <Stage f={f} over={<>
      <FTag x={hx - 330} y={hy - 40} t="Brands" sub="HQ: Mumbai" p={bp} v="y"/>
      <FTag x={1440} y={420} t="Alkem's moat" sub="brand + prescription reach" p={base}/>
    </>}>
      <path d={INDIA_D} fill="#4f93e0" opacity={0.25 * base} filter="url(#nSoft)"/>
      <path d={INDIA_D} fill="url(#nIndia)" stroke="#6fa8e8" strokeWidth={2} strokeOpacity={0.8} opacity={base} filter="url(#nShadow)"/>
      {CITIES.map(([lon, lat], i) => { const p = clamp01(rp * CITIES.length - i); if (p <= 0) return null; const [x, y] = PRJ(lon, lat);
        const mx = (hx + x) / 2, my = Math.min(hy, y) - 60;
        return <g key={i}><path d={`M${hx} ${hy} Q${mx} ${my} ${x} ${y}`} fill="none" stroke="#9fd0ff" strokeWidth={2} opacity={0.55} {...draw(p)}/>
          <circle cx={x} cy={y} r={9 * p} fill="#9fd0ff" filter="url(#nGlow)"/></g>; })}
      <circle cx={hx} cy={hy} r={14 + 10 * Math.abs(Math.sin(g / 8))} fill={YEL} opacity={0.3 * bp} filter="url(#nSoft6)"/>
      <circle cx={hx} cy={hy} r={13} fill={YEL} opacity={Math.max(bp, base * 0.5)} filter="url(#nGlow)"/>
    </Stage>
  );
};
const Icons: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), items: [string, string][] = [["i1", "Fair tender"], ["i2", "Conflict check"], ["i3", "Second signature"]];
  return (
    <Stage f={f} over={<>{items.map(([key, t], i) => <FTag key={key} x={420 + i * 540} y={720} t={t} anchor="middle" p={Math.max(0.35, ev(o[key], 8))} v={ev(o[key], 8) > 0.8 ? "g" : undefined}/>)}</>}>
      {items.map(([key], i) => { const p = ev(o[key], 8), x = 420 + i * 540, on = p > 0, s = 0.9 + 0.1 * ease(p), st = on ? CREAM : "#4a5a70";
        return <g key={key} style={{transform: `scale(${s})`, transformOrigin: `${x}px 460px`}} opacity={on ? 1 : 0.45}>
          <rect x={x - 200} y={260} width={400} height={400} rx={36} fill="url(#nVault)" stroke={on ? "#6fa8e8" : "#24344b"} strokeWidth={2} filter="url(#nShadow)"/>
          <rect x={x - 200} y={260} width={400} height={400} rx={36} fill="#9fd0ff" opacity={on ? 0.06 : 0}/>
          <g fill="none" stroke={st} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" filter={on ? "url(#nGlow)" : undefined}>
            {i === 0 ? <><rect x={x - 80} y={350} width={160} height={200} rx={10}/><path d={`M${x - 50} 400 H${x + 50} M${x - 50} 440 H${x + 50} M${x - 50} 480 H${x + 20}`}/></> : null}
            {i === 1 ? <><circle cx={x - 50} cy={430} r={42}/><circle cx={x + 50} cy={430} r={42}/><circle cx={x + 20} cy={470} r={70} stroke={YEL}/><path d={`M${x + 70} 520 L${x + 120} 570`} stroke={YEL}/></> : null}
            {i === 2 ? <><path d={`M${x - 110} 420 q30 -50 60 0 t60 0 t60 0 M${x - 110} 520 q30 -50 60 0 t60 0 t60 0`}/><path d={`M${x - 130} 470 H${x + 130}`} strokeWidth={2}/></> : null}
          </g>
          {p > 0.8 ? <g transform={`translate(${x + 150} 300)`}><circle r={34} fill="#2E9E5B" filter="url(#nGlow)"/><path d="M-14 0 L-3 12 L16 -12" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round"/></g> : null}
        </g>; })}
    </Stage>
  );
};
const Counter: React.FC<{f: number}> = ({f}) => {
  const p = clamp01(two(f) / 36);
  return (
    <Stage f={f}>
      <ellipse cx={960} cy={560} rx={420} ry={320} fill="#ffd98a" opacity={0.16} filter="url(#nSoft)"/>
      <ellipse cx={960} cy={830} rx={300} ry={40} fill="#000" opacity={0.5} filter="url(#nSoft6)"/>
      <Stack3 x={960} base={800} n={16 * p} s={2.6} step={14}/>
    </Stage>
  );
};
const Thumbs: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), zero = ev(o.zero, 8);
  const ts: [string, string][] = [["th_results", "t1"], ["th_deck", "t2"], ["th_call", "t3"]];
  return (
    <Stage f={f} over={<>
      {ts.map(([nm, key], i) => { const p = ev(o[key], 8); if (p <= 0) return null; const x = 440 + i * 520;
        return <React.Fragment key={nm}>
          <div style={{position: "absolute", inset: 0, ...rise(p, -30)}}><Card name={nm} x={x} y={410} bw={330} bh={420} border={9}/></div>
          <div style={{position: "absolute", left: x - 190, top: 670, width: 380, height: 66, borderRadius: 33, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 26px",
            background: "linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0.06))", border: "1px solid rgba(255,255,255,0.25)", backdropFilter: "blur(14px)",
            fontFamily: F.sans, fontWeight: 700, fontSize: 28, color: CREAM, opacity: ease(p)}}><span>🔍 forensic</span><span style={{color: "#ffb3a3", fontWeight: 900, fontSize: 24, opacity: zero}}>0 RESULTS</span></div>
        </React.Fragment>; })}
    </>}>
      <ellipse cx={960} cy={420} rx={900} ry={300} fill="#1f4675" opacity={0.2} filter="url(#nSoft)"/>
    </Stage>
  );
};
const Pile: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), lp = ease(ev(o.lift, 24));
  return (
    <AbsoluteFill>
      <Camera f={f} dur={200} seed="pile">
        {[["th_results", -7, -30], ["th_deck", 5, 20], ["th_call", -3, -6]].map(([n, r, dx], i) => <div key={i} style={{position: "absolute", inset: 0, transform: `rotate(${r}deg) translateX(${dx}px)`}}><Card name={n as string} x={780} y={470} bw={560} bh={700} border={10}/></div>)}
        <div style={{position: "absolute", inset: 0, transform: `translate(${lp * 330}px, ${-lp * 30}px) rotate(${2 + lp * 3}deg) scale(${1 + lp * 0.2})`}}><Card name="th_n30" x={780} y={470} bw={560} bh={700} border={10}/></div>
      </Camera>
    </AbsoluteFill>
  );
};
const ROWS: Record<string, [string, string, string]> = {
  moat: [ACC, "MOAT VERDICT", "Not damaged on the filed numbers"], gov: [OR, "GOVERNANCE BASE", "Dented, unmeasured"],
  margin: [ACC, "MARGIN · ALKEM SAYS", "Q2 FY27 EBITDA margin 22.5%"], nd: [OR, "MARGIN EFFECT", "Not determinable"],
  w1: [YEL, "WATCH", "☐  Q3 FY27 results · any provision?"], w2: [YEL, "WATCH", "☐  ~₹7 cr confirmed?"],
};
const Verdict: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), rows: string[] = o.rows;
  const t = rows.length === 1 ? [0] : o.r2 ? [ev(o.r, 10), ev(o.r2, 10)] : [1, ev(o.r, 10)];
  return (
    <Stage f={f} over={<>{rows.map((r, i) => { const p = rows.length === 1 ? clamp01(two(f) / 10) : t[i] as number; if (p <= 0) return null; const [c, h, tx] = ROWS[r];
      return <div key={r} style={{position: "absolute", left: 520, top: 250 + i * 230, width: 1240, height: 180, borderRadius: 22, overflow: "hidden", display: "flex", alignItems: "center", ...rise(p, -30),
        background: "linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.05))", border: "1px solid rgba(255,255,255,0.22)", backdropFilter: "blur(14px)", boxShadow: "0 30px 60px rgba(0,0,0,0.5)"}}>
        <div style={{width: 22, height: "100%", background: c, boxShadow: `0 0 30px ${c}`}}/>
        <div style={{padding: "0 46px"}}><div style={{fontFamily: F.sans, fontWeight: 800, fontSize: 26, letterSpacing: "0.2em", color: c}}>{h}</div>
          <div style={{fontFamily: F.serif, fontSize: 64, color: CREAM, lineHeight: 1.12, marginTop: 6}}>{tx}</div></div></div>; })}</>}>
      <ellipse cx={960} cy={480} rx={900} ry={360} fill="#1f4675" opacity={0.2} filter="url(#nSoft)"/>
    </Stage>
  );
};
const EndCard: React.FC<{f: number}> = ({f}) => {
  const p = clamp01(two(f) / 12);
  return (
    <Stage f={f} over={<div style={{position: "absolute", left: 480, top: 230, width: 960, height: 480, borderRadius: 28, display: "flex", alignItems: "center", gap: 60, padding: "0 70px", ...rise(p, 30),
      background: "linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.05))", border: "1px solid rgba(255,255,255,0.22)", backdropFilter: "blur(14px)", boxShadow: "0 40px 80px rgba(0,0,0,0.55)"}}>
      <svg width={260} height={260} viewBox="-130 -130 260 260"><circle r={120} fill="none" stroke={YEL} strokeWidth={6}/><circle r={90} fill="none" stroke="#4f93e0" strokeWidth={10} strokeDasharray="14 10"/>
        <path d="M-45 40 L-45 -50 L-25 -50 L-25 -30 L-5 -30 L-5 -50 L15 -50 L15 -30 L35 -30 L35 -50 L45 -50 L45 40 Z" fill="url(#nBrass)"/></svg>
      <div><div style={{fontFamily: F.sans, fontWeight: 800, fontSize: 26, letterSpacing: "0.2em", color: YEL}}>WATCH NEXT</div>
        <div style={{fontFamily: F.serif, fontSize: 68, lineHeight: 1.1, color: CREAM, marginTop: 10}}>What is a moat<br/>in business?</div></div></div>}>
      <ellipse cx={960} cy={480} rx={800} ry={360} fill="#1f4675" opacity={0.22} filter="url(#nSoft)"/>
    </Stage>
  );
};
/** SIGNATURE SHOT (s06e): the server-room print with the CISO label; on "steering vendors" we cut to the lit room and the label lands on the lit chair. */
const Sig: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const c = at(k, o.slide) - a, p = clamp01((two(f) - (c - 10)) / 26), cut = p > 0.4;
  const e = ease(p), x = 860 + (1310 - 860) * e, y = 300 + (430 - 300) * e - Math.sin(p * Math.PI) * 120, s = 1 - 0.45 * e, rot = -5 + 7 * e;
  return (
    <>
      {!cut ? <Photo f={f} dur={fr(DUR[k])} a={a} k={k} o={{}}/> : <Tbl f={f} a={a} k={k} o={{}}/>}
      <div style={{position: "absolute", inset: 0}}><LabelStrip x={x} y={p > 0 ? y : 300} rot={rot} s={s}/></div>
    </>
  );
};
const Label: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill><Enter f={f} seed="lab" rot={-2}><LabelStrip x={960} y={470} s={1.6} rot={-3}/></Enter></AbsoluteFill>
);


const Picture: React.FC<{s: Span}> = ({s}) => {
  const f = useCurrentFrame(), dur = s.z - s.a;
  const pr = {f, a: s.a, k: s.k, o: s.o};
  let el: React.ReactNode;
  if (s.pic.startsWith("doc:")) el = <Doc f={f} a={s.a} k={s.k} name={s.pic.slice(4)} o={s.o}/>;
  else if (s.pic.startsWith("photo:")) el = <Photo {...pr} dur={dur}/>;
  else {
    const b = s.pic.slice(2);
    el = b === "table" ? <Tbl {...pr}/> : b === "money" ? <Money {...pr}/> : b === "scale" ? <Scale {...pr}/> : b === "cal" ? <Cal {...pr}/> : b === "orders" ? <Orders {...pr}/>
      : b === "invoice" ? <Invoice {...pr}/> : b === "scales" ? <Scales {...pr}/> : b === "clip" ? <Clip {...pr}/> : b === "moat" ? <MoatB {...pr}/> : b === "india" ? <India {...pr}/>
      : b === "icons" ? <Icons {...pr}/> : b === "counter" ? <Counter f={f}/> : b === "thumbs" ? <Thumbs {...pr}/> : b === "pile" ? <Pile {...pr}/> : b === "verdict" ? <Verdict {...pr}/>
      : b === "endcard" ? <EndCard f={f}/> : b === "sig" ? <Sig {...pr}/> : b === "label" ? <Label f={f}/> : null;
  }
  return <>{el}{s.o.tag ? <Tag t={s.o.tag}/> : null}{s.o.lg ? <Enter f={f} seed={s.o.lg} delay={4}><Sticker name={s.o.lg} w={logoW(s.o.lg, 150, 340)} x={330} y={250} rot={-4}/></Enter> : null}</>;
};
const Word: React.FC<{t: string; num: boolean; a: number}> = ({t, num, a}) => {
  const f = useCurrentFrame(); const d = Math.floor(two(f) / 2); const sc = [1.18, 1.04, 0.99, 1][Math.min(d, 3)];
  const dark = boardAt(a + f);
  return (
    <div style={{position: "absolute", left: 0, right: 0, top: num ? 790 : 810, display: "flex", justifyContent: "center"}}>
      <div style={{position: "relative", transform: `scale(${sc}) rotate(-1.2deg)`, padding: num ? "0 26px" : "6px 24px"}}>
        <div style={{position: "absolute", left: 0, right: 0, top: num ? "22%" : 0, bottom: num ? "8%" : 0, background: YEL, mixBlendMode: dark ? "normal" : "multiply", opacity: 0.95}}/>
        <div style={{position: "relative", fontFamily: num ? F.serif : F.sans, fontWeight: num ? 400 : 900, fontSize: num ? 120 : 58, color: INK, whiteSpace: "nowrap", letterSpacing: num ? 0 : 0.5}}>{t}</div>
      </div>
    </div>
  );
};
const BG: Record<string, string> = {"01": "newsprint.jpg", "02": "stained.jpg", "03": "newspaper_folded.jpg", "04": "newsprint.jpg", "05": "stained.jpg", "06": "newspaper_folded.jpg", "07": "newsprint.jpg", "08": "stained.jpg", "09": "newspaper_folded.jpg"};
const Paper: React.FC = () => {
  const f = useCurrentFrame(); const i = Math.floor(f / 10) % 3; const base = BG[chapterAt(f)];
  const over = ["newsprint.jpg", "stained.jpg", "newspaper_folded.jpg", "gold_fade.jpg"].filter((t) => t !== base).slice(0, 3)[i];
  return (
    <AbsoluteFill>
      <Img src={TX(base)} style={{position: "absolute", width: 1920, height: 1080, objectFit: "cover"}}/>
      <Img src={TX(over)} style={{position: "absolute", width: 1920, height: 1080, objectFit: "cover", mixBlendMode: "multiply", opacity: 0.22, transform: `translate(${[0, -6, 4][i]}px, ${[0, 3, -5][i]}px) scale(1.02)`}}/>
      <Img src={TX("kraft_scrap.png")} style={{position: "absolute", right: -120, bottom: -90, width: 520, opacity: 0.5, mixBlendMode: "multiply", transform: "rotate(-8deg)"}}/>
    </AbsoluteFill>
  );
};
const Band: React.FC = () => {
  const f = useCurrentFrame(); const ch = chapterAt(f), k = lineAt(f), src = SRC[k];
  const dk = boardAt(f) || picAt(f)?.pic === "b:sig";
  const st: React.CSSProperties = {position: "absolute", top: 46, fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: dk ? CREAM : INK, opacity: 0.72, fontVariant: "small-caps", letterSpacing: 1};
  return (
    <>
      <div style={{...st, left: 96}}>{CH[ch]}</div>
      {src ? <div style={{...st, right: 96, textAlign: "right"}}>Source: {src}</div> : null}
      <div style={{position: "absolute", left: 0, right: 0, bottom: 46, textAlign: "center", fontFamily: F.sans, fontSize: 17, color: dk ? CREAM : INK, opacity: 0.62}}>Information, not investment advice · AI voice disclosed</div>
    </>
  );
};

// ---------------------------------------------------------------- music and effects (gas film's licensed set, placeholder; licences in MEDIA.md)
const A = (n: string) => staticFile("voxplus/audio/" + n);
const quietSpans = [[fr(BEAT.s04b) - 6, fr(BEAT.s04c + DUR.s04c) + 24], [fr(BEAT.s06e) - 6, fr(BEAT.s07a) - 6]];   // the two planned silences
const VOICE = ORDER.map((k) => [fr(BEAT[k]), fr(BEAT[k] + DUR[k])]);
const CUES: [string, string, number][] = [
  ["s01a", "music_06_curious_ambience_reg1n0ld.wav", 0], ["s02a", "music_01_bed.wav", 0], ["s03a", "music_05_mini_fairytales_theme_saschaende.wav", 0],
  ["s04a", "music_06_curious_ambience_reg1n0ld.wav", 80], ["s05a", "music_07_strings_with_percussion_buythefield.wav", 0], ["s06a", "music_01_bed.wav", 60],
  ["s07a", "music_07_strings_with_percussion_buythefield.wav", 40], ["s08a", "music_06_curious_ambience_reg1n0ld.wav", 150], ["s09a", "music_05_mini_fairytales_theme_saschaende.wav", 70],
];
const Bed: React.FC<{a: number; z: number; file: string; off: number}> = ({a, z, file, off}) => (
  <Sequence from={a} durationInFrames={z - a} layout="none">
    <Audio src={A(file)} startFrom={fr(off)} volume={(f) => {
      const g = a + f; const fade = Math.min(1, f / 24, (z - a - f) / 24);
      if (quietSpans.some(([s, e]) => g >= s && g < e)) return 0.0 * fade;
      const pk = g - (fr(BEAT.s07a) - 6);
      if (pk >= 0 && pk < 84) return (0.26 - 0.17 * Math.max(0, (pk - 48) / 36)) * fade;   // the film's one musical peak, after the signature-shot silence
      const talking = VOICE.some(([s, e]) => g >= s - 4 && g < e + 4);
      return (talking ? 0.07 : 0.16) * fade;
    }}/>
  </Sequence>
);
const SFX: [number, string, number][] = [
  ...PICS.filter((s) => !isBoard(s.pic)).map((s) => [s.a - 4, "sfx_paper_slide_kingofgamers.wav", 0.35] as [number, string, number]),
  ...PICS.filter((s) => isBoard(s.pic)).map((s) => [s.a - 3, "sfx_whoosh_deep_kinoton.wav", 0.16] as [number, string, number]),
  ...LOGOS.map((l) => [l.a, "sfx_thump_stamp_mpuffenbarger.wav", 0.3] as [number, string, number]),
  ...WORDS.filter((w) => w.num).map((w) => [w.a, "sfx_coin_ding_greenvwbeetle.wav", 0.25] as [number, string, number]),
  ...PICS.filter((s) => s.pic.startsWith("doc:")).map((s) => [s.a + 2, "sfx_underline_stroke_zembacraftworks.wav", 0.3] as [number, string, number]),
];

export const AlkV2: React.FC = () => {
  useVoxFonts();
  return (
    <AbsoluteFill style={{background: "#EFE6D2"}}>
      <Paper/>
      {PICS.map((s, i) => <Sequence key={"p" + i} from={s.a} durationInFrames={Math.max(1, s.z - s.a)}><Picture s={s}/></Sequence>)}
      {LOGOS.map((l, i) => <Sequence key={"l" + i} from={l.a} durationInFrames={l.z - l.a}><Sticker name={l.n} w={logoW(l.n, 130, 280)} x={picAt(l.a)?.pic === "b:money" ? 1790 : boardAt(l.a) ? 1730 : 330} y={picAt(l.a)?.pic === "b:money" ? 540 : boardAt(l.a) ? 790 : 250} rot={-4}/></Sequence>)}
      {WORDS.map((w, i) => <Sequence key={"w" + i} from={w.a} durationInFrames={Math.max(1, w.z - w.a)}><Word t={w.t} num={w.num} a={w.a}/></Sequence>)}
      <Band/>
      <Audio src={A("roomtone_brown_generated.wav")} loop volume={0.05}/>
      {ORDER.map((k) => <Sequence key={k} from={fr(BEAT[k])} durationInFrames={fr(DUR[k]) + 12} layout="none"><Audio src={M("voice/" + k + ".mp3")}/></Sequence>)}
      {CUES.map(([k, file, off], i) => { const a = Math.max(0, fr(BEAT[k]) - 12), z = i + 1 < CUES.length ? fr(BEAT[CUES[i + 1][0]]) - 12 : ALKV2_FRAMES;
        return <Bed key={"m" + i} a={a} z={z} file={file} off={off}/>; })}
      {SFX.map(([a, file, v], i) => <Sequence key={"s" + i} from={Math.max(0, a)} durationInFrames={48} layout="none"><Audio src={A(file)} volume={v}/></Sequence>)}
    </AbsoluteFill>
  );
};

// for the Shorts (AlkShortA.tsx): the boards and cue helper
export {Tbl, Money, Scale, Counter, Sig, Stage, FTag, BigN, at};
