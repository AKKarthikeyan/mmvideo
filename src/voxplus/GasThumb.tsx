// mm-gas-two-moats thumbnail PROPOSAL (builder, 26 Nov 2026; TREATMENT.md section 9): Raju's pump (IGL station) on the left,
// an LNG carrier on the right, a torn line between them, one word. AK picks the thumbnail; this is one option, not a choice.
import React from "react";
import {AbsoluteFill, Img, random, staticFile} from "remotion";
import {useVoxFonts} from "./fonts";
import {F} from "./tokens";
import {GASM} from "./GasMedia";
const M = (f: string) => staticFile("voxplus/gastwomoats/" + f);
const edge = (seed: string) => {
  const pts: string[] = [], n = 12, j = (i: number, t: string) => (random(`${seed}${t}${i}`) - 0.5) * 1.4;
  for (let i = 0; i <= n; i++) pts.push(`${(i / n) * 100}% ${0.7 + j(i, "t")}%`);
  for (let i = 0; i <= n; i++) pts.push(`${99.3 + j(i, "r")}% ${(i / n) * 100}%`);
  for (let i = n; i >= 0; i--) pts.push(`${(i / n) * 100}% ${99.3 + j(i, "b")}%`);
  for (let i = n; i >= 0; i--) pts.push(`${0.7 + j(i, "l")}% ${(i / n) * 100}%`);
  return `polygon(${pts.join(",")})`;
};
const Print: React.FC<{name: string; x: number; y: number; w: number; h: number; rot: number}> = ({name, x, y, w, h, rot}) => (
  <div style={{position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, filter: "drop-shadow(8px 10px 8px rgba(30,20,10,0.5))"}}>
    <div style={{background: "#F4EFE4", padding: 12, clipPath: edge(name)}}><Img src={M(GASM[name].f)} style={{width: w, height: h, objectFit: "cover", display: "block"}}/></div>
  </div>
);
const Logo: React.FC<{name: string; x: number; y: number; h: number; rot: number}> = ({name, x, y, h, rot}) => (
  <div style={{position: "absolute", left: x, top: y, padding: 14, background: "#FFFDF7", transform: `rotate(${rot}deg)`, clipPath: edge(name + "l"),
    filter: "drop-shadow(5px 6px 5px rgba(30,20,10,0.45))"}}><Img src={M(GASM[name].f)} style={{height: h, display: "block"}}/></div>
);
export const GasThumb: React.FC = () => {
  useVoxFonts();
  return (
    <AbsoluteFill style={{background: "#EFE6D2"}}>
      <Img src={M("tex/stained.jpg")} style={{position: "absolute", width: 1280, height: 720, objectFit: "cover"}}/>
      <Print name="cng_station" x={40} y={70} w={520} h={580} rot={-2.5}/>
      <Print name="lng_tanker_co" x={700} y={60} w={540} h={600} rot={2}/>
      <div style={{position: "absolute", left: 618, top: -20, width: 34, height: 760, background: "#F4EFE4", clipPath: edge("tear"), transform: "rotate(3deg)",
        filter: "drop-shadow(3px 0 4px rgba(0,0,0,0.35))"}}/>
      <Logo name="lg_igl" x={70} y={520} h={96} rot={-4}/>
      <Logo name="lg_petronet" x={1090} y={470} h={150} rot={4}/>
      <div style={{position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center"}}>
        <div style={{position: "relative", transform: "rotate(-2deg)", padding: "0 34px"}}>
          <div style={{position: "absolute", left: 0, right: 0, top: "18%", bottom: "6%", background: "#FFF200", opacity: 0.96}}/>
          <div style={{position: "relative", fontFamily: F.sans, fontWeight: 900, fontSize: 190, color: "#1B1712", letterSpacing: 2}}>MOAT?</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
