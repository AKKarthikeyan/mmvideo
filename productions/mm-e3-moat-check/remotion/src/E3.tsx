// E3 master: Hyperframes/Three.js stage video underneath, Moat Check card + 2D overlays on top. Audio is mixed by ffmpeg (film/mix.py).
import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, useVideoConfig } from "remotion";
import shots from "./shots.json";
import { MoatCard, CardState } from "./MoatCard";
import { OVERLAYS, Item } from "./Overlays";
import "./e3.css";

export type E3Props = { stageUrl: string };
const S = shots as any;

export const E3: React.FC<E3Props> = ({ stageUrl }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#05080d" }}>
      {stageUrl ? <OffthreadVideo src={stageUrl} muted /> : null}
      <div className="e3">
        {(S.items as Item[]).map((it, i) => {
          const C = OVERLAYS[it.type]; if (!C) return null;
          const len = Math.max(0.5, it.t1 - it.t0);
          return <Sequence key={i} name={`${it.beat || "ch"} ${it.type}`} from={Math.round(it.t0 * fps)} durationInFrames={Math.round(len * fps)} layout="none"><C it={it} len={len} /></Sequence>;
        })}
        <MoatCard states={S.card as CardState[]} />
      </div>
    </AbsoluteFill>
  );
};
