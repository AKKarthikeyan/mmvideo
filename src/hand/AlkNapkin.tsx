// mm-alkem-forensic Short B: napkin twin of Short A (AK 8 Oct rule: same lines, same order), 1 Dec 2026. 1080x1920, 30 fps, loop.
// Lines + audio: public/hand/alkfa (scripts/hand_alkem.py). Helpers copied from BankNapkins2.tsx (not edited).
// Facts: Alkem Reg 30 filing, 30 Nov 2026; Q2 FY27 revenue ₹4,552 cr (12 Nov deck); 0.35% is our maths (15.81 / 4552).
import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile} from "remotion";
import beats from "../../public/hand/alkfa/beats.json";
import {Captions, HDraw, HWrite, INK, PAPER, RED, BLUE, GREEN, HANDFONT, sh} from "../handkit";

export const AFPS = 30;
const PAD = 0.15;
type B = {key: string; text: string; sec: number};
const BS = beats as B[];
const LEN = BS.map((b) => Math.ceil((b.sec + PAD) * AFPS));
export const ALKNAP_FRAMES = LEN.reduce((a, b) => a + b, 0);
const AMBER = "#e67700", GREY = "#555";
const FILL: Record<string, string> = {[GREEN]: "rgba(43,138,62,0.18)", [RED]: "rgba(217,72,15,0.18)", [BLUE]: "rgba(28,100,184,0.18)", [AMBER]: "rgba(230,119,0,0.18)", [INK]: "rgba(0,0,0,0.08)"};
const atOf = (b: B) => (p: string, off = 0) => { const i = b.text.toLowerCase().indexOf(p.toLowerCase()); if (i < 0) throw new Error(`phrase not in ${b.key}: ${p}`); return Math.round((b.sec * AFPS * i) / b.text.length) + off; };
type SP = {b: B};
const Canvas: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: "absolute"}}>{children}</svg>;
const Tag: React.FC<{t: string; color?: string}> = ({t, color = RED}) => (
  <g transform="rotate(-3 540 290)">
    <rect x={330} y={238} width={420} height={92} fill="#fffef6" opacity={0.9}/>
    <HDraw shape={sh.rect(330, 238, 420, 92, {stroke: color, strokeWidth: 6, seed: t.length + 3})} start={-9} dur={6} hand={false}/>
    <HWrite x={540} y={304} start={-9} dur={6} size={54} anchor="middle" color={color} hand={false}>{t}</HWrite>
  </g>
);
const T: React.FC<{x?: number; y: number; size?: number; color?: string; children: string}> = ({x = 540, y, size = 64, color = INK, children}) => (
  <HWrite x={x} y={y} start={-9} dur={8} size={size} color={color} anchor="middle" hand={false}>{children}</HWrite>
);
const Box: React.FC<{x: number; y: number; w: number; h: number; t: string; start: number; color?: string; size?: number; seed?: number; fill?: boolean}> = ({x, y, w, h, t, start, color = INK, size = 46, seed = 1, fill}) => (
  <>
    <HDraw shape={sh.rect(x, y, w, h, {stroke: color, strokeWidth: 5, seed, fill: fill ? FILL[color] : undefined, fillStyle: "hachure"})} start={start} dur={10}/>
    <HWrite x={x + w / 2} y={y + h / 2 + size * 0.35} start={start + 6} size={size} anchor="middle" color={color}>{t}</HWrite>
  </>
);
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; start: number; color?: string; w?: number; seed?: number}> = ({x1, y1, x2, y2, start, color = INK, w = 7, seed = 31}) => {
  const ang = Math.atan2(y2 - y1, x2 - x1), L = 40;
  const h1 = [x2 - L * Math.cos(ang - 0.45), y2 - L * Math.sin(ang - 0.45)], h2 = [x2 - L * Math.cos(ang + 0.45), y2 - L * Math.sin(ang + 0.45)];
  return (<>
    <HDraw shape={sh.line(x1, y1, x2, y2, {stroke: color, strokeWidth: w, seed})} start={start} dur={10}/>
    <HDraw shape={sh.line(x2, y2, h1[0], h1[1], {stroke: color, strokeWidth: w, seed: seed + 1})} start={start + 9} dur={4} hand={false}/>
    <HDraw shape={sh.line(x2, y2, h2[0], h2[1], {stroke: color, strokeWidth: w, seed: seed + 2})} start={start + 11} dur={4} hand={false}/>
  </>);
};
const VCOL: Record<string, string> = {GOOD: GREEN, WATCH: AMBER, CONCERN: RED};
const Verdict: React.FC<{pick: "GOOD" | "WATCH" | "CONCERN"; start: number; y?: number}> = ({pick, start, y = 560}) => {
  const xs = [90, 400, 710], w = 280, h = 120, i = ["GOOD", "WATCH", "CONCERN"].indexOf(pick), px = xs[i], pc = VCOL[pick];
  return (<>
    <g transform={`rotate(-4 540 ${y})`}><HWrite x={540} y={y} start={start} dur={6} size={60} anchor="middle" color={INK} hand={false}>VERDICT</HWrite></g>
    {["GOOD", "WATCH", "CONCERN"].map((o, k) => (
      <React.Fragment key={o}>
        <HDraw shape={sh.rect(xs[k], y + 40, w, h, {stroke: VCOL[o], strokeWidth: o === pick ? 10 : 4, seed: 70 + k, fill: o === pick ? FILL[VCOL[o]] : undefined, fillStyle: "hachure"})} start={start + 2 + k * 2} dur={8} hand={false}/>
        <HWrite x={xs[k] + w / 2} y={y + 122} start={start + 4 + k * 2} dur={6} size={o === pick ? 54 : 44} anchor="middle" color={VCOL[o]} hand={false}>{o}</HWrite>
      </React.Fragment>))}
    <HDraw shape={sh.line(px + w - 80, y + 30, px + w - 45, y + 70, {stroke: pc, strokeWidth: 12, seed: 81})} start={start + 14} dur={5}/>
    <HDraw shape={sh.line(px + w - 45, y + 70, px + w + 15, y - 20, {stroke: pc, strokeWidth: 12, seed: 82})} start={start + 19} dur={6}/>
    <HWrite x={540} y={y + 232} start={start + 8} dur={6} size={34} anchor="middle" color={GREY} hand={false}>a verdict on the filing, not on the stock</HWrite>
  </>);
};
const Note: React.FC<{y: number; start: number; children: string}> = ({y, start, children}) => (
  <HWrite x={540} y={y} start={start} dur={8} size={36} anchor="middle" color={GREY} hand={false}>{children}</HWrite>
);

// f1 hook
const N1: React.FC<SP> = ({b}) => { const at = atOf(b); return (<Canvas>
  <T y={520} size={96}>Alkem's audit found</T>
  <T y={760} size={190} color={RED}>₹15.8 cr</T>
  <HDraw shape={sh.line(250, 800, 830, 800, {stroke: RED, strokeWidth: 8, seed: 4})} start={8} dur={10}/>
  <HWrite x={540} y={1060} start={at("who paid whom")} size={100} anchor="middle" color={BLUE}>who paid whom?</HWrite>
</Canvas>); };
// f2 clue 1
const N2: React.FC<SP> = ({b}) => { const at = atOf(b); return (<Canvas>
  <Tag t="CLUE 1"/>
  <Box x={200} y={430} w={680} h={150} t="former security chief" start={at("security chief", -6)} color={BLUE} size={52} seed={11}/>
  <Arrow x1={540} y1={600} x2={540} y2={760} start={at("steered")}/>
  <HWrite x={540} y={860} start={at("steered", 6)} size={64} anchor="middle" color={INK}>steered certain IT buying</HWrite>
  <HWrite x={540} y={1060} start={at("admitted")} size={60} anchor="middle" color={RED}>admitted it in writing ✓</HWrite>
  <Note y={1160} start={at("admitted", 10)}>Alkem's filing, 30 Nov 2026</Note>
</Canvas>); };
// the money diagram (f3, f4, f7)
const Diagram: React.FC<{start: number; hot?: number; alk?: number; label?: boolean}> = ({start, hot, alk, label = true}) => (<>
  <Box x={90} y={560} w={330} h={150} t="VENDORS" start={start} size={56} seed={21}/>
  <Box x={640} y={560} w={350} h={190} t="" start={start + 4} color={BLUE} seed={22}/>
  <HWrite x={815} y={630} start={start + 10} size={40} anchor="middle" color={BLUE}>accounts</HWrite>
  <HWrite x={815} y={680} start={start + 12} size={40} anchor="middle" color={BLUE}>linked to him</HWrite>
  <Arrow x1={430} y1={640} x2={630} y2={640} start={start + 8} color={hot !== undefined ? RED : INK} w={hot !== undefined ? 11 : 7}/>
  {label ? <HWrite x={530} y={560} start={start + 14} size={50} anchor="middle" color={RED}>₹15.8 cr</HWrite> : null}
  {hot !== undefined ? <HDraw shape={sh.ellipse(530, 640, 300, 170, {stroke: RED, strokeWidth: 6, seed: 41})} start={hot} dur={12}/> : null}
  {alk !== undefined ? <>
    <Box x={350} y={980} w={380} h={150} t="ALKEM" start={alk} size={60} seed={23}/>
    <HWrite x={540} y={1230} start={alk + 10} size={56} anchor="middle" color={RED}>its own loss: not stated</HWrite>
    <HWrite x={790} y={1080} start={alk + 6} size={110} color={RED}>?</HWrite>
  </> : null}
</>);
const N3: React.FC<SP> = ({b}) => { const at = atOf(b); return (<Canvas><Tag t="CLUE 2"/><Diagram start={at("vendors", -4)}/>
  <Note y={880} start={at("linked to him", 4)}>(and related persons)</Note></Canvas>); };
const N4: React.FC<SP> = ({b}) => { const at = atOf(b); return (<Canvas><Tag t="THE TWIST"/><Diagram start={-80} hot={at("from vendors")} alk={at("doesn't say")}/></Canvas>); };
// f5 size
const N5: React.FC<SP> = ({b}) => { const at = atOf(b); const s = at("about a third"); return (<Canvas>
  <HWrite x={150} y={600} start={2} size={50} color={BLUE}>one quarter's revenue: ₹4,552 cr</HWrite>
  <HDraw shape={sh.rect(150, 640, 780, 130, {stroke: BLUE, strokeWidth: 6, seed: 51, fill: FILL[BLUE], fillStyle: "hachure"})} start={4} dur={14}/>
  <HDraw shape={sh.rect(150, 640, 6, 130, {stroke: RED, strokeWidth: 8, seed: 52})} start={s} dur={6} hand={false}/>
  <Arrow x1={260} y1={900} x2={162} y2={790} start={s + 4} color={RED}/>
  <HWrite x={280} y={960} start={s + 8} size={64} color={RED}>₹15.8 cr ≈ 0.35%</HWrite>
  <Note y={1060} start={s + 14}>(our maths: 15.81 ÷ 4,552)</Note>
</Canvas>); };
// f6 verdict
const N6: React.FC<SP> = ({b}) => { const at = atOf(b); return (<Canvas>
  <Verdict pick="WATCH" start={4}/>
  <HWrite x={540} y={1060} start={at("the man")} size={52} anchor="middle" color={INK}>the man guarding its systems</HWrite>
  <HWrite x={540} y={1150} start={at("steering")} size={60} anchor="middle" color={RED}>was steering vendors</HWrite>
</Canvas>); };
// f7 loop
const N7: React.FC<SP> = ({b}) => { const at = atOf(b); return (<Canvas>
  <Diagram start={-80} hot={at("read the arrow")} label={false}/>
  <HWrite x={540} y={1060} start={at("who paid")} size={100} anchor="middle" color={BLUE}>who paid whom?</HWrite>
</Canvas>); };
const SCENES: Record<string, React.FC<SP>> = {f1: N1, f2: N2, f3: N3, f4: N4, f5: N5, f6: N6, f7: N7};

const Furniture: React.FC = () => (
  <Canvas>
    <g transform="rotate(-4 220 150)"><rect x={60} y={90} width={420} height={110} fill="#ffe066" stroke="#e0b800" strokeWidth={2}/>
      <text x={270} y={163} fontFamily={HANDFONT} fontSize={52} textAnchor="middle" fill={INK}>napkin math</text></g>
    <text x={1010} y={160} fontFamily={HANDFONT} fontSize={40} textAnchor="end" fill={INK}>Alkem · forensic audit</text>
    <text x={540} y={1858} fontFamily={HANDFONT} fontSize={30} textAnchor="middle" fill={INK} opacity={0.6}>Moat &amp; Margin · from the filings</text>
    <text x={540} y={1896} fontFamily="'Helvetica Neue', Arial, sans-serif" fontSize={22} textAnchor="middle" fill={INK} opacity={0.6}>Educational research, not investment advice · not SEBI-registered · AI voice</text>
  </Canvas>
);
export const AlkNapkin: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <style>{`@font-face{font-family:Virgil;src:url(${staticFile("fonts/Virgil-Regular.woff2")}) format("woff2");}`}</style>
      {BS.map((b, i) => { const Scene = SCENES[b.key];
        const el = (<Sequence key={b.key} from={from} durationInFrames={LEN[i]}>
          <AbsoluteFill><Scene b={b}/></AbsoluteFill>
          <Captions text={b.text} frames={LEN[i]}/>
          <Audio src={staticFile(`hand/alkfa/${b.key}.mp3`)}/>
        </Sequence>); from += LEN[i]; return el; })}
      <Furniture/>
    </AbsoluteFill>
  );
};
