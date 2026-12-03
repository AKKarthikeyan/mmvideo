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

const FPS = 24;
export const ALKV1_FRAMES = Math.ceil(FILM_TOTAL_S * FPS);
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
PICS.forEach((s, i) => (s.z = i + 1 < PICS.length ? PICS[i + 1].a : ALKV1_FRAMES));
const WORDS = W.map(([k, p, t, num]) => ({a: at(k, p), z: 0, t, num: !!num, k, p}));
WORDS.forEach((w, i) => {
  const nxt = i + 1 < WORDS.length ? WORDS[i + 1].a : ALKV1_FRAMES;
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

// ---------------------------------------------------------------- line art on the dark board
const Board: React.FC<{f?: number; children: React.ReactNode}> = ({f = 0, children}) => (
  <AbsoluteFill>
    <div style={{position: "absolute", left: 70, top: 96, width: 1780, height: 740, clipPath: edge("board"), filter: "drop-shadow(8px 10px 8px rgba(30,20,10,0.5))"}}>
      <Img src={TX("newsprint.jpg")} style={{position: "absolute", width: 1780, height: 740, objectFit: "cover"}}/>
      <div style={{position: "absolute", inset: 0, background: "rgba(20,24,30,0.86)"}}/>
    </div>
    <AbsoluteFill style={{transform: `scale(${1 + 0.03 * clamp01(f / 240)})`, transformOrigin: "960px 470px"}}>{children}</AbsoluteFill>
  </AbsoluteFill>
);
const draw = (p: number): any => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p, opacity: p > 0 ? 1 : 0});
const Lbl: React.FC<{x: number; y: number; t: string; p: number; c?: string; size?: number; anchor?: "middle" | "start"}> = ({x, y, t, p, c = CREAM, size = 34, anchor = "middle"}) =>
  p > 0 ? <text x={x} y={y + (1 - p) * 10} textAnchor={anchor} fill={c} stroke="none" opacity={p} style={{fontFamily: F.sans, fontWeight: 900, fontSize: size, letterSpacing: 2}}>{t}</text> : null;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1920} height={1080} style={{position: "absolute", inset: 0}} fill="none" stroke={CREAM} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
const flow = (f: number, speed = 3): any => ({strokeDasharray: "18 22", strokeDashoffset: -two(f) * speed});
const Coin: React.FC<{x: number; y: number; r?: number; c?: string}> = ({x, y, r = 22, c = YEL}) => (
  <g><circle cx={x} cy={y} r={r} fill="#2A2A22" stroke={c} strokeWidth={4}/><text x={x} y={y + r * 0.42} textAnchor="middle" fill={c} stroke="none" style={{fontFamily: F.serif, fontSize: r * 1.15}}>₹</text></g>
);
const Stack: React.FC<{x: number; base: number; n: number; c?: string; dashed?: boolean; step?: number; rx?: number}> = ({x, base, n, c = YEL, dashed, step = 30, rx = 70}) => (
  <g>{Array.from({length: Math.max(0, n)}, (_, i) => <ellipse key={i} cx={x} cy={base - i * step} rx={rx} ry={rx * 0.24} fill={dashed ? "none" : "#3A3324"} stroke={c} strokeWidth={4} strokeDasharray={dashed ? "8 10" : undefined}/>)}</g>
);
const Chair: React.FC<{x: number; y: number; p: number; lit?: number}> = ({x, y, p, lit = 0}) => (
  <g transform={`translate(${x} ${y})`} stroke={lit > 0 ? YEL : CREAM}>
    {lit > 0 ? <circle cx={0} cy={30} r={120} fill={YEL} opacity={0.2 * lit} stroke="none"/> : null}
    <path d="M-50 90 L-50 -40 Q0 -70 50 -40 L50 90" {...draw(p)}/><path d="M-64 90 L64 90 M-50 90 L-50 150 M50 90 L50 150" {...draw(p)}/>
  </g>
);

/** the tender table: three chairs, one lit; folder, coins, envelopes */
const Tbl: React.FC<{f: number; a: number; k: string; o: any; labelP?: number}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f);
  const chairsP = o.chairs ? ev(o.chairs, 36) : clamp01(g / 18);
  const litP = o.lit ? ev(o.lit, 10) : o.chairs ? 0 : 1;
  const xs = [640, 960, 1280];
  const folder = o.folder ? ease(ev(o.folder, 30)) : 0, coins = o.coins ? ev(o.coins, 30) : 0, env = o.env ? ease(ev(o.env, 30)) : 0;
  const box = o.box ? ev(o.box, 10) : 0;
  return (
    <Board f={f}>
      <Svg>
        <path d="M420 560 L1500 560 L1600 650 L320 650 Z M400 650 L400 740 M1520 650 L1520 740" {...draw(clamp01(g / 14))}/>
        {xs.map((x, i) => <Chair key={i} x={x} y={330} p={clamp01(chairsP * 3 - i)} lit={i === 2 ? litP : 0}/>)}
        {o.folder ? <g transform={`translate(${640 + folder * 640} ${600})`}><path d="M-60 0 L-60 -60 L-20 -60 L-5 -45 L60 -45 L60 0 Z" fill="#3A3324" stroke={YEL} strokeWidth={4}/>
          <path d="M-62 -6 q-70 8 -130 -26" stroke={CREAM}/><circle cx={-200} cy={-40} r={16} fill="#2A2A22"/></g> : null}
        {o.env ? <g>
          <g transform="translate(640 620)"><rect x={-80} y={-50} width={160} height={100} fill="#2A2A22"/><path d={`M-80 -50 L0 ${-50 + 30 * (1 - env)} L80 -50`} stroke={YEL}/></g>
          <g transform="translate(960 620)"><rect x={-80} y={-50} width={160} height={100} fill="#2A2A22"/><path d="M-80 -50 L0 -10 L80 -50"/></g>
          <g transform={`translate(${640 + env * 640} ${620 - env * 190}) rotate(${-8 * env})`} opacity={env > 0 ? 1 : 0}><rect x={-60} y={-40} width={120} height={80} fill="#EFE6D2" stroke={INK}/>{[-15, 0, 15].map((y) => <path key={y} d={`M-40 ${y} L40 ${y}`} stroke={INK} strokeWidth={3}/>)}</g>
        </g> : null}
        {o.coins ? <g>
          <rect x={1520} y={190} width={290} height={150} stroke={ACC} strokeWidth={5} fill="#1A222B" opacity={clamp01(g / 10)}/>
          <Lbl x={1665} y={238} t="LINKED TO HIM" p={clamp01(g / 10)} c={ACC} size={26}/>
          {Array.from({length: 6}, (_, i) => { const p = clamp01(coins * 6 - i * 0.8), y = 140 + p * 150 - i * 4; return p > 0 ? <Coin key={i} x={1580 + i * 34} y={Math.min(y, 310)} r={18}/> : null; })}
        </g> : null}
      </Svg>
    </Board>
  );
};
/** money board: vendors -> accounts linked to him, intermediaries, ~7 cr dashed, 5 cr refund; the turn (flip) and the unknown (tag, ghosts) */
const Money: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), st: number = o.stage;
  const ghost = st === 7;
  const n = st === 1 ? Math.round(8 * ev(o.stack, 30)) : 8;
  const base = clamp01(g / 14);
  const indP = st === 2 ? ev(o.indirect, 20) : st >= 3 ? 1 : 0;
  const dirP = st === 2 ? ev(o.direct, 14) : 1;
  const sevP = st === 3 ? ev(o.seven, 20) : st >= 4 && st <= 4 ? 1 : 0;
  const backP = st === 4 ? ease(ev(o.back, 36)) : 0;
  const flipP = st === 5 ? ev(o.flip, 10) : st === 6 ? 1 : 0;
  const tagP = st === 6 ? ev(o.tagcue, 12) : 0;
  const caption = flipP < 0.5 ? "WHO PAID WHOM?" : "FROM VENDORS → TO HIM";
  const flipSc = Math.abs(Math.cos(flipP * Math.PI)); const showMain = !ghost;
  const bx = 1230 - (1 - 1) * 0;
  const qp = (t: number) => { const u = 1 - t; return [u * u * 1300 + 2 * u * t * 900 + t * t * 450, u * u * 410 + 2 * u * t * 790 + t * t * 700]; };
  const [rx, ry] = qp(backP);
  return (
    <Board f={f}>
      <Svg>
        {showMain ? <>
          <rect x={140} y={250} width={300} height={120} stroke={CREAM} {...draw(base)}/><Lbl x={290} y={324} t="VENDORS" p={base} size={34}/>
          <rect x={1230} y={230} width={560} height={180} stroke={ACC} fill="#1A222B" {...draw(base)}/>
          {(st === 1 ? ev(o.box, 10) : 1) > 0 ? <><Lbl x={1510} y={300} t="ACCOUNTS LINKED TO HIM" p={1} c={ACC} size={30}/><Lbl x={1510} y={348} t="AND RELATED PERSONS" p={1} c={ACC} size={30}/></> : null}
          <path d="M450 300 L1220 300" stroke={st >= 5 && flipP > 0.5 ? YEL : CREAM} strokeWidth={st >= 5 && flipP > 0.5 ? 9 : 5} {...draw(dirP)}/>
          <path d="M1195 280 L1222 300 L1195 320" {...draw(dirP)} stroke={st >= 5 && flipP > 0.5 ? YEL : CREAM}/>
          {dirP > 0.5 ? <path d="M450 300 L1220 300" stroke={YEL} strokeWidth={4} {...flow(f, 3)} opacity={0.8}/> : null}
          {st >= 5 ? <g transform={`translate(835 250) scale(1 ${flipSc})`}><text x={0} y={0} textAnchor="middle" fill={flipP > 0.5 ? YEL : CREAM} stroke="none" style={{fontFamily: F.sans, fontWeight: 900, fontSize: 38, letterSpacing: 2}}>{caption}</text></g> : null}
          {indP > 0 ? <>
            <rect x={620} y={470} width={320} height={100} stroke={DIM} fill="#222" strokeDasharray="12 10" {...draw(indP)}/><Lbl x={780} y={528} t="INTERMEDIARY ENTITIES" p={indP} c={DIM} size={22}/>
            <path d="M440 340 L620 480 M940 520 L1300 420" {...draw(indP)} stroke={DIM}/>
          </> : null}
          <Stack x={1510} base={760} n={n}/>{n >= 8 ? <Lbl x={1510} y={470} t="₹15.81 CR" p={1} c={YEL} size={44}/> : null}
          {sevP > 0 ? <><Stack x={1690} base={760} n={Math.round(4 * sevP)} dashed rx={55}/><Lbl x={1690} y={600} t="~₹7 CR" p={sevP} c={YEL} size={34}/><Lbl x={1690} y={640} t="UNDER CORROBORATION" p={sevP} c={DIM} size={17}/></> : null}
          {(st === 4 || st >= 5) ? <><rect x={140} y={620} width={300} height={120} stroke={st >= 5 ? DIM : CREAM} strokeDasharray={st >= 5 ? "10 10" : undefined} {...draw(st === 4 ? ev(o.back, 12) : 1)}/><Lbl x={290} y={694} t="ALKEM" p={st === 4 ? ev(o.back, 12) : 1} c={st >= 5 ? DIM : CREAM} size={36}/></> : null}
          {st === 4 && backP > 0 ? <><Stack x={rx} base={ry} n={2} c={RED} rx={50}/><Lbl x={450} y={790} t="REFUNDED TO ALKEM" p={clamp01(backP * 2)} c={RED} size={26} anchor="start"/></> : null}
          {st === 5 ? <Lbl x={290} y={790} t="NOT ON THE ARROW" p={flipP} c={DIM} size={24}/> : null}
          {st === 6 ? <>
            <g transform={`translate(${290} ${600}) rotate(-8)`} opacity={tagP}><path d="M-60 -10 L40 -10 L70 20 L40 50 L-60 50 Z" fill="#E7D6B0" stroke={INK} strokeWidth={4}/><circle cx={-40} cy={20} r={7} fill="#1A222B"/>
              <text x={8} y={38} textAnchor="middle" fill={INK} stroke="none" style={{fontFamily: F.serif, fontSize: 46}}>?</text></g>
            <Lbl x={440} y={790} t="ALKEM'S OWN LOSS: NOT STATED" p={tagP} c={YEL} size={30}/>
          </> : null}
        </> : null}
        {ghost ? <>
          <Stack x={960} base={720} n={8}/><Lbl x={960} y={420} t="₹15.81 CR" p={1} size={40} c={YEL}/>
          <Stack x={560} base={720} n={Math.round(5 * ev(o.down, 20))} dashed c={CREAM}/><Lbl x={560} y={520} t="?" p={ev(o.down, 20)} size={90}/>
          <Stack x={1360} base={720} n={Math.round(12 * ev(o.up, 20))} dashed c={CREAM}/><Lbl x={1360} y={300} t="?" p={ev(o.up, 20)} size={90}/>
        </> : null}
      </Svg>
    </Board>
  );
};
/** the scale of the money: Q2 revenue block, the sliver, net cash */
const Scale: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), mode: string = o.mode;
  const zoom = mode === "pull" ? interpolate(g, [0, 84], [7, 1], {extrapolateRight: "clamp"}) : 1;
  const z = mode === "pull" ? 1 - Math.pow(1 - clamp01(g / 84), 3) : 1; const sc = mode === "pull" ? 1 + 6 * (1 - z) : 1;
  const BX = 260, BW = 1300, BY = 170, BH = 230;
  const nsw = {vectorEffect: "non-scaling-stroke"} as any;
  const sl = mode === "sliver" ? ev(o.sl, 14) : mode === "cash" ? 1 : 0;
  const cashP = mode === "cash" ? (o.cash ? ev(o.cash, 14) : 1) : 0;
  const dotP = mode === "outline" ? ev(o.dot, 24) : 0, qP = mode === "outline" ? ev(o.q, 8) : 0;
  const cx = 960 + (BX - 40 - 960) * ease(dotP), cy = 420 + (330 - 420) * ease(dotP), cs = 1 - 0.86 * ease(dotP);
  return (
    <Board f={f}>
      <svg width={1920} height={1080} style={{position: "absolute", inset: 0, transformOrigin: `${BX - 50}px 400px`, transform: `scale(${sc})`}} fill="none" stroke={CREAM} strokeWidth={5} strokeLinecap="round">
        {mode === "outline" ? <>
          <rect x={BX} y={BY} width={BW} height={BH * 2.1} stroke={ACC} strokeDasharray="14 12" {...nsw} {...draw(clamp01(g / 20))}/>
          <Lbl x={BX + BW / 2} y={BY + 150} t="ALKEM'S QUARTERLY REVENUE" p={clamp01(g / 20)} c={ACC} size={54}/>
          <g transform={`translate(${cx} ${cy}) scale(${cs})`}><Coin x={0} y={0} r={90}/></g>
          {qP > 0 ? <><Lbl x={1100} y={420} t="?" p={qP} size={170} c={YEL}/><Lbl x={1280} y={560} t="?" p={ev(o.q, 8) > 0.5 ? 1 : 0} size={170} c={YEL}/></> : null}
        </> : <>
          <rect x={BX} y={BY} width={BW} height={BH} fill={ACC} fillOpacity={0.3} stroke={ACC} {...nsw}/>
          {zoom < 3 ? <Lbl x={BX + BW / 2} y={BY + 105} t="Q2 FY27 REVENUE ₹4,552 CR" p={1} c={CREAM} size={50}/> : null}
          {zoom < 3 ? <Lbl x={BX + BW / 2} y={BY + 165} t="CONSOLIDATED · JULY TO SEPTEMBER" p={1} c={DIM} size={26}/> : null}
          <g transform={`translate(${BX - 55} ${BY + BH})`}>{Array.from({length: 8}, (_, i) => <ellipse key={i} cx={0} cy={-i * 7} rx={18} ry={5} fill="#3A3324" stroke={YEL} strokeWidth={3} {...nsw}/>)}</g>
          <rect x={BX} y={BY} width={Math.max(5, BW * 0.00347)} height={BH} fill={YEL} stroke="none" opacity={sl > 0 ? 1 : 0.0}/>
          {sl > 0 && mode === "sliver" ? <><path d={`M${BX + 3} ${BY + BH + 12} L${BX + 3} ${BY + BH + 70}`} stroke={YEL}/><Lbl x={BX + 3} y={BY + BH + 120} t="0.35% OF ONE QUARTER" p={sl} c={YEL} size={36} anchor="start"/></> : null}
          {cashP > 0 ? <><rect x={BX} y={470} width={BW * 4905 / 4552} height={230} fill={GRN} fillOpacity={0.28} stroke={GRN} opacity={cashP}/>
            <Lbl x={BX + (BW * 4905 / 4552) / 2} y={575} t="NET CASH ₹4,905 CR" p={cashP} c={CREAM} size={50}/><Lbl x={BX + (BW * 4905 / 4552) / 2} y={635} t="30 SEP 2026 · ALKEM SAYS" p={cashP} c={DIM} size={26}/></> : null}
        </>}
      </svg>
    </Board>
  );
};
/** calendar timeline: 21 Oct, 12 Nov, 30 Nov 2026 */
const Cal: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), mode: string = o.mode, c = mode === "blue" ? ACC : YEL;
  const X = (d: number) => 300 + (d / 40) * 1320;
  const Cd: React.FC<{x: number; t: string; p: number; cap: string; col?: string}> = ({x, t, p, cap, col = c}) => p <= 0 ? null : (
    <g opacity={p} transform={`translate(${x} ${300 + (1 - ease(p)) * -40})`}>
      <rect x={-130} y={-80} width={260} height={160} fill="#F3EAD3" stroke={INK} strokeWidth={3}/><rect x={-130} y={-80} width={260} height={46} fill={mode === "blue" ? ACC : RED} stroke="none"/>
      <text x={0} y={-47} textAnchor="middle" fill="#fff" stroke="none" style={{fontFamily: F.sans, fontWeight: 900, fontSize: 26, letterSpacing: 4}}>2026</text>
      <text x={0} y={50} textAnchor="middle" fill={INK} stroke="none" style={{fontFamily: F.serif, fontSize: 68}}>{t}</text>
      <text x={0} y={140} textAnchor="middle" fill={col} stroke="none" style={{fontFamily: F.sans, fontWeight: 900, fontSize: 26, letterSpacing: 2}}>{cap}</text>
    </g>);
  const second = mode === "flip" ? ev(o.flip, 14) : mode === "blue" ? ev(o.b, 14) : 1;
  const midP = mode === "three" ? ev(o.b, 14) : 0, endP = mode === "three" ? ev(o.c, 14) : second;
  const capA = mode === "blue" ? "ORDERED OUTSIDE AUDIT" : mode === "three" ? "AUDIT STARTS" : "AUDIT APPROVED", capC = mode === "blue" ? "DISCLOSED A SUMMARY" : mode === "three" ? "REPORT" : "REPORT FILED";
  return (
    <Board f={f}>
      <Svg>
        <path d={`M${X(0)} 560 L${X(40)} 560`} {...draw(clamp01(g / 16))}/>
        {[0, 22, 40].map((d) => <path key={d} d={`M${X(d)} 545 L${X(d)} 575`} {...draw(clamp01(g / 16))}/>)}
        <Cd x={X(0)} t="21 OCT" p={clamp01(g / 14)} cap={capA}/>
        {mode === "three" ? <Cd x={X(22)} t="12 NOV" p={midP} cap="RESULTS" col={CREAM}/> : null}
        <Cd x={X(40)} t="30 NOV" p={endP} cap={capC}/>
        {endP > 0 ? <><path d={`M${X(0)} 640 L${X(40)} 640 M${X(0)} 625 L${X(0)} 655 M${X(40)} 625 L${X(40)} 655`} stroke={c} {...draw(endP)}/>
          {mode !== "three" ? <Lbl x={(X(0) + X(40)) / 2} y={720} t="40 DAYS" p={endP} c={c} size={56}/> : null}</> : null}
      </Svg>
    </Board>
  );
};
const Orders: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), cp = ev(o.card, 12);
  return (
    <Board f={f}>
      <Svg>
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${480 + i * 14} ${300 + i * 12}) rotate(${-4 + i * 3})`}>
          <rect x={0} y={0} width={340} height={430} fill="#1C242D" stroke={CREAM} {...draw(clamp01(g / 10 - i * 0.2))}/>
          {[70, 130, 190, 250].map((y) => <path key={y} d={`M30 ${y} L${i === 3 ? 310 : 300} ${y}`} strokeWidth={3} opacity={i === 3 ? 1 : 0.5}/>)}</g>)}
        <Lbl x={680} y={780} t="PURCHASE ORDERS" p={clamp01(g / 16)} c={DIM} size={26}/>
      </Svg>
      {cp > 0 ? <div style={{position: "absolute", left: 1000, top: 300 + (1 - ease(cp)) * -40, width: 700, padding: "46px 30px", background: "#F3EAD3", textAlign: "center", opacity: cp, transform: "rotate(1.5deg)",
        filter: "drop-shadow(6px 8px 6px rgba(0,0,0,0.5))"}}><div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 24, letterSpacing: 3, color: RED}}>THE AUDITOR</div>
        <div style={{fontFamily: F.serif, fontSize: 64, lineHeight: 1.1, color: INK, marginTop: 8}}>GRANT THORNTON<br/>BHARAT LLP</div></div> : null}
    </Board>
  );
};
const Invoice: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), sw = ev(o.swell, 24);
  return (
    <Board f={f}>
      <Svg>
        <rect x={660} y={150} width={600} height={620} fill="#F3EAD3" stroke={INK} {...draw(clamp01(g / 12))}/>
        <text x={960} y={230} textAnchor="middle" fill={INK} stroke="none" style={{fontFamily: F.sans, fontWeight: 900, fontSize: 44, letterSpacing: 6}}>INVOICE</text>
        <text x={700} y={290} fill={DIM} stroke="none" style={{fontFamily: F.sans, fontWeight: 900, fontSize: 24, letterSpacing: 2}}>TO: ALKEM</text>
        {[350, 420, 490, 560].map((y) => <path key={y} d={`M700 ${y} L${y % 140 === 0 ? 1100 : 1180} ${y}`} stroke={INK} strokeWidth={4} opacity={0.5}/>)}
        <g transform={`translate(960 680) scale(${1 + 0.22 * ease(sw)})`}><rect x={-250} y={-30} width={500} height={60} fill={YEL} stroke="none"/>
          <text x={-230} y={13} fill={INK} stroke="none" style={{fontFamily: F.sans, fontWeight: 900, fontSize: 34}}>TOTAL</text></g>
        {sw > 0.9 ? <g transform="translate(1260 330) rotate(12)"><rect x={-140} y={-34} width={280} height={68} stroke={RED} strokeWidth={6}/><text x={0} y={14} textAnchor="middle" fill={RED} stroke="none" style={{fontFamily: F.sans, fontWeight: 900, fontSize: 36, letterSpacing: 3}}>OUR READING</text></g> : null}
      </Svg>
    </Board>
  );
};
const Scales: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), t = ease(ev(o.tip, 30)), ang = -9 + 18 * t;
  const arm = (s: number) => [960 + s * 330 * Math.cos((ang * Math.PI) / 180), 300 + s * 330 * Math.sin((ang * Math.PI) / 180)];
  const [lx, ly] = arm(-1), [rx, ry] = arm(1);
  return (
    <Board f={f}>
      <Svg>
        <path d="M960 300 L960 700 M860 700 L1060 700" {...draw(clamp01(g / 14))}/>
        <path d={`M${lx} ${ly} L${rx} ${ry}`} strokeWidth={8}/>
        {[[lx, ly, "THE CONCERN"], [rx, ry, "THE OTHER READING"]].map(([x, y, t], i) => <g key={i}><path d={`M${x} ${y} L${(x as number) - 90} ${(y as number) + 140} M${x} ${y} L${(x as number) + 90} ${(y as number) + 140} M${(x as number) - 110} ${(y as number) + 140} Q${x} ${(y as number) + 200} ${(x as number) + 110} ${(y as number) + 140}`}/>
          <Lbl x={x as number} y={(y as number) + 250} t={t as string} p={1} c={i ? ACC : OR} size={28}/></g>)}
      </Svg>
    </Board>
  );
};
const Clip: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f);
  const rows: [string, number][] = [["THE MONEY IS SMALL", ev(o.c1, 10)], ["ONE CORNER: IT & CYBER BUYING", ev(o.c2, 10)], ["ADMITTED IN WRITING · PAID SOME BACK", ev(o.c3, 10)]];
  return (
    <Board f={f}>
      <Svg>
        <rect x={560} y={130} width={800} height={650} fill="#1C242D" stroke={CREAM} {...draw(clamp01(g / 14))}/><rect x={860} y={100} width={200} height={60} fill="#2A2A22" stroke={CREAM}/>
        {rows.map(([t, p], i) => <g key={i}><rect x={620} y={230 + i * 180} width={60} height={60} stroke={CREAM} strokeWidth={4}/>
          <path d={`M630 ${262 + i * 180} L650 ${284 + i * 180} L690 ${224 + i * 180}`} stroke={GRN} strokeWidth={10} {...draw(p)}/>
          <text x={720} y={275 + i * 180} fill={CREAM} stroke="none" opacity={p > 0 ? 1 : 0.5} style={{fontFamily: F.sans, fontWeight: 900, fontSize: 28, letterSpacing: 1}}>{t}</text></g>)}
      </Svg>
    </Board>
  );
};
const MoatB: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), lp = ev(o.line, 20);
  return (
    <Board f={f}>
      <Svg>
        <g transform="translate(600 440)" {...{}}><path d="M-70 -150 L70 -150 L70 -110 L100 -90 L100 220 L-100 220 L-100 -90 L-70 -110 Z" {...draw(clamp01(g / 18))}/>
          <path d="M-100 -20 L100 -20 M-100 110 L100 110" {...draw(clamp01(g / 18))}/><path d="M-60 -200 L60 -200 L70 -150 L-70 -150 Z" {...draw(clamp01(g / 18))}/><Lbl x={0} y={290} t="MEDICINES" p={1} size={28} c={DIM}/></g>
        <g transform="translate(1320 440)"><rect x={-130} y={-190} width={260} height={420} {...draw(clamp01(g / 18))}/>{[-110, -20, 70, 160].map((y) => <g key={y}><path d={`M-110 ${y} L110 ${y}`} {...draw(clamp01(g / 18))}/><circle cx={80} cy={y + 40} r={6} fill={GRN} stroke="none"/></g>)}
          <Lbl x={0} y={290} t="IT SYSTEMS" p={1} size={28} c={DIM}/></g>
        <path d="M720 440 Q960 380 1190 440" stroke={YEL} {...draw(lp)}/>
        <Lbl x={960} y={640} t="?" p={lp} c={YEL} size={120}/>
      </Svg>
    </Board>
  );
};
const INDIA: [number, number][] = [[38,12],[44,4],[52,2],[58,10],[66,14],[74,22],[84,26],[94,28],[97,34],[88,36],[82,34],[80,40],[86,44],[80,48],[72,46],[66,42],[62,48],[62,56],[60,64],[62,70],[58,78],[54,86],[50,94],[46,102],[42,108],[38,100],[34,92],[30,82],[26,74],[24,66],[18,60],[14,54],[16,46],[22,42],[18,36],[22,30],[30,28],[34,20]];
const India: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), g = two(f), bp = ev(o.brands, 10), rp = ev(o.reach, 40);
  const X = (x: number) => 960 + (x - 55) * 5.6 - 0, Y = (y: number) => 120 + y * 6.0 - 20;
  const hq: [number, number] = [26, 66];
  const dots: [number, number][] = [[40,28],[70,50],[56,86],[44,86],[48,66],[24,48],[62,36],[34,40],[52,52],[44,60],[30,58],[58,72],[38,76],[50,40],[72,44],[28,30]];
  return (
    <Board f={f}>
      <Svg>
        <path d={"M" + INDIA.map(([x, y]) => `${X(x)} ${Y(y)}`).join(" L") + " Z"} {...draw(clamp01(g / 24))}/>
        {dots.map(([x, y], i) => { const p = clamp01(rp * dots.length - i); return p > 0 ? <g key={i}><path d={`M${X(hq[0])} ${Y(hq[1])} L${X(x)} ${Y(y)}`} stroke={ACC} strokeWidth={2} opacity={0.5}/><circle cx={X(x)} cy={Y(y)} r={10 * p} fill={ACC} stroke="none"/></g> : null; })}
        <circle cx={X(hq[0])} cy={Y(hq[1])} r={16} fill={YEL} stroke="none" opacity={bp > 0 ? 1 : 0}/>
        {bp > 0 ? <><Lbl x={X(hq[0]) - 30} y={Y(hq[1]) - 40} t="BRANDS" p={bp} c={YEL} size={34}/></> : null}
        <Lbl x={1560} y={430} t="ALKEM'S MOAT:" p={1} c={CREAM} size={34}/><Lbl x={1560} y={480} t="BRAND + REACH" p={1} c={YEL} size={44}/>
      </Svg>
    </Board>
  );
};
const Icons: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), items = [["i1", "TENDER"], ["i2", "CONFLICT CHECK"], ["i3", "SECOND SIGNATURE"]];
  return (
    <Board f={f}>
      <Svg>
        {items.map(([key, t], i) => { const p = ev(o[key], 8), x = 420 + i * 540, s = 0.7 + 0.3 * ease(p);
          return <g key={key} transform={`translate(${x} 440) scale(${s})`} opacity={p > 0 ? 1 : 0.15}>
            <rect x={-200} y={-200} width={400} height={400} rx={24} stroke={p > 0 ? CREAM : DIM}/>
            {i === 0 ? <><rect x={-80} y={-110} width={160} height={190} /><path d="M-50 -60 L50 -60 M-50 -20 L50 -20 M-50 20 L20 20"/></> : null}
            {i === 1 ? <><circle cx={-50} cy={-30} r={40}/><circle cx={50} cy={-30} r={40}/><path d="M-10 -30 L10 -30"/><circle cx={20} cy={20} r={70} stroke={YEL}/><path d="M70 70 L120 120" stroke={YEL}/></> : null}
            {i === 2 ? <><path d="M-110 -30 q30 -50 60 0 t60 0 t60 0 M-110 70 q30 -50 60 0 t60 0 t60 0" /><path d="M-130 20 L130 20" strokeWidth={2}/></> : null}
            <Lbl x={0} y={160} t={t} p={1} size={28} c={p > 0 ? CREAM : DIM}/>
            {p > 0.8 ? <path d="M90 -150 L115 -120 L160 -180" stroke={GRN} strokeWidth={10}/> : null}
          </g>; })}
      </Svg>
    </Board>
  );
};
const Counter: React.FC<{f: number}> = ({f}) => {
  const n = Math.round(8 * clamp01(two(f) / 36));
  return <Board f={f}><Svg><Stack x={960} base={680} n={n} rx={150} step={52}/></Svg></Board>;
};
const Thumbs: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), zero = ev(o.zero, 8);
  const ts: [string, string][] = [["th_results", "t1"], ["th_deck", "t2"], ["th_call", "t3"]];
  return (
    <Board f={f}>
      {ts.map(([nm, key], i) => { const p = ev(o[key], 8); if (p <= 0) return null; const x = 440 + i * 520;
        return <React.Fragment key={nm}>
          <Enter f={Math.max(0, two(f) - (at(k, o[key]) - a))} seed={nm}><Card name={nm} x={x} y={400} bw={330} bh={420} border={9}/></Enter>
          <div style={{position: "absolute", left: x - 190, top: 650, width: 380, height: 64, background: "#FFFDF7", borderRadius: 32, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 26px",
            fontFamily: F.sans, fontWeight: 700, fontSize: 28, color: INK, boxShadow: "3px 4px 5px rgba(0,0,0,0.4)"}}><span>🔍 forensic</span><span style={{color: RED, fontWeight: 900, fontSize: 24, opacity: zero}}>0 RESULTS</span></div>
        </React.Fragment>; })}
    </Board>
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
  moat: [ACC, "MOAT VERDICT", "NOT DAMAGED ON THE FILED NUMBERS"], gov: [OR, "GOVERNANCE BASE", "DENTED, UNMEASURED"],
  margin: [ACC, "MARGIN · ALKEM SAYS", "Q2 FY27 EBITDA MARGIN 22.5%"], nd: [OR, "MARGIN EFFECT", "NOT DETERMINABLE"],
  w1: [YEL, "WATCH", "☐  Q3 FY27 RESULTS · ANY PROVISION?"], w2: [YEL, "WATCH", "☐  ~₹7 CR CONFIRMED?"],
};
const Verdict: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const ev = useEv(f, a, k), rows: string[] = o.rows;
  const t = rows.length === 1 ? [0] : o.r2 ? [ev(o.r, 10), ev(o.r2, 10)].map((v) => v) : [1, ev(o.r, 10)];
  return (
    <Board f={f}>
      {rows.map((r, i) => { const p = rows.length === 1 ? clamp01(two(f) / 10) : t[i] as number; if (p <= 0) return null; const [c, h, tx] = ROWS[r];
        return <div key={r} style={{position: "absolute", left: 270, top: 230 + i * 220 + (1 - ease(p)) * -40, width: 1380, height: 170, background: "#F3EAD3", opacity: p, transform: `rotate(${i ? 0.8 : -0.6}deg)`,
          filter: "drop-shadow(6px 8px 6px rgba(0,0,0,0.5))", display: "flex", alignItems: "center"}}>
          <div style={{width: 26, height: "100%", background: c}}/>
          <div style={{padding: "0 44px"}}><div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 28, letterSpacing: 4, color: "#7A6F5A"}}>{h}</div>
            <div style={{fontFamily: F.serif, fontSize: 62, color: INK, lineHeight: 1.1}}>{tx}</div></div></div>; })}
    </Board>
  );
};
const EndCard: React.FC<{f: number}> = ({f}) => {
  const g = two(f);
  return (
    <Board f={f}>
      <Svg>
        <rect x={480} y={190} width={960} height={500} fill="#F3EAD3" stroke={INK} {...draw(clamp01(g / 12))}/>
        <g stroke={INK} strokeWidth={6}><circle cx={760} cy={440} r={150} {...draw(clamp01(g / 18))}/><circle cx={760} cy={440} r={110} strokeDasharray="14 10"/>
          <path d="M715 470 L715 380 L735 380 L735 400 L755 400 L755 380 L775 380 L775 400 L795 400 L795 380 L805 380 L805 470 Z" {...draw(clamp01(g / 18))}/></g>
        <text x={1000} y={380} fill={INK} stroke="none" style={{fontFamily: F.sans, fontWeight: 900, fontSize: 28, letterSpacing: 5}}>WATCH NEXT</text>
        <text x={1000} y={460} fill={INK} stroke="none" style={{fontFamily: F.serif, fontSize: 66}}>What is a moat</text><text x={1000} y={535} fill={INK} stroke="none" style={{fontFamily: F.serif, fontSize: 66}}>in business?</text>
      </Svg>
    </Board>
  );
};
/** SIGNATURE SHOT (s06e): the server-room print with the CISO label; on "steering vendors" the label slides onto the lit chair of the tender table. */
const Sig: React.FC<{f: number; a: number; k: string; o: any}> = ({f, a, k, o}) => {
  const c = at(k, o.slide) - a, p = clamp01((two(f) - (c - 10)) / 26), cut = p > 0.4;
  const e = ease(p), x = 860 + (1280 - 860) * e, y = 300 + (400 - 300) * e - Math.sin(p * Math.PI) * 120, s = 1 - 0.28 * e, rot = -5 + 7 * e;
  const slide = {label: 0} as any;
  return (
    <>
      {!cut ? <Photo f={f} dur={fr(DUR[k])} a={a} k={k} o={{}}/> : <Tbl f={f} a={a} k={k} o={{}}/>}
      {!cut ? null : null}
      <div style={{position: "absolute", inset: 0}}><LabelStrip x={x} y={p > 0 ? y : 300} rot={rot} s={s}/></div>
    </>
  );
};
const Label: React.FC<{f: number}> = ({f}) => {
  const d = Math.floor(two(f) / 2);
  return <AbsoluteFill><Enter f={f} seed="lab" rot={-2}><LabelStrip x={960} y={470} s={1.6} rot={-3}/></Enter></AbsoluteFill>;
};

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
  const st: React.CSSProperties = {position: "absolute", top: 46, fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: INK, opacity: 0.72, fontVariant: "small-caps", letterSpacing: 1};
  return (
    <>
      <div style={{...st, left: 96}}>{CH[ch]}</div>
      {src ? <div style={{...st, right: 96, textAlign: "right"}}>Source: {src}</div> : null}
      <div style={{position: "absolute", left: 0, right: 0, bottom: 46, textAlign: "center", fontFamily: F.sans, fontSize: 17, color: INK, opacity: 0.62}}>Information, not investment advice · AI voice disclosed</div>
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
      const talking = VOICE.some(([s, e]) => g >= s - 4 && g < e + 4);
      return (talking ? 0.07 : 0.16) * fade;
    }}/>
  </Sequence>
);
const SFX: [number, string, number][] = [
  ...PICS.filter((s) => !isBoard(s.pic)).map((s) => [s.a, "sfx_paper_slide_kingofgamers.wav", 0.35] as [number, string, number]),
  ...PICS.filter((s) => isBoard(s.pic)).map((s) => [s.a + 2, "sfx_underline_stroke_zembacraftworks.wav", 0.3] as [number, string, number]),
  ...LOGOS.map((l) => [l.a, "sfx_thump_stamp_mpuffenbarger.wav", 0.3] as [number, string, number]),
  ...WORDS.filter((w) => w.num).map((w) => [w.a, "sfx_coin_ding_greenvwbeetle.wav", 0.25] as [number, string, number]),
  ...PICS.filter((s) => s.pic.startsWith("doc:")).map((s) => [s.a + 2, "sfx_underline_stroke_zembacraftworks.wav", 0.3] as [number, string, number]),
];

export const AlkV1: React.FC = () => {
  useVoxFonts();
  return (
    <AbsoluteFill style={{background: "#EFE6D2"}}>
      <Paper/>
      {PICS.map((s, i) => <Sequence key={"p" + i} from={s.a} durationInFrames={Math.max(1, s.z - s.a)}><Picture s={s}/></Sequence>)}
      {LOGOS.map((l, i) => <Sequence key={"l" + i} from={l.a} durationInFrames={l.z - l.a}><Sticker name={l.n} w={logoW(l.n, 130, 280)} x={boardAt(l.a) ? 1730 : 330} y={boardAt(l.a) ? 790 : 250} rot={-4}/></Sequence>)}
      {WORDS.map((w, i) => <Sequence key={"w" + i} from={w.a} durationInFrames={Math.max(1, w.z - w.a)}><Word t={w.t} num={w.num} a={w.a}/></Sequence>)}
      <Band/>
      {ORDER.map((k) => <Sequence key={k} from={fr(BEAT[k])} durationInFrames={fr(DUR[k]) + 12} layout="none"><Audio src={M("voice/" + k + ".mp3")}/></Sequence>)}
      {CUES.map(([k, file, off], i) => { const a = Math.max(0, fr(BEAT[k]) - 12), z = i + 1 < CUES.length ? fr(BEAT[CUES[i + 1][0]]) - 12 : ALKV1_FRAMES;
        return <Bed key={"m" + i} a={a} z={z} file={file} off={off}/>; })}
      {SFX.map(([a, file, v], i) => <Sequence key={"s" + i} from={Math.max(0, a)} durationInFrames={48} layout="none"><Audio src={A(file)} volume={v}/></Sequence>)}
    </AbsoluteFill>
  );
};
