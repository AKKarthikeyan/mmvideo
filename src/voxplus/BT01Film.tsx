// BT01 Buffett tribute long film, full build (2 Dec 2026). 1920x1080, 24 fps. Look approved by AK 2 Dec (style frames v1).
// Voice: public/hand/bt01/beats.json from scripts/hand_bt01.py (male, script v2). One scene per beat; scenes reuse BT01Style parts.
// No text inside the art: every number sits on a frosted tag, a caption or a kicker.
import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate} from "remotion";
import {useVoxFonts} from "./fonts";
import {F} from "./tokens";
import beats from "../../public/hand/bt01/beats.json";
import {GOLD, GOLD2, SLATE, SLATE2, CREAM, RIVAL, BRICK, k, Tag, Stage, Vignette, Beam, Mill, Castle, Coin, Cap, Kicker, SF1, SF2, SF3, SF4, SF5, SF6} from "./BT01Style";

type Bt = {key: string; text: string; sec: number};
const FPS = 24, PAD = 0.55, RATE = 1.0;
const BS = beats as Bt[];
const LEN = BS.map((b) => Math.ceil((b.sec / RATE + PAD) * FPS));
const START = LEN.map((_, i) => LEN.slice(0, i).reduce((a, b) => a + b, 0) + 12);
export const BT01_FRAMES = LEN.reduce((a, b) => a + b, 0) + 12 + 48;
type SP = {f: number; d: number};
const fr = (f: number, d: number, a: number, b: number) => k(f, a * d, b * d); // reveal by fraction of the beat

// ---------- shared small pieces ----------
const Hook: React.FC<SP & {cap: string; mill?: number}> = ({f, d, cap, mill = 0.25}) => { const u = fr(f, d, 0.08, 0.7); return (<>
  <Stage f={f}/><Mill x={120} y={560} s={0.95} lit={mill}/>
  <Beam x={820} w={150} h={6 + 4 * u} c1={SLATE} c2={SLATE2}/><Beam x={1080} w={200} h={30 + 760 * u} c1={GOLD} c2={GOLD2}/>
  <Tag x={740} y={790} t="$4.6 million" s="THE US MARKET · 1965→2025" c={SLATE2} o={fr(f, d, 0.35, 0.5)}/>
  <Tag x={1310} y={150} t="$610 million" s="$10,000 IN BERKSHIRE · 1965→2025" c={GOLD2} o={fr(f, d, 0.5, 0.65)} big/>
  <Vignette/><Kicker t="WARREN BUFFETT · 1930–2026"/><Cap t={cap}/>
</>); };
const Letters: React.FC<SP> = ({f, d}) => { const yr = Math.round(interpolate(f, [0.1 * d, 0.6 * d], [1977, 2024], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})); return (<>
  <Stage f={f} glow="rgba(243,234,211,0.12)"/>
  {Array.from({length: 9}).map((_, i) => { const lift = i === 8 ? Math.abs(Math.sin(f / 5)) * 30 : 0; return <div key={i} style={{position: "absolute", left: 700 + i * 6, top: 780 - i * 26 - lift, width: 520, height: 90,
    borderRadius: 6, background: `linear-gradient(180deg, ${CREAM}, #C9BC98)`, boxShadow: "0 12px 26px rgba(0,0,0,0.55)", transform: `rotate(${(i % 3 - 1) * 1.4}deg)`}}/>; })}
  <Tag x={1300} y={420} t={`${yr}`} s="A LETTER EVERY YEAR · ONLINE FROM 1977" c={GOLD2} big/>
  <Tag x={250} y={360} t="Feb 2025" s="THE LAST LETTER HE SIGNED" o={fr(f, d, 0.45, 0.6)}/>
  <Vignette/><Kicker t="HIS LETTERS"/><Cap t="Free on Berkshire's website."/>
</>); };
const Icon: React.FC<{kind: number; x: number; o: number}> = ({kind, x, o}) => (
  <svg width={260} height={260} viewBox="0 0 260 260" style={{position: "absolute", left: x, top: 380, opacity: o, transform: `translateY(${(1 - o) * 30}px)`}}>
    <rect x={10} y={10} width={240} height={240} rx={28} fill="rgba(20,30,46,0.85)" stroke="rgba(243,234,211,0.2)"/>
    {kind === 0 ? <><rect x={60} y={110} width={140} height={100} fill={SLATE2}/>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${60 + i * 35} 110 h35 l-6 30 h-23 Z`} fill={i % 2 ? GOLD : CREAM}/>)}<rect x={90} y={150} width={80} height={45} fill={GOLD2}/></> : null}
    {kind === 1 || kind === 2 ? <><ellipse cx={130} cy={200} rx={100} ry={26} fill={kind === 1 ? "#3D79C2" : "#2A3340"}/><rect x={80} y={100} width={100} height={100} fill={kind === 1 ? GOLD : "#6E6A60"}/>
      <rect x={66} y={80} width={34} height={120} fill={kind === 1 ? GOLD2 : "#8A857A"}/><rect x={160} y={80} width={34} height={120} fill={kind === 1 ? GOLD2 : "#8A857A"}/>
      {kind === 2 ? <path d="M130 100 l-14 40 l18 10 l-12 50" stroke="#05080d" strokeWidth={6} fill="none"/> : null}</> : null}
    {kind === 3 ? <><path d="M80 50 h100 l-40 80 l40 80 h-100 l40 -80 Z" fill="none" stroke={CREAM} strokeWidth={8}/><path d="M100 70 h60 l-30 50 Z" fill={GOLD}/><path d="M95 200 h70 l-35 -40 Z" fill={GOLD2}/></> : null}
  </svg>
);
const Four: React.FC<SP> = ({f, d}) => { const L = ["Mr. Market", "The moat", "Moats vanish", "Wait"]; return (<>
  <Stage f={f}/>
  {L.map((t, i) => { const o = fr(f, d, 0.3 + i * 0.1, 0.4 + i * 0.1); return <React.Fragment key={t}><Icon kind={i} x={250 + i * 370} o={o}/>
    <Tag x={262 + i * 370} y={680} t={t} s={`IDEA ${i + 1}`} o={o}/></React.Fragment>; })}
  <Vignette/><Kicker t="FOUR IDEAS · TESTED ON INDIAN FILINGS"/><Cap t="Four ideas. Each tested on an Indian company."/>
</>); };
const SeesShop: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <svg width={420 * s} height={360 * s} viewBox="0 0 420 360" style={{position: "absolute", left: x, top: y}}>
    <rect x={40} y={110} width={340} height={250} fill="#F3EAD3"/>
    {Array.from({length: 6}).map((_, i) => <path key={i} d={`M${40 + i * 57} 110 h57 l-8 60 h-41 Z`} fill={i % 2 ? "#D9578A" : "#FFF4F8"}/>)}
    <rect x={90} y={200} width={240} height={110} rx={8} fill="#FFD58A"/><rect x={20} y={350} width={380} height={10} fill="#3A2A18"/>
  </svg>
);
const Sees1: React.FC<SP> = ({f, d}) => (<>
  <Stage f={f}/><SeesShop x={700} y={440} s={1.25}/>
  <Tag x={180} y={260} t="$25 million" s="PAID IN 1972" c={GOLD2} o={fr(f, d, 0.25, 0.38)} big/>
  <Tag x={1360} y={300} t="< $5 million" s="PRE-TAX PROFIT A YEAR" o={fr(f, d, 0.5, 0.62)}/>
  <Tag x={1360} y={460} t="$8 million" s="CAPITAL NEEDED TO RUN IT" c={SLATE2} o={fr(f, d, 0.72, 0.84)}/>
  <Vignette/><Kicker t="IDEA 2 · THE MOAT · SEE'S CANDIES"/><Cap t="A box of chocolates."/>
</>);
const Sees2: React.FC<SP> = ({f, d}) => { const a = fr(f, d, 0.15, 0.35), b = fr(f, d, 0.4, 0.65); return (<>
  <Stage f={f} glow="rgba(217,87,138,0.12)"/>
  <Beam x={640} w={200} h={16 * 18 * a} c1="#D9578A" c2="#FFC2D9"/><Beam x={1080} w={200} h={31 * 18 * b} c1="#D9578A" c2="#FFC2D9"/>
  <Tag x={590} y={560} t="16 million lb" s="1972" o={a}/><Tag x={1030} y={290} t="31 million lb" s="2007" o={b}/>
  <Tag x={1400} y={560} t="≈ 2% a year" s="POUNDS SOLD · SLOW GROWTH" c={SLATE2} o={fr(f, d, 0.75, 0.88)}/>
  <Vignette/><Kicker t="SEE'S CANDIES · POUNDS OF CHOCOLATE SOLD"/><Cap t="The candy business barely grows."/>
</>); };
const MoatQ: React.FC<SP & {cap: string; three?: boolean}> = ({f, d, cap, three}) => (<>
  <Stage f={f}/><Castle x={640} y={330} s={1.05} f={f}/>
  {three ? <>
    <Tag x={180} y={260} t="High returns" o={fr(f, d, 0.2, 0.3)} c={GOLD2}/>
    <Tag x={180} y={420} t="On little money" o={fr(f, d, 0.3, 0.4)}/>
    <Tag x={1380} y={340} t="Protected from rivals" o={fr(f, d, 0.4, 0.5)} c={SLATE2}/></> :
    <Tag x={360} y={150} t="“an enduring moat that protects excellent returns”" s="BUFFETT · 2007 LETTER" c={GOLD2} o={fr(f, d, 0.3, 0.45)}/>}
  <Vignette/><Kicker t="IDEA 2 · THE MOAT"/><Cap t={cap}/>
</>);
const Bottle: React.FC<{x: number; y: number}> = ({x, y}) => (
  <svg width={300} height={460} viewBox="0 0 300 460" style={{position: "absolute", left: x, top: y}}>
    <defs><linearGradient id="btl" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#C9C2B0"/><stop offset="40%" stopColor="#FFFFFF"/><stop offset="100%" stopColor="#A89F8A"/></linearGradient></defs>
    <rect x={120} y={10} width={60} height={60} rx={10} fill="#E8762C"/><path d="M110 70 h80 l20 50 h-120 Z" fill="#E8762C"/>
    <rect x={60} y={120} width={180} height={320} rx={30} fill="url(#btl)"/><rect x={60} y={230} width={180} height={110} fill="#2B5DA8" opacity={0.85}/>
  </svg>
);
const Pid1: React.FC<SP> = ({f, d}) => (<>
  <Stage f={f} glow="rgba(232,118,44,0.12)"/><Bottle x={260} y={380}/>
  <Tag x={680} y={260} t="Since 1959" s="FEVICOL · BRAND PAGE" o={fr(f, d, 0.15, 0.28)}/>
  <Tag x={680} y={430} t="Largest player in consumer adhesives" s="CRISIL RATING RATIONALE · 2 SEP 2025" c={GOLD2} o={fr(f, d, 0.35, 0.48)}/>
  <Tag x={680} y={600} t="“synonymous with the product”" s="CRISIL, ON FEVICOL" c={GOLD2} o={fr(f, d, 0.55, 0.68)} big/>
  <Vignette/><Kicker t="INDIA TEST · PIDILITE (FEVICOL)"/><Cap t={f > 0.8 * d ? "People don't ask for glue. They ask for Fevicol." : "Which company looks like See's?"}/>
</>);
const Pass: React.FC<SP> = ({f, d}) => (<>
  <Stage f={f}/><Castle x={700} y={330} s={0.95} f={f}/>
  <Tag x={200} y={260} t="Test 1: passed" s="PIDILITE · ON THE FILINGS" c={GOLD2} o={fr(f, d, 0.2, 0.35)} big/>
  <Tag x={1340} y={420} t="High returns" o={fr(f, d, 0.4, 0.5)}/><Tag x={1340} y={560} t="A name people ask for" o={fr(f, d, 0.55, 0.65)} c={SLATE2}/>
  <Vignette/><Kicker t="INDIA TEST · PIDILITE"/><Cap t="High returns, protected by a name."/>
</>);
const Shoe: React.FC<{x: number; y: number; dim: number}> = ({x, y, dim}) => (
  <svg width={620} height={320} viewBox="0 0 620 320" style={{position: "absolute", left: x, top: y, filter: `saturate(${1 - dim}) brightness(${1 - 0.5 * dim})`}}>
    <defs><linearGradient id="lea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#B0703C"/><stop offset="100%" stopColor="#4A2A14"/></linearGradient></defs>
    <path d="M40 220 C40 120 120 90 200 110 L330 150 C420 175 520 180 580 230 L590 270 H40 Z" fill="url(#lea)"/>
    <rect x={30} y={268} width={570} height={28} rx={10} fill="#1E140C"/>
    {[0, 1, 2, 3].map((i) => <line key={i} x1={230 + i * 30} y1={125 + i * 9} x2={260 + i * 30} y2={115 + i * 9} stroke={CREAM} strokeWidth={5}/>)}
  </svg>
);
const Dex1: React.FC<SP> = ({f, d}) => (<>
  <Stage f={f} glow="rgba(176,112,60,0.12)"/><Shoe x={640} y={520} dim={0}/>
  <Tag x={200} y={240} t="$433 million" s="DEXTER SHOE · 1993" c={GOLD2} o={fr(f, d, 0.35, 0.5)} big/>
  <Tag x={1240} y={300} t="Paid in Berkshire shares" o={fr(f, d, 0.7, 0.82)} c={SLATE2}/>
  <Vignette/><Kicker t="IDEA 3 · MOATS CAN VANISH"/><Cap t="His worst deal."/>
</>);
const Dex2: React.FC<SP> = ({f, d}) => { const u = fr(f, d, 0.35, 0.8); return (<>
  <Stage f={f}/>
  <div style={{opacity: 1 - u}}><Castle x={640} y={330} s={1.05} f={f}/></div>
  <div style={{opacity: u, filter: "grayscale(1) brightness(0.6)"}}><Castle x={640} y={330} s={1.05} moat={false} f={f}/></div>
  <Tag x={250} y={200} t="“vanished within a few years”" s="BUFFETT ON DEXTER'S ADVANTAGE · 2007 LETTER" c={SLATE2} o={fr(f, d, 0.45, 0.6)}/>
  <Vignette/><Kicker t="IDEA 3 · MOATS CAN VANISH"/><Cap t="The moat dried up."/>
</>); };
const Dex3: React.FC<SP> = ({f, d}) => { const a = fr(f, d, 0.2, 0.35), b = fr(f, d, 0.35, 0.6); return (<>
  <Stage f={f} glow="rgba(107,58,42,0.18)"/>
  <Beam x={640} w={200} h={400 / 3500 * 700 * a} c1={SLATE} c2={SLATE2}/><Beam x={1080} w={200} h={700 * b} c1={BRICK} c2="#D98A6A"/>
  <Tag x={560} y={660} t="$400 million" s="WHAT IT SEEMED TO COST" c={SLATE2} o={a}/>
  <Tag x={1320} y={200} t="$3.5 billion" s="THE REAL COST TO SHAREHOLDERS" c="#F2B8A0" o={b} big/>
  <Vignette/><Kicker t="DEXTER · BUFFETT'S OWN ARITHMETIC · 2007 LETTER"/><Cap t="“The worst deal that I've made.”"/>
</>); };
const Hourglass: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => { const p = (f % 240) / 240; return (
  <svg width={260 * s} height={420 * s} viewBox="0 0 260 420" style={{position: "absolute", left: x, top: y}}>
    <rect x={20} y={10} width={220} height={20} rx={6} fill={GOLD}/><rect x={20} y={390} width={220} height={20} rx={6} fill={GOLD}/>
    <path d="M50 30 h160 l-70 180 l70 180 h-160 l70 -180 Z" fill="rgba(201,216,238,0.12)" stroke={SLATE2} strokeWidth={4}/>
    <path d={`M${70 + 50 * p} ${60 + 120 * p} h${120 - 100 * p} l-${60 - 50 * p} ${140 - 120 * p} Z`} fill={GOLD2}/>
    <path d={`M${130 - 70 * p} ${390 - 110 * p} h${140 * p} l0 0 L${130 + 70 * p} 390 h-${140 * p} Z`} fill={GOLD}/>
    <line x1={130} y1={210} x2={130} y2={390} stroke={GOLD2} strokeWidth={3} opacity={0.8}/>
  </svg>); };
const TenYears: React.FC<SP> = ({f, d}) => (<>
  <Stage f={f}/><Castle x={520} y={330} s={1.05} f={f}/><Hourglass x={1300} y={400} s={1} f={f}/>
  <Tag x={1240} y={220} t="10 years from now?" c={GOLD2} o={fr(f, d, 0.4, 0.55)}/>
  <Vignette/><Kicker t="THE REAL QUESTION"/><Cap t="Will the moat still be there in ten years?"/>
</>);
const Rival: React.FC<SP> = ({f, d}) => { const r = fr(f, d, 0.2, 0.55); return (<>
  <Stage f={f} glow="rgba(142,107,216,0.14)"/>
  <Castle x={300} y={330} s={0.95} f={f}/>
  <div style={{position: "absolute", left: 0, top: (1 - r) * 300, opacity: r}}><Castle x={1120} y={390} s={0.7} c={RIVAL} moat={false} f={f}/></div>
  <Tag x={300} y={200} t="Asian Paints" s="THE INCUMBENT" o={fr(f, d, 0.05, 0.15)}/>
  <Tag x={1180} y={170} t="Birla Opus" s="GRASIM · LAUNCHED 22 FEB 2024" c="#C9B6F2" o={fr(f, d, 0.25, 0.38)}/>
  <Tag x={1180} y={300} t="~₹10,000 cr upfront" s="GRASIM FILING · 22 FEB 2024" c="#C9B6F2" o={fr(f, d, 0.42, 0.52)}/>
  <Tag x={1500} y={780} t="No. 3 brand" s="BY FY26 · GRASIM SAYS" c="#C9B6F2" o={fr(f, d, 0.75, 0.86)}/>
  <Vignette/><Kicker t="INDIA TEST · ASIAN PAINTS"/><Cap t="A rival with deep pockets."/>
</>); };
// margin bars revealed one at a time, the quarter drawn dashed and labelled as a quarter
const APBars: React.FC<SP> = ({f, d}) => { const H = 21, at = [0.18, 0.38, 0.56, 0.76]; const bars: [string, number, boolean][] = [["FY24", 21.4, false], ["FY25", 17.8, false], ["FY26", 18.9, false], ["Q", 15.6, true]]; return (<>
  <Stage f={f} glow="rgba(142,107,216,0.10)"/>
  {bars.map(([lab, v, q], i) => { const u = fr(f, d, at[i], at[i] + 0.1), x = 330 + i * 300 + (q ? 80 : 0); return (<React.Fragment key={lab}>
    <Beam x={x} w={160} h={v * H * u} c1={q ? SLATE : GOLD} c2={q ? SLATE2 : GOLD2} dashed={q}/>
    <div style={{position: "absolute", left: x - 30, width: 220, top: 880 - v * H * u - 66, textAlign: "center", fontFamily: F.sans, fontWeight: 900, fontSize: 46, color: q ? SLATE2 : GOLD2, opacity: u}}>{v.toFixed(1)}%</div>
    <div style={{position: "absolute", left: x - 70, width: 300, top: 896, textAlign: "center", fontFamily: F.sans, fontWeight: 800, fontSize: 22, letterSpacing: "0.04em", color: q ? SLATE2 : CREAM, opacity: u}}>{q ? "1 QUARTER · JUL–SEP 26" : `${lab} · FULL YEAR`}</div>
  </React.Fragment>); })}
  <Tag x={330} y={110} t="Operating margin" s="ASIAN PAINTS · CONSOLIDATED · PBDIT ÷ NET SALES" o={fr(f, d, 0.02, 0.12)}/>
  <Vignette/><Kicker t="ASIAN PAINTS' OWN FILINGS"/><Cap t={f < 0.7 * d ? "Three full years…" : "…then one quarter."}/>
</>); };
const APAdmit: React.FC<SP> = ({f, d}) => (<>
  <Stage f={f} glow="rgba(142,107,216,0.12)"/>
  <Castle x={1060} y={380} s={0.7} f={f}/><Castle x={1500} y={450} s={0.45} c={RIVAL} moat={false} f={f}/>
  <Tag x={160} y={220} t="“In an extremely competitive market, trust remains our strongest differentiator.”" s="CHAIRMAN · ASIAN PAINTS 80TH AGM · 9 JUL 2026" c={CREAM} o={fr(f, d, 0.1, 0.22)}/>
  <Tag x={160} y={460} t="Sales +16.9%" s="CONSOLIDATED · JUL–SEP 2026 QUARTER" c={GOLD2} o={fr(f, d, 0.45, 0.55)}/>
  <Tag x={160} y={620} t="Margin 15.6%" s="NOT BACK YET · SAME QUARTER" c={SLATE2} o={fr(f, d, 0.62, 0.72)}/>
  <Vignette/><Kicker t="ASIAN PAINTS · ON THE FILINGS"/><Cap t="Under attack. Not yet breached."/>
</>);
const Circle: React.FC<SP> = ({f, d}) => { const u = fr(f, d, 0.1, 0.4); return (<>
  <Stage f={f}/>
  <div style={{position: "absolute", left: 960 - 300, top: 520 - 300, width: 600, height: 600, borderRadius: "50%", border: `6px solid ${GOLD}`, boxShadow: `0 0 60px ${GOLD}88, inset 0 0 80px ${GOLD}33`, opacity: u, transform: `scale(${0.8 + 0.2 * u})`}}/>
  <SeesShop x={700} y={420} s={0.6}/><Castle x={990} y={470} s={0.32} f={f}/>
  {[[180, 300], [1550, 260], [260, 760], [1600, 720]].map(([x, y], i) => <div key={i} style={{position: "absolute", left: x, top: y, width: 110, height: 110, borderRadius: 18, background: "rgba(127,156,196,0.12)", border: "2px dashed rgba(201,216,238,0.3)"}}/>)}
  <Tag x={140} y={120} t="“Knowing its boundaries, however, is vital.”" s="BUFFETT · 1996 LETTER · CIRCLE OF COMPETENCE" c={GOLD2} o={fr(f, d, 0.55, 0.68)}/>
  <Vignette/><Kicker t="IDEA 4 · KNOW YOUR CIRCLE, THEN WAIT"/><Cap t="Stay inside what you understand."/>
</>); };
const TimeQ: React.FC<SP> = ({f, d}) => (<>
  <Stage f={f}/><Hourglass x={830} y={360} s={1.1} f={f}/>
  <Tag x={200} y={150} t="“Time is the friend of the wonderful business, the enemy of the mediocre.”" s="BUFFETT · 1989 LETTER" c={GOLD2} o={fr(f, d, 0.3, 0.42)}/>
  <Vignette/><Kicker t="IDEA 4 · WAIT"/><Cap t="One line."/>
</>);
const Float: React.FC<SP> = ({f, d}) => (<>
  <Stage f={f} glow="rgba(61,121,194,0.14)"/>
  <div style={{position: "absolute", left: 660, top: 640, width: 600, height: 220, borderRadius: "0 0 40px 40px", border: `4px solid ${SLATE2}`, borderTop: "none", background: "linear-gradient(180deg, transparent 30%, rgba(61,121,194,0.35))"}}/>
  <div style={{position: "absolute", left: 664, top: 860 - 140 * fr(f, d, 0.1, 0.6), width: 592, height: 140 * fr(f, d, 0.1, 0.6), background: `linear-gradient(180deg, ${GOLD}88, ${GOLD}33)`, borderRadius: "0 0 36px 36px"}}/>
  {Array.from({length: 5}).map((_, i) => { const p = ((f * 6 + i * 70) % 330); return <Coin key={i} x={760 + i * 100} y={300 + p} r={14}/>; })}
  <Tag x={140} y={260} t="Premiums in now" s="CLAIMS PAID LATER" c={SLATE2} o={fr(f, d, 0.15, 0.28)}/>
  <Tag x={1300} y={240} t="“money we hold but don't own”" s="BUFFETT ON FLOAT · 1995 LETTER" c={GOLD2} o={fr(f, d, 0.5, 0.62)}/>
  <Vignette/><Kicker t="THE CASE AGAINST · FLOAT"/><Cap t={f > 0.82 * d ? "And terms no small investor gets." : "Tools most investors never get."}/>
</>);
const Level: React.FC<SP & {cap: string}> = ({f, d, cap}) => { const u = fr(f, d, 0.15, 0.7); return (<>
  <Stage f={f}/>
  <Beam x={700} w={200} h={11.3 * 50 * u} c1={GOLD} c2={GOLD2}/><Beam x={1020} w={200} h={11.0 * 50 * u} c1={SLATE} c2={SLATE2}/>
  <Tag x={330} y={300} t="11.3% a year" s="BERKSHIRE SHARE PRICE" c={GOLD2} o={fr(f, d, 0.3, 0.42)}/>
  <Tag x={1280} y={330} t="11.0% a year" s="S&P 500 WITH DIVIDENDS" c={SLATE2} o={fr(f, d, 0.45, 0.57)}/>
  <Vignette/><Kicker t="2006–2025 · OUR ARITHMETIC FROM THE 2025 LETTER"/><Cap t={cap}/>
</>); };
const MillEnd: React.FC<SP> = ({f, d}) => { const off = fr(f, d, 0.6, 0.9); return (<>
  <Stage f={f} glow="rgba(107,58,42,0.16)"/><Mill x={560} y={380} s={1.5} lit={0.7 * (1 - off)}/>
  <Tag x={200} y={220} t="1965" s="BUFFETT TAKES CONTROL" o={fr(f, d, 0.2, 0.32)}/>
  <Tag x={1380} y={220} t="1985" s="THE MILL CLOSES" c={SLATE2} o={fr(f, d, 0.62, 0.74)}/>
  <Vignette/><Kicker t="THE CALLBACK · THE TERRIBLE BUSINESS"/><Cap t="Nearly twenty years of trying."/>
</>); };
const MoatV: React.FC<SP> = ({f, d}) => (<>
  <Stage f={f}/>
  <Castle x={120} y={380} s={0.9} f={f}/>
  <Castle x={1000} y={420} s={0.65} f={f}/><Castle x={1450} y={470} s={0.42} c={RIVAL} moat={false} f={f}/>
  <Tag x={160} y={200} t="Pidilite: wide, holding" s="ROOT · PEOPLE ASK FOR FEVICOL · LITTLE CAPITAL" c={GOLD2} o={fr(f, d, 0.08, 0.2)}/>
  <Tag x={1000} y={200} t="Asian Paints: under attack" s="ROOT · A ₹10,000 CR RIVAL, NO. 3 IN UNDER 2 YEARS" c="#C9B6F2" o={fr(f, d, 0.5, 0.62)}/>
  <Tag x={1000} y={330} t="Still India's largest" s="CRISIL · 10 SEP 2026" o={fr(f, d, 0.58, 0.68)}/>
  <Vignette/><Kicker t="MOAT VERDICT · ON THE FILINGS"/><Cap t="Moat verdict."/>
</>);
const MarginV: React.FC<SP> = ({f, d}) => { const H = 20; const bars: [string, number, string, boolean][] = [["PIDILITE · FY25", 21.5, "PBT ÷ REVENUE", false], ["PIDILITE · FY26", 22.7, "PBT ÷ REVENUE", false], ["ASIAN PAINTS · FY24", 21.4, "PBDIT ÷ SALES", false], ["ASIAN PAINTS · 1 QTR", 15.6, "JUL–SEP 26", true]]; return (<>
  <Stage f={f}/>
  {bars.map(([lab, v, sub, q], i) => { const u = fr(f, d, i < 2 ? 0.1 + i * 0.12 : 0.4 + (i - 2) * 0.12, (i < 2 ? 0.2 + i * 0.12 : 0.5 + (i - 2) * 0.12)), x = 260 + i * 360 + (i > 1 ? 60 : 0); const ap = i > 1; return (<React.Fragment key={lab}>
    <Beam x={x} w={160} h={v * H * u} c1={q ? SLATE : ap ? "#B39A5C" : GOLD} c2={q ? SLATE2 : GOLD2} dashed={q}/>
    <div style={{position: "absolute", left: x - 30, width: 220, top: 880 - v * H * u - 66, textAlign: "center", fontFamily: F.sans, fontWeight: 900, fontSize: 44, color: q ? SLATE2 : GOLD2, opacity: u}}>{v.toFixed(1)}%</div>
    <div style={{position: "absolute", left: x - 80, width: 320, top: 896, textAlign: "center", fontFamily: F.sans, fontWeight: 800, fontSize: 20, color: q ? SLATE2 : CREAM, opacity: u}}>{lab}<div style={{fontWeight: 600, opacity: 0.6}}>{sub}</div></div>
  </React.Fragment>); })}
  <Tag x={260} y={110} t="Pidilite: steady to rising" s="CONSOLIDATED · OUR ARITHMETIC" c={GOLD2} o={fr(f, d, 0.12, 0.22)}/>
  <Tag x={1100} y={110} t="Asian Paints: narrower" s="CONSOLIDATED · YEAR vs QUARTER" c={SLATE2} o={fr(f, d, 0.42, 0.52)}/>
  <Tag x={1100} y={210} t="How much is competition? Not stated." c={CREAM} o={fr(f, d, 0.75, 0.85)}/>
  <Vignette/><Kicker t="MARGIN VERDICT"/>
</>); };
const KUM: React.FC<SP> = ({f, d}) => { const C: [string, string, string, number][] = [["Known", "HIS RECORD AND METHOD, IN HIS OWN LETTERS", GOLD2, 0.02], ["Unknown", "BERKSHIRE WITHOUT HIM · ASIAN PAINTS' MOAT", SLATE2, 0.25], ["Watch", "NEXT BERKSHIRE AGM · ASIAN PAINTS' MARGIN", CREAM, 0.55]]; return (<>
  <Stage f={f}/>
  {C.map(([t, s, c, a], i) => <div key={t} style={{position: "absolute", left: 150 + i * 560, top: 330, width: 500, height: 380, borderRadius: 24, background: "rgba(14,20,30,0.6)", border: "1px solid rgba(243,234,211,0.18)",
    boxShadow: "0 30px 60px rgba(0,0,0,0.5)", opacity: fr(f, d, a, a + 0.1), padding: 36, boxSizing: "border-box"}}>
    <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 64, color: c}}>{t}</div>
    <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 26, letterSpacing: "0.06em", lineHeight: 1.4, color: "rgba(243,234,211,0.7)", marginTop: 30}}>{s}</div></div>)}
  <Vignette/><Kicker t="KNOWN · UNKNOWN · WATCH"/>
</>); };
const Name: React.FC<SP> = ({f, d}) => (<>
  <Stage f={f}/><Beam x={860} w={200} h={30 + 560 * fr(f, d, 0, 0.5)} c1={GOLD} c2={GOLD2}/>
  <div style={{position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", opacity: fr(f, d, 0.4, 0.6)}}>
    <div style={{fontFamily: F.sans, fontWeight: 900, fontSize: 88, color: CREAM}}>Warren Buffett</div>
    <div style={{fontFamily: F.sans, fontWeight: 700, fontSize: 34, letterSpacing: "0.2em", color: GOLD2, marginTop: 6}}>1930 – 2026</div></div>
  <Vignette/><Cap t="Thank you, Mr. Buffett."/>
</>);
const EndCard: React.FC<SP> = ({f, d}) => (<>
  <Stage f={f}/><Castle x={160} y={440} s={0.7} f={f}/><Castle x={560} y={520} s={0.42} c={RIVAL} moat={false} f={f}/>
  <div style={{position: "absolute", left: 1000, top: 300, width: 760, height: 428, borderRadius: 18, border: `3px solid ${GOLD}`, boxShadow: `0 0 50px ${GOLD}55`, background: "rgba(14,20,30,0.5)", opacity: fr(f, d, 0.1, 0.3)}}/>
  <Tag x={1000} y={170} t="Next: the Asian Paints case file" s="MOAT 60 · D01" c={GOLD2} o={fr(f, d, 0.3, 0.45)}/>
  <Vignette/><Kicker t="RUN THE MOAT TEST YOURSELF"/>
</>);
const Ratio: React.FC<SP> = ({f, d}) => (<><SF4 f={f} cap="About thirty rupees of profit for every hundred of capital."/>
  <Tag x={1240} y={812} t="5.8×" s="SALES PER ₹1 OF FIXED ASSETS · OUR ARITHMETIC" c={SLATE2} o={fr(f, d, 0.7, 0.8)}/></>);

const SCENE: Record<string, React.FC<SP>> = {
  x01: (p) => <Hook {...p} cap="$10,000 in 1965. About $610 million by 2025."/>,
  x02: ({f}) => <SF1 f={f} cap="It began as a business he called terrible."/>,
  x03: Letters, x04: Four,
  x05: ({f}) => <SF2 f={f} cap="Your partner: Mr. Market."/>,
  x06: ({f}) => <SF2 f={f} cap="Thrilled one day. Scared the next."/>,
  x07: ({f}) => <SF2 f={f}/>,
  x08: Sees1, x09: Sees2, x10: ({f}) => <SF3 f={f}/>,
  x11: (p) => <MoatQ {...p} cap="What protected See's: a moat."/>,
  x12: (p) => <MoatQ {...p} three cap="Which Indian company looks like See's?"/>,
  x13: Pid1, x13a: Ratio, x13b: Pass,
  x14: Dex1, x15: Dex2, x16: Dex3, x17: TenYears,
  x18: Rival, x18a: APBars, x18b: APAdmit,
  x19: (p) => <Hook {...p} cap="What did he do that others didn't?" mill={0.1}/>,
  x20: Circle, x21: TimeQ,
  x22: ({f}) => <SF2 f={f} cap="Hold the shop. Let him shout."/>,
  x23: Float,
  x24: (p) => <Level {...p} cap="Twenty years, almost level."/>,
  x25: (p) => <Level {...p} cap="His ideas still work. His numbers can't be copied."/>,
  x26: MillEnd, x27: ({f}) => <SF6 f={f} cap="Not in the mill, but in that purchase."/>,
  x28: MoatV, x29: MarginV, x30: KUM, x31: Name, x32: EndCard,
};

const Beat: React.FC<{b: Bt; d: number}> = ({b, d}) => {
  const f = useCurrentFrame(), S = SCENE[b.key];
  const o = interpolate(f, [0, 8], [0, 1], {extrapolateRight: "clamp"});
  return <AbsoluteFill style={{opacity: o}}><div style={{position: "absolute", inset: 0, transform: `scale(${1 + 0.035 * f / d})`}}><S f={f} d={d}/></div></AbsoluteFill>;
};

export const BT01Film: React.FC = () => {
  useVoxFonts();
  const f = useCurrentFrame();
  const fade = interpolate(f, [BT01_FRAMES - 36, BT01_FRAMES - 4], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: "#05080d", overflow: "hidden"}}>
      <AbsoluteFill style={{opacity: fade}}>
        {BS.map((b, i) => <Sequence key={b.key} from={START[i]} durationInFrames={i === BS.length - 1 ? LEN[i] + 48 : LEN[i]}><Beat b={b} d={LEN[i]}/>
          <Audio src={staticFile(`hand/bt01/${b.key}.mp3`)} playbackRate={RATE}/></Sequence>)}
      </AbsoluteFill>
      <Audio src={staticFile("voxplus/audio/music_07_strings_with_percussion_buythefield.wav")} volume={(fr2) => 0.05 * interpolate(fr2, [BT01_FRAMES - 48, BT01_FRAMES], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})} loop/>
    </AbsoluteFill>
  );
};
