// KT-paper-3d: the layered paper cutout look in real 3D (6 Dec 2026, a test for AK beside paper sample v3).
// The same cut shapes as PaperSample.tsx, but each sheet is a real card: it has thickness, a bevelled cut edge,
// paper grain in its surface, and a place in depth. One low warm lamp from the front-left lights the toy theatre
// and casts real soft shadows up and to the right onto the sheets behind, and a grazing light from the sun's side
// catches the cut edges. Sheets fold up on hinges from flat, back to front, like a pop-up book, then the camera
// pushes in slowly, so near sheets slide past far ones (true parallax).
// Katha rules kept: Krishna and Arjuna are dark silhouettes (no fill, no features) with a gold rim card behind
// them on the sun's side; the halo is cut paper; no blur filters; no image model; everything from the frame.
import React, {useEffect, useMemo} from "react";
import {AbsoluteFill, useCurrentFrame, interpolate, Easing} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import * as THREE from "three";
import {SVGLoader} from "three/examples/jsm/loaders/SVGLoader.js";
import {RoomEnvironment} from "three/examples/jsm/environments/RoomEnvironment.js";
import {W, H, KathaFonts, mixHex} from "./look";
import {Frame, Label} from "./stage";
import {horseItem, horseAnchor, krishnaTeach, arjuna, ratha, Item} from "./sil";
import {armyPath} from "./field";
import {rnd} from "./geom";
import {contour, tufts, sheetD, fold, step, treeline, fieldBands, clouds2, armyFlags, plumes, stars, Print, CardItem, P2} from "./paper";
import {HS, chariotCards, bodyPrint, halo, X0, X1, BANDS2, CLOUDS, plainPlumes, grassPlumes, INKS} from "./PaperSample";

export const P3_N = 330;
const FOV = 30, D = (H / 2) / Math.tan(((FOV / 2) * Math.PI) / 180);
const ip = (f: number, a: number, b: number, x: number, y: number, ease = Easing.inOut(Easing.cubic)) =>
  interpolate(f, [a, b], [x, y], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease});

// ---------- paper stock: fibres and soft mottling, drawn once from rnd (tiles seamlessly) ----------
let STOCK: {map: THREE.CanvasTexture; bump: THREE.CanvasTexture; glow: THREE.CanvasTexture} | null = null;
const stock = () => {
  if (STOCK) return STOCK;
  const N = 512;
  const canvas = (base: string, draw: (g: CanvasRenderingContext2D) => void, tile = true) => {
    const c = document.createElement("canvas"); c.width = c.height = N;
    const g = c.getContext("2d")!; g.fillStyle = base; g.fillRect(0, 0, N, N); draw(g);
    const t = new THREE.CanvasTexture(c);
    if (tile) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 300, 1 / 300); t.anisotropy = 8; }
    return t;
  };
  const both = (light: string, dark: string, a: number) => (g: CanvasRenderingContext2D) => {
    for (let i = 0; i < 46; i++) {
      const x = rnd(i, 11) * N, y = rnd(i, 12) * N, r = 30 + rnd(i, 13) * 100;
      for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) {
        const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
        gr.addColorStop(0, i % 2 ? light : dark); gr.addColorStop(1, "rgba(128,128,128,0)");
        g.globalAlpha = a * 0.5; g.fillStyle = gr; g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
      }
    }
    for (let i = 0; i < 1500; i++) {
      const x = rnd(i, 1) * N, y = rnd(i, 2) * N, l = 5 + rnd(i, 3) * 20, an = rnd(i, 4) * Math.PI * 2, bend = (rnd(i, 5) - 0.5) * 8;
      g.strokeStyle = i % 3 ? dark : light; g.globalAlpha = a * (0.35 + rnd(i, 6) * 0.65); g.lineWidth = 0.5 + rnd(i, 7);
      for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) {
        g.beginPath(); g.moveTo(x + ox, y + oy);
        g.quadraticCurveTo(x + ox + (Math.cos(an) * l) / 2 - Math.sin(an) * bend, y + oy + (Math.sin(an) * l) / 2 + Math.cos(an) * bend, x + ox + Math.cos(an) * l, y + oy + Math.sin(an) * l);
        g.stroke();
      }
    }
    g.globalAlpha = 1;
  };
  const glow = canvas("rgba(0,0,0,0)", (g) => {
    g.clearRect(0, 0, N, N);
    const gr = g.createRadialGradient(N / 2, N / 2, 0, N / 2, N / 2, N / 2);
    gr.addColorStop(0, "rgba(255,226,160,0.55)"); gr.addColorStop(0.25, "rgba(255,196,110,0.22)"); gr.addColorStop(0.6, "rgba(255,160,90,0.07)"); gr.addColorStop(1, "rgba(255,150,80,0)");
    g.fillStyle = gr; g.fillRect(0, 0, N, N);
  }, false);
  STOCK = {map: canvas("#EDEDED", both("rgba(255,255,255,1)", "rgba(150,140,130,1)", 0.5)), bump: canvas("#808080", both("rgba(255,255,255,1)", "rgba(0,0,0,1)", 0.55)), glow};
  return STOCK;
};

// ---------- materials ----------
type Kind = "paper" | "gold" | "glow";
const MATS = new Map<string, THREE.Material>();
const GOLD_URL = "url(#pc-foil)";
const mat = (color: string, kind: Kind = "paper", glow = 0): THREE.Material => {
  if (color === GOLD_URL) kind = "gold";
  const key = `${kind}|${color}|${glow}`;
  const hit = MATS.get(key); if (hit) return hit;
  const {map, bump} = stock();
  const m = kind === "gold"
    ? new THREE.MeshStandardMaterial({color: "#C47E18", metalness: 0.5, roughness: 0.34, bumpMap: bump, bumpScale: 0.5, envMapIntensity: 0.55, emissive: new THREE.Color("#3A1E02")})
    : kind === "glow"
      ? new THREE.MeshBasicMaterial({color, toneMapped: false})
      : new THREE.MeshStandardMaterial({color, map, bumpMap: bump, bumpScale: 1.1, roughness: 0.93, metalness: 0, envMapIntensity: 0,
        emissive: new THREE.Color(color).multiplyScalar(glow), emissiveMap: map});
  MATS.set(key, m); return m;
};

// ---------- SVG path to card ----------
type Part = {d: string; t?: string; evenodd?: boolean};
const loader = new SVGLoader();
const shapesOf = (parts: Part[]) => {
  const q = (s: string) => s.replace(/"/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg">${parts.map((p) => `<path d="${q(p.d)}"${p.t ? ` transform="${q(p.t)}"` : ""}${p.evenodd ? ' fill-rule="evenodd"' : ""}/>`).join("")}</svg>`;
  return loader.parse(svg).paths.flatMap((p) => SVGLoader.createShapes(p));
};
const asParts = (items: (Item | CardItem | Print)[]): Part[] =>
  items.map((it) => typeof it === "string" ? {d: it} : {d: it.d, t: (it as any).t, evenodd: (it as any).evenodd});

const Card: React.FC<{parts: Part[]; color: string; kind?: Kind; glow?: number; z?: number; thick?: number; bevel?: number; cast?: boolean; receive?: boolean}> =
  ({parts, color, kind = "paper", glow = 0, z = 0, thick = 2.2, bevel = 0.7, cast = true, receive = true}) => {
  const key = parts.map((p) => p.d + "|" + (p.t ?? "") + (p.evenodd ? "e" : "")).join("#");
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(shapesOf(parts), {depth: thick, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 6});
    g.translate(0, 0, -thick);   // the printed face sits at z = 0 of its layer
    return g;
  }, [key, thick, bevel]);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} material={mat(color, kind, glow)} position={[0, 0, z]} castShadow={cast} receiveShadow={receive}/>;
};

// Prints become thin cards stuck on their sheet, one ply per ink in the order the inks first appear (a real collage);
// prints with a hinge (yb, at) fold up on their own.
const Prints: React.FC<{prints: Print[]; f: number; z?: number; glow?: number; ply?: number; receive?: boolean}> = ({prints, f, z = 0, glow = 0, ply = 1.3, receive = true}) => {
  const flat = prints.filter((p) => p.yb === undefined || p.at === undefined), hinged = prints.filter((p) => p.yb !== undefined && p.at !== undefined);
  const inks = [...new Set(prints.map((p) => p.fill))];
  const byInk = (ps: Print[]) => inks.map((c) => [c, ps.filter((p) => p.fill === c)] as const).filter(([, ps2]) => ps2.length);
  const groups = new Map<string, Print[]>();
  hinged.forEach((p) => { const k = `${p.yb}|${p.at}`; groups.set(k, [...(groups.get(k) ?? []), p]); });
  return (
    <group position={[0, 0, z]}>
      {byInk(flat).map(([c, ps]) => <Card key={c} parts={asParts(ps)} color={c} glow={glow} z={ply * (inks.indexOf(c) + 1)} thick={1} bevel={0.35} receive={receive}/>)}
      {[...groups.entries()].map(([k, ps]) => (
        <Hinge key={k} yb={ps[0].yb as number} u={Math.sin((fold(f, ps[0].at as number, 16) * Math.PI) / 2)}>
          {byInk(ps).map(([c, ps2]) => <Card key={c} parts={asParts(ps2)} color={c} glow={glow} z={ply * (inks.indexOf(c) + 1)} thick={1} bevel={0.35} receive={receive}/>)}
        </Hinge>))}
    </group>
  );
};

// A sheet folds up about its base line (yb) from lying flat towards the camera; no bounce.
const Hinge: React.FC<{yb: number; u: number; children: React.ReactNode}> = ({yb, u, children}) =>
  u >= 0.999 ? <>{children}</> : u <= 0.001 ? null :
    <group position={[0, yb, 0]} rotation={[-(1 - u) * (Math.PI / 2), 0, 0]}><group position={[0, -yb, 0]}>{children}</group></group>;

// A layer at depth z, scaled so that from the opening camera it frames exactly as the 2D design does.
const Layer: React.FC<{z: number; children: React.ReactNode}> = ({z, children}) => {
  const k = (D - z) / D;
  return <group position={[(W / 2) * (1 - k), (H / 2) * (1 - k), z]} scale={[k, k, 1]}>{children}</group>;
};

const Cam: React.FC<{f: number}> = ({f}) => {
  const {camera} = useThree();
  const t = ip(f, 0, P3_N, 0, 1, Easing.inOut(Easing.sin)), lift = ip(f, 0, 80, 1, 0, Easing.inOut(Easing.cubic));
  camera.position.set(-60 + 130 * t, 70 * lift - 6 * t, D * (1.02 - 0.13 * t));
  camera.lookAt(-30 + 70 * t, -24 * lift, -160);
  camera.updateProjectionMatrix();
  return null;
};
const Env: React.FC = () => {
  const {gl, scene} = useThree();
  useMemo(() => { gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 0.92; const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose(); }, [gl, scene]);
  return null;
};

const army = (y: number, s: number, count: number, seed: number, x0: number, x1: number, t: number, color: string, muted: number) => {
  const base = contour(x0, x1, y + 2, [[2, 300, seed]], 0.4, seed).map(([x, yy]) => { const e = Math.min(x - x0, x1 - x) / 140; return [x, yy + (e >= 1 ? 0 : (1 - e) * 18 * s)] as P2; });
  const strip = `M ${base.map(([x, yy]) => `${x.toFixed(1)} ${yy.toFixed(1)}`).join(" L ")} L ${x1 - 30} ${y + 18 * s} L ${x0 + 30} ${y + 18 * s} Z`;
  return {d: armyPath(y + 4, s, count, seed, x0 + 20, x1 - 20, t / 18) + " " + strip, flags: armyFlags(y + 4, s, count, seed, x0 + 20, x1 - 20, t / 18, INKS.map((c) => mixHex(c, color, muted)))};
};
const Army: React.FC<{a: ReturnType<typeof army>; color: string; f: number}> = ({a, color, f}) =>
  <><Card parts={[{d: a.d}]} color={color} glow={0.1} thick={1.6}/><Prints prints={a.flags} f={f} ply={0.9}/></>;

// ---------- the chariot in real card ----------
const ring = (r0: number, r1: number) => `M ${r0} 0 A ${r0} ${r0} 0 1 0 ${-r0} 0 A ${r0} ${r0} 0 1 0 ${r0} 0 Z` + (r1 > 0 ? ` M ${r1} 0 A ${r1} ${r1} 0 1 1 ${-r1} 0 A ${r1} ${r1} 0 1 1 ${r1} 0 Z` : "");
const WHEEL = {spokes: Array.from({length: 12}, (_, k) => {
  const a = (k / 12) * Math.PI * 2 + 0.13, c = Math.cos(a), sn = Math.sin(a), p = (r: number, w: number) => `${(c * r - sn * w).toFixed(1)} ${(sn * r + c * w).toFixed(1)}`;
  return `M ${p(20, -4.5)} L ${p(96, -3.2)} L ${p(96, 3.2)} L ${p(20, 4.5)} Z`;
}).join(" ")};
const HORSE3 = ["#AE9F86", "#BAAB91", "#C6B89D", "#D2C4AA"];
const KDARK = "#1E0C22";
const Rig: React.FC<{f: number}> = ({f}) => {
  const ps = step(f), w = Math.sin(ps / 40) * 0.3;
  const kx = 205, ky = -36, ks = 0.95, ax = -95, ay = -36, as = 0.95;
  const kP = asParts(krishnaTeach(w, ps)), aP = asParts(arjuna("listen", w, ps));
  const car = ratha(ps, w), cc = chariotCards(car);
  const pillars = cc.filter((_, i) => i >= 3 && i <= 22 && (i - 3) % 2 === 0), arches = cc.filter((_, i) => i >= 3 && i <= 22 && (i - 3) % 2 === 1);
  const pen = cc[28], penX = +(pen.d.match(/M\s*(-?[\d.]+)/)?.[1] ?? 0);
  const hand: P2 = [kx + 12 * ks, ky - 186 * ks], hc: P2 = [kx + 2, ky - 380 * ks];
  const hl = halo(hc[0], hc[1], 0), petals = hl.slice(0, 28), discs = hl.slice(28);
  const reins = HS.map(([x, y, sc, ph], i) => {
    const [mx, my] = horseAnchor(ps, 1, ph, "mouth", true), bx = x + mx * sc, by = y + my * sc, hz = -34 + i * 6 + 1;
    return new THREE.QuadraticBezierCurve3(new THREE.Vector3(hand[0], hand[1], 3), new THREE.Vector3((hand[0] + bx) / 2, (hand[1] + by) / 2 + 40, (3 + hz) / 2), new THREE.Vector3(bx, by, hz));
  });
  const reinGeo = useMemo(() => reins.map((c) => new THREE.TubeGeometry(c, 40, 1.1, 6, false)), [ps]);
  useEffect(() => () => reinGeo.forEach((g) => g.dispose()), [reinGeo]);
  const figure = (P: Part[], x: number, y: number, s: number) => (
    <group position={[x, y, 3]} scale={[s, s, 1]}>
      <Card parts={P} color={KDARK} thick={2.4} bevel={0.6}/>
      <group position={[3.2 / s, -3.2 / s, -1.6]}><Card parts={P} color={GOLD_URL} thick={1} bevel={0.4}/></group>
    </group>
  );
  return (
    <group>
      {/* the cut-paper prabhavali, turning very slowly behind Krishna */}
      <group position={[hc[0], hc[1], -16]} rotation={[0, 0, -f * 0.0012]}><group position={[-hc[0], -hc[1], 0]}>
        {["#C98A3C", GOLD_URL].map((c) => <Card key={c} parts={asParts(petals.filter((p) => p.fill === c))} color={c} thick={1.4} bevel={0.5}/>)}
      </group></group>
      {discs.map((d, i) => <Card key={i} parts={asParts([d])} color={d.fill} z={-15 + i * 0.9} thick={1} bevel={0.4} glow={0.15}/>)}
      {HS.map(([x, y, sc, ph], i) => { const h = horseItem(x, y, sc, ps, 1, ph, undefined, true) as {d: string; t?: string};
        return <Card key={i} parts={[{d: h.d, t: h.t}]} color={HORSE3[i]} z={-34 + i * 6} thick={2.4}/>; })}
      <Card parts={[{d: cc[25].d}]} color="#3E1A1C" z={-6}/>
      <Card parts={asParts([cc[26], cc[27]])} color={GOLD_URL} z={-8} thick={1.6}/>
      <group position={[penX, 0, -8]} rotation={[0, Math.sin(f / 22) * 0.2, 0]}><group position={[-penX, 0, 0]}><Card parts={[{d: pen.d}]} color={pen.fill} thick={1.2}/></group></group>
      <Card parts={asParts([cc[1], cc[2]])} color="#3E1A1C" z={-4}/>
      <Card parts={asParts(arches)} color="#DCC69A" z={-3} thick={1.4}/>
      <Card parts={asParts(pillars)} color={GOLD_URL} z={-2} thick={1.6}/>
      <Card parts={asParts([cc[23], cc[24]])} color={GOLD_URL} z={-1}/>
      <Card parts={[{d: cc[0].d}]} color={cc[0].fill} thick={3}/>
      {(() => { const bp = bodyPrint(); return <>
        <Card parts={asParts([bp[0]])} color={GOLD_URL} z={1.4} thick={1}/>
        <Card parts={asParts(bp.slice(1, -2))} color="#DCC69A" z={1.4} thick={1}/>
        <Card parts={asParts([bp[bp.length - 2]])} color={GOLD_URL} z={1.4} thick={1}/>
        <Card parts={asParts([bp[bp.length - 1]])} color="#9A2E34" z={2.6} thick={1}/></>; })()}
      {figure(aP, ax, ay, as)}
      {figure(kP, kx, ky, ks)}
      {reinGeo.map((g, i) => <mesh key={i} geometry={g} material={mat(GOLD_URL)} castShadow/>)}
      <group position={[0, 0, 12]}>
        <Card parts={[{d: WHEEL.spokes}]} color="#3E1A1C" thick={2.4}/>
        <Card parts={[{d: ring(104, 92), evenodd: true}]} color="#4A2024" z={0.8} thick={2}/>
        <Card parts={[{d: ring(118, 102), evenodd: true}]} color={GOLD_URL} z={1.8} thick={1.6}/>
        <Card parts={[{d: ring(30, 0)}]} color={GOLD_URL} z={2.6} thick={1.4}/>
        <Card parts={[{d: ring(13, 0)}]} color="#6E2328" z={3.8} thick={1}/>
      </group>
    </group>
  );
};

// ---------- the scene ----------
const Scene: React.FC<{f: number}> = ({f}) => {
  const seed = 2, ps = step(f), sun: P2 = [1250, 590], hub: P2 = [700, 812], gap: [number, number] = [600, 1340], grassY = 1046;
  const up = (at: number, dur = 24) => fold(f, at, dur);
  const fh = useMemo(() => contour(X0, X1, 650, [[38, 900, seed], [16, 380, seed * 2]], 1.2, seed + 1), []);
  const mh = useMemo(() => contour(X0, X1, 688, [[26, 640, seed + 3], [11, 250, seed + 4]], 1.2, seed + 2), []);
  const gd = useMemo(() => contour(X0, X1, 706, [[3, 900, seed]], 0.8, seed + 5), []);
  const trees1 = useMemo(() => [...treeline(fh, X0, X1, 30, 13, seed + 20, "#86506E", "#B0748A", "#5A3048", 16), ...treeline(fh, X0 + 40, X1, 52, 9, seed + 25, "#6E3E5E", "#93597A", "#4A2640", 22)], [fh]);
  const trees2 = useMemo(() => [...fieldBands(X0, X1, 712, 760, 3, seed + 30, "#673B5E", "#4E2D4C"), ...treeline(mh, X0, X1, 26, 17, seed + 40, "#3E2342", "#6A3E62", "#2A1630", 24)], [mh]);
  const plain = useMemo(() => [...fieldBands(X0, X1, 720, H + 40, 7, seed + 60, "#82504A", "#663A3C"), ...plumes(plainPlumes(seed), "#E4D2AE")], []);
  const a1 = army(704, 0.72, 240, 40, X0, gap[0], ps, "#4A2A40", 0.55), a2 = army(704, 0.72, 240, 50, gap[1], X1, ps, "#4A2A40", 0.55);
  const a3 = army(748, 1.35, 110, 60, X0, gap[0] - 180, ps + 40, "#2E1828", 0.3), a4 = army(748, 1.35, 110, 70, gap[1] + 180, X1, ps + 40, "#2E1828", 0.3);
  const grassBack = tufts(X0 - 200, X1 + 400, grassY - 18, seed + 9, 30, 70, ps + 30), grassFront = tufts(X0 - 200, X1 + 400, grassY, seed + 7, 40, 104, ps);
  const {glow} = stock();
  return (
    <group position={[-W / 2, H / 2, 0]} scale={[1, -1, 1]}>
      <Layer z={-460}>
        <mesh position={[W / 2, H / 2, -6]}><planeGeometry args={[X1 - X0 + 800, H + 800]}/><meshBasicMaterial color="#1B1440"/></mesh>
        <Prints prints={stars(26, X0, X1, 24, 140, seed + 90)} f={f} glow={0.9} receive={false}/>
      </Layer>
      {BANDS2.map(([y, c1, , s], i) => {
        const pts = contour(X0, X1, y, [[9, 760, s + seed], [4, 270, s * 2]], 1, s + seed);
        return <Layer key={i} z={-450 + i * 9}>
          <Card parts={[{d: sheetD(pts, 1320)}]} color={c1} glow={0.36} thick={2} receive={false}/>
          {CLOUDS[i] ? <Prints prints={clouds2(CLOUDS[i].map(([x, cy, wd], k) => [x + f * 0.12 * (k + 1), cy + (y - [160, 290, 410, 505, 592][i]), wd] as [number, number, number]), mixHex(c1, "#2B2052", 0.12), mixHex(c1, "#F4E2C4", 0.26), s)} f={f} glow={0.38} receive={false}/> : null}
        </Layer>;
      })}
      <Layer z={-404}>
        <mesh position={[sun[0], sun[1], -1]}><planeGeometry args={[980, 980]}/><meshBasicMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false}/></mesh>
        {([[86, "#F2BE62"], [66, "#F9D58E"], [44, "#FFF0C8"]] as [number, string][]).map(([r, c], i) =>
          <Card key={i} parts={[{d: `M ${sun[0] + r} ${sun[1]} a ${r} ${r} 0 1 0 ${-2 * r} 0 a ${r} ${r} 0 1 0 ${2 * r} 0 Z`}]} color={c} kind="glow" z={i * 1.6} thick={1.2} bevel={0.4} cast={false} receive={false}/>)}
      </Layer>
      <Layer z={-320}><Hinge yb={745} u={up(4)}><Card parts={[{d: sheetD(fh, 745)}]} color="#A0607A" glow={0.22}/><Prints prints={trees1} f={f} glow={0.15}/></Hinge></Layer>
      <Layer z={-240}><Hinge yb={765} u={up(10)}><Card parts={[{d: sheetD(mh, 765)}]} color="#5A3355" glow={0.18}/><Prints prints={trees2} f={f} glow={0.1}/></Hinge></Layer>
      <Layer z={-170}><Card parts={[{d: sheetD(gd, H + 60)}]} color="#7A4642" glow={0.12}/><Prints prints={plain} f={f} glow={0.1}/></Layer>
      <Layer z={-135}><Hinge yb={720} u={up(24)}><Army a={a1} color="#4A2A40" f={f}/><Army a={a2} color="#4A2A40" f={f}/></Hinge></Layer>
      <Layer z={-105}><Hinge yb={775} u={up(30)}><Army a={a3} color="#2E1828" f={f}/><Army a={a4} color="#2E1828" f={f}/></Hinge></Layer>
      <Layer z={0}><Hinge yb={hub[1] + 118} u={up(38, 30)}><group position={[hub[0], hub[1], 0]}><Rig f={f}/></group></Hinge></Layer>
      <Layer z={70}><Hinge yb={1320} u={up(52)}>
        <Card parts={[{d: sheetD(grassBack, 1320)}]} color="#4A2838" glow={0.1}/>
        <Prints prints={plumes(grassPlumes(seed, grassY, ps), "#EADBBA")} f={f} glow={0.1}/>
      </Hinge></Layer>
      <Layer z={110}><Hinge yb={1320} u={up(58)}><Card parts={[{d: sheetD(grassFront, 1320)}]} color="#24111B" glow={0.04}/></Hinge></Layer>
    </group>
  );
};

export const Paper3D: React.FC = () => {
  const f = useCurrentFrame();
  // the lamp: low and to the front-left, so shadows fall up and right onto the sheets behind (as in the 2D kit)
  const lamp = new THREE.Vector3(-0.28, -0.2, 1).normalize().multiplyScalar(2600);
  return (
    <AbsoluteFill style={{background: "#1B1440"}}>
      <KathaFonts/>
      <ThreeCanvas width={W} height={H} shadows="soft" camera={{fov: FOV, near: 20, far: 9000, position: [0, 0, D]}} gl={{antialias: true}}>
        <color attach="background" args={["#1B1440"]}/>
        <Env/>
        <Cam f={f}/>
        <hemisphereLight args={["#FFE3C0", "#2A1530", 0.42]}/>
        <directionalLight castShadow position={[lamp.x, lamp.y, lamp.z]} intensity={1.45} color="#FFD7A6"
          shadow-mapSize={[4096, 4096]} shadow-camera-near={200} shadow-camera-far={5200} shadow-camera-left={-1700} shadow-camera-right={1700}
          shadow-camera-top={1100} shadow-camera-bottom={-1100} shadow-bias={-0.0003} shadow-normalBias={0.6}/>
        <directionalLight position={[1900, 450, 500]} intensity={1.0} color="#FFB060"/>
        <Scene f={f}/>
      </ThreeCanvas>
      <Frame f={f} vig={0.55} grain={0.035} overlay={<Label sa="धर्मक्षेत्रे कुरुक्षेत्रे" en="dharma-kshetre kuru-kshetre · Gita 1.1" hl="क्षेत्र" f={f} at={150} x={W - 112} anchor="end"/>}><g/></Frame>
    </AbsoluteFill>
  );
};
