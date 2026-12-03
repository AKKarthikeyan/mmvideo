// Warren Buffett tribute Short (Moat & Margin), 2 Dec 2026. 1080x1920, 24 fps, loop, no end card.
// Voice: public/hand/buffett/beats.json from scripts/hand_buffett.py (male), played at ×1.1 tempo.
// Facts: Berkshire 2025 letter performance table (per-share market value vs S&P 500 with dividends, 1964-2025).
// Story: $10,000 in 1965 → market $4.6M vs Berkshire $610M (camera zooms out as gold grows) → 19.7% vs 10.5% → moat → name card → loop.
import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing} from "remotion";
import beats from "../../public/hand/buffett/beats.json";
import {useVoxFonts} from "./fonts";
import {F} from "./tokens";

const FPS = 24, PAD = 0.18, RATE = 1.1;
type Bt = {key: string; text: string; sec: number};
const BS = beats as Bt[];
const DUR = BS.map((b) => b.sec / RATE);
const LEN = DUR.map((d) => Math.ceil((d + PAD) * FPS));
const START = LEN.map((_, i) => LEN.slice(0, i).reduce((a, b) => a + b, 0));
export const BUFS_FRAMES = LEN.reduce((a, b) => a + b, 0);
const ix = (k: string) => BS.findIndex((b) => b.key === k);
const GOLD = "#E8B64C", GOLD2 = "#FFE29A", SLATE = "#7F9CC4", SLATE2 = "#C9D8EE", CREAM = "#F3EAD3", BG = "#05080d";

const SP_END = 4.616e6, BRK_END = 6.0994e8, BASE = 1e4;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const prog = (f: number, k: string, a = 0, b = 1) => { const i = ix(k), s = START[i] + a * DUR[i] * FPS, e = START[i] + b * DUR[i] * FPS;
  return interpolate(f, [s, e], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease}); };
const money = (v: number) => v < 1e6 ? `$${Math.round(v).toLocaleString("en-US")}` : v < 1e8 ? `$${(v / 1e6).toFixed(1)} million` : `$${Math.round(v / 1e6)} million`;

// ---------- big captions (spoken numbers as figures) ----------
const CAP: [RegExp, string][] = [[/ten thousand dollars/gi, "$10,000"], [/nineteen sixty-five/gi, "1965"], [/four point six million/gi, "$4.6 million"],
  [/twenty twenty-five/gi, "2025"], [/six hundred and ten million/gi, "$610 million"], [/sixty-one/gi, "61"], [/nineteen point seven percent/gi, "19.7%"],
  [/ten and a half/gi, "10.5%"], [/December first/gi, "1 December"], [/ninety-six/gi, "96"]];
const STOP = /^(the|a|an|of|to|in|by|it|and|with|at|one|from|his|on|all|same|two)$/i;
const chunks = (t: string) => { let s = t; for (const [r, v] of CAP) s = s.replace(r, v); const w = s.split(" "), out: string[] = []; let cur: string[] = [];
  for (const x of w) { cur.push(x); const end = /[.?!:,]$/.test(x); if (end || (cur.length >= 3 && !STOP.test(x.replace(/[^A-Za-z]/g, ""))) || cur.length >= 5) { out.push(cur.join(" ")); cur = []; } }
  if (cur.length) out.push(cur.join(" ")); return out; };
const Caption: React.FC<{b: Bt; d: number}> = ({b, d}) => {
  const f = useCurrentFrame(), cs = chunks(b.text), tot = cs.reduce((a, c) => a + c.length, 0);
  let acc = 0, cur = cs[cs.length - 1];
  for (const c of cs) { if (f < ((acc + c.length) / tot) * d * FPS) { cur = c; break; } acc += c.length; }
  const hot = /\$|%|moats|wait/i.test(cur);
  return (
    <div style={{position: "absolute", left: 60, right: 60, top: 1500, display: "flex", justifyContent: "center"}}>
      <div style={{padding: "14px 30px", background: hot ? GOLD : "rgba(5,8,13,0.72)", borderRadius: 16, fontFamily: F.sans, fontWeight: 900, fontSize: 80, lineHeight: 1.05,
        color: hot ? "#1B1712" : CREAM, textAlign: "center", letterSpacing: "-0.01em", boxShadow: "0 20px 50px rgba(0,0,0,0.5)"}}>{cur}</div>
    </div>
  );
};

// ---------- the stage: two lit columns on a glowing floor ----------
const FLOOR = 1330, H_MAX = 720;
const Bar: React.FC<{x: number; h: number; c1: string; c2: string; label: string; sub: string; v: number; on: number; rate?: string; rateOn: number}> = ({x, h, c1, c2, label, sub, v, on, rate, rateOn}) => (
  <div style={{position: "absolute", left: x - 150, width: 300, top: 0, height: FLOOR + 200, opacity: on}}>
    {/* beam */}
    <div style={{position: "absolute", left: 40, width: 220, top: FLOOR - h, height: Math.max(h, 3), borderRadius: "14px 14px 0 0",
      background: `linear-gradient(90deg, ${c1}AA 0%, ${c2} 45%, ${c1} 100%)`, boxShadow: `0 0 ${30 + h / 12}px ${c1}88, inset 0 2px 0 rgba(255,255,255,0.5)`}}/>
    {/* reflection */}
    <div style={{position: "absolute", left: 40, width: 220, top: FLOOR + 4, height: Math.min(h, 140) * 0.6, background: `linear-gradient(180deg, ${c1}55, transparent)`, filter: "blur(4px)"}}/>
    {/* value */}
    <div style={{position: "absolute", left: -60, right: -60, top: FLOOR - h - 92, textAlign: "center", fontFamily: F.sans, fontWeight: 900, fontSize: 52, color: c2,
      textShadow: `0 0 24px ${c1}`}}>{money(v)}</div>
    {rate ? <div style={{position: "absolute", left: -40, right: -40, top: FLOOR - h - 150, textAlign: "center", opacity: rateOn, fontFamily: F.sans, fontWeight: 800, fontSize: 36,
      color: BG, transform: `translateY(${(1 - rateOn) * 20}px)`}}><span style={{background: c2, padding: "4px 16px", borderRadius: 10}}>{rate}</span></div> : null}
    {/* label */}
    <div style={{position: "absolute", left: -40, right: -40, top: FLOOR + 26, textAlign: "center", fontFamily: F.sans, fontWeight: 900, fontSize: 38, letterSpacing: "0.08em", color: c2}}>{label}</div>
    <div style={{position: "absolute", left: -40, right: -40, top: FLOOR + 74, textAlign: "center", fontFamily: F.sans, fontWeight: 600, fontSize: 24, color: "rgba(243,234,211,0.6)"}}>{sub}</div>
  </div>
);

const Castle: React.FC<{o: number; f: number}> = ({o, f}) => {
  const ripple = Math.sin(f / 9) * 4;
  return (
    <svg width={1080} height={1080} viewBox="0 0 1080 1080" style={{position: "absolute", left: 0, top: 360, opacity: o}}>
      <defs>
        <radialGradient id="wat" cx="50%" cy="50%" r="50%"><stop offset="60%" stopColor="#1B3B66" stopOpacity="0"/><stop offset="78%" stopColor="#3D79C2" stopOpacity="0.9"/>
          <stop offset="92%" stopColor="#1B3B66" stopOpacity="0.6"/><stop offset="100%" stopColor="#1B3B66" stopOpacity="0"/></radialGradient>
        <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={GOLD2}/><stop offset="100%" stopColor="#9C6B1E"/></linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="10"/></filter>
      </defs>
      <ellipse cx={540} cy={640} rx={420 + ripple} ry={170 + ripple / 2} fill="url(#wat)"/>
      <ellipse cx={540} cy={640} rx={300} ry={110} fill="#0B1420"/>
      <g filter="url(#glow)" opacity={0.6}><rect x={400} y={420} width={280} height={220} fill={GOLD}/></g>
      <g>
        <rect x={420} y={440} width={240} height={200} fill="url(#stone)"/>
        <rect x={370} y={380} width={80} height={260} fill="url(#stone)"/><rect x={630} y={380} width={80} height={260} fill="url(#stone)"/>
        {[370, 400, 430, 630, 660, 690].map((x) => <rect key={x} x={x} y={360} width={20} height={24} fill="url(#stone)"/>)}
        {[440, 480, 520, 560, 600].map((x) => <rect key={x} x={x} y={420} width={20} height={22} fill="url(#stone)"/>)}
        <path d="M505 640 V575 a35 35 0 0 1 70 0 V640 Z" fill="#2A1A08"/>
      </g>
    </svg>
  );
};

const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const intro = prog(f, "b1", 0.25, 0.9), spU = prog(f, "b2", 0.05, 0.85), brkU = Math.max(prog(f, "b3", 0.3, 1) * 0.25, 0) + prog(f, "b4", 0, 0.9) * 0.75;
  const vSP = spU > 0 ? BASE * Math.pow(SP_END / BASE, spU) : BASE, vBRK = brkU > 0 ? BASE * Math.pow(BRK_END / BASE, brkU) : BASE;
  const M = Math.max(SP_END * 1.15, vBRK / 0.97); // camera: zooms out as the gold column outgrows the frame
  const hSP = intro * Math.max(6, (vSP / M) * H_MAX), hBRK = intro * Math.max(6, (vBRK / M) * H_MAX);
  const brkOn = interpolate(f, [START[ix("b3")] - 4, START[ix("b3")] + 10], [0.35, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const rateOn = prog(f, "b5", 0.25, 0.55);
  const moat = interpolate(f, [START[ix("b6")], START[ix("b6")] + 14, START[ix("b7")] - 6, START[ix("b7")] + 6], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const card = interpolate(f, [START[ix("b7")] - 2, START[ix("b7")] + 16], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const out = interpolate(f, [BUFS_FRAMES - 10, BUFS_FRAMES], [1, 0.55], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}); // soft dip into the loop
  const stage = (1 - 0.82 * moat) * (1 - card);
  const coin = interpolate(f, [0, 8, START[ix("b2")] - 4, START[ix("b2")] + 8], [0.4, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const yrs = prog(f, "b5", 0, 0.3);
  return (
    <AbsoluteFill style={{opacity: out}}>
      {/* night stage light */}
      <div style={{position: "absolute", inset: 0, background: `radial-gradient(60% 40% at 50% 62%, rgba(232,182,76,${0.10 + 0.1 * brkU}) 0%, transparent 70%), radial-gradient(80% 50% at 50% 100%, #10213A 0%, ${BG} 70%)`}}/>
      <div style={{position: "absolute", left: 80, right: 80, top: FLOOR, height: 2, background: "linear-gradient(90deg, transparent, rgba(243,234,211,0.5), transparent)", opacity: stage}}/>
      <div style={{opacity: stage}}>
        <Bar x={330} h={hSP} c1={SLATE} c2={SLATE2} label="THE MARKET" sub="S&P 500, dividends in" v={vSP} on={intro} rate="10.5% a year" rateOn={rateOn}/>
        <Bar x={750} h={hBRK} c1={GOLD} c2={GOLD2} label="BERKSHIRE" sub="share price" v={vBRK} on={intro * brkOn} rate="19.7% a year" rateOn={rateOn}/>
      </div>
      {/* the $10,000 note that starts both */}
      <div style={{position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", opacity: coin}}>
        <div style={{padding: "26px 54px", borderRadius: 18, background: "linear-gradient(135deg, #2E4A2C, #1A2E1A)", border: `3px solid ${GOLD}`, fontFamily: F.serif, fontSize: 110,
          color: GOLD2, boxShadow: `0 0 60px ${GOLD}66`, transform: `scale(${0.9 + 0.1 * coin})`}}>$10,000</div>
      </div>
      {yrs > 0 && card < 1 ? <div style={{position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", opacity: yrs * stage, fontFamily: F.sans, fontWeight: 900, fontSize: 46,
        letterSpacing: "0.16em", color: CREAM}}>1965 → 2025 · 61 YEARS</div> : null}
      <Castle o={moat * (1 - card)} f={f}/>
      {/* name card */}
      <div style={{position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", opacity: card, transform: `translateY(${(1 - card) * 24}px)`}}>
        <div style={{fontFamily: F.serif, fontSize: 104, color: CREAM, lineHeight: 1.05}}>Warren E. Buffett</div>
        <div style={{margin: "34px auto", width: 360 * card, height: 3, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`}}/>
        <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 52, letterSpacing: "0.22em", color: GOLD2}}>1930 – 2026</div>
      </div>
      {/* grain + vignette */}
      <svg width={1080} height={1920} style={{position: "absolute", inset: 0, opacity: 0.07, mixBlendMode: "overlay"}}>
        <filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 12}/></filter><rect width="100%" height="100%" filter="url(#gr)"/></svg>
      <div style={{position: "absolute", inset: 0, background: "radial-gradient(120% 80% at 50% 50%, transparent 55%, rgba(0,0,0,0.65) 100%)"}}/>
    </AbsoluteFill>
  );
};

export const BuffettShort: React.FC = () => {
  useVoxFonts();
  return (
    <AbsoluteFill style={{background: BG}}>
      <Stage/>
      {BS.map((b, i) => <Sequence key={b.key} from={START[i]} durationInFrames={LEN[i]}><Caption b={b} d={DUR[i]}/>
        <Audio src={staticFile(`hand/buffett/${b.key}.mp3`)} playbackRate={RATE}/></Sequence>)}
      <Audio src={staticFile("voxplus/audio/music_07_strings_with_percussion_buythefield.wav")} volume={0.06}/>
      <div style={{position: "absolute", left: 0, right: 0, top: 96, textAlign: "center", fontFamily: F.sans, fontWeight: 800, fontSize: 32, letterSpacing: "0.22em", color: "rgba(243,234,211,0.75)"}}>
        REMEMBERING WARREN BUFFETT</div>
      <div style={{position: "absolute", left: 0, right: 0, top: 144, textAlign: "center", fontFamily: F.sans, fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(243,234,211,0.5)"}}>
        SOURCE: BERKSHIRE HATHAWAY 2025 SHAREHOLDER LETTER</div>
      <div style={{position: "absolute", left: 0, right: 0, bottom: 70, textAlign: "center", fontFamily: F.sans, fontSize: 24, color: "rgba(243,234,211,0.6)", lineHeight: 1.4}}>
        Moat &amp; Margin · Educational research, not investment advice<br/>Not SEBI-registered · AI voice · illustrations</div>
    </AbsoluteFill>
  );
};
