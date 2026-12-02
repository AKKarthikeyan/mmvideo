import React from "react";
import { Composition, continueRender, delayRender, staticFile } from "remotion";
import { E3, E3Props } from "./E3";
import shots from "./shots.json";

// Fonts: the same faces the Hyperframes stage uses (Inter, Oswald), loaded once before any frame renders.
const fontHandle = delayRender("fonts");
Promise.all([
  new FontFace("Inter", `url(${staticFile("fonts/inter-latin-500-normal.woff2")})`, { weight: "400" }),
  new FontFace("Inter", `url(${staticFile("fonts/inter-latin-700-normal.woff2")})`, { weight: "700" }),
  new FontFace("Oswald", `url(${staticFile("fonts/Oswald-700.woff2")})`, { weight: "700" }),
].map((f) => f.load().then((ff) => document.fonts.add(ff)))).then(() => continueRender(fontHandle));

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="E3" component={E3} durationInFrames={Math.round((shots as any).total * 30)} fps={30} width={1920} height={1080}
      defaultProps={{ stageUrl: "http://localhost:8797/stage.mp4" } as E3Props} />
  </>
);
