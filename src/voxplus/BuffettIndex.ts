// Entry for the Warren Buffett tribute Short (2 Dec 2026).
// npx remotion render src/voxplus/BuffettIndex.ts MM-buffett-tribute-short out/productions/mm-buffett/short.mp4
import React from "react";
import {Composition, registerRoot} from "remotion";
import {BUFS_FRAMES, BuffettShort} from "./BuffettShort";
const Root: React.FC = () => React.createElement(Composition, {id: "MM-buffett-tribute-short", component: BuffettShort, durationInFrames: BUFS_FRAMES, fps: 24, width: 1080, height: 1920});
registerRoot(Root);
