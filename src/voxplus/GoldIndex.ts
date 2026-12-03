// Entry for the mm-gold-lenders animatic: npx remotion render src/voxplus/GoldIndex.ts VOXPLUS-gold-lenders-animatic out/productions/mm-gold-lenders/animatic.mp4
import React from "react";
import {Composition, registerRoot} from "remotion";
import {GOLD_FRAMES, GoldAnimatic} from "./GoldAnimatic";
import {GOLDVOX_FRAMES, GoldVox} from "./GoldVox";
import {GOLDV4_FRAMES, GoldV4} from "./GoldV4";
import {GOLDV5_FRAMES, GoldV5} from "./GoldV5";
const GoldRoot: React.FC = () => React.createElement(React.Fragment, null,
  React.createElement(Composition, {id: "VOXPLUS-gold-lenders-animatic", component: GoldAnimatic, durationInFrames: GOLD_FRAMES, fps: 30, width: 1920, height: 1080}),
  // v3 (24 Nov): vox-style-video collage grammar, 24 fps
  React.createElement(Composition, {id: "VOXPLUS-gold-lenders-vox", component: GoldVox, durationInFrames: GOLDVOX_FRAMES, fps: 24, width: 1920, height: 1080}),
  // v4 (25 Nov): docs/VIDEO_FORMAT_V2.md, MiniMax voice
  React.createElement(Composition, {id: "MM-gold-lenders-v4", component: GoldV4, durationInFrames: GOLDV4_FRAMES, fps: 24, width: 1920, height: 1080}),
  // v5 (25 Nov): AK v4 notes: big layered prints, chapter scans, line-art LTV
  React.createElement(Composition, {id: "MM-gold-lenders-v5", component: GoldV5, durationInFrames: GOLDV5_FRAMES, fps: 24, width: 1920, height: 1080}));
registerRoot(GoldRoot);
