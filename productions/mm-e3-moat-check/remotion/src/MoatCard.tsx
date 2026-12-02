// The Moat Check card: 7 tests + 3 gate rows + 2 verdicts. Reusable by every Moat 60 case file (pass a states list).
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export type CardState = {
  t: number; show: boolean; who?: string; lit?: number; focus?: number;
  st?: string[]; gates?: number; g?: string[]; v?: string[]; gl?: boolean;
};
export const TESTS = ["The crowd", "The hassle", "Cheapest kitchen", "The price test", "Name & paper", "Room for one", "Copy that hurts"];
const GATES = ["Copy it?", "Go round it?", "Wider or narrower?"].map((x) => x.replace("Wider or narrower?", "Wider/narrower?"));
const CHIP: Record<string, [string, string, string]> = {
  p: ["PASS", "#6fbf8e", "#07140c"], h: ["PARTLY", "#ffd27a", "#1b1712"], f: ["FAIL", "#e0644c", "#1d0905"], w: ["WATCH", "#ffb35c", "#1b1712"],
};
const GCHIP: Record<string, [string, string, string]> = { p: ["PASS", "#6fbf8e", "#07140c"], f: ["FAIL", "#e0644c", "#1d0905"], w: ["TESTED", "#ffb35c", "#1b1712"], "→?": ["STEADY?", "#9fc4ff", "#0b1320"] };
const ease = Easing.bezier(0.16, 1, 0.3, 1);

const Chip: React.FC<{ v: string; since: number; map: Record<string, [string, string, string]> }> = ({ v, since, map }) => {
  const c = map[v];
  return (
    <span className="chip">
      {c ? (
        <i style={{ background: c[1], color: c[2], scale: interpolate(since, [0, 0.35], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.34, 1.56, 0.64, 1) }),
          opacity: interpolate(since, [0, 0.15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{c[0]}</i>
      ) : null}
    </span>
  );
};

export const MoatCard: React.FC<{ states: CardState[] }> = ({ states }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  let i = -1;
  for (let k = 0; k < states.length; k++) if (states[k].t <= t) i = k;
  if (i < 0) return null;
  const s = states[i];
  // last time the card switched show/hide
  let flip = 0; for (let k = i; k >= 0; k--) { if (states[k].show !== s.show) { flip = states[k + 1].t; break; } if (k === 0) flip = states[0].t; }
  const vis = s.show ? interpolate(t - flip, [0, 0.5], [0, 1], { extrapolateRight: "clamp", easing: ease }) : 1 - interpolate(t - flip, [0, 0.4], [0, 1], { extrapolateRight: "clamp" });
  if (vis <= 0.001) return null;
  const shown = s.show ? s : (states.slice(0, i).reverse().find((x) => x.show) || s);
  // when did each chip get its current value?
  const sinceOf = (get: (x: CardState) => string) => { let k = i; const cur = get(shown); while (k > 0 && get(states[k - 1]) === cur) k--; return t - states[k].t; };
  const lit = shown.lit ?? 0, focus = shown.focus ?? 0, gates = shown.gates ?? 0;
  const anyCo = (shown.st || []).every((x) => !x) && !(shown.g || []).some((x) => x);
  const gateFocus = anyCo && gates > 0 && gates < 3 && lit === 7 ? gates : 0;
  const verdFocus = anyCo && gates === 3 && (shown.who || "").startsWith("ANY");
  const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
  return (
    <div className="abs mc" style={{ opacity: vis, translate: `${(1 - vis) * 40}px 0px` }}>
      <h4><span>MOAT CHECK</span><b>{shown.who}</b></h4>
      {TESTS.map((nm, r) => {
        const on = r < lit, foc = focus === r + 1 || shown.gl;
        return (
          <div key={nm} className="mrow" style={{ color: on ? "#f3ead3" : "rgba(243,234,211,0.38)", background: foc ? `rgba(255,242,0,${0.08 + 0.06 * pulse})` : "transparent" }}>
            <span className="n" style={{ opacity: on ? 1 : 0.5 }}>{r + 1}</span><span className="nm">{nm}</span>
            <Chip v={(shown.st || [])[r] || ""} since={sinceOf((x) => (x.st || [])[r] || "")} map={CHIP} />
          </div>
        );
      })}
      <div className="sep">TWO BIG QUESTIONS + TREND</div>
      {GATES.map((nm, r) => {
        const on = gates > r, foc = gateFocus === r + 1;
        return (
          <div key={nm} className="mrow" style={{ fontSize: 20, color: on ? "#f3ead3" : "rgba(243,234,211,0.38)", background: foc ? `rgba(255,242,0,${0.08 + 0.06 * pulse})` : "transparent" }}>
            <span className="n">?</span><span className="nm">{nm}</span>
            <Chip v={(shown.g || [])[r] || ""} since={sinceOf((x) => (x.g || [])[r] || "")} map={GCHIP} />
          </div>
        );
      })}
      <div className="verd">
        {["MOAT", "MARGIN"].map((h, r) => {
          const v = (shown.v || [])[r] || "";
          const since = sinceOf((x) => (x.v || [])[r] || "");
          return (
            <div key={h} style={{ background: verdFocus ? `rgba(255,242,0,${0.08 + 0.06 * pulse})` : undefined }}>{h}
              <span style={{ color: v ? (r ? "#8fe0ad" : "#ffd27a") : "rgba(243,234,211,0.25)", opacity: v ? interpolate(since, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }) : 1 }}>{v || "—"}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
