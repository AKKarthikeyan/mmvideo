// paper3d.js: the layered paper look in real 3D for HyperFrames pages (6 Dec 2026).
// Ported from The Inner Chariot's Paper3D.tsx (MMVideo-gita), which AK chose over the 2D paper look on 6 Dec 2026.
// Every part is a real card: thickness, a cut side in a lighter tint, paper grain in the surface (fibres and soft
// mottling drawn once from rnd, so every render is the same), and one lamp casting real soft shadows.
// Load with an import map that points "three" at assets/lib/three.module.min.js, then:
//   import * as P3 from "./assets/lib/paper3d.js";
// Rules (renderer seeks frames out of order): build meshes once, then set every transform from t in H.render.
import * as THREE from "three";

export const rnd = (i, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
export const clamp01 = (v) => Math.max(0, Math.min(1, v));
// ease-out cubic from 0 at `at` to 1 at `at + dur`; no overshoot, no bounce
export const fold = (t, at, dur = 0.6) => 1 - Math.pow(1 - clamp01((t - at) / dur), 3);
export const io = (u) => { u = clamp01(u); return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; };
export const mix = (a, b, u) => new THREE.Color(a).lerp(new THREE.Color(b), u);

// ---------- paper stock ----------
const TEX = new Map();
const N = 512;
const canvasTex = (base, draw, repeat) => {
  const c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d"); g.fillStyle = base; g.fillRect(0, 0, N, N); draw(g);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = 8;
  return t;
};
const grain = (light, dark, a) => (g) => {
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
      g.quadraticCurveTo(x + ox + (Math.cos(an) * l) / 2 - Math.sin(an) * bend, y + oy + (Math.sin(an) * l) / 2 + Math.cos(an) * bend,
        x + ox + Math.cos(an) * l, y + oy + Math.sin(an) * l);
      g.stroke();
    }
  }
  g.globalAlpha = 1;
};
// repeat: tiles per scene unit (1/300 means the grain repeats every 300 units)
export function stock(repeat = 1 / 300) {
  if (TEX.has(repeat)) return TEX.get(repeat);
  const s = { map: canvasTex("#EDEDED", grain("rgba(255,255,255,1)", "rgba(150,140,130,1)", 0.5), repeat),
    bump: canvasTex("#808080", grain("rgba(255,255,255,1)", "rgba(0,0,0,1)", 0.55), repeat) };
  TEX.set(repeat, s); return s;
}
const MATS = new Map();
// a paper material: matte, grained; glow is a floor of self-light so shade never goes black
export function paper(color, { glow = 0, bump = 1, repeat = 1 / 300, side = THREE.FrontSide } = {}) {
  const key = `${color}|${glow}|${bump}|${repeat}|${side}`;
  if (MATS.has(key)) return MATS.get(key);
  const { map, bump: bm } = stock(repeat), c = new THREE.Color(color);
  const m = new THREE.MeshStandardMaterial({ color: c, map, bumpMap: bm, bumpScale: bump, roughness: 0.93, metalness: 0,
    emissive: c.clone().multiplyScalar(glow), emissiveMap: map, side });
  MATS.set(key, m); return m;
}

// ---------- renderer and light ----------
export function renderer(canvas, w, h, { exposure = 0.95 } = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  r.setPixelRatio(1); r.setSize(w, h, false);
  r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = exposure;
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  return r;
}
// the one lamp: dir points from the scene towards the lamp; box is the shadow camera's half size; map its resolution
export function lamp(scene, { dir = [-0.6, 0.8, 0.4], dist = 1000, color = 0xffe2bd, intensity = 2, box = 500, map = 4096, target = [0, 0, 0], bias = -0.0004, normalBias = 1 } = {}) {
  const l = new THREE.DirectionalLight(color, intensity), d = new THREE.Vector3(...dir).normalize();
  l.position.set(target[0] + d.x * dist, target[1] + d.y * dist, target[2] + d.z * dist); l.target.position.set(...target);
  l.castShadow = true; l.shadow.mapSize.set(map, map);
  Object.assign(l.shadow.camera, { left: -box, right: box, top: box, bottom: -box, near: dist * 0.1, far: dist * 2.5 });
  l.shadow.bias = bias; l.shadow.normalBias = normalBias;
  scene.add(l, l.target); return l;
}

// ---------- cards ----------
// shapes: THREE.Shape[] in the xy plane; the card stands in that plane, thickness along +z
export function card(shapes, { depth = 2, mats, color = "#e8dcc4", edge, glow = 0, repeat, cast = true, receive = true } = {}) {
  const geo = new THREE.ExtrudeGeometry(shapes, { depth, bevelEnabled: false, curveSegments: 8 });
  const m = mats || [paper(color, { glow, repeat }), paper(edge || mix(color, "#fff6e6", 0.35).getStyle(), { glow, repeat })];
  const mesh = new THREE.Mesh(geo, m); mesh.castShadow = cast; mesh.receiveShadow = receive; return mesh;
}
export const ellipseShape = (rx, ry, wob = 0, seed = 1, n = 64) => {
  const s = new THREE.Shape();
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2, k = 1 + wob * (Math.sin(a * 3 + seed) * 0.6 + Math.sin(a * 5 + seed * 2.3) * 0.4);
    const x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; i ? s.lineTo(x, y) : s.moveTo(x, y);
  }
  return s;
};
// a cut-paper cloud: a flat base with round bumps on top (w wide, h tall), centred on its base
export const cloudShape = (w, h, seed = 1) => {
  const s = new THREE.Shape(), n = 4 + Math.floor(rnd(seed, 3) * 2);
  s.moveTo(-w / 2, 0);
  let x = -w / 2;
  for (let i = 0; i < n; i++) {
    const bw = (w / n) * (0.8 + rnd(i, seed) * 0.4), x2 = i === n - 1 ? w / 2 : Math.min(w / 2, x + bw), bh = h * (0.4 + 0.6 * Math.sin(((i + 0.5) / n) * Math.PI)) * (0.85 + rnd(i, seed + 1) * 0.3);
    // each bump overlaps its neighbours a little and stays wider than tall, so the edge reads as cloud, not arches
    const o = (x2 - x) * 0.18;
    s.bezierCurveTo(x - o, -bh * 1.3, x2 + o, -bh * 1.3, x2, -h * 0.08); x = x2;
  }
  s.lineTo(-w / 2, 0);
  return s;
};

// ---------- paper relief from paper_relief.py ----------
// R = window.RELIEF. Local metres: x east, y north. World: (x, height, -y), so the camera looks north from +z.
export function relief(R, { exag = 1, color = (e, i) => "#a89a78", edge = (e, i, c) => mix(c, "#fff4e0", 0.3).getStyle(), glow = 0.04,
  plinth = 300, repeat = 1 / 400, plinthColor = "#3a2f28" } = {}) {
  const group = new THREE.Group(), layers = [], E0 = R.base;
  const shape = (rings) => {
    const s = new THREE.Shape(rings[0].map(([x, y]) => new THREE.Vector2(x, y)));
    rings.slice(1).forEach((h) => s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y)))));
    return s;
  };
  const lay = (shapes, y0, depth, c, e) => {
    const m = card(shapes, { depth, mats: [paper(c, { glow, repeat }), paper(e, { glow: glow * 1.5, repeat, bump: 0.6 })] });
    m.rotation.x = -Math.PI / 2; m.position.y = y0; group.add(m); return m;
  };
  const rect = new THREE.Shape([new THREE.Vector2(R.x0, R.y0), new THREE.Vector2(R.x1, R.y0), new THREE.Vector2(R.x1, R.y1), new THREE.Vector2(R.x0, R.y1)]);
  const base = lay([rect], -plinth * exag, plinth * exag, plinthColor, mix(plinthColor, "#fff4e0", 0.18).getStyle());
  R.layers.forEach((L, i) => {
    const c = typeof color === "function" ? color(L.e, i) : color;
    const m = lay(L.polys.map(shape), (L.e - R.step - E0) * exag, R.step * exag, c, edge(L.e, i, c));
    m.userData = { e: L.e, i, y: m.position.y }; layers.push(m);
  });
  const g = R.grid, dem = new Int16Array(Uint8Array.from(atob(g.dem), (ch) => ch.charCodeAt(0)).buffer);
  const height = (x, y) => {   // metres above sea level, bilinear on the grid
    const gx = clamp01((x - R.x0) / (R.x1 - R.x0)) * (g.w - 1), gy = clamp01((R.y1 - y) / (R.y1 - R.y0)) * (g.h - 1);
    const ix = Math.min(g.w - 2, Math.floor(gx)), iy = Math.min(g.h - 2, Math.floor(gy)), fx = gx - ix, fy = gy - iy, at = (yy, xx) => dem[yy * g.w + xx];
    return at(iy, ix) * (1 - fx) * (1 - fy) + at(iy, ix + 1) * fx * (1 - fy) + at(iy + 1, ix) * (1 - fx) * fy + at(iy + 1, ix + 1) * fx * fy;
  };
  const lo = R.layers.length ? R.layers[0].e : E0;
  // the world height of the paper surface at (x, y): the top of the highest sheet that covers it
  const top = (x, y) => { const h = height(x, y); return h < lo ? 0 : (Math.floor((h - lo) / R.step) * R.step + lo - E0) * exag; };
  const local = (lon, lat) => [(lon - R.lonc) * R.kx, (lat - R.latc) * R.ky];
  const world = (x, y, h) => new THREE.Vector3(x, h, -y);
  return { group, layers, base, height, top, local, world, exag, E0 };
}

// screen position (px) of a world point, for HTML tags over the canvas
export const toScreen = (v, camera, w, h) => { const p = v.clone().project(camera); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z < 1]; };

// a flat paper ribbon lying on the relief along local points P (x, y), lifted by `lift`, w wide; cut at fraction u of its length
export function ribbonGeometry(P, R3, { w = 40, lift = 8, u = 1, step = 20 } = {}) {
  const pts = [];
  for (let i = 0; i < P.length - 1; i++) {
    const [ax, ay] = P[i], [bx, by] = P[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
    for (let k = 0; k < n; k++) pts.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
  }
  pts.push(P[P.length - 1]);
  const keep = Math.max(2, Math.round(pts.length * clamp01(u)));
  const pos = [], idx = [];
  pts.slice(0, keep).forEach(([x, y], i, A) => {
    const [px, py] = A[Math.max(0, i - 1)], [nx, ny] = A[Math.min(A.length - 1, i + 1)], dx = nx - px, dy = ny - py, l = Math.hypot(dx, dy) || 1;
    const ox = (-dy / l) * w / 2, oy = (dx / l) * w / 2, h = Math.max(R3.top(x + ox, y + oy), R3.top(x - ox, y - oy), R3.top(x, y)) + lift;
    pos.push(x + ox, h, -(y + oy), x - ox, h, -(y - oy));
    if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
