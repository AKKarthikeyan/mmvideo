// Entry for BT01 Buffett tribute long film (style frames v1, 2 Dec 2026).
import React from "react";
import {Composition, registerRoot} from "remotion";
import {BT_FRAMES, BT01Style} from "./BT01Style";
const Root: React.FC = () => React.createElement(Composition, {id: "BT01-style-v1", component: BT01Style, durationInFrames: BT_FRAMES, fps: 24, width: 1920, height: 1080});
registerRoot(Root);
