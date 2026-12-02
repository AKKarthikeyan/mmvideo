// Entry for BT01 Buffett tribute long film, full build (2 Dec 2026).
import React from "react";
import {Composition, registerRoot} from "remotion";
import {BT01_FRAMES, BT01Film} from "./BT01Film";
const Root: React.FC = () => React.createElement(Composition, {id: "BT01-film", component: BT01Film, durationInFrames: BT01_FRAMES, fps: 24, width: 1920, height: 1080});
registerRoot(Root);
