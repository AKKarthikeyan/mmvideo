// E1 film · Three.js engine (2 Dec 2026). Draws the lit cutaway houses from timeline time only.
// Reads window.E1 = { cam: [{t, p, cut}], light: [{t, A:{1..7}, B:{1..7}}], drawer: [[t, v]], wings: [[t, v]], moat: [[t, v]],
//                     tags: [{id, house, room|wing, t0, t1}] }   (written by build.py)
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { FilmPass } from "three/addons/postprocessing/FilmPass.js";

const E1 = window.E1;
let s = 7; const rnd = () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const V3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);

const canvas = document.getElementById("gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(1920, 1080, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05080d); scene.fog = new THREE.Fog(0x05080d, 30, 95);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.22;
const camera = new THREE.PerspectiveCamera(34, 1920 / 1080, 0.1, 300);

const M = (c, r = 0.85, m = 0, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...extra });
const shellMat = M(0x18283f, 0.7), shellEdge = M(0x2a4468, 0.55), roofMat = M(0x101b2b, 0.6), plaster = M(0xcdbf9f, 0.95);
const wood = M(0x5c3b22, 0.7), woodDark = M(0x2c1a0d, 0.65), brass = M(0xd9a441, 0.38, 0.85), paperM = M(0xf3ead3, 0.9);
const greenNote = M(0x5f8f63, 0.8), navyCloth = M(0x22324a, 0.9), floorM = M(0x0a121d, 0.92);
const box = (w, h, d, mat, r = 0.04) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), mat); m.castShadow = true; m.receiveShadow = true; return m; };
const cyl = (rt, rb, h, mat, seg = 32) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.castShadow = true; m.receiveShadow = true; return m; };
const at = (m, x, y, z) => { m.position.set(x, y, z); return m; };

const ground = new THREE.Mesh(new THREE.CircleGeometry(160, 64), floorM);
ground.rotation.x = -Math.PI / 2; ground.position.y = -2.62; ground.receiveShadow = true; scene.add(ground);
{ const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d");
  const gr = x.createRadialGradient(256, 256, 0, 256, 256, 256); gr.addColorStop(0, "rgba(255,196,120,0.55)"); gr.addColorStop(0.45, "rgba(120,140,190,0.16)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = gr; x.fillRect(0, 0, 512, 512); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  [[0, 0, 34], [90, -8, 70]].forEach(([px, pz, sz]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(sz, sz), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.rotation.x = -Math.PI / 2; m.position.set(px, -2.6, pz); scene.add(m); }); }
scene.add(new THREE.HemisphereLight(0x4f7fbf, 0x05080d, 0.35));
const moon = new THREE.DirectionalLight(0x9fc4ff, 0.9);
moon.position.set(-18, 26, 22); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048);
Object.assign(moon.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 120 }); moon.shadow.bias = -0.0004; moon.shadow.radius = 6;
scene.add(moon); scene.add(moon.target);
const rim = new THREE.DirectionalLight(0xffc98a, 0.45); rim.position.set(20, 10, -18); scene.add(rim);

export const ROOMS = { 1: { x: -4, y: 0, w: 4 }, 2: { x: -4, y: 3, w: 4 }, 3: { x: 0, y: 3, w: 4 }, 4: { x: 0, y: 0, w: 4 }, 5: { x: 4, y: 0, w: 4 }, 6: { x: 0, y: -2.6, w: 12, h: 2.6 }, 7: { x: 4, y: 3, w: 4 } };
function makeHouse(ox) {
  const g = new THREE.Group(); g.position.set(ox, 0, 0); const D = 4.2;
  [-2.75, 0, 3, 6].forEach((y, i) => g.add(at(box(12.6, i === 0 ? 0.3 : 0.26, D + 0.3, shellEdge, 0.08), 0, y - 0.13, 0)));
  [-6.2, 6.2].forEach((x) => g.add(at(box(0.36, 8.9, D + 0.3, shellMat, 0.08), x, 1.6, 0)));
  g.add(at(box(12.6, 8.9, 0.3, shellMat, 0.06), 0, 1.6, -D / 2 - 0.12));
  [-2, 2].forEach((x) => { g.add(at(box(0.2, 2.74, D, shellMat), x, 1.5, 0)); g.add(at(box(0.2, 2.74, D, shellMat), x, 4.5, 0)); });
  const rs = new THREE.Shape(); rs.moveTo(-6.9, 0); rs.lineTo(0, 2.9); rs.lineTo(6.9, 0); rs.lineTo(-6.9, 0);
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(rs, { depth: D + 0.7, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2 }), roofMat);
  roof.position.set(0, 6, -D / 2 - 0.35); roof.castShadow = true; g.add(roof);
  const ri = new THREE.Shape(); ri.moveTo(-6.1, 0.05); ri.lineTo(0, 2.45); ri.lineTo(6.1, 0.05); ri.lineTo(-6.1, 0.05);
  const roofIn = new THREE.Mesh(new THREE.ExtrudeGeometry(ri, { depth: 0.2, bevelEnabled: false }), M(0x0b1320, 0.9)); roofIn.position.set(0, 6, D / 2 + 0.36); g.add(roofIn);
  g.add(at(box(0.8, 1.6, 0.8, shellMat), 3.6, 7.6, -0.6));
  const rooms = {};
  for (const [id, r] of Object.entries(ROOMS)) {
    const h = r.h || 3; const room = new THREE.Group(); room.position.set(r.x, r.y, 0);
    const wallMat = plaster.clone(); wallMat.emissive = new THREE.Color(0xffb35c); wallMat.emissiveIntensity = 0;
    room.add(at(box(r.w - 0.24, h - 0.3, 0.08, wallMat, 0.02), 0, h / 2, -D / 2 + 0.06));
    room.add(at(box(r.w - 0.24, 0.06, D - 0.1, wood, 0.02), 0, 0.03, 0));
    const L = new THREE.PointLight(0xffc27a, 0, 7.5, 1.6); L.position.set(id === "6" ? -1.5 : 0, h - 0.55, 0.4); room.add(L);
    const bulbMat = new THREE.MeshStandardMaterial({ color: 0x221a10, emissive: 0xffd58a, emissiveIntensity: 0 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), bulbMat); bulb.position.copy(L.position); room.add(bulb);
    const cord = cyl(0.012, 0.012, 0.5, M(0x111111)); cord.position.set(L.position.x, h - 0.28, 0.4); room.add(cord);
    rooms[id] = { group: room, light: L, wallMat, bulbMat }; g.add(room);
  }
  { const r = rooms[1].group;
    for (let k = 0; k < 3; k++) { r.add(at(box(2.9, 0.07, 0.55, woodDark), 0, 0.75 + k * 0.62, -1.7));
      for (let j = 0; j < 7; j++) { const c = [0xe0644c, 0xfff200, 0x4f93e0, 0xf3ead3, 0x6fbf8e][(j + k) % 5];
        const jar = cyl(0.13, 0.13, 0.32 + ((j * 7 + k) % 3) * 0.06, M(c, 0.45)); jar.position.set(-1.2 + j * 0.4, 0.95 + k * 0.62, -1.68); r.add(jar); } }
    r.add(at(box(2.2, 0.14, 0.9, wood), 0.2, 0.9, 0.7)); r.add(at(box(2.2, 0.85, 0.8, woodDark), 0.2, 0.43, 0.7)); }
  { const r = rooms[2].group;
    r.add(at(box(2.1, 0.1, 1.0, wood), 0, 0.95, -0.6)); [-0.95, 0.95].forEach((x) => r.add(at(box(0.1, 0.9, 0.9, woodDark), x, 0.45, -0.6)));
    r.add(at(box(0.7, 0.1, 0.7, navyCloth), 0, 0.55, 0.35)); r.add(at(box(0.7, 0.8, 0.1, navyCloth), 0, 0.95, 0.68));
    const lamp = cyl(0.02, 0.02, 0.55, brass); lamp.position.set(0.7, 1.27, -0.8); r.add(lamp);
    const shade = cyl(0.08, 0.22, 0.22, brass); shade.position.set(0.7, 1.55, -0.8); r.add(shade);
    const lt = box(0.42, 0.012, 0.56, paperM, 0.004); lt.position.set(-0.2, 1.01, -0.5); lt.rotation.y = 0.15; r.add(lt); }
  { const r = rooms[3].group; const c = document.createElement("canvas"); c.width = 1024; c.height = 640; const x = c.getContext("2d");
    x.fillStyle = "#e8dcbc"; x.fillRect(0, 0, 1024, 640);
    [[300, 320, 230, "#f2c94c"], [700, 260, 150, "#4f93e0"], [640, 470, 90, "#e0644c"]].forEach(([bx, by, br, col]) => { x.fillStyle = col; x.beginPath(); for (let a = 0; a <= 64; a++) { const t = (a / 64) * Math.PI * 2; const rr = br * (0.82 + 0.18 * Math.sin(t * 5 + bx)); x.lineTo(bx + Math.cos(t) * rr, by + Math.sin(t) * rr * 0.8); } x.fill(); });
    x.strokeStyle = "rgba(60,40,20,0.35)"; x.lineWidth = 3; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(0, i * 80); x.lineTo(1024, i * 80); x.stroke(); }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const map = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 1.95), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 })); map.position.set(0, 1.65, -D / 2 + 0.13); r.add(map);
    r.add(at(box(3.3, 0.12, 0.1, woodDark), 0, 0.63, -D / 2 + 0.17)); }
  const drawer = new THREE.Group();
  { const r = rooms[4].group;
    r.add(at(box(2.8, 1.05, 1.0, wood), 0, 0.53, -0.9)); r.add(at(box(2.95, 0.1, 1.12, woodDark), 0, 1.1, -0.9));
    drawer.add(at(box(1.2, 0.32, 0.9, woodDark), 0, 0, 0)); drawer.add(at(box(0.3, 0.06, 0.06, brass), 0, 0.02, 0.47));
    for (let i = 0; i < 4; i++) { const n = box(0.5, 0.05, 0.25, greenNote, 0.01); n.position.set(-0.3 + (i % 2) * 0.55, 0.12 + Math.floor(i / 2) * 0.06, -0.15); drawer.add(n); }
    drawer.position.set(0, 0.62, -0.45); r.add(drawer);
    for (let i = 0; i < 6; i++) { const cn = cyl(0.12, 0.12, 0.035, brass); cn.position.set(0.85 + (i % 2) * 0.05, 1.17 + i * 0.037, -0.85); r.add(cn); }
    const slip = box(0.34, 0.01, 0.46, paperM, 0.003); slip.position.set(-0.8, 1.16, -0.95); slip.rotation.y = -0.25; r.add(slip); }
  { const r = rooms[5].group;
    r.add(at(box(2.9, 0.1, 1.1, wood), 0, 0.85, -0.4)); [[-1.3, -0.8], [1.3, -0.8], [-1.3, 0.05], [1.3, 0.05]].forEach(([x, z]) => r.add(at(box(0.08, 0.8, 0.08, woodDark), x, 0.42, z)));
    [-0.95, 0, 0.95].forEach((x) => { r.add(at(box(0.5, 0.08, 0.5, navyCloth), x, 0.5, 0.45)); r.add(at(box(0.5, 0.7, 0.08, navyCloth), x, 0.85, 0.68)); r.add(at(box(0.5, 0.08, 0.5, navyCloth), x, 0.5, -1.25)); r.add(at(box(0.5, 0.7, 0.08, navyCloth), x, 0.85, -1.48)); });
    [-0.9, 0, 0.9].forEach((x) => { const p = cyl(0.2, 0.2, 0.02, paperM); p.position.set(x, 0.91, -0.4); r.add(p); }); }
  { const r = rooms[6].group;
    r.add(at(box(1.1, 1.3, 0.6, M(0x8e2f22, 0.5)), -3.4, 1.0, -1.2)); r.add(at(box(0.7, 0.06, 0.08, M(0x1b1712)), -3.4, 1.35, -0.88));
    for (let i = 0; i < 26; i++) { const e = box(0.42, 0.012, 0.28, paperM, 0.003); e.position.set(-1.8 + rnd() * 6.2, 0.07 + (i % 3) * 0.013, -1.4 + rnd() * 2.4); e.rotation.y = (rnd() - 0.5) * 1.4; r.add(e); }
    for (let i = 0; i < 5; i++) r.add(at(box(0.9, 0.5, 0.6, woodDark), 2.4 + (i % 3) * 1.0, 0.25 + Math.floor(i / 3) * 0.5, -1.4)); }
  { const r = rooms[7].group;
    r.add(at(box(1.0, 1.2, 0.7, wood), 0, 0.6, -0.8)); const top = box(1.2, 0.08, 0.9, woodDark); top.position.set(0, 1.25, -0.75); top.rotation.x = -0.25; r.add(top);
    const env = box(0.5, 0.012, 0.34, paperM, 0.003); env.position.set(0, 1.32, -0.7); env.rotation.x = -0.25; r.add(env);
    const seal = cyl(0.06, 0.06, 0.02, M(0xe0644c, 0.4)); seal.position.set(0, 1.335, -0.7); seal.rotation.x = -0.25; r.add(seal);
    const wh = cyl(0.05, 0.05, 0.2, brass); wh.rotation.z = Math.PI / 2; wh.position.set(0.4, 1.35, -0.55); r.add(wh); }
  scene.add(g); return { g, rooms, drawer };
}
const VX = 90;
const H = { A: makeHouse(0), B: makeHouse(VX) };

// Vedanta wings
const wings = [];
const WING = [[VX - 16, -4, 9, 6.5, 6, true], [VX + 16, -4, 8, 5.2, 6, true], [VX - 15, -20, 11, 8, 7, false], [VX + 1, -24, 12, 6, 7, false], [VX + 17, -20, 10, 9.5, 7, false]];
WING.forEach(([x, z, w, h, d, stay]) => {
  const grp = new THREE.Group(); grp.position.set(x, -2.6, z);
  grp.add(at(box(w, h, d, shellMat, 0.12), 0, h / 2, 0)); grp.add(at(box(w + 0.3, 0.25, d + 0.3, shellEdge, 0.08), 0, h + 0.1, 0));
  const wm = new THREE.MeshStandardMaterial({ color: 0x0b1320, emissive: stay ? 0xffb35c : 0x4f93e0, emissiveIntensity: 1.4, roughness: 0.6 });
  const cols = Math.floor(w / 1.1), rows = Math.floor((h - 1) / 1.2);
  const inst = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.55, 0.7), wm, cols * rows); let k = 0; const m4 = new THREE.Matrix4();
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { m4.makeTranslation(-w / 2 + 0.8 + c * ((w - 1.6) / Math.max(1, cols - 1)), 1.0 + r * 1.2, d / 2 + 0.01); inst.setMatrixAt(k++, m4); }
  grp.add(inst);
  const len = Math.hypot(VX - x, -z) - 9; const cor = box(1.4, 1.3, Math.max(2, len), M(0x22324a, 0.7), 0.1);
  cor.position.set((VX - x) * 0.5, 0.65, -z * 0.5); cor.rotation.set(0, Math.atan2(VX - x, -z), 0); grp.add(cor);
  scene.add(grp); wings.push({ grp, wm, stay, x, z, h, base: new THREE.Vector3(x, -2.6, z) });
});

// the moat (final beat): a ring of dark water catching the light
const moatMat = new THREE.MeshStandardMaterial({ color: 0x0b2a4a, roughness: 0.18, metalness: 0.3, emissive: 0x1b4f8a, emissiveIntensity: 0.35, transparent: true, opacity: 0 });
const moat = new THREE.Mesh(new THREE.RingGeometry(10.5, 15, 128), moatMat); moat.rotation.x = -Math.PI / 2; moat.position.set(0, -2.58, 0); scene.add(moat);

const composer = new EffectComposer(renderer); composer.setPixelRatio(1); composer.setSize(1920, 1080);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(1920, 1080), 0.42, 0.55, 0.82));
composer.addPass(new OutputPass()); const film = new FilmPass(0.22, false); composer.addPass(film);

// ---------- camera presets ----------
function preset(name) {
  const [kind, arg] = name.split(":");
  const ox = kind.startsWith("b") ? VX : 0;
  if (kind === "establish") return [[3, 5.6, 30], [0, 2.0, 0]];
  if (kind === "wide") return [[0.6, 3.4, 21], [0, 1.9, 0]];
  if (kind === "final") return [[0, 10, 36], [0, 0.6, 0]];
  if (kind === "bwide") return [[VX - 3, 15, 46], [VX + 0.5, 0.5, -9]];
  if (kind === "bclose") return [[VX + 4, 6, 26], [VX, 2.2, 0]];
  if (kind === "room" || kind === "broom" || kind === "roomc" || kind === "broomc") {
    const r = ROOMS[arg]; let rx = ox + r.x, ry = r.y; if (arg === "6") rx = ox - 3;
    if (kind.endsWith("c")) return [[rx, ry + 1.9, 7.6], [rx, ry + 1.15, -0.5]];
    return [[rx + 0.2, ry + 2.15, 6.9], [rx + 1.15, ry + 0.8, -0.6]];
  }
  return [[0.6, 3.4, 21], [0, 1.9, 0]];
}
const PRE = {}; const P = (n) => (PRE[n] = PRE[n] || preset(n));
function pose(k, t) { // pose of keyframe k at time t (slow push-in toward its look point)
  const [p, l] = P(k.p); const u = clamp((t - k.t) / 14); const pp = V3(p).lerp(V3(l), 0.06 * u); return [pp, V3(l)];
}
function camAt(t) {
  const C = E1.cam; let i = 0; while (i + 1 < C.length && C[i + 1].t <= t) i++;
  const k = C[i]; const [p, l] = pose(k, t);
  if (i === 0 || k.cut) return [p, l];
  const dur = k.dur || 1.8; const u = eio(clamp((t - k.t) / dur)); if (u >= 1) return [p, l];
  const [pp, pl] = pose(C[i - 1], k.t);
  return [pp.lerp(p, u), pl.lerp(l, u)];
}
function keyed(arr, t, def = 0, dur = 0.8) { // [[t, v], ...] eased steps
  let v = def, prevV = def, t0 = -1e9; for (const [kt, kv] of arr) { if (kt <= t) { prevV = v; v = kv; t0 = kt; } }
  return prevV + (v - prevV) * eio(clamp((t - t0) / dur));
}
function lightsAt(t) {
  const L = E1.light; let i = 0; while (i + 1 < L.length && L[i + 1].t <= t) i++;
  const cur = L[i], prev = L[Math.max(0, i - 1)]; const u = i === 0 ? 1 : eio(clamp((t - cur.t) / 0.6));
  const out = { A: {}, B: {} };
  for (const h of ["A", "B"]) for (let r = 1; r <= 7; r++) { const a = (prev[h] || {})[r] ?? 0, b = (cur[h] || {})[r] ?? 0; out[h][r] = a + (b - a) * u; }
  return out;
}
const v = new THREE.Vector3();
const tagEls = (E1.tags || []).map((g) => ({ ...g, el: document.getElementById(g.id) }));
function anchorOf(g) {
  if (g.wing !== undefined) { const w = wings[g.wing]; return new THREE.Vector3(w.grp.position.x, w.grp.position.y + w.h + 1.6, w.grp.position.z); }
  const r = ROOMS[g.room]; const ox = g.house === "B" ? VX : 0; const p = new THREE.Vector3(ox + r.x, r.y + (r.h || 3) - 0.05, 2.6); if (g.room === 6) p.x -= 3.2; return p;
}
function renderAt(t) {
  const lv = lightsAt(t);
  for (const h of ["A", "B"]) for (let r = 1; r <= 7; r++) { const R = H[h].rooms[r], x = lv[h][r]; R.light.intensity = x * 8; R.bulbMat.emissiveIntensity = x * 5; R.wallMat.emissiveIntensity = x * 0.025; }
  H.A.drawer.position.z = -0.45 + 0.7 * keyed(E1.drawer, t, 0, 1.2);
  H.B.drawer.position.z = -0.45 + 0.7 * keyed(E1.drawerB || [], t, 0, 1.2);
  const sep = keyed(E1.wings, t, 0, 1.8);
  wings.forEach((w) => { const dir = new THREE.Vector3(w.x - VX, 0, w.z).normalize(); const sp = w.stay ? 0 : sep;
    w.grp.position.copy(w.base).addScaledVector(dir, sp * 4.5); w.wm.emissiveIntensity = (w.stay ? 1.5 : 1.25) - (w.stay ? 0 : 0.35 * sp); });
  const mo = keyed(E1.moat, t, 0, 2.4); moatMat.opacity = mo * 0.92; moat.scale.setScalar(0.85 + 0.15 * mo);
  const [p, l] = camAt(t); camera.position.copy(p); camera.lookAt(l); camera.updateMatrixWorld();
  const cx = p.x > 45 ? VX : 0; moon.target.position.set(cx, 0, 0); moon.position.set(cx - 18, 26, 22);
  for (const g of tagEls) { if (!g.el) continue; const vis = t >= g.t0 && t < g.t1; if (!vis) { g.el.style.visibility = "hidden"; continue; }
    v.copy(anchorOf(g)).project(camera); const x = (v.x * 0.5 + 0.5) * 1920, y = (-v.y * 0.5 + 0.5) * 1080;
    g.el.style.visibility = v.z < 1 ? "visible" : "hidden"; g.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; }
  film.uniforms.time.value = (Math.floor(t * 30) % 97) * 1.37;
  composer.render();
}
window.__e1render = renderAt;
await renderer.compileAsync(scene, camera);
renderAt(window.__e1t || 0);
{ const px = new Uint8Array(4); const gl = renderer.getContext(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }
window.__e1ready();
