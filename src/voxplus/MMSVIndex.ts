// Entry for the M&M Vox-doc Shorts (3 Dec 2026). One composition per Short in public/hand/mmsv/pack.json.
// npx remotion render src/voxplus/MMSVIndex.ts mmsv-b4-mill out/productions/mm-mmsv/b4-mill_raw.mp4
import React from "react";
import {Composition, registerRoot} from "remotion";
import {FPS, PACK, MMSVShort, timing} from "./MMSV";
const Root: React.FC = () => React.createElement(React.Fragment, null, ...Object.values(PACK).map((s) =>
  React.createElement(Composition, {key: s.id, id: "mmsv-" + s.id, component: MMSVShort as any, defaultProps: {id: s.id, v2: true},
    durationInFrames: timing(s).TOTAL, fps: FPS, width: 1080, height: 1920})),
  // old look kept as mmsv1-<id>. v2 = default from 3 Dec (AK "roll out"): Vox upgrades from Docs/2026-12-03_Vox_Look_Upgrades_from_Creators.md — on twos, boiled edges, ink quote, callout wash, camera peak
  ...Object.values(PACK).map((s) =>
  React.createElement(Composition, {key: "v1" + s.id, id: "mmsv1-" + s.id, component: MMSVShort as any, defaultProps: {id: s.id, v2: false},
    durationInFrames: timing(s).TOTAL, fps: FPS, width: 1080, height: 1920})));
registerRoot(Root);
