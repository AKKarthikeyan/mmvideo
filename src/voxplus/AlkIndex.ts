// Entry for mm-alkem-forensic. Animatic: MM-alkem-forensic-v1.
// npx remotion render src/voxplus/AlkIndex.ts MM-alkem-forensic-v1 out/productions/mm-alkem-forensic/animatic_v1.mp4
import React from "react";
import {Composition, registerRoot} from "remotion";
import {ALKV1_FRAMES, AlkV1} from "./AlkV1";
import {ALKV2_FRAMES, AlkV2} from "./AlkV2";
import {ALKSA_FRAMES, AlkShortA} from "./AlkShortA";
import {ALKNAP_FRAMES, AlkNapkin, AFPS} from "../hand/AlkNapkin";
const AlkRoot: React.FC = () => React.createElement(React.Fragment, null,
  React.createElement(Composition, {id: "MM-alkem-forensic-v1", component: AlkV1, durationInFrames: ALKV1_FRAMES, fps: 24, width: 1920, height: 1080}),
  React.createElement(Composition, {id: "MM-alkem-forensic-v2", component: AlkV2, durationInFrames: ALKV2_FRAMES, fps: 24, width: 1920, height: 1080}),
  React.createElement(Composition, {id: "MM-alkem-short-vox", component: AlkShortA, durationInFrames: ALKSA_FRAMES, fps: 24, width: 1080, height: 1920}),
  React.createElement(Composition, {id: "MM-alkem-short-napkin", component: AlkNapkin, durationInFrames: ALKNAP_FRAMES, fps: AFPS, width: 1080, height: 1920}));
registerRoot(AlkRoot);
