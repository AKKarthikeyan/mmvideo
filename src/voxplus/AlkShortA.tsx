// mm-alkem-forensic Short A (Vox, night stage), 1 Dec 2026. 1080x1920, 24 fps, loop, no end card.
// Same lines as Short B (napkin twin): public/hand/alkfa/beats.json, voiced once by scripts/hand_alkem.py (male, ×1.1 tempo).
// Picture: the long film's own boards (AlkV2.tsx), cropped into a square window; each board's cue is re-timed to the Short's line.
// Storyline: hook → CLUE 1 → CLUE 2 → THE TWIST → size (our arithmetic) → VERDICT (on the filing, not the stock) → loop.
import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from "remotion";
import beats from "../../public/hand/alkfa/beats.json";
import {useVoxFonts} from "./fonts";
import {F} from "./tokens";
import {Counter, Money, Scale, Sig, Tbl, at} from "./AlkV2";

const FPS = 24, PAD = 0.15;
type Bt = {key: string; text: string; sec: number};
const BS = beats as Bt[];
const LEN = BS.map((b) => Math.ceil((b.sec + PAD) * FPS));
export const ALKSA_FRAMES = LEN.reduce((a, b) => a + b, 0);
const YEL = "#FFF200", CREAM = "#F3EAD3";
// where a phrase falls in the Short's own line (frames), as in the napkin engine
const local = (b: Bt, p: string) => { const i = b.text.toLowerCase().indexOf(p.toLowerCase()); if (i < 0) throw new Error(`phrase not in ${b.key}: ${p}`); return Math.round((b.sec * FPS * i) / b.text.length); };

/** one board in the square window. cue: [film beat, film phrase, short phrase] puts the film's cue on the Short's word. */
type Shot = {el: (f: number, a: number) => React.ReactNode; k: string; cue: [string, string]; s: number; cx: number; cx2?: number; cy?: number; tag?: string; tagC?: string};
const SHOTS: Record<string, Shot> = {
  f1: {k: "s01e", cue: ["", "fifteen point eight"], s: 0.95, cx: 960, cy: 520, el: (f) => <Counter f={f}/>},
  f2: {k: "s02e", cue: ["former security chief", "security chief"], s: 0.9, cx: 1180, tag: "CLUE 1",
    el: (f, a) => <Tbl f={f} a={a} k="s02e" o={{chairs: "former security chief", lit: "vendor selection"}}/>},
  f3: {k: "s03a", cue: ["fifteen point eight", "paid the money"], s: 1.0, cx: 560, cx2: 1440, cy: 470, tag: "CLUE 2",
    el: (f, a) => <Money f={f} a={a} k="s03a" o={{stage: 1, stack: "fifteen point eight", box: "linked to him"}}/>},
  f4: {k: "s04b", cue: ["vendors paid him", "from vendors to him"], s: 0.92, cx: 760, cx2: 1300, cy: 460, tag: "THE TWIST",
    el: (f, a) => <Money f={f} a={a} k="s04b" o={{stage: 5, flip: "vendors paid him"}}/>},
  f5: {k: "s03f", cue: ["a third of one percent", "a third of one percent"], s: 0.8, cx: 800, cx2: 1080, cy: 540, tag: "OUR ARITHMETIC",
    el: (f, a) => <Scale f={f} a={a} k="s03f" o={{mode: "sliver", sl: "a third of one percent"}}/>},
  f6: {k: "s06e", cue: ["steering vendors", "steering vendors"], s: 0.82, cx: 1090, tag: "VERDICT: WATCH", tagC: "#E67700",
    el: (f, a) => <Sig f={f} a={a} k="s06e" o={{slide: "steering vendors"}}/>},
  f7: {k: "s04b", cue: ["vendors paid him", "read the arrow"], s: 0.92, cx: 1350, cx2: 620, cy: 460,
    el: (f, a) => <Money f={f} a={a} k="s04b" o={{stage: 5, flip: "vendors paid him"}}/>},
};
const WIN_Y = 330, WIN = 1080;

// big captions: the line in chunks of about three words, spoken numbers shown as figures
const CAP: [RegExp, string][] = [[/fifteen point eight crore/gi, "₹15.8 crore"], [/a third of one percent/gi, "a third of 1%"], [/\bIT\b/g, "IT"]];
const STOP = /^(the|a|an|of|to|into|his|its|who|what|that|for|from|and|in|before|you|read|now|was|is|about|one|he|it)$/i;
const chunks = (t: string) => { let s = t; for (const [r, v] of CAP) s = s.replace(r, v); const w = s.split(" "), out: string[] = []; let cur: string[] = [];
  for (const x of w) { cur.push(x); const end = /[.?!:,]$/.test(x); if (end || (cur.length >= 3 && !STOP.test(x.replace(/[^A-Za-z]/g, ""))) || cur.length >= 5) { out.push(cur.join(" ")); cur = []; } }
  if (cur.length) out.push(cur.join(" ")); return out; };
const Caption: React.FC<{b: Bt}> = ({b}) => {
  const f = useCurrentFrame(), cs = chunks(b.text), tot = cs.reduce((a, c) => a + c.length, 0);
  let acc = 0, cur = cs[cs.length - 1];
  for (const c of cs) { if (f < ((acc + c.length) / tot) * b.sec * FPS) { cur = c; break; } acc += c.length; }
  const hot = /₹|1%|who paid whom|watch|him\b|lost/i.test(cur);
  return (
    <div style={{position: "absolute", left: 60, right: 60, top: 1480, display: "flex", justifyContent: "center"}}>
      <div style={{padding: "14px 30px", background: hot ? YEL : "rgba(5,8,13,0.72)", borderRadius: 16, fontFamily: F.sans, fontWeight: 900, fontSize: 86, lineHeight: 1.05,
        color: hot ? "#1B1712" : CREAM, textAlign: "center", letterSpacing: "-0.01em", boxShadow: "0 20px 50px rgba(0,0,0,0.5)"}}>{cur}</div>
    </div>
  );
};
const Scene: React.FC<{b: Bt}> = ({b}) => {
  const f = useCurrentFrame(), sh = SHOTS[b.key];
  const a = sh.cue[0] ? at(sh.k, sh.cue[0]) - local(b, sh.cue[1]) : 0;
  const cy = sh.cy ?? 540; const u = Math.min(1, f / Math.max(1, b.sec * FPS)), e = u * u * (3 - 2 * u), cx = sh.cx + ((sh.cx2 ?? sh.cx) - sh.cx) * e;
  return (
    <>
      <div style={{position: "absolute", left: 0, top: WIN_Y, width: WIN, height: WIN, overflow: "hidden", background: "#05080d"}}>
        <div style={{position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0",
          transform: `translate(${WIN / 2 - cx * sh.s}px, ${WIN / 2 - cy * sh.s}px) scale(${sh.s})`}}>{sh.el(f, a)}</div>
        <div style={{position: "absolute", inset: 0, background: "linear-gradient(180deg, #05080d 0%, transparent 9%, transparent 91%, #05080d 100%)"}}/>
      </div>
      {sh.tag ? <div style={{position: "absolute", left: 0, right: 0, top: 210, display: "flex", justifyContent: "center"}}>
        <div style={{padding: "10px 26px", border: `4px solid ${sh.tagC ?? YEL}`, color: sh.tagC ?? YEL, borderRadius: 12, fontFamily: F.sans, fontWeight: 900, fontSize: 46, letterSpacing: "0.12em",
          transform: "rotate(-2deg)"}}>{sh.tag}</div></div> : null}
      {b.key === "f6" ? <div style={{position: "absolute", left: 0, right: 0, top: 1420, textAlign: "center", fontFamily: F.sans, fontWeight: 600, fontSize: 30, color: "rgba(243,234,211,0.7)"}}>a verdict on the filing, not on the stock</div> : null}
      <Caption b={b}/>
    </>
  );
};
export const AlkShortA: React.FC = () => {
  useVoxFonts();
  let from = 0;
  return (
    <AbsoluteFill style={{background: "#05080d"}}>
      {BS.map((b, i) => { const el = <Sequence key={b.key} from={from} durationInFrames={LEN[i]}><Scene b={b}/><Audio src={staticFile(`hand/alkfa/${b.key}.mp3`)}/></Sequence>; from += LEN[i]; return el; })}
      <Audio src={staticFile("voxplus/audio/music_06_curious_ambience_reg1n0ld.wav")} volume={0.07}/>
      <div style={{position: "absolute", left: 0, right: 0, top: 96, textAlign: "center", fontFamily: F.sans, fontWeight: 800, fontSize: 32, letterSpacing: "0.22em", color: "rgba(243,234,211,0.75)"}}>
        ALKEM · FORENSIC AUDIT</div>
      <div style={{position: "absolute", left: 0, right: 0, top: 144, textAlign: "center", fontFamily: F.sans, fontWeight: 600, fontSize: 24, letterSpacing: "0.12em", color: "rgba(243,234,211,0.5)"}}>
        SOURCE: ALKEM · REG 30 FILING · 30 NOV 2026</div>
      <div style={{position: "absolute", left: 0, right: 0, bottom: 70, textAlign: "center", fontFamily: F.sans, fontSize: 24, color: "rgba(243,234,211,0.6)", lineHeight: 1.4}}>
        Moat &amp; Margin · Educational research, not investment advice<br/>Not SEBI-registered · AI voice · illustrations</div>
    </AbsoluteFill>
  );
};
