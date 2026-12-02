// BT01 Buffett tribute long film: style frames v1 (2 Dec 2026). 1920x1080, 24 fps.
// Six scenes, 48 frames each (a short motion test); stills are taken at local frame 44.
// Look = the approved Buffett Short night stage: lit objects, gradients, frosted labels OUTSIDE the art, grain, vignette.
// No text inside the art; every number sits on a frosted tag or a caption.
import React from "react";
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, Easing} from "remotion";
import {useVoxFonts} from "./fonts";
import {F} from "./tokens";

export const BT_SCENE = 48, BT_FRAMES = BT_SCENE * 6;
export const GOLD = "#E8B64C", GOLD2 = "#FFE29A", SLATE = "#7F9CC4", SLATE2 = "#C9D8EE", CREAM = "#F3EAD3", BG = "#05080d", BRICK = "#6B3A2A", RIVAL = "#8E6BD8";
export const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const k = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease});

export const Tag: React.FC<{x: number; y: number; t: string; s?: string; c?: string; o?: number; big?: boolean}> = ({x, y, t, s, c = CREAM, o = 1, big}) => (
  <div style={{position: "absolute", left: x, top: y, opacity: o, transform: `translateY(${(1 - o) * 14}px)`, padding: big ? "16px 26px" : "10px 18px", borderRadius: 14,
    background: "rgba(14,20,30,0.55)", border: "1px solid rgba(243,234,211,0.18)", backdropFilter: "blur(10px)", boxShadow: "0 18px 40px rgba(0,0,0,0.45)"}}>
    <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: big ? 54 : 34, color: c, lineHeight: 1.05}}>{t}</div>
    {s ? <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: big ? 22 : 18, letterSpacing: "0.08em", color: "rgba(243,234,211,0.6)", marginTop: 6}}>{s}</div> : null}
  </div>
);
export const Stage: React.FC<{glow?: string; f: number}> = ({glow = "rgba(232,182,76,0.14)", f}) => (
  <>
    <div style={{position: "absolute", inset: 0, background: `radial-gradient(55% 45% at 50% 70%, ${glow} 0%, transparent 70%), radial-gradient(90% 60% at 50% 100%, #10213A 0%, ${BG} 72%)`}}/>
    <div style={{position: "absolute", left: 120, right: 120, top: 880, height: 2, background: "linear-gradient(90deg, transparent, rgba(243,234,211,0.45), transparent)"}}/>
    <svg width={1920} height={1080} style={{position: "absolute", inset: 0, opacity: 0.07, mixBlendMode: "overlay"}}>
      <filter id={`g${f % 12}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 12}/></filter><rect width="100%" height="100%" filter={`url(#g${f % 12})`}/></svg>
  </>
);
export const Vignette = () => <div style={{position: "absolute", inset: 0, background: "radial-gradient(120% 90% at 50% 50%, transparent 55%, rgba(0,0,0,0.6) 100%)", pointerEvents: "none"}}/>;
export const Beam: React.FC<{x: number; w: number; h: number; c1: string; c2: string; dashed?: boolean}> = ({x, w, h, c1, c2, dashed}) => (
  <>
    <div style={{position: "absolute", left: x, width: w, top: 880 - h, height: Math.max(h, 3), borderRadius: "12px 12px 0 0",
      background: dashed ? `repeating-linear-gradient(135deg, ${c1}55 0 10px, ${c1}22 10px 20px)` : `linear-gradient(90deg, ${c1}AA, ${c2} 45%, ${c1})`,
      border: dashed ? `3px dashed ${c2}` : undefined, boxShadow: dashed ? undefined : `0 0 ${24 + h / 14}px ${c1}88, inset 0 2px 0 rgba(255,255,255,0.45)`}}/>
    <div style={{position: "absolute", left: x, width: w, top: 884, height: Math.min(h, 120) * 0.55, background: `linear-gradient(180deg, ${c1}44, transparent)`, filter: "blur(4px)"}}/>
  </>
);
// a warm-lit old textile mill: brick block, sawtooth roof, chimney
export const Mill: React.FC<{x: number; y: number; s: number; lit: number}> = ({x, y, s, lit}) => (
  <svg width={520 * s} height={340 * s} viewBox="0 0 520 340" style={{position: "absolute", left: x, top: y}}>
    <defs><linearGradient id="brk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8A4B35"/><stop offset="100%" stopColor="#3A1E16"/></linearGradient></defs>
    <rect x={400} y={20} width={44} height={200} fill="url(#brk)"/>
    <path d="M20 140 L80 90 L80 140 L140 90 L140 140 L200 90 L200 140 L260 90 L260 140 L320 90 L320 140 L380 90 L380 140 Z" fill="#4A2A20"/>
    <rect x={20} y={140} width={400} height={200} fill="url(#brk)"/>
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={44 + (i % 6) * 62} y={170 + Math.floor(i / 6) * 80} width={34} height={46} rx={4}
      fill={`rgba(255,200,110,${0.12 + 0.5 * lit * ((i * 7) % 3 === 0 ? 1 : 0.4)})`}/>)}
    <ellipse cx={422} cy={14} rx={40} ry={14} fill="rgba(200,200,210,0.12)"/>
  </svg>
);
export const Castle: React.FC<{x: number; y: number; s: number; c?: string; moat?: boolean; f: number}> = ({x, y, s, c = GOLD, moat = true, f}) => (
  <svg width={600 * s} height={420 * s} viewBox="0 0 600 420" style={{position: "absolute", left: x, top: y}}>
    <defs>
      <linearGradient id={`st${c}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={c === GOLD ? GOLD2 : "#C9B6F2"}/><stop offset="100%" stopColor={c === GOLD ? "#9C6B1E" : "#4B3486"}/></linearGradient>
      <radialGradient id="wt" cx="50%" cy="50%" r="50%"><stop offset="62%" stopColor="#1B3B66" stopOpacity="0"/><stop offset="80%" stopColor="#3D79C2" stopOpacity="0.9"/><stop offset="100%" stopColor="#1B3B66" stopOpacity="0"/></radialGradient>
    </defs>
    {moat ? <ellipse cx={300} cy={340} rx={290 + Math.sin(f / 8) * 3} ry={78} fill="url(#wt)"/> : null}
    {moat ? <ellipse cx={300} cy={340} rx={200} ry={48} fill="#0B1420"/> : null}
    <rect x={190} y={160} width={220} height={180} fill={`url(#st${c})`}/>
    <rect x={150} y={110} width={70} height={230} fill={`url(#st${c})`}/><rect x={380} y={110} width={70} height={230} fill={`url(#st${c})`}/>
    {[150, 176, 202, 380, 406, 432].map((xx) => <rect key={xx} x={xx} y={92} width={18} height={22} fill={`url(#st${c})`}/>)}
    {[206, 242, 278, 314, 350, 386].map((xx) => <rect key={xx} x={xx} y={142} width={18} height={20} fill={`url(#st${c})`}/>)}
    <path d="M270 340 V285 a30 30 0 0 1 60 0 V340 Z" fill="#20140A"/>
  </svg>
);
export const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 16}) => (
  <div style={{position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, ${GOLD2}, ${GOLD} 55%, #8A5A12)`,
    boxShadow: `0 0 18px ${GOLD}AA`}}/>
);
export const Cap: React.FC<{t: string}> = ({t}) => (
  <div style={{position: "absolute", left: 0, right: 0, bottom: 64, display: "flex", justifyContent: "center"}}>
    <div style={{padding: "10px 26px", borderRadius: 12, background: "rgba(5,8,13,0.72)", fontFamily: F.sans, fontWeight: 800, fontSize: 44, color: CREAM}}>{t}</div></div>
);
export const Kicker: React.FC<{t: string}> = ({t}) => (
  <div style={{position: "absolute", left: 80, top: 56, fontFamily: F.sans, fontWeight: 800, fontSize: 22, letterSpacing: "0.22em", color: "rgba(243,234,211,0.55)"}}>{t}</div>
);

// SF1 hook: the gold column dwarfs the market sliver; the old mill sits in its shadow (the plant)
export const SF1: React.FC<{f: number; cap?: string}> = ({f, cap}) => { const u = k(f, 0, 40); return (<>
  <Stage f={f}/><Mill x={120} y={560} s={0.95} lit={0.4}/>
  <Beam x={820} w={150} h={6 + 4 * u} c1={SLATE} c2={SLATE2}/><Beam x={1080} w={200} h={30 + 760 * u} c1={GOLD} c2={GOLD2}/>
  <Tag x={740} y={790} t="$4.6 million" s="THE MARKET · 1965→2025" c={SLATE2} o={k(f, 20, 34)}/>
  <Tag x={1310} y={150} t="$610 million" s="BERKSHIRE · 1965→2025" c={GOLD2} o={k(f, 26, 40)} big/>
  <Vignette/><Kicker t="WARREN BUFFETT · 1930–2026"/><Cap t={cap ?? "It began as a business he called terrible."}/>
</>); };

// SF2 Mr. Market: one lit shop; the partner's mood swings the price, the shop stays the same
export const SF2: React.FC<{f: number; cap?: string}> = ({f, cap}) => { const sw = Math.sin(f / 7); return (<>
  <Stage f={f} glow="rgba(127,156,196,0.16)"/>
  <svg width={760} height={560} viewBox="0 0 760 560" style={{position: "absolute", left: 580, top: 320}}>
    <defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2B3A52"/><stop offset="100%" stopColor="#141C2A"/></linearGradient>
      <linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFD58A"/><stop offset="100%" stopColor="#C98A2E"/></linearGradient></defs>
    <rect x={80} y={120} width={600} height={440} fill="url(#wall)"/>
    {Array.from({length: 8}).map((_, i) => <path key={i} d={`M${80 + i * 75} 120 h75 l-10 70 h-55 Z`} fill={i % 2 ? "#E8B64C" : "#F3EAD3"}/>)}
    <rect x={150} y={240} width={460} height={230} rx={8} fill="url(#win)" opacity={0.9}/>
    <rect x={130} y={470} width={500} height={30} fill="#3A2A18"/>
  </svg>
  {/* Mr. Market: a silhouette whose sign swings between two moods */}
  <div style={{position: "absolute", left: 1360, top: 520, width: 120, height: 360}}>
    <div style={{position: "absolute", left: 30, top: 0, width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(160deg, #1A2536, #070B12)", boxShadow: `0 0 26px ${SLATE}55, inset 2px 2px 0 ${SLATE2}66`}}/>
    <div style={{position: "absolute", left: 10, top: 66, width: 100, height: 200, borderRadius: "40px 40px 10px 10px", background: "linear-gradient(160deg, #1A2536, #070B12)", boxShadow: `0 0 26px ${SLATE}55, inset 2px 2px 0 ${SLATE2}66`}}/>
  </div>
  <Tag x={1480} y={300 + sw * 30} t={sw > 0 ? "Silly high price" : "Silly low price"} s="MR. MARKET'S MOOD, TODAY" c={sw > 0 ? GOLD2 : SLATE2}/>
  <Tag x={300} y={420} t="The shop" s="WHAT YOU ACTUALLY OWN" o={k(f, 12, 26)}/>
  <Vignette/><Kicker t="IDEA 1 · BUY THE SHOP, NOT THE PRICE"/><Cap t={cap ?? "The price is his mood. The shop is what you own."}/>
</>); };

// SF3 See's: a tiny candy shop pipes gold to a row of new businesses
export const SF3: React.FC<{f: number; cap?: string}> = ({f, cap}) => { const lit = (i: number) => k(f, 10 + i * 6, 22 + i * 6); return (<>
  <Stage f={f}/>
  <svg width={420} height={360} viewBox="0 0 420 360" style={{position: "absolute", left: 140, top: 520}}>
    <rect x={40} y={110} width={340} height={250} fill="#F3EAD3"/>
    {Array.from({length: 6}).map((_, i) => <path key={i} d={`M${40 + i * 57} 110 h57 l-8 60 h-41 Z`} fill={i % 2 ? "#D9578A" : "#FFF4F8"}/>)}
    <rect x={90} y={200} width={240} height={110} rx={8} fill="#FFD58A"/><rect x={20} y={350} width={380} height={10} fill="#3A2A18"/>
  </svg>
  <div style={{position: "absolute", left: 560, top: 700, width: 1160, height: 26, borderRadius: 13, background: "linear-gradient(180deg, #3A4A62, #1C2638)", boxShadow: "inset 0 2px 0 rgba(255,255,255,0.2)"}}/>
  {Array.from({length: 7}).map((_, i) => { const p = ((f * 9 + i * 170) % 1160); return <Coin key={i} x={560 + p} y={713} r={13}/>; })}
  {Array.from({length: 5}).map((_, i) => <div key={i} style={{position: "absolute", left: 820 + i * 190, top: 760 - (i % 2) * 60 - 160, width: 150, height: 120 + (i % 2) * 60 + 160 - 40,
    borderRadius: "8px 8px 0 0", background: `linear-gradient(180deg, rgba(232,182,76,${0.25 + 0.6 * lit(i)}), rgba(60,40,10,0.6))`, boxShadow: `0 0 ${40 * lit(i)}px ${GOLD}66`}}/>)}
  <Tag x={140} y={380} t="$25 million" s="BOUGHT IN 1972" o={k(f, 4, 16)}/>
  <Tag x={820} y={330} t="$1.35 billion" s="PRE-TAX PROFIT BY 2007 · NEARLY ALL SENT UP" c={GOLD2} o={k(f, 18, 30)} big/>
  <Tag x={1400} y={420} t="$32 million" s="EXTRA CAPITAL IT NEEDED" c={SLATE2} o={k(f, 26, 38)}/>
  <Vignette/><Kicker t="IDEA 2 · THE MOAT · SEE'S CANDIES"/><Cap t={cap ?? "High returns on little money."}/>
</>); };

// SF4 the real filing: Pidilite consolidated P&L, highlight bands BEHIND the exact lines
export const SF4: React.FC<{f: number; cap?: string}> = ({f, cap}) => { const W = 1035, sc = 1.0, band = (y: number, d: number) => (
  <div style={{position: "absolute", left: 0, top: y - 13, width: W, height: 26, background: `rgba(255,214,90,${0.55 * k(f, d, d + 10)})`, mixBlendMode: "multiply"}}/>); return (<>
  <Stage f={f} glow="rgba(243,234,211,0.10)"/>
  <div style={{position: "absolute", left: 120, top: 210, width: W * sc, height: 520 * sc, transform: `rotate(-1.2deg) scale(${0.98 + 0.02 * k(f, 0, 30)})`, background: "#fff",
    boxShadow: "0 40px 90px rgba(0,0,0,0.6)", borderRadius: 6, overflow: "hidden"}}>
    <Img src={staticFile("bt01/pid_pl.png")} style={{position: "absolute", left: 0, top: 0, width: W}}/>
    {band(78, 4)}{band(286, 12)}{band(446, 20)}
  </div>
  <Tag x={1240} y={240} t="₹3,388 cr" s="PROFIT BEFORE INTEREST & TAX" c={GOLD2} o={k(f, 14, 26)}/>
  <Tag x={1240} y={400} t="÷ ₹11,285 cr" s="AVERAGE CAPITAL EMPLOYED" c={SLATE2} o={k(f, 22, 34)}/>
  <Tag x={1240} y={560} t="≈ 30%" s="RETURN ON CAPITAL · OUR ARITHMETIC" c={GOLD2} o={k(f, 30, 42)} big/>
  <div style={{position: "absolute", left: 120, top: 760, fontFamily: F.sans, fontWeight: 600, fontSize: 22, letterSpacing: "0.1em", color: "rgba(243,234,211,0.55)"}}>
    PIDILITE · CONSOLIDATED STATEMENT OF PROFIT AND LOSS · FY 2025-26 · ANNUAL REPORT</div>
  <Vignette/><Kicker t="INDIA TEST · PIDILITE (FEVICOL)"/><Cap t={cap ?? "About thirty rupees of profit for every hundred of capital."}/>
</>); };

// SF5 Asian Paints: three full years, then ONE QUARTER drawn differently; a rival castle across the water
export const SF5: React.FC<{f: number; cap?: string}> = ({f, cap}) => { const u = k(f, 0, 30), H = 21; const bars: [string, number, boolean][] = [["FY24", 21.4, false], ["FY25", 17.8, false], ["FY26", 18.9, false], ["Jul–Sep 2026", 15.6, true]]; return (<>
  <Stage f={f} glow="rgba(142,107,216,0.12)"/>
  <Castle x={1180} y={260} s={0.62} f={f}/><Castle x={1480} y={330} s={0.42} c={RIVAL} moat={false} f={f}/>
  <div style={{position: "absolute", left: 1500, top: 520, width: 160, height: 4, background: `linear-gradient(90deg, ${RIVAL}, transparent)`, opacity: 0.0}}/>
  {bars.map(([lab, v, q], i) => { const x = 170 + i * 220 + (q ? 70 : 0); return (<React.Fragment key={lab}>
    <Beam x={x} w={140} h={v * H * u} c1={q ? SLATE : GOLD} c2={q ? SLATE2 : GOLD2} dashed={q}/>
    <div style={{position: "absolute", left: x - 30, width: 200, top: 880 - v * H * u - 66, textAlign: "center", fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: q ? SLATE2 : GOLD2}}>{v.toFixed(1)}%</div>
    <div style={{position: "absolute", left: x - 70, width: 280, top: 896, textAlign: "center", fontFamily: F.sans, fontWeight: 800, fontSize: 21, letterSpacing: "0.04em", color: q ? SLATE2 : CREAM}}>{q ? "1 QUARTER · JUL–SEP 26" : `${lab} · YEAR`}</div>
  </React.Fragment>); })}
  <Tag x={1180} y={140} t="Birla Opus" s="LAUNCHED FEB 2024 · ~₹10,000 CR" c="#C9B6F2" o={k(f, 16, 30)}/>
  <Tag x={170} y={150} t="Operating margin" s="ASIAN PAINTS · CONSOLIDATED · PBDIT ÷ NET SALES" o={k(f, 6, 18)}/>
  <Vignette/><Kicker t="IDEA 3 · CAN A MOAT VANISH? · ASIAN PAINTS"/><Cap t={cap ?? "Under attack. Not yet breached."}/>
</>); };

// SF6 ending: the mill's cash flows across to the first castle (National Indemnity, 1967)
export const SF6: React.FC<{f: number; cap?: string}> = ({f, cap}) => { const u = k(f, 6, 40); return (<>
  <Stage f={f}/>
  <Mill x={140} y={500} s={0.9} lit={0.15 * (1 - u)}/>
  <Castle x={1160} y={360} s={0.9} f={f}/>
  {Array.from({length: 6}).map((_, i) => { const p = Math.min(1, Math.max(0, u * 1.4 - i * 0.08)); const x = 560 + p * 720, y = 640 - Math.sin(p * Math.PI) * 180;
    return p > 0 && p < 1 ? <Coin key={i} x={x} y={y}/> : null; })}
  <Tag x={140} y={360} t="1965–1985" s="THE TEXTILE MILL · CLOSED" c={SLATE2} o={k(f, 0, 12)}/>
  <Tag x={1220} y={200} t="$8.6 million" s="1967 · NATIONAL INDEMNITY" c={GOLD2} o={k(f, 18, 32)} big/>
  <Vignette/><Kicker t="THE CALLBACK"/><Cap t={cap ?? "Not in the mill, but in what he bought with its cash."}/>
</>); };

const SCENES = [SF1, SF2, SF3, SF4, SF5, SF6];
export const BT01Style: React.FC = () => {
  useVoxFonts();
  const f = useCurrentFrame(), i = Math.min(5, Math.floor(f / BT_SCENE)), S = SCENES[i];
  return <AbsoluteFill style={{background: BG, overflow: "hidden"}}><S f={f - i * BT_SCENE}/></AbsoluteFill>;
};
