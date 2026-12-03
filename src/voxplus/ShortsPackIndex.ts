// Entry for the Moat & Margin Shorts pack (3 Dec 2026). One composition per voiced Short in public/hand/sp1203/pack.json.
// npx remotion render src/voxplus/ShortsPackIndex.ts sp-b1-sees out/productions/mm-sp1203/b1-sees.mp4
import React from "react";
import {Composition, registerRoot} from "remotion";
import {FPS, PACK, ShortPack, timing} from "./ShortsPack";
const Root: React.FC = () => React.createElement(React.Fragment, null, ...Object.values(PACK).map((s) =>
  React.createElement(Composition, {key: s.id, id: "sp-" + s.id, component: ShortPack as any, defaultProps: {id: s.id}, durationInFrames: timing(s).TOTAL, fps: FPS, width: 1080, height: 1920})));
registerRoot(Root);
