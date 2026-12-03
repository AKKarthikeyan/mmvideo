// M&M Shorts engine, "Vox documentary" vertical look (3 Dec 2026). AK approved the B4 style test with three changes:
//   1. on filing frames the highlighter must visibly MOVE (a marker nib rides the stroke, on the page and on the quote),
//   2. the highlighted words must read BOLD / BIGGER (a pull-quote card lifts them off the page),
//   3. whenever a filing is on screen, a MOVING photo collage sits with it.
// v2 look = DEFAULT from 3 Dec (AK "roll out", then "add all"): on twos, boiled edges, ink quote band, reading-pace pen, focus blur,
//   callout wash + camera peak, archive photo look, screen/map/roll scenes. Pieces in VoxV2.tsx; old look = composition "mmsv1-<id>".
//   Check: python3 scripts/mmsv_lookaway.py <id>  (squint-test contact sheet). Silent test Short: mmsv-zz-v2test (test_v2.json, never upload).
// Data: public/hand/mmsv/pack.json (written by scripts/mmsv_pack.py). One composition per Short: "mmsv-<id>".
// Layout (1080x1920): series tag y≈236, source y≈290, picture zone y≈330–1150, caption y≈1235, disclaimer y≈1400.
import React from "react";
import {AbsoluteFill, Audio, Easing, Sequence, staticFile, useCurrentFrame} from "remotion";
import {C, F, V, ease, lin, outQuint, outBack, inOut, clamp01, spr, shake} from "./tokens";
import {useVoxFonts} from "./fonts";
import {PaperSurface, InkSurface, Finish, Halftone} from "./Texture";
import {DocPage, docPoint} from "./DocPage";
import {PhotoPrint, StickerLabel, TornBlock} from "./Collage";
import {BigWord, BigNumber} from "./BigType";
import {MarkerCircle, Rect} from "./Marker";
import {SfxTrack, MusicBed, Cue} from "./Sound";
import packJson from "../../public/hand/mmsv/pack.json";
import testJson from "../../public/hand/mmsv/test_v2.json";
import {V2, twos, Ping, RollYear, ScreenFrame} from "./VoxV2";
import {MapRoute, useGeo, fitProjection} from "./MapRoute";
import d_b2 from "../../public/voxplus/docs/mmsv_b2_dexter.json";
import d_b3 from "../../public/voxplus/docs/mmsv_b3_market.json";
import d_b4 from "../../public/voxplus/docs/bh1989_cigar.json";
import d_b6f from "../../public/voxplus/docs/mmsv_b6_fees.json";
import d_b6s from "../../public/voxplus/docs/mmsv_b6_score.json";
import d_b7 from "../../public/voxplus/docs/mmsv_b7_circle.json";
import d_b8 from "../../public/voxplus/docs/mmsv_b8_kind.json";

export const FPS = 30, W = 1080, H = 1920;
// v2 test (3 Dec): Vox upgrades — see Moat and Margin/Docs/2026-12-03_Vox_Look_Upgrades_from_Creators.md
const easeIn3 = Easing.in(Easing.cubic);
/** Boiled rough edges: the displacement noise is re-seeded 4x a second. */
const RoughDefs: React.FC<{f: number}> = ({f}) => {
  const seed = Math.floor((f / FPS) * 4);
  return (
    <svg width={0} height={0} style={{position: "absolute"}}>
      <defs>
        {([["mmRough", 1.6, 0.03], ["mmRough3", 3, 0.045]] as [string, number, number][]).map(([id, sc, bf]) => (
          <filter key={id} id={id} x="-3%" y="-3%" width="106%" height="106%">
            <feTurbulence type="fractalNoise" baseFrequency={bf} numOctaves={2} seed={seed}/>
            <feDisplacementMap in="SourceGraphic" scale={sc} xChannelSelector="R" yChannelSelector="G"/>
          </filter>
        ))}
      </defs>
    </svg>
  );
};
const PAD = 0.28, TAIL = 0.5, LEAD = 3;
const DOCS: Record<string, {w: number; h: number; rects: Record<string, number[][]>}> = {
  mmsv_b2_dexter: d_b2, mmsv_b3_market: d_b3, bh1989_cigar: d_b4, mmsv_b6_fees: d_b6f, mmsv_b6_score: d_b6s, mmsv_b7_circle: d_b7, mmsv_b8_kind: d_b8,
} as any;
const docSrc = (k: string) => `docs/${k}.png`;

type Ph = {src: string; ar: number; label?: string};
type Vis = Record<string, any> & {t: string; s?: string};
type Beat = {key: string; say: string; cap: string; hl?: string; sec: number; v: Vis};
type Short = {id: string; series: string; src: string; beats: Beat[]; mute?: boolean};
// test_v2.json holds a silent test Short (mute) that exercises the v2-only scenes (screen, map, roll)
export const PACK: Record<string, Short> = {...(packJson as any), ...(testJson as any)};

export const timing = (s: Short) => {
  const starts: number[] = [], lens: number[] = [];
  let t = 0;
  s.beats.forEach((b, i) => {
    const n = Math.round((b.sec + (i === s.beats.length - 1 ? TAIL : PAD)) * FPS);
    starts.push(t); lens.push(n); t += n;
  });
  return {starts, lens, TOTAL: t};
};

// ---------------------------------------------------------------- chrome
const SeriesTag: React.FC<{f: number; text: string; dark?: boolean}> = ({f, text, dark}) => (
  <div style={{position: "absolute", top: 236, left: 0, width: W, display: "flex", justifyContent: "center", opacity: ease(f, 2, 14, outQuint)}}>
    <div style={{fontFamily: F.mono, fontWeight: 600, fontSize: 26, letterSpacing: 6, color: dark ? "#EDE6D8" : C.ink, display: "flex", alignItems: "center", gap: 14}}>
      <div style={{width: 16, height: 16, background: C.highlight, boxShadow: "0 0 0 2px " + C.ink}}/>{text} · MOAT & MARGIN
    </div>
  </div>
);
const SourceLine: React.FC<{text: string; dark?: boolean}> = ({text, dark}) => (
  <div style={{position: "absolute", top: 290, left: 60, width: W - 120, textAlign: "center", opacity: 0.85, fontFamily: F.mono,
    fontSize: 20, letterSpacing: 3, color: dark ? "#CFC8BA" : C.inkSoft}}>{text}</div>
);
const Caption: React.FC<{f: number; at: number; until: number; text: string; hl?: string; dark?: boolean}> = ({f, at, until, text, hl, dark}) => {
  const o = Math.min(ease(f, at, at + 5, outQuint), 1 - ease(f, until - 3, until));
  if (o <= 0) return null;
  const i = hl ? text.indexOf(hl) : -1;
  const parts = i >= 0 ? [text.slice(0, i), hl!, text.slice(i + hl!.length)] : [text, "", ""];
  return (
    <div style={{position: "absolute", top: 1200, left: 80, width: 920, height: 190, display: "flex", alignItems: "center", justifyContent: "center",
      opacity: o, transform: `translateY(${(1 - o) * 18}px)`}}>
      <div style={{fontFamily: F.sans, fontWeight: 800, fontSize: 58, lineHeight: 1.13, textAlign: "center", color: dark ? C.white : C.ink, letterSpacing: -0.5}}>
        {parts[0]}{parts[1] && <span style={{background: C.highlight, color: C.ink, padding: "0 6px", margin: "0 -2px", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone"}}>{parts[1]}</span>}{parts[2]}
      </div>
    </div>
  );
};
const Footer: React.FC<{dark?: boolean}> = ({dark}) => (
  <div style={{position: "absolute", top: 1404, left: 0, width: W, textAlign: "center", fontFamily: F.mono, fontSize: 18, letterSpacing: 2,
    color: dark ? "#9C968B" : C.grey}}>EDUCATION ONLY · NOT INVESTMENT ADVICE</div>
);
const Push: React.FC<{f: number; a: number; b: number; s0?: number; s1?: number; ox?: number; oy?: number; children: React.ReactNode}> =
  ({f, a, b, s0 = 1, s1 = 1.06, ox = 540, oy = 760, children}) => (
    <AbsoluteFill style={{transform: `scale(${lin(f, a, b, s0, s1, inOut)})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</AbsoluteFill>
  );

/** A chisel highlighter pen (tip at 0,0), tilted, with a tiny bob while it writes. */
const Nib: React.FC<{x: number; y: number; scale?: number; f: number}> = ({x, y, scale = 1, f}) => (
  <svg width={90} height={200} viewBox="-20 -170 90 200" style={{position: "absolute", left: x - 20 * scale, top: y - 170 * scale + Math.sin(f * 1.3) * 2,
    width: 90 * scale, height: 200 * scale, overflow: "visible", filter: "drop-shadow(4px 8px 6px rgba(20,12,4,0.35))"}}>
    <g transform="rotate(28)">
      <polygon points="-7,0 7,-4 9,-26 -9,-26" fill="#F2D400" stroke={C.ink} strokeWidth={3}/>
      <rect x={-15} y={-150} width={30} height={126} rx={7} fill="#2B2824" stroke={C.ink} strokeWidth={3}/>
      <rect x={-15} y={-60} width={30} height={14} fill="#FFE81A"/>
      <rect x={-9} y={-142} width={6} height={70} rx={3} fill="rgba(255,255,255,0.22)"/>
    </g>
  </svg>
);

// ---------------------------------------------------------------- the pull-quote: big bold words, highlighter + nib moving across
const PER_LINE = 13;
const QuoteCard: React.FC<{f: number; at: number; until: number; text: string; dark?: boolean; y?: number}> = ({f, at, until, text, dark, y = 1118}) => {
  const v2 = React.useContext(V2);
  if (v2) f = twos(f);
  if (f < at) return null;
  const k = spr(f, at, 12, 170), o = Math.min(clamp01(k * 2), 1 - ease(f, until - 3, until));
  if (o <= 0) return null;
  const lines = text.split("|"), w0 = at + 8;
  return (
    <div style={{position: "absolute", top: y, left: 70, width: 940, display: "flex", justifyContent: "center", opacity: o,
      transform: `translateY(${(1 - k) * 40}px) scale(${0.9 + 0.1 * k}) rotate(-1deg)`}}>
      <div style={{background: v2 ? "#F8F1E1" : "#FFFDF8", padding: "26px 34px 30px", boxShadow: `10px 12px 0 ${C.ink}`, border: `4px solid ${C.ink}`, maxWidth: 940, textAlign: "left",
        filter: v2 ? "url(#mmRough3)" : undefined}}>
        {lines.map((ln, i) => {
          const p = clamp01((f - w0 - i * PER_LINE) / PER_LINE);
          const writing = p > 0 && (p < 1 || (i === lines.length - 1 && f < w0 + (i + 1) * PER_LINE + 8));
          return (
            <div key={i} style={{display: "block", lineHeight: 1.08}}>
              <span style={{position: "relative", display: "inline-block", fontFamily: F.sans, fontWeight: 900, fontSize: 64, letterSpacing: -1, color: C.ink,
                ...(v2 ? {isolation: "isolate"} : {backgroundImage: `linear-gradient(${C.highlight}, ${C.highlight})`, backgroundRepeat: "no-repeat",
                backgroundSize: `${p * 100}% 72%`, backgroundPosition: "0 78%"}), padding: "0 6px"}}>
                {i === 0 ? "“" : ""}{ln}{i === lines.length - 1 ? "”" : ""}
                {v2 && p > 0 && <span style={{position: "absolute", left: -4, top: "20%", height: "70%", width: `calc(${p * 100}% + 8px)`, background: C.highlight,
                  mixBlendMode: "multiply", opacity: 0.9, borderRadius: "3px 9px 4px 11px", transform: `rotate(${i % 2 ? 0.6 : -0.5}deg)`}}/>}
                {writing && <span style={{position: "absolute", left: `${p * 100}%`, top: "86%"}}><Nib x={0} y={0} f={f} scale={0.8}/></span>}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- scene helpers
type SceneProps = {f: number; beats: Beat[]; starts: number[]; dur: number};
const aspectBox = (ar: number, maxW: number, maxH: number) => (maxW / ar <= maxH ? {w: maxW, h: maxW / ar} : {w: maxH * ar, h: maxH});

/** The moving collage: prints that slide in one by one and keep drifting (counter-directions), with labels. */
const Collage: React.FC<{f: number; photos: Ph[]; at: number[]; band: [number, number]; dark?: boolean}> = ({f, photos, at, band, dark}) => {
  const slots = [[300, -4], [770, 3.5], [540, -1.5], [250, 2.5], [820, -3]];
  return (
    <>
      {photos.map((ph, i) => {
        const t0 = at[i] ?? at[at.length - 1] + i * 8;
        if (f < t0) return null;
        const [sx, rot] = slots[i % slots.length];
        const maxH = band[1] - band[0];
        const b = aspectBox(ph.ar, i === 2 ? 520 : 470, maxH * (i === 2 ? 0.95 : 0.85));
        const drift = (i % 2 ? -1 : 1) * (f - t0) * 0.45;
        const yy = band[0] + maxH / 2 + (i === 2 ? 30 : i % 2 ? 20 : -10);
        return (
          <React.Fragment key={i}>
            <PhotoPrint f={f} src={ph.src} x={sx + drift} y={yy} w={b.w} h={b.h} rot={rot} border={11} tape={i % 2 === 0}
              enter={{at: t0, mode: "slide", from: [i % 2 ? 900 : -900, 60], dur: 11, rot0: i % 2 ? 8 : -8}}
              crop={{s0: 1.14, s1: 1.0, fx: 0.5, fy: 0.5, dur: 140}} halftone={0.16} darken={dark ? 0.35 : 0}/>
            {ph.label && <StickerLabel f={f} text={ph.label} x={sx + drift} y={yy + b.h / 2 + 6} size={26} rot={rot * 0.6} enter={{at: t0 + 8, mode: "pop"}}/>}
          </React.Fragment>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- scenes
const PhotoScene: React.FC<SceneProps> = ({f, beats, starts, dur}) => {
  const v0 = beats[0].v, main: Ph = v0.ph;
  const extras: Ph[] = []; const extraAt: number[] = [];
  beats.forEach((bt, i) => (bt.v.extra || []).forEach((p: Ph) => { extras.push(p); extraAt.push(starts[i] + 4); }));
  const b = extras.length ? aspectBox(main.ar, 800, 440) : aspectBox(main.ar, 880, 520), my = extras.length ? 600 : 690;
  const wordBeat = [...beats.keys()].filter((i) => beats[i].v.word).pop();
  return (
    <AbsoluteFill>
      <PaperSurface tone="cream" drift={f * 0.02}/>
      <Push f={f} a={0} b={dur} s0={1.0} s1={1.08} oy={640}>
        <PhotoPrint f={f} src={main.src} x={540} y={my} w={b.w} h={b.h} rot={-2.2} border={16}
          enter={{at: 0, mode: "drop", dur: 14}} crop={{s0: 1.14, s1: 1.0, fx: 0.55, fy: 0.5, dur: dur}} halftone={0.16}
          darken={v0.darkenAt != null ? lin(f, starts[v0.darkenAt], starts[v0.darkenAt] + 20, 0, 0.5) : 0}/>
        {main.label && <StickerLabel f={f} text={main.label} x={main.label.length > 18 ? 540 : 330} y={my - b.h / 2 + 10} size={34} rot={-4} enter={{at: 14, mode: "pop"}}/>}
        {extras.map((p, i) => {
          const bb = aspectBox(p.ar, 440, 290), x = i % 2 ? 330 : 750, y = 950 + (i % 2) * 30;
          return (
            <React.Fragment key={i}>
              <PhotoPrint f={f} src={p.src} x={x + (i % 2 ? 1 : -1) * (f - extraAt[i]) * 0.4} y={y} w={bb.w} h={bb.h} rot={i % 2 ? -3.5 : 3} border={11}
                enter={{at: extraAt[i], mode: "slide", from: [i % 2 ? -900 : 900, 40], dur: 11}} crop={{s0: 1.12, s1: 1, dur: 120}}/>
              {p.label && <StickerLabel f={f} text={p.label} x={x} y={y + bb.h / 2} size={26} rot={-2} enter={{at: extraAt[i] + 8, mode: "pop"}}/>}
            </React.Fragment>
          );
        })}
      </Push>
      {wordBeat != null && (!extras.length || f < extraAt[0] - 2) && (
        <BigWord maxWidth={940} f={f} at={starts[wordBeat] + 6} text={beats[wordBeat].v.word} x={540} y={1060} size={beats[wordBeat].v.wsize ?? 140} color={C.ink}
          mark={beats[wordBeat].v.mark ? [beats[wordBeat].v.mark] : undefined} markAt={starts[wordBeat] + 18} out={extras.length ? extraAt[0] - 6 : undefined}/>
      )}
    </AbsoluteFill>
  );
};

const DocScene: React.FC<SceneProps & {cues: Cue[]; base: number}> = ({f, beats, starts, dur}) => {
  const v0 = beats[0].v, D = DOCS[v0.doc];
  const rr = (k: string) => (D.rects[k] || []).filter((r) => r[2] > 2) as Rect[];
  const photos: Ph[] = v0.collage || [];
  const colAt = photos.map((_, i) => (i < beats.length ? starts[i] + (i === 0 ? 0 : 4) : starts[beats.length - 1] + 10 + i * 10));
  const wide = D.w / D.h > 3;
  const pageW = v0.pageW ?? (wide ? 1750 : 960), pageY = v0.pageY ?? 830;
  const marks = beats.map((b, i) => ({hl: b.v.hl as string | undefined, at: starts[i] + 6, circle: b.v.circle})).filter((m) => m.hl);
  const v2on = React.useContext(V2), pace = v2on ? Easing.linear : inOut;   // v2: the pen moves at reading pace
  const base = {x: 540, y: pageY, width: pageW, imgW: D.w, imgH: D.h, rot: -1.1};
  const lim = Math.max(0, (pageW - 980) / 2);
  const target = (m?: {hl?: string}) => {
    if (!m || !wide) return 540;
    const r = rr(m.hl!)[0], c = docPoint(base, r[0] + r[2] / 2, r[1]);
    return 540 + Math.max(-lim, Math.min(lim, 540 - c.x));
  };
  const mi = marks.findIndex((m) => f < m.at - 4), ci = mi < 0 ? marks.length - 1 : Math.max(0, mi - 1);
  const px = marks.length ? lin(f, marks[ci].at - 6, marks[ci].at + 10, target(marks[Math.max(0, ci - 1)]), target(marks[ci]), inOut) : 540;
  const pp = {...base, x: px};
  // camera aims at the line being marked now
  const cur = [...marks].reverse().find((m) => f >= m.at - 4) || marks[0];
  const aim = cur ? docPoint(pp, rr(cur.hl!)[0][0] + rr(cur.hl!)[0][2] / 2, rr(cur.hl!)[0][1]) : {x: 540, y: pageY};
  // nib on the page: rides the current highlight stroke
  let nib: {x: number; y: number} | null = null;
  for (const m of marks) {
    const rs = rr(m.hl!), tot = rs.reduce((s, r) => s + r[2], 0), d = 10 * rs.length;
    const g = ease(f, m.at, m.at + d, pace) * tot;
    if (f >= m.at && f <= m.at + d + 6) {
      let acc = 0;
      for (const r of rs) { if (g <= acc + r[2] || r === rs[rs.length - 1]) { const px = r[0] + Math.min(r[2], g - acc); nib = docPoint(pp, px, r[1] + r[3] * 0.85); break; } acc += r[2]; }
    }
  }
  const k = pageW / D.w;
  const v2 = React.useContext(V2);
  // v2: once a line is marked, HARD-CUT a wash over the page except that line; the camera eases IN to peak on that frame
  const calls = marks.map((m, i) => ({rs: rr(m.hl!), at: m.at + 10 * rr(m.hl!).length + 2, end: i + 1 < marks.length ? marks[i + 1].at - 2 : 1e9}));
  const live = v2 ? calls.find((c) => f >= c.at && f < c.end) : undefined;
  let hole: {x: number; y: number; w: number; h: number} | null = null;
  if (live) {
    const pts = live.rs.flatMap((r) => [docPoint(pp, r[0], r[1]), docPoint(pp, r[0] + r[2], r[1] + r[3])]);
    const x0 = Math.min(...pts.map((q) => q.x)), x1 = Math.max(...pts.map((q) => q.x)), y0 = Math.min(...pts.map((q) => q.y)), y1 = Math.max(...pts.map((q) => q.y));
    hole = {x: x0 - 22, y: y0 - 16, w: x1 - x0 + 44, h: y1 - y0 + 32};
  }
  const peak = v2 ? 1 + calls.reduce((s, c) => s + 0.06 * easeIn3(clamp01((f - (c.at - 16)) / 16)), 0) : 1;
  return (
    <AbsoluteFill>
      <PaperSurface tone="kraft" drift={f * 0.02}/>
      {/* collage behind/above the page, always moving */}
      <Collage f={f} photos={photos} at={colAt} band={[340, Math.min(pageY - 60, 700)]}/>
      <Push f={f} a={0} b={dur} s0={1.0} s1={1.1} ox={aim.x} oy={aim.y}>
       <AbsoluteFill style={{transform: `scale(${peak})`, transformOrigin: `${aim.x}px ${aim.y}px`}}>
        <DocPage f={f} src={docSrc(v0.doc)} {...pp} stack={2} ink={0.92} enter={{at: 2, mode: "slide-up", dur: 14}}
          highlights={marks.map((m) => ({rects: rr(m.hl!), at: m.at, dur: 10, e: pace}))}
          circles={marks.filter((m) => m.circle).map((m) => ({rect: rr(m.hl!)[0], at: m.at + 10 * rr(m.hl!).length + 4, dur: 14}))}/>
        {v2 && marks.length > 0 && f >= marks[0].at - 2 && (() => {
          // focus blur: sharp around the line the voice is on, soft elsewhere (never over the line being read)
          const o = ease(f, marks[0].at - 2, marks[0].at + 10);
          const m = `radial-gradient(ellipse 560px 150px at ${aim.x}px ${aim.y + 14}px, transparent 45%, black 100%)`;
          return <div style={{position: "absolute", inset: 0, opacity: o, backdropFilter: "blur(2.4px)", WebkitBackdropFilter: "blur(2.4px)", maskImage: m, WebkitMaskImage: m}}/>;
        })()}
        {hole && (() => {
          const cs = [docPoint(pp, 0, 0), docPoint(pp, D.w, 0), docPoint(pp, 0, D.h), docPoint(pp, D.w, D.h)];
          const bx = Math.min(...cs.map((q) => q.x)), by = Math.min(...cs.map((q) => q.y));
          const bw = Math.max(...cs.map((q) => q.x)) - bx, bh = Math.max(...cs.map((q) => q.y)) - by;
          return (
            <div style={{position: "absolute", left: bx, top: by, width: bw, height: bh, overflow: "hidden"}}>
              <div style={{position: "absolute", left: hole.x - bx, top: hole.y - by, width: hole.w, height: hole.h, borderRadius: 14,
                boxShadow: "0 0 40px 3000px rgba(248,243,232,0.62)"}}/>
            </div>
          );
        })()}
        {nib && <Nib x={nib.x} y={nib.y} f={f} scale={Math.max(0.55, Math.min(1, k * 2.4))}/>}
       </AbsoluteFill>
      </Push>
    </AbsoluteFill>
  );
};

const InkHeader: React.FC<{f: number; text?: string; at: number}> = ({f, text, at}) => text ? (
  <div style={{position: "absolute", top: 420, left: 60, width: W - 120, textAlign: "center", fontFamily: F.mono, fontSize: 28, letterSpacing: 5,
    color: "#CFC8BA", opacity: ease(f, at + 2, at + 12)}}>{text}</div>
) : null;

const NumScene: React.FC<SceneProps> = ({f, beats, starts}) => {
  const v = beats[0].v, hit = shake(f, 26, 8, "n");
  return (
    <AbsoluteFill style={{transform: `translate(${hit.x}px, ${hit.y}px)`}}>
      <InkSurface glow={0.1}/>
      {v.ph && <PhotoPrint f={f} src={v.ph.src} x={540} y={600} w={aspectBox(v.ph.ar, 560, 330).w} h={aspectBox(v.ph.ar, 560, 330).h} rot={-2} border={10}
        enter={{at: 0, mode: "slide", from: [-900, 0], dur: 10}} crop={{s0: 1.12, s1: 1, dur: 120}} darken={0.45}/>}
      {v.roll ? <RollYear f={f} at={4} items={v.roll} x={540} y={470}/> : <InkHeader f={f} text={v.kicker} at={0}/>}
      <BigNumber f={f} at={8} from={v.from ?? 0} to={v.to} decimals={v.dec ?? 0} dur={20} x={540} y={v.ph ? 930 : 760} size={v.size ?? 240}
        color={C.highlightPrint} prefix={v.pre ?? ""} suffix={v.suf ?? ""} sub={v.sub} subColor="#CFC8BA"/>
      <Halftone size={6} opacity={0.07} color="#fff"/>
    </AbsoluteFill>
  );
};

const BarsScene: React.FC<SceneProps> = ({f, beats, starts}) => {
  const v = beats[0].v, bars: {label: string; value: number; text: string; key?: boolean}[] = v.bars;
  const max = v.max ?? Math.max(...bars.map((b) => b.value)), base = 1110, HMAX = 560, bw = 250, gap = 110;
  const x0 = 540 - (bars.length * bw + (bars.length - 1) * gap) / 2;
  const showAt = (i: number) => (v.together ? 6 : (starts[Math.min(i, beats.length - 1)] ?? 0) + 6);
  const rulerBeat = beats.findIndex((b) => b.v.ruler);
  return (
    <AbsoluteFill>
      <InkSurface glow={0.1}/>
      <InkHeader f={f} text={v.kicker} at={0}/>
      {bars.map((b, i) => {
        const t = ease(f, showAt(i), showAt(i) + 22, outQuint), h = (b.value / max) * HMAX * t, x = x0 + i * (bw + gap);
        if (f < showAt(i)) return null;
        return (
          <React.Fragment key={i}>
            <div style={{position: "absolute", left: x, top: base - h, width: bw, height: h, background: b.key ? C.highlightPrint : "#8C877F",
              boxShadow: "0 0 0 3px rgba(0,0,0,0.4)"}}/>
            <div style={{position: "absolute", left: x - 40, width: bw + 80, top: base - h - 96, textAlign: "center", fontFamily: F.serif, fontSize: 84,
              color: b.key ? C.highlightPrint : "#E6E0D4", opacity: t}}>{b.text}</div>
            <div style={{position: "absolute", left: x - 60, width: bw + 120, top: base + 18, textAlign: "center", fontFamily: F.sans, fontWeight: 800, fontSize: 30,
              letterSpacing: 1, color: "#E6E0D4", textTransform: "uppercase", lineHeight: 1.15, opacity: t}}>{b.label}</div>
          </React.Fragment>
        );
      })}
      <div style={{position: "absolute", left: 120, width: 840, top: base, height: 4, background: "#CFC8BA"}}/>
      {rulerBeat >= 0 && f >= starts[rulerBeat] && (() => {
        const t = ease(f, starts[rulerBeat] + 4, starts[rulerBeat] + 20, outQuint), y = base - HMAX * (bars[0].value / max) - 10;
        return <div style={{position: "absolute", left: 100, top: y, width: 880 * t, height: 0, borderTop: `6px dashed ${C.markerRed}`}}/>;
      })()}
    </AbsoluteFill>
  );
};

const CardScene: React.FC<SceneProps> = ({f, beats, starts, dur}) => {
  const v = beats[0].v, ph: Ph | undefined = v.ph;
  const pb = ph ? aspectBox(ph.ar, 600, 420) : {w: 0, h: 0};
  const cardAt = beats.length > 1 && v.cardBeat != null ? starts[v.cardBeat] : 10;
  const cy = ph ? 1040 : v.collage ? 930 : 760;
  return (
    <AbsoluteFill>
      <PaperSurface tone="cream" drift={f * 0.02}/>
      {v.collage && <Collage f={f} photos={v.collage} at={v.collage.map((_: Ph, i: number) => i * 9)} band={[340, 760]}/>}
      <Push f={f} a={0} b={dur} s0={1.0} s1={1.05} oy={760}>
        {ph && <PhotoPrint f={f} src={ph.src} x={540} y={590} w={pb.w} h={pb.h} rot={-2.5} border={12} enter={{at: 0, mode: "slide", from: [-900, 0], dur: 12}}
          darken={v.dark ? lin(f, cardAt + 10, cardAt + 40, 0, 0.55) : 0} crop={{s0: 1.12, s1: 1, dur}} halftone={0.2}/>}
        {v.label && <StickerLabel f={f} text={v.label} x={430} y={590 + pb.h / 2 + 30} size={30} rot={-3} enter={{at: cardAt + 4, mode: "pop"}}/>}
        <TornBlock f={f} x={560} y={cy} w={600} h={260} rot={1.8} color={v.color === "red" ? C.markerRed : v.color === "ink" ? C.inkSoft : C.wallBlue}
          enter={{at: cardAt, mode: "slide", from: [900, 0], dur: 12}} seed={v.title}/>
        <div style={{position: "absolute", left: 560 - 280, top: cy - 96, width: 560, height: 190, display: "flex", flexDirection: "column", justifyContent: "center",
          textAlign: "center", opacity: ease(f, cardAt + 10, cardAt + 20), fontFamily: F.serif, color: C.white, fontSize: v.tsize ?? 62, lineHeight: 1.04}}>
          {String(v.title).split("|").map((t: string, i: number) => <div key={i}>{t}</div>)}{v.sub && <div style={{fontFamily: F.mono, fontSize: 22, letterSpacing: 3, marginTop: 14}}>{v.sub}</div>}
        </div>
        {ph && (
          <svg width={W} height={H} style={{position: "absolute", left: 0, top: 0}}>
            <path d="M 770 830 C 805 860, 795 890, 742 908" fill="none" stroke={C.markerRed} strokeWidth={9} strokeLinecap="round"
              strokeDasharray={420} strokeDashoffset={420 * (1 - ease(f, cardAt + 20, cardAt + 36, outQuint))}/>
            <path d="M 742 878 L 736 908 L 766 914" fill="none" stroke={C.markerRed} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, cardAt + 34, cardAt + 38)}/>
          </svg>
        )}
      </Push>
    </AbsoluteFill>
  );
};

const WordScene: React.FC<SceneProps> = ({f, beats, starts, dur}) => {
  const v = beats[0].v;
  return (
    <AbsoluteFill>
      <PaperSurface tone="cream" drift={f * 0.02}/>
      {v.collage && <Collage f={f} photos={v.collage} at={v.collage.map((_: Ph, i: number) => i * 10)} band={[340, 700]}/>}
      <Push f={f} a={0} b={dur} s0={1} s1={1.05} oy={900}>
        <BigWord maxWidth={960} f={f} at={6} text={(v.lines as string[]).join(" ")} x={540} y={v.collage ? 900 : 760} size={v.size ?? 150} color={C.ink}
          stagger={4} mark={v.mark ? [v.mark] : undefined} markAt={22}/>
      </Push>
    </AbsoluteFill>
  );
};

/** Circle of competence: an ink circle; photos inside (businesses you can judge) stay sharp, outside ones grey and drift away. */
const CircleScene: React.FC<SceneProps> = ({f, beats, starts, dur}) => {
  const v = beats[0].v, cx = 540, cy = 760, r = 300;
  const ins: Ph[] = v.inside || [], outs: Ph[] = v.outside || [];
  const inAt = starts[Math.min(v.insideBeat ?? 1, beats.length - 1)], outAt = starts[Math.min(v.outsideBeat ?? 2, beats.length - 1)];
  const bBeat = beats.findIndex((b) => b.v.boundary);
  const draw = ease(f, 4, 30, inOut), circ = 2 * Math.PI * r;
  const bw = bBeat >= 0 ? lin(f, starts[bBeat] + 4, starts[bBeat] + 18, 10, 22) : 10;
  const bCol = bBeat >= 0 && f >= starts[bBeat] + 4 ? C.markerRed : C.ink;
  return (
    <AbsoluteFill>
      <PaperSurface tone="cream" drift={f * 0.02}/>
      <Push f={f} a={0} b={dur} s0={1} s1={1.06} oy={cy}>
        {outs.map((p, i) => {
          const a = (i / outs.length) * Math.PI * 2 + 0.6, d = r + 150 + Math.min(70, (f - outAt) * 0.5), b = aspectBox(p.ar, 230, 170);
          if (f < outAt) return null;
          return <div key={"o" + i} style={{filter: "grayscale(1) opacity(0.55)"}}>
            <PhotoPrint f={f} src={p.src} x={cx + Math.cos(a) * d} y={Math.max(430, Math.min(1080, cy + Math.sin(a) * d * 0.95))} w={b.w} h={b.h} rot={(i % 2 ? 1 : -1) * 6} border={8} tape={false}
              enter={{at: outAt + i * 4, mode: "pop"}}/>
          </div>;
        })}
        <svg width={W} height={H} style={{position: "absolute", left: 0, top: 0, overflow: "visible"}}>
          <circle cx={cx} cy={cy} r={r} fill="rgba(255,242,0,0.10)" stroke={bCol} strokeWidth={bw} strokeLinecap="round"
            strokeDasharray={circ} strokeDashoffset={circ * (1 - draw)} transform={`rotate(-90 ${cx} ${cy})`}/>
        </svg>
        {ins.map((p, i) => {
          const pos = [[-110, -90], [120, -60], [-40, 120]][i % 3], b = aspectBox(p.ar, 250, 190);
          return <PhotoPrint key={"i" + i} f={f} src={p.src} x={cx + pos[0]} y={cy + pos[1]} w={b.w} h={b.h} rot={(i % 2 ? 1 : -1) * 4} border={9} tape={i === 0}
            enter={{at: inAt + i * 5, mode: "drop"}} crop={{s0: 1.1, s1: 1, dur: 100}}/>;
        })}
        {v.inLabel && <StickerLabel f={f} text={v.inLabel} x={cx} y={cy + r - 40} size={28} enter={{at: inAt + 12, mode: "pop"}}/>}
        {v.outLabel && <StickerLabel f={f} text={v.outLabel} x={cx} y={cy - r - 50} size={26} dark enter={{at: outAt + 10, mode: "pop"}}/>}
      </Push>
    </AbsoluteFill>
  );
};

/** v2: a web page / portal capture in a browser frame with screen treatment; v.box = [x, y, w, h] (fractions of the image) gets a callout wash. */
const ScreenScene: React.FC<SceneProps> = ({f, beats, starts, dur}) => {
  const v0 = beats[0].v, img: Ph = v0.img, w = 960, h = w / img.ar, cy = 760;
  const bi = beats.map((b, i) => (b.v.box ? i : -1)).filter((i) => i >= 0 && f >= starts[i] + 12).pop();
  const box = bi != null ? beats[bi].v.box as number[] : null;
  const ix = 540 - w / 2 + 4, iy = cy - (h + 54) / 2 + 54 + 4;
  return (
    <AbsoluteFill>
      <PaperSurface tone="kraft" drift={f * 0.02}/>
      <Push f={f} a={0} b={dur} s0={1.0} s1={1.08} oy={box ? iy + (box[1] + box[3] / 2) * h : cy}>
        <ScreenFrame f={f} src={img.src} ar={img.ar} url={v0.url} x={540} y={cy} w={w} at={2}/>
        {box && (
          <div style={{position: "absolute", left: ix, top: iy, width: w - 8, height: h, overflow: "hidden"}}>
            <div style={{position: "absolute", left: box[0] * (w - 8) - 12, top: box[1] * h - 10, width: box[2] * (w - 8) + 24, height: box[3] * h + 20,
              borderRadius: 10, boxShadow: "0 0 30px 3000px rgba(20,18,16,0.55)", outline: `4px solid ${C.highlight}`}}/>
          </div>
        )}
      </Push>
    </AbsoluteFill>
  );
};

/** v2: India map with pins that send out radio-wave pings. v.pins = [{lon, lat, label}], v.bbox optional. */
const MapScene: React.FC<SceneProps> = ({f, beats, starts}) => {
  const geo = useGeo(), v0 = beats[0].v, bbox = v0.bbox ?? [66, 5.5, 99, 37.5];
  const pins = beats.flatMap((b, i) => (b.v.pins || []).map((p: any, j: number) => ({...p, at: starts[i] + 10 + j * 8})));
  const proj = fitProjection(bbox), k = 1080 / 1920 * 1.55, top = 300, left = (1080 - 1920 * k) / 2;
  return (
    <AbsoluteFill>
      <PaperSurface tone="cream" drift={f * 0.02}/>
      <div style={{position: "absolute", left, top, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: "0 0"}}>
        <MapRoute f={f} geo={geo} bbox={bbox} pins={pins.map((p: any) => ({lon: p.lon, lat: p.lat, at: p.at, label: p.label}))} labelSize={44} credit={false}/>
      </div>
      {pins.map((p: any, i: number) => {
        const [px, py] = proj([p.lon, p.lat]) as [number, number];
        return <Ping key={i} f={f} x={left + px * k} y={top + py * k} at={p.at}/>;
      })}
    </AbsoluteFill>
  );
};

const SCENES: Record<string, React.FC<any>> = {photo: PhotoScene, doc: DocScene, num: NumScene, bars: BarsScene, card: CardScene, word: WordScene, circle: CircleScene,
  screen: ScreenScene, map: MapScene};
const DARK = new Set(["num", "bars"]);

// ---------------------------------------------------------------- the Short
export const MMSVShort: React.FC<{id: string; v2?: boolean}> = ({id, v2}) => {
  useVoxFonts();
  const f = useCurrentFrame();
  const s = PACK[id], {starts, lens, TOTAL} = timing(s);
  // group beats into scenes
  const groups: {i0: number; i1: number}[] = [];
  s.beats.forEach((b, i) => {
    const g = groups[groups.length - 1];
    if (g && b.v.s && s.beats[g.i0].v.s === b.v.s) g.i1 = i; else groups.push({i0: i, i1: i});
  });
  const cur = groups.find((g) => f >= starts[g.i0] && f < starts[g.i1] + lens[g.i1]) || groups[groups.length - 1];
  const dark = DARK.has(s.beats[cur.i0].v.t);
  const bi = Math.max(0, starts.findIndex((st, i) => f >= st && f < st + lens[i]));
  const beat = s.beats[bi];
  const srcText = s.beats.slice(0, bi + 1).reverse().find((b) => b.v.src)?.v.src || s.src;
  // sound
  const cues: Cue[] = [];
  groups.forEach((g) => {
    const t = s.beats[g.i0].v.t, st = starts[g.i0];
    cues.push([st + 1, DARK.has(t) ? "stamp" : "paper", DARK.has(t) ? 0.7 : 1]);
    if (t === "num" || t === "bars") cues.push([st + 26, "ding", 0.9]);
    for (let i = g.i0; i <= g.i1; i++) {
      const v = s.beats[i].v;
      if (v.hl) cues.push([starts[i] + 6, "highlighter", 0.9]);
      if (v2 && v.hl && t === "doc") {
        const d = DOCS[s.beats[g.i0].v.doc], n = (d.rects[v.hl] || []).filter((r) => r[2] > 2).length;
        cues.push([starts[i] + 6 + 10 * n + 2, "click", 1]);
      }
      if (v.quote) cues.push([starts[i] + 12, "highlighter", 0.6]);
      if (v.circle) cues.push([starts[i] + 24, "circle", 0.8]);
      if ((v.extra || []).length || (t === "doc" && i > g.i0 && i - g.i0 < (s.beats[g.i0].v.collage || []).length)) cues.push([starts[i] + 4, "click", 0.7]);
    }
  });
  const lastStart = starts[starts.length - 1];
  cues.push([lastStart + 2, "stamp", 0.5]);
  const voice: [number, number][] = s.beats.map((b, i) => [starts[i], starts[i] + Math.round(b.sec * FPS)]);
  return (
    <V2.Provider value={!!v2}>
    <AbsoluteFill style={{background: C.paper}}>
      {v2 && <RoughDefs f={f}/>}
      {groups.map((g, gi) => {
        const from = starts[g.i0], dur = starts[g.i1] + lens[g.i1] - from;
        const Sc = SCENES[s.beats[g.i0].v.t];
        return (
          <Sequence key={gi} from={from} durationInFrames={dur} layout="none">
            <SceneHost Sc={Sc} beats={s.beats.slice(g.i0, g.i1 + 1)} starts={starts.slice(g.i0, g.i1 + 1).map((x) => x - from)} dur={dur} from={from}/>
          </Sequence>
        );
      })}
      <SeriesTag f={f} text={s.series} dark={dark}/>
      <SourceLine text={srcText} dark={dark}/>
      {beat.v.quote
        ? <QuoteCard f={f} at={starts[bi] + 2} until={starts[bi] + lens[bi] + 1} text={beat.v.quote} dark={dark}/>
        : <Caption f={f} at={Math.max(0, starts[bi] - LEAD)} until={starts[bi] + lens[bi] - LEAD} text={beat.cap} hl={beat.hl} dark={dark}/>}
      <Footer dark={dark}/>
      <Finish f={f} grain={0.07} vignette={0.2} dark={dark}/>
      {!s.mute && s.beats.map((b, i) => (
        <Sequence key={"v" + i} from={starts[i]} durationInFrames={lens[i] + 6} layout="none">
          <Audio src={staticFile(`hand/mmsv/${s.id}/${b.key}.mp3`)}/>
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={Math.max(30, lastStart - 8)} layout="none">
        <MusicBed src="audio/music_06_curious_ambience_reg1n0ld.wav" total={Math.max(30, lastStart - 8)} voice={voice} duck={0.16} open={0.3} fadeOut={14}/>
      </Sequence>
      <SfxTrack cues={cues}/>
    </AbsoluteFill>
    </V2.Provider>
  );
};

const SceneHost: React.FC<{Sc: React.FC<any>; beats: Beat[]; starts: number[]; dur: number; from: number}> = ({Sc, beats, starts, dur}) => {
  const f = useCurrentFrame(), v2 = React.useContext(V2);
  if (!v2) return <Sc f={f} beats={beats} starts={starts} dur={dur}/>;
  return <AbsoluteFill style={{filter: "url(#mmRough)"}}><Sc f={twos(f)} beats={beats} starts={starts} dur={dur}/></AbsoluteFill>;
};
