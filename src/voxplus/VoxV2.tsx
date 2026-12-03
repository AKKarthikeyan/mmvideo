// Vox v2 pieces (3 Dec 2026), from Moat and Margin/Docs/2026-12-03_Vox_Look_Upgrades_from_Creators.md.
// The V2 context switches the M&M Shorts engine (MMSV.tsx) and PhotoPrint (Collage.tsx) to the upgraded look.
import React from "react";
import {Img, random} from "remotion";
import {C, F, V, ease, lin, outQuint, clamp01} from "./tokens";

export const V2 = React.createContext(false);
/** Animate on twos: drawings change 15 times a second. */
export const twos = (f: number) => Math.floor(f / 2) * 2;
/** ±a brightness flicker that changes every other frame (archive film / screen feel). */
export const flicker = (f: number, seed: string, a = 0.05) => (random(seed + Math.floor(f / 2)) - 0.5) * 2 * a;

/** Archive look for any photo: B&W with a touch of sepia, small flicker. Used as a CSS filter string. */
export const archiveFilter = (f: number, seed: string) =>
  `grayscale(1) sepia(0.28) contrast(1.07) brightness(${1 + flicker(f, seed, 0.05)})`;
/** Soft edges inside a print: blurred rim, clear centre. Put it over the image, inside the print's clip box. */
export const SoftRim: React.FC = () => (
  <div style={{position: "absolute", inset: 0, backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)",
    maskImage: "radial-gradient(ellipse at center, transparent 58%, black 100%)", WebkitMaskImage: "radial-gradient(ellipse at center, transparent 58%, black 100%)"}}/>
);

/** Radio-wave ping: rings spread out from (x, y) from frame `at`. */
export const Ping: React.FC<{f: number; x: number; y: number; at: number; color?: string; r?: number; rings?: number; period?: number}> =
  ({f, x, y, at, color = C.markerRed, r = 130, rings = 3, period = 36}) => {
    if (f < at) return null;
    return (
      <svg style={{position: "absolute", left: 0, top: 0, width: 1, height: 1, overflow: "visible"}}>
        {Array.from({length: rings}).map((_, i) => {
          const t = ((f - at - i * (period / rings)) % period) / period;
          if (f - at - i * (period / rings) < 0) return null;
          return <circle key={i} cx={x} cy={y} r={4 + t * r} fill="none" stroke={color} strokeWidth={8 * (1 - t) + 1} opacity={1 - t}/>;
        })}
        <circle cx={x} cy={y} r={11} fill={color} stroke={C.ink} strokeWidth={3}/>
      </svg>
    );
  };

/** Rolling years: a column of labels slides up under a feathered mask and lands on the last one. */
export const RollYear: React.FC<{f: number; at: number; items: string[]; x: number; y: number; size?: number; color?: string; dur?: number}> =
  ({f, at, items, x, y, size = 64, color = C.highlightPrint, dur = 24}) => {
    const step = size * 1.25, n = items.length;
    const off = lin(f, at, at + dur, 0, (n - 1) * step, outQuint);
    const mask = "linear-gradient(to bottom, transparent 0%, black 38%, black 62%, transparent 100%)";
    return (
      <div style={{position: "absolute", left: x - 300, top: y - step * 1.5, width: 600, height: step * 3, overflow: "hidden",
        maskImage: mask, WebkitMaskImage: mask, opacity: ease(f, at - 4, at + 4)}}>
        <div style={{position: "absolute", top: step - off, width: "100%"}}>
          {items.map((it, i) => (
            <div key={i} style={{height: step, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.serif, fontSize: size,
              color: i === n - 1 ? color : "#CFC8BA"}}>{it}</div>
          ))}
        </div>
      </div>
    );
  };

/** A web page or portal capture in a browser frame, with scanlines, flicker and vignette (screen treatment). */
export const ScreenFrame: React.FC<{f: number; src: string; ar: number; url?: string; x: number; y: number; w: number; at?: number}> =
  ({f, src, ar, url, x, y, w, at = 0}) => {
    const k = clamp01((f - at) / 12), bar = 54, h = w / ar;
    const lines = "repeating-linear-gradient(0deg, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.06) 1px, transparent 1px, transparent 8px)";
    return (
      <div style={{position: "absolute", left: x - w / 2, top: y - (h + bar) / 2, width: w, height: h + bar, opacity: k,
        transform: `translateY(${(1 - outQuint(k)) * 60}px) rotate(-0.8deg)`, background: "#1B1A18", border: `4px solid ${C.ink}`,
        boxShadow: `10px 12px 0 ${C.ink}`}}>
        <div style={{height: bar, display: "flex", alignItems: "center", gap: 10, padding: "0 16px"}}>
          {["#E0245E", "#FFE81A", "#4CAF50"].map((c) => <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}}/>)}
          {url && <div style={{marginLeft: 12, flex: 1, background: "#2C2A27", color: "#CFC8BA", fontFamily: F.mono, fontSize: 20, padding: "6px 14px",
            borderRadius: 6, whiteSpace: "nowrap", overflow: "hidden"}}>{url}</div>}
        </div>
        <div style={{position: "relative", width: w - 8, height: h, overflow: "hidden", background: "#fff"}}>
          <Img src={V(src)} style={{width: "100%", height: "100%", objectFit: "cover", filter: `brightness(${1 + flicker(f, src, 0.04)})`}}/>
          <div style={{position: "absolute", inset: 0, background: lines}}/>
          <div style={{position: "absolute", inset: 0, boxShadow: "inset 0 0 60px rgba(0,0,0,0.35)"}}/>
        </div>
      </div>
    );
  };
