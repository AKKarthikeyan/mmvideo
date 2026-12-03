// Entry for mm-gas-two-moats. Animatic: MM-gas-two-moats-v1 (approved by AK 26 Nov 2026). Final: MM-gas-two-moats-final.
// npx remotion render src/voxplus/GasIndex.ts MM-gas-two-moats-final out/productions/mm-gas-two-moats/final_raw.mp4
import React from "react";
import {Composition, registerRoot} from "remotion";
import {GASV1_FRAMES, GasV1} from "./GasV1";
import {GASFINAL_FRAMES, GasFinal} from "./GasFinal";
import {GasThumb} from "./GasThumb";
const GasRoot: React.FC = () => React.createElement(React.Fragment, null,
  React.createElement(Composition, {id: "MM-gas-two-moats-v1", component: GasV1, durationInFrames: GASV1_FRAMES, fps: 24, width: 1920, height: 1080}),
  React.createElement(Composition, {id: "MM-gas-two-moats-final", component: GasFinal, durationInFrames: GASFINAL_FRAMES, fps: 24, width: 1920, height: 1080}),
  React.createElement(Composition, {id: "MM-gas-two-moats-thumb", component: GasThumb, durationInFrames: 1, fps: 24, width: 1280, height: 720}));
registerRoot(GasRoot);
