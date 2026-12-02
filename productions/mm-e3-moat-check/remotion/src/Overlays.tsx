// 2D overlays for E3, one component per item type. Each item lives in its own <Sequence>; times inside are local seconds.
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export type Item = { type: string; t0: number; t1: number; [k: string]: any };
const E = Easing.bezier(0.16, 1, 0.3, 1);
const POP = Easing.bezier(0.34, 1.56, 0.64, 1);
const c = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };
// enter/exit envelope for a whole item
const env = (t: number, len: number, inDur = 0.55) => Math.min(interpolate(t, [0, inDur], [0, 1], { ...c, easing: E }), interpolate(t, [len - 0.35, len], [1, 0], c));
const rise = (t: number, at = 0, dist = 26) => ({ opacity: interpolate(t, [at, at + 0.5], [0, 1], { ...c, easing: E }), translate: `0px ${interpolate(t, [at, at + 0.6], [dist, 0], { ...c, easing: E })}px` });
const fromLeft = (t: number, at = 0) => ({ opacity: interpolate(t, [at, at + 0.5], [0, 1], { ...c, easing: E }), translate: `${interpolate(t, [at, at + 0.6], [-34, 0], { ...c, easing: E })}px 0px` });
const html = (s: string) => ({ __html: s.replace(/<y>/g, '<span class="yy">').replace(/<\/y>/g, "</span>") });

const Kicker: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  return <div className="abs kicker" style={{ opacity: env(t, len, 0.6) }} dangerouslySetInnerHTML={{ __html: it.text }} />; };

const Title: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  return <div className="abs title" style={{ opacity: interpolate(t, [len - 0.4, len], [1, 0], c) }}>
    {it.lines.map((l: string, i: number) => <span key={i} style={rise(t, i * 0.35, 30)} dangerouslySetInnerHTML={html(l)} />)}</div>; };

const BigCard: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  return <div className="abs zone" style={{ top: 150, opacity: env(t, len, 0.3) }}>
    <div className="tagb y" style={{ fontSize: 38, padding: "18px 30px", whiteSpace: "normal", maxWidth: 1180, textAlign: "center", scale: interpolate(t, [0, 0.45], [0.6, 1], { ...c, easing: POP }) }}>{it.text}</div></div>; };

const Label: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  return <div className="abs zone" style={{ bottom: 92, opacity: env(t, len) }}><div className="tagb" style={{ fontSize: 34, ...rise(t) }} dangerouslySetInnerHTML={html(it.text)} /></div>; };

const Q: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  return <div className="abs" style={{ left: 96, top: 140, opacity: env(t, len), ...fromLeft(t) }}>
    <div className="tagb warm" style={{ whiteSpace: "normal", maxWidth: 900, fontSize: 34 }}>{it.text}<small>{it.sub}</small></div></div>; };

const Test: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  return <div className="abs" style={{ left: 96, top: 150, width: 1240, display: "flex", gap: 30, alignItems: "flex-start", opacity: env(t, len) }}>
    <div className="testno" style={{ scale: interpolate(t, [0, 0.5], [0.3, 1], { ...c, easing: POP }) }}>{it.n}</div>
    <div style={fromLeft(t, 0.2)}><div className="testq">{it.text}</div>
      <div className="word" style={rise(t, 0.9, 12)}>Grown-ups call it: <b>{it.word}</b></div></div></div>; };

const Quote: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  return <div className="abs" style={{ left: 96, top: 330, width: 1200, opacity: env(t, len) }}>
    <div className="panel" style={{ ...rise(t, 0, 40), borderLeft: "6px solid #fff200" }}>
      <div className="lbl">{it.who}</div>
      <div className="quote" style={{ marginTop: 18, ...rise(t, 0.3, 14) }}>{it.text}</div>
      <div className="src" style={{ marginTop: 22, display: "inline-block", padding: 0, background: "none" }}>{it.src}</div>
      {it.pill ? <div style={{ marginTop: 16 }}><span className="pill">{it.pill}</span></div> : null}
    </div></div>; };

const Nums: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT(); const n = it.nums.length;
  const w = n > 2 ? 400 : 560;
  return <div className="abs panel" style={{ left: 96, top: n > 2 ? 600 : 580, display: "flex", gap: 30, padding: "24px 30px", background: "rgba(5,8,13,0.82)", opacity: env(t, len) }}>
    {it.nums.map((x: any, i: number) => <div key={i} className="num" style={{ width: w, ...rise(t, i * 0.6, 24) }}>{x.l}
      <span className="v" style={{ color: i === n - 1 && n > 1 ? "#ffd27a" : undefined }}>{x.v}{x.u ? <u>{x.u}</u> : null}</span>
      {x.g ? <span className="pill">{x.g}</span> : null}</div>)}</div>; };

const Src: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  return <div className="abs src" style={{ left: 110, bottom: 128, opacity: env(t, len) * 1 }}>{it.text}</div>; };

const Pill: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  return <div className="abs" style={{ left: 110, bottom: 64, opacity: env(t, len) }}><span className="pill" style={{ fontSize: 22 }}>{it.text}</span></div>; };

const Arrow: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  const k = interpolate(t, [0.6, 1.6], [0, 1], { ...c, easing: E });
  return <div className="abs" style={{ left: 96, top: 360, opacity: env(t, len) }}>
    <div className="panel" style={{ ...rise(t, 0, 40), width: 980 }}>
      <div className="lbl">{it.text}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 34, marginTop: 16, font: '700 130px/1 "Oswald", sans-serif' }}>
        <span style={{ color: "#f3ead3", textDecoration: k > 0.6 ? "line-through rgba(224,100,76,0.9) 8px" : "none" }}>{it.a}</span>
        <svg width={200} height={60}><line x1={0} y1={30} x2={170 * k} y2={30} stroke="#fff200" strokeWidth={8} strokeLinecap="round" />
          {k > 0.95 ? <polygon points="166,12 196,30 166,48" fill="#fff200" /> : null}</svg>
        <span style={{ color: "#fff200", opacity: interpolate(t, [1.4, 1.9], [0, 1], c) }}>{it.b}</span></div>
      <div className="src" style={{ padding: 0, background: "none", marginTop: 14 }}>{it.src}</div></div></div>; };

const Look: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  return <div className="abs" style={{ left: 96, bottom: 110, opacity: env(t, len), ...fromLeft(t) }}>
    <div className="panel" style={{ maxWidth: 1180, display: "flex", gap: 26, alignItems: "center" }}>
      <svg width={84} height={84} viewBox="0 0 84 84"><circle cx={34} cy={34} r={22} fill="none" stroke="#fff200" strokeWidth={7} /><line x1={50} y1={50} x2={74} y2={74} stroke="#fff200" strokeWidth={9} strokeLinecap="round" /></svg>
      <div><div className="lbl">Where to look · E1 room</div>
        <div style={{ font: '700 46px/1.1 "Oswald", sans-serif', color: "#fff200", textTransform: "uppercase", marginTop: 8 }}>{it.room}</div>
        <div style={{ font: '400 28px/1.3 "Inter", sans-serif', marginTop: 8 }}>{it.text}</div></div></div></div>; };

const Slice: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT(); const W = 1100;
  const cols = ["#4f93e0", "#e0644c", "#fff200"]; let x = 0; const used = it.parts.reduce((a: number, p: any) => a + p.v, 0);
  return <div className="abs" style={{ left: 96, top: 300, opacity: env(t, len) }}>
    <div className="panel" style={{ width: W + 68, ...rise(t, 0, 40) }}>
      <div className="lbl">{it.title}</div>
      <div style={{ position: "relative", height: 90, marginTop: 26, borderRadius: 10, overflow: "hidden", background: "rgba(243,234,211,0.12)" }}>
        <div style={{ position: "absolute", left: 18, top: 28, font: '700 28px/1 "Inter", sans-serif', color: "rgba(243,234,211,0.6)", letterSpacing: "0.08em" }}>
          EVERYTHING ELSE · ₹{(100 - used).toFixed(1)}</div>
        {it.parts.map((p: any, i: number) => { const w = (p.v / 100) * W; const left = W - x - w; x += w;
          return <div key={i} style={{ position: "absolute", left, top: 0, width: w, height: 90, background: cols[i], transformOrigin: "100% 50%",
            scale: `${interpolate(t, [0.6 + i * 0.5, 1.1 + i * 0.5], [0, 1], { ...c, easing: E })} 1` }} />; })}
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 40, marginTop: 24 }}>
        {[...it.parts].reverse().map((p: any, j: number) => { const i = it.parts.length - 1 - j;
          return <div key={i} className="num" style={{ ...rise(t, 0.8 + i * 0.5, 16) }}><span style={{ display: "inline-block", width: 18, height: 18, borderRadius: 4, background: cols[i], marginRight: 10 }} />{p.l}
            <span className="v" style={{ fontSize: 78, color: i === 2 ? "#fff200" : undefined }}>{p.s}</span></div>; })}
      </div>
      <div className="src" style={{ padding: 0, background: "none", marginTop: 12 }}>{it.src}</div></div></div>; };

const Band: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT(); const H = 300;
  const lo = Math.min(...it.bars.map((b: any) => b.v)), hi = Math.max(...it.bars.map((b: any) => b.v));
  return <div className="abs" style={{ left: 96, top: 250, opacity: env(t, len) }}>
    <div className="panel" style={{ width: 1180, ...rise(t, 0, 40) }}>
      <div className="lbl">{it.title} · <span style={{ color: "#8fe0ad" }}>a tight band: ₹{lo.toFixed(1)} to ₹{hi.toFixed(1)}</span></div>
      <div style={{ position: "relative", display: "flex", alignItems: "flex-end", gap: 26, height: H + 90, marginTop: 20 }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 42 + (lo / 25) * H, height: ((hi - lo) / 25) * H, borderTop: "2px dashed #6fbf8e", borderBottom: "2px dashed #6fbf8e",
          background: "rgba(111,191,142,0.14)", opacity: interpolate(t, [2.6, 3.2], [0, 1], c) }} />
        {it.bars.map((b: any, i: number) => <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
          <span style={{ font: '700 40px/1 "Oswald", sans-serif', marginBottom: 10, opacity: interpolate(t, [0.9 + i * 0.2, 1.3 + i * 0.2], [0, 1], c) }}>{b.v.toFixed(1)}</span>
          <div style={{ width: "100%", height: (b.v / 25) * H, borderRadius: "8px 8px 2px 2px", background: "linear-gradient(180deg,#fff200,#c9a233)", transformOrigin: "50% 100%",
            scale: `1 ${interpolate(t, [0.5 + i * 0.2, 1.2 + i * 0.2], [0, 1], { ...c, easing: E })}` }} />
          <span style={{ marginTop: 12, font: '700 22px/1 "Inter", sans-serif', letterSpacing: "0.08em", color: "rgba(243,234,211,0.75)" }}>{b.l}</span></div>)}
      </div></div>
    <div className="src" style={{ marginTop: 14, display: "inline-block", opacity: interpolate(t, [1, 1.5], [0, 1], c) }}>{it.src}</div></div>; };

const Line: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT(); const W = 1060, H = 330;
  const pts = it.pts.map((p: any, i: number) => [40 + (i / (it.pts.length - 1)) * (W - 120), H - 20 - (p.v / 70) * (H - 60)]);
  const k = interpolate(t, [0.6, 2.8], [0, 1], { ...c, easing: E });
  const d = pts.map((p: number[], i: number) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  return <div className="abs" style={{ left: 96, top: 290, opacity: env(t, len) }}>
    <div className="panel" style={{ width: W + 68, ...rise(t, 0, 40) }}>
      <div className="lbl">{it.title}</div>
      <svg width={W} height={H + 40} style={{ marginTop: 10, overflow: "visible" }}>
        <line x1={20} y1={H - 20} x2={W} y2={H - 20} stroke="rgba(243,234,211,0.25)" strokeWidth={2} />
        <path d={d} fill="none" stroke="#fff200" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
        {pts.map((p: number[], i: number) => { const on = interpolate(k, [i / (pts.length - 1) - 0.02, i / (pts.length - 1) + 0.05], [0, 1], c);
          return <g key={i} opacity={i === 0 ? interpolate(t, [0.4, 0.8], [0, 1], c) : on}>
            <circle cx={p[0]} cy={p[1]} r={14} fill="#05080d" stroke="#fff200" strokeWidth={6} />
            <text x={p[0]} y={p[1] - 32} textAnchor="middle" style={{ font: '700 54px "Oswald", sans-serif', fill: "#f3ead3" }}>{it.pts[i].s}</text>
            <text x={p[0]} y={H + 26} textAnchor="middle" style={{ font: '700 22px "Inter", sans-serif', fill: "rgba(243,234,211,0.75)", letterSpacing: "0.06em" }}>{it.pts[i].l.toUpperCase()}</text></g>; })}
      </svg>
      <div className="src" style={{ padding: 0, background: "none", marginTop: 10 }}>{it.src}</div></div></div>; };

const Pair: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  return <div className="abs" style={{ left: 96, top: 620, display: "flex", gap: 24, opacity: env(t, len) }}>
    <div className="tagb" style={{ fontSize: 34, ...fromLeft(t, 0) }}>{it.a[0]}<small>{it.a[1]}</small></div>
    <div className="tagb warm" style={{ fontSize: 34, ...fromLeft(t, 0.7) }}>{it.b[0]}<small>{it.b[1]}</small></div></div>; };

const Stamp: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  return <div className="abs" style={{ left: 150, top: 400, opacity: env(t, len, 0.2) }}>
    <div className="stamp" style={{ rotate: "-6deg", scale: interpolate(t, [0, 0.3], [1.8, 1], { ...c, easing: Easing.bezier(0.5, 0, 0.75, 0) }) }}>{it.text}</div></div>; };

const Notes: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  const n = it.rows.length; const step = n > 3 ? ((len + 0.05) / 0.96) * 0.13 : 1.4;
  return <div className="abs" style={{ left: 96, top: n > 3 ? 150 : 560, width: 1100, display: "flex", flexDirection: "column", gap: n > 3 ? 12 : 16, opacity: env(t, len) }}>
    {it.rows.map((r: string, i: number) => <div key={i} className="note" style={{ fontSize: n > 3 ? 28 : 32, rotate: `${-1 + (i % 2) * 0.8}deg`, ...rise(t, i * step, 18) }}>{r}</div>)}</div>; };

const Steps: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT(); const step = Math.min(3.5, len / 4);
  return <div className="abs" style={{ left: 96, top: 190, width: 1200, display: "flex", flexDirection: "column", gap: 26, opacity: env(t, len) }}>
    {it.rows.map((r: string, i: number) => <div key={i} style={{ display: "flex", gap: 26, alignItems: "center", ...fromLeft(t, i * step) }}>
      <div className="testno" style={{ width: 96, height: 96, fontSize: 60 }}>{i + 1}</div>
      <div className="panel" style={{ flex: 1, padding: "20px 28px", font: '700 34px/1.25 "Inter", sans-serif' }}>{r}</div></div>)}</div>; };

const Doors: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT(); const step = Math.min(1.6, len * 0.2);
  return <div className="abs" style={{ left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", gap: 60, opacity: env(t, len) }}>
    {it.rows.map((r: string, i: number) => <div key={i} className="door" style={rise(t, i * step, 30)}><div className="knob" /><span>{r}</span></div>)}
    <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", ...rise(t, 3 * step, 10) }}><span className="tagb">Not on this card</span></div></div>; };

const Dots: React.FC<{ it: Item; len: number }> = ({ it, len }) => { const t = useT();
  const split = interpolate(t, [3.2, 4.4], [0, 1], { ...c, easing: E });
  const dots = []; for (let i = 0; i < 200; i++) { const col = i % 20, row = Math.floor(i / 20); dots.push([col, row]); }
  return <div className="abs" style={{ left: 96, top: 380, opacity: env(t, len) }}>
    <div className="panel" style={{ width: 1180, ...rise(t, 0, 40) }}>
      <div className="lbl">200 children · {split < 0.5 ? "one stall does well" : "two stalls split them: prices and profits fall for both"}</div>
      <svg width={1110} height={330} style={{ marginTop: 14 }}>
        {dots.map(([cx, ry], i) => { const right = cx >= 10; const x = 40 + cx * 34 + (right ? split * 90 : 0);
          return <circle key={i} cx={x} cy={22 + ry * 30} r={11} fill={right && split > 0.02 ? "#4f93e0" : "#ffd27a"} opacity={interpolate(t, [0.3 + i * 0.006, 0.6 + i * 0.006], [0, 1], c)} />; })}
        <g opacity={interpolate(t, [1, 1.5], [0, 1], c)}><rect x={760 + split * 90} y={80} width={240} height={150} rx={14} fill="#6a4428" opacity={1 - split} /></g>
      </svg></div></div>; };

const End: React.FC<{ it: Item; len: number }> = ({ it }) => { const t = useT();
  return <div className="abs" style={{ left: 0, right: 0, bottom: 0, paddingBottom: 110, paddingTop: 160, textAlign: "center", background: "linear-gradient(180deg, rgba(5,8,13,0) 0%, rgba(5,8,13,0.88) 45%)" }}>
    <div style={rise(t, 0.2)}><div className="lbl" style={{ fontSize: 28 }}>MOAT CHECK · 7 TESTS · 1 CARD</div>
      <div style={{ marginTop: 16, font: '700 104px/1 "Oswald", sans-serif', textTransform: "uppercase", color: "#fff200", textShadow: "0 0 50px rgba(255,242,0,0.25)" }}>{it.text}</div>
      <div style={{ marginTop: 26, font: '700 30px/1 "Inter", sans-serif', letterSpacing: "0.3em", color: "rgba(243,234,211,0.75)" }}>MOAT &amp; MARGIN RESEARCH</div>
      <div style={{ marginTop: 28, font: '400 24px/1.3 "Inter", sans-serif', color: "rgba(243,234,211,0.7)" }}>For learning only. Not advice to buy or sell any stock.</div></div></div>; };

export const OVERLAYS: Record<string, React.FC<{ it: Item; len: number }>> = {
  kicker: Kicker, title: Title, card: BigCard, label: Label, q: Q, test: Test, quote: Quote, nums: Nums, src: Src, pill: Pill, arrow: Arrow,
  look: Look, slice: Slice, band: Band, line: Line, pair: Pair, stamp: Stamp, notes: Notes, steps: Steps, doors: Doors, dots: Dots, end: End,
};
