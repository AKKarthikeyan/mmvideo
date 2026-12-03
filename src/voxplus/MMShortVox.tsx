// M&M Shorts, "Vox documentary" vertical style test (3 Dec 2026), after AK: "use Premium VOX format and Documentary
// formats with modern visual format rich motion graphics and strong storytelling".
// Built from the Vox Motion+ kit (reporter's desk: real document pages + highlighter, archive prints, torn paper,
// big serif words, ink panels), laid out for 1080x1920 inside the Shorts safe box (≈ x 90–990, y 230–1450).
// Subject: B4 "The cigar butt that built an empire". 15 s motion test, no voice. Stills at sf frames.
import React from "react";
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from "remotion";
import {C, F, ease, lin, outQuint, outBack, inOut, shake} from "./tokens";
import {useVoxFonts} from "./fonts";
import {PaperSurface, InkSurface, Finish, Halftone} from "./Texture";
import {DocPage} from "./DocPage";
import {PhotoPrint, StickerLabel, TornBlock} from "./Collage";
import {BigWord, BigNumber} from "./BigType";
import {Highlight, MarkerCircle} from "./Marker";
import cigar from "../../public/voxplus/docs/bh1989_cigar.json";

const W = 1080, H = 1920, FPS = 30;
type R = [number, number, number, number];
const rr = (k: string) => (cigar.rects as Record<string, number[][]>)[k].filter((r) => r[2] > 2) as R[];

// ---- shared Shorts chrome: series tag (top), caption card (safe zone), source line, footer ----
const SeriesTag: React.FC<{f: number; dark?: boolean}> = ({f, dark}) => {
  const o = ease(f, 2, 14, outQuint);
  return (
    <div style={{position: "absolute", top: 236, left: 0, width: W, display: "flex", justifyContent: "center", opacity: o}}>
      <div style={{fontFamily: F.mono, fontWeight: 600, fontSize: 26, letterSpacing: 6, color: dark ? "#EDE6D8" : C.ink, display: "flex", alignItems: "center", gap: 14}}>
        <div style={{width: 16, height: 16, background: C.highlight, boxShadow: "0 0 0 2px " + C.ink}}/>BUFFETT'S LESSONS · MOAT & MARGIN
      </div>
    </div>
  );
};
const Source: React.FC<{f: number; at: number; until: number; text: string; dark?: boolean}> = ({f, at, until, text, dark}) => {
  const o = Math.min(ease(f, at, at + 8), 1 - ease(f, until - 6, until));
  if (o <= 0) return null;
  return <div style={{position: "absolute", top: 290, left: 0, width: W, textAlign: "center", opacity: o * 0.85, fontFamily: F.mono,
    fontSize: 20, letterSpacing: 3, color: dark ? "#CFC8BA" : C.inkSoft}}>{text}</div>;
};
/** Caption: one phrase at a time, sans on a cream slab, key word on the highlighter. Leads the voice slightly. */
const Caption: React.FC<{f: number; at: number; until: number; text: string; key_?: string; dark?: boolean}> = ({f, at, until, text, key_, dark}) => {
  const o = Math.min(ease(f, at, at + 5, outQuint), 1 - ease(f, until - 4, until));
  if (o <= 0) return null;
  const parts = key_ ? text.split(key_) : [text];
  return (
    <div style={{position: "absolute", top: 1235, left: 90, width: 900, display: "flex", justifyContent: "center", opacity: o,
      transform: `translateY(${(1 - o) * 18}px)`}}>
      <div style={{fontFamily: F.sans, fontWeight: 800, fontSize: 58, lineHeight: 1.12, textAlign: "center", color: dark ? C.white : C.ink, letterSpacing: -0.5}}>
        {parts[0]}{key_ && <span style={{background: C.highlight, color: C.ink, padding: "0 6px", margin: "0 -2px", boxDecorationBreak: "clone"}}>{key_}</span>}{parts[1]}
      </div>
    </div>
  );
};
const Footer: React.FC<{dark?: boolean}> = ({dark}) => (
  <div style={{position: "absolute", top: 1400, left: 0, width: W, textAlign: "center", fontFamily: F.mono, fontSize: 18, letterSpacing: 2,
    color: dark ? "#9C968B" : C.grey}}>EDUCATION ONLY · NOT INVESTMENT ADVICE</div>
);

/** Slow documentary push on the whole layer (Ken Burns), with a little drift. */
const Push: React.FC<{f: number; a: number; b: number; s0?: number; s1?: number; ox?: number; oy?: number; children: React.ReactNode}> =
  ({f, a, b, s0 = 1, s1 = 1.06, ox = 540, oy = 760, children}) => {
    const s = lin(f, a, b, s0, s1, inOut);
    return <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</AbsoluteFill>;
  };

// beats (frames @30): A hook 0–96 · B letter 96–200 · C cigar 200–285 · D insurer 285–375 · E payoff 375–450
const A = 0, B = 96, Cg = 200, D = 285, E = 375, END = 450;

export const MMShortVoxB4: React.FC = () => {
  useVoxFonts();
  const f = useCurrentFrame();
  const dark = f >= D && f < E;
  const docW = 900, docImgW = cigar.w, docImgH = cigar.h;
  const docProps = {x: 540, y: 700, width: docW, imgW: docImgW, imgH: docImgH, rot: -1.2};
  const hit = shake(f, D + 18, 9, "ins");
  return (
    <AbsoluteFill style={{background: C.paper}}>
      {/* ---------- A + E: the mill (paper desk) ---------- */}
      {(f < D || f >= E) && (
        <AbsoluteFill>
          <PaperSurface tone="cream" drift={f * 0.02}/>
          {f < B + 10 && (
            <Push f={f} a={A} b={B + 10} s0={1.0} s1={1.08} oy={640}>
              <PhotoPrint f={f} src="media/loom_draper_1987.jpg" x={540} y={650} w={880} h={613} rot={-2.2} border={16}
                enter={{at: 0, mode: "drop", dur: 14}} exit={{at: B + 2, to: [-1300, -80], dur: 10}}
                crop={{s0: 1.12, s1: 1.0, fx: 0.55, fy: 0.5, dur: 110}} halftone={0.16}/>
              <StickerLabel f={f} text="1965 · A TEXTILE MILL" x={330} y={360} size={34} rot={-4}
                enter={{at: 16, mode: "pop"}} exit={{at: B, to: [-1300, -80], dur: 10}}/>
              <BigWord f={f} at={34} text="“TERRIBLE.”" x={540} y={1050} size={150} color={C.ink} mark={["TERRIBLE."]} markAt={48} out={B - 4}/>
            </Push>
          )}
          {f >= E && (
            <Push f={f} a={E} b={END} s0={1.0} s1={1.05} oy={700}>
              <PhotoPrint f={f} src="media/loom_draper_1987.jpg" x={540} y={580} w={600} h={418} rot={-2.5} border={12}
                enter={{at: E, mode: "slide", from: [-900, 0], dur: 12}} darken={lin(f, E + 20, E + 50, 0, 0.55)} halftone={0.2}/>
              <TornBlock f={f} x={560} y={1040} w={560} h={250} rot={1.8} color={C.wallBlue} enter={{at: E + 10, mode: "slide", from: [900, 0], dur: 12}} seed="ins"/>
              <div style={{position: "absolute", left: 560 - 260, top: 1040 - 92, width: 520, textAlign: "center", opacity: ease(f, E + 22, E + 32),
                fontFamily: F.serif, color: C.white, fontSize: 58, lineHeight: 1.05}}>National<br/>Indemnity<div style={{fontFamily: F.mono, fontSize: 22, letterSpacing: 3, marginTop: 14}}>1967 · INSURANCE</div></div>
              {/* the money line: mill → insurer */}
              <svg width={W} height={H} style={{position: "absolute", left: 0, top: 0}}>
                <path d="M 770 830 C 805 860, 795 890, 742 908" fill="none" stroke={C.markerRed} strokeWidth={9} strokeLinecap="round"
                  strokeDasharray={420} strokeDashoffset={420 * (1 - ease(f, E + 30, E + 46, outQuint))}/>
                <path d="M 742 878 L 736 908 L 766 914" fill="none" stroke={C.markerRed} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"
                  opacity={ease(f, E + 44, E + 48)}/>
              </svg>
              <StickerLabel f={f} text="THE MILL CLOSED · 1985" x={430} y={830} size={30} rot={-3} enter={{at: E + 34, mode: "pop"}}/>
            </Push>
          )}
        </AbsoluteFill>
      )}

      {/* ---------- B + C: the 1989 letter on the desk ---------- */}
      {f >= B - 4 && f < D && (
        <AbsoluteFill>
          <PaperSurface tone="kraft" drift={f * 0.02}/>
          <Push f={f} a={B} b={D} s0={1.0} s1={1.16} ox={540} oy={f < Cg ? 640 : 900}>
            <DocPage f={f} src="docs/bh1989_cigar.png" {...docProps} stack={2} ink={0.9}
              enter={{at: B - 4, mode: "slide-up", dur: 14}}
              highlights={[{rects: rr("My first mistake, of course, was in buying control of Berkshire"), at: B + 22, dur: 12},
                {rects: rr("the price looked cheap"), at: B + 52, dur: 10},
                {rects: rr("\"cigar butt\" approach to investing"), at: Cg + 8, dur: 16}]}
              circles={[{rect: rr("\"cigar butt\" approach to investing")[0], at: Cg + 30, dur: 14}]}
              focus={f >= Cg ? {rect: rr("\"cigar butt\" approach to investing")[0], at: Cg, blur: 3, dur: 14} : undefined}/>
          </Push>
          {f >= Cg + 36 && (
            <StickerLabel f={f} text="ONE LAST PUFF. THEN NOTHING." x={560} y={1065} size={40} rot={-2.5} enter={{at: Cg + 36, mode: "pop"}}/>
          )}
        </AbsoluteFill>
      )}

      {/* ---------- D: the number on the ink stage ---------- */}
      {dark && (
        <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px)`}}>
          <InkSurface glow={0.1}/>
          <div style={{position: "absolute", top: 470, left: 0, width: W, textAlign: "center", fontFamily: F.mono, fontSize: 28, letterSpacing: 5,
            color: "#CFC8BA", opacity: ease(f, D + 4, D + 14)}}>1967 · BERKSHIRE BUYS AN INSURER</div>
          <BigNumber f={f} at={D + 8} from={0} to={8.6} decimals={1} dur={20} x={540} y={760} size={250} color={C.highlightPrint} prefix="$" suffix="M"
            sub="NATIONAL INDEMNITY" subColor="#CFC8BA"/>
          <Halftone size={6} opacity={0.08} color="#fff"/>
        </AbsoluteFill>
      )}

      {/* ---------- chrome ---------- */}
      <SeriesTag f={f} dark={dark}/>
      <Source f={f} at={B} until={D} text="SOURCE: BERKSHIRE HATHAWAY 1989 LETTER"/>
      <Source f={f} at={D} until={END} text="SOURCE: BERKSHIRE HATHAWAY 2014 LETTER" dark={dark}/>
      <Caption f={f} at={4} until={B - 2} text="His empire began with a business he called terrible." key_="terrible."/>
      <Caption f={f} at={B + 2} until={Cg - 2} text="It looked cheap. He later called it his first mistake." key_="first mistake."/>
      <Caption f={f} at={Cg + 2} until={D - 2} text="A cigar butt: one last puff." key_="cigar butt"/>
      <Caption f={f} at={D + 2} until={E - 2} text="But in 1967, Berkshire bought a small insurer." key_="small insurer." dark/>
      <Caption f={f} at={E + 2} until={END} text="The mill wasn't the prize. It paid for the prize." key_="paid for the prize."/>
      <Footer dark={dark}/>
      <Finish f={f} grain={0.07} vignette={0.2} dark={dark}/>
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <Composition id="MMSV-b4-style" component={MMShortVoxB4} durationInFrames={END} fps={FPS} width={W} height={H}/>
);
registerRoot(Root);
