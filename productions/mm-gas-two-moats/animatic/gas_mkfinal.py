#!/usr/bin/python3
"""GasV1.tsx (approved animatic) -> GasFinal.tsx with the builder's polish only (coordinator's list, 26 Nov 2026)."""
import sys
s = open(sys.argv[1]).read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:70]); s = s.replace(a, b)
rep("// mm-gas-two-moats animatic v1 (director, 25 Nov 2026).",
    "// mm-gas-two-moats FINAL (builder, 26 Nov 2026), from animatic v1 approved by AK (\"Approved\"). Polish only: board holds carry a\n"
    "// slow camera and a mid-hold re-frame plus slower progressive reveals; bigger cap and shrink moves; crisp IGL logo; band and\n"
    "// disclaimer 64 px inside; true silences after the planned reveals. Voice, words, shots and order unchanged.\n// Was: mm-gas-two-moats animatic v1 (director, 25 Nov 2026).")
rep("GASV1_FRAMES", "GASFINAL_FRAMES", 4)
rep("export const GasV1: React.FC", "export const GasFinal: React.FC")
# 1. board holds: camera + re-frame on boards; slower base reveals
rep("""const Picture: React.FC<{s: Span}> = ({s}) => {
  const f = useCurrentFrame(), dur = s.z - s.a;""", """/** board holds: the paper board stays put; its drawing gets a slow push and drift, plus a gentle re-frame toward the board's
 *  active side in the middle of any hold over 8 s (clipped to the board, so the top band and disclaimer stay clear) */
const BoardMotion = React.createContext<{f: number; dur: number; seed: string; focus?: number[]} | null>(null);
const boardXform = (m: {f: number; dur: number; seed: string; focus?: number[]}) => {
  const {f, dur, seed, focus} = m, p = clamp01(f / Math.max(96, dur)), dir = random(seed + "d") < 0.5 ? -1 : 1;
  const ease = (x: number) => x * x * (3 - 2 * x);
  const mid = dur > 192 ? ease(clamp01((f - dur * 0.35) / 60)) - 0.6 * ease(clamp01((f - dur * 0.8) / 48)) : 0;
  const [fx, fy] = focus ?? [960, 470];
  const sc = 1 + 0.05 * p + 0.09 * mid;
  const tx = dir * 24 * p - (fx - 960) * 0.09 * mid, ty = (random(seed + "y") - 0.5) * 16 * p - (fy - 470) * 0.09 * mid;
  return `translate(${tx}px, ${ty}px) scale(${sc})`;
};
const FOCUS: Record<string, number[]> = {chain: [1100, 470], lanes: [1150, 520], bars: [1100, 420], streams: [700, 420], gap: [940, 560],
  ships: [960, 470], licence: [1100, 450], stack: [1100, 560], pump: [960, 400], half: [960, 450]};
const Picture: React.FC<{s: Span}> = ({s}) => {
  const f = useCurrentFrame(), dur = s.z - s.a;
  if (s.pic.startsWith("b:")) return <BoardMotion.Provider value={{f, dur, seed: s.pic + s.a, focus: FOCUS[s.pic.slice(2)]}}><PicInner s={s} f={f} dur={dur}/></BoardMotion.Provider>;
  return <PicInner s={s} f={f} dur={dur}/>;
};
const PicInner: React.FC<{s: Span; f: number; dur: number}> = ({s, f, dur}) => {""")
rep("""const Board: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill>""", """const Board: React.FC<{children: React.ReactNode}> = ({children}) => {
  const m = React.useContext(BoardMotion);
  return (
  <AbsoluteFill>""")
rep("""      <div style={{position: "absolute", inset: 0, background: "rgba(20,24,30,0.86)"}}/>
    </div>
    {children}
  </AbsoluteFill>
);""", """      <div style={{position: "absolute", inset: 0, background: "rgba(20,24,30,0.86)"}}/>
    </div>
    <AbsoluteFill style={{clipPath: "inset(104px 78px 252px 78px)"}}>
      <AbsoluteFill style={{transform: m ? boardXform(m) : undefined, transformOrigin: "960px 470px"}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  </AbsoluteFill>
  );
};""")
rep("const p = clamp01(g / 20), open = o.open", "const p = clamp01(g / 60), open = o.open")          # licence: outline then network over 2.5 s
rep("""<path d="M980 485 L1360 485" stroke="#55606C" strokeWidth={70} {...draw(clamp01(g / 20))}/>""",
    """<path d="M980 485 L1360 485" stroke="#55606C" strokeWidth={70} {...draw(clamp01(g / 30))}/>""")
rep("clamp01(g / 24)", "clamp01((g - 24) / 36)", 4)                                                 # streams: the users arrive after the pipe
rep("const p1 = clamp01(g / 16), focus2", "const p1 = clamp01(g / 30), focus2")
# 2. bigger cap and shrink
rep("const wOr = 52 * (1 - 0.35 * shrink)", "const wOr = 56 * (1 - 0.72 * shrink)")
rep("""        {cap > 0 ? <g transform={`translate(420 ${300 + (1 - cap) * -40})`} opacity={cap} stroke={YEL} strokeWidth={8}>
          <path d="M-40 -60 L40 -60 M-40 60 L40 60 M0 -60 L0 -90 M0 60 L0 90"/><path d="M-60 -90 L60 -90 M-60 90 L60 90"/></g> : null}""",
    """        {cap > 0 ? <g transform={`translate(430 300) scale(${1.6 - 0.1 * cap})`} opacity={clamp01(cap * 2)} stroke={YEL} strokeWidth={9}>
          {/* a C-clamp whose jaws close on the orange stream, then a bright CAP tag beside it */}
          <path d={`M-70 ${-40 - 60 * (1 - cap)} L70 ${-40 - 60 * (1 - cap)} M-70 ${40 + 60 * (1 - cap)} L70 ${40 + 60 * (1 - cap)}`} strokeWidth={14}/>
          <path d={`M70 ${-40 - 60 * (1 - cap)} L110 ${-40 - 60 * (1 - cap)} L110 ${40 + 60 * (1 - cap)} L70 ${40 + 60 * (1 - cap)}`}/>
          <rect x={130} y={-28} width={116} height={56} rx={8} fill={YEL} stroke="none" opacity={clamp01(cap * 3 - 2)}/>
          <text x={188} y={13} textAnchor="middle" fill={INK} stroke="none" opacity={clamp01(cap * 3 - 2)} style={{fontFamily: F.sans, fontWeight: 900, fontSize: 38}}>CAP</text>
        </g> : null}
        {shrink > 0 ? <g opacity={shrink} stroke={OR} strokeWidth={8}>
          {/* the capped stream narrows: arrows press in from both sides */}
          <path d={`M230 ${300 - wOr / 2 - 110} L230 ${300 - wOr / 2 - 14} M205 ${300 - wOr / 2 - 40} L230 ${300 - wOr / 2 - 14} L255 ${300 - wOr / 2 - 40}`}/>
          <path d={`M230 ${300 + wOr / 2 + 110} L230 ${300 + wOr / 2 + 14} M205 ${300 + wOr / 2 + 40} L230 ${300 + wOr / 2 + 14} L255 ${300 + wOr / 2 + 40}`}/>
        </g> : null}""")
# 3. band and disclaimer at least 64 px inside the edges
rep("position: \"absolute\", top: 46, fontFamily", "position: \"absolute\", top: 64, fontFamily")
rep("right: 0, bottom: 46, textAlign", "right: 0, bottom: 64, textAlign")
# 4. true silences: after each planned reveal the music drops to nothing until the next line starts
rep("const quietSpans = QUIET.map((k) => [fr(BEAT[k]) - 6, fr(BEAT[k] + DUR[k]) + 12]);",
    """const quietSpans = QUIET.map((k) => [fr(BEAT[k]) - 6, fr(BEAT[k] + DUR[k]) + 12]);
const nextStart = (k: string) => { const i = ORDER.indexOf(k); return i + 1 < ORDER.length ? fr(BEAT[ORDER[i + 1]]) : GASFINAL_FRAMES; };
const SILENT = ["s06d", "s08c", "s10e", "s10f", "s11c"].map((k) => [fr(BEAT[k] + DUR[k]) + 2, nextStart(k) - 1]);""")
rep("      if (quietSpans.some(([s, e]) => g >= s && g < e)) return 0.012 * fade;",
    "      if (SILENT.some(([s, e]) => g >= s && g < e)) return 0;\n      if (quietSpans.some(([s, e]) => g >= s && g < e)) return 0.012 * fade;")
open(sys.argv[2], "w").write(s); print("ok")
