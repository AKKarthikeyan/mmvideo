# The layered paper cutout look, in real 3D

A guide for any Claude (or Codex, Hermes or Gemini) working on AK's channels. Written 7 Dec 2026.

## What it is, and what AK decided

Every part of the picture is a real card, built in three.js:
- Each card has real thickness, and its cut side is a lighter tint.
- Paper grain sits in the surface: fibres and soft mottling, drawn from a seeded random function, so every render comes out the same.
- One lamp casts soft shadows across the cards.
- Things rise into place like a pop-up book. They ease out, with no bounce.

AK's decisions:
- **6 Dec 2026, The Inner Chariot.** AK approved the 2D paper look (v3), then saw a real-3D test of the same chariot shot and said "Go with 3D". 3D is now the paper look.
- **6 Dec 2026, rollout.** AK asked how to use the look on the other channels. The plan: Indica Atlas gets paper relief maps, India Ledger gets paper dioramas, and Moat & Margin uses it for story scenes only. AK said "Indica Atlas first". The order after that is India Ledger, then Moat & Margin, one at a time, and only once AK approves the sample before.
- **Samples so far:**
  - Indica Atlas W4-09 Kedarnath as a paper relief: delivered 6 Dec, waiting for AK's verdict.
  - India Ledger "Where India's tigers live": script approved 7 Dec, built 7 Dec (`il-tiger`). On seeing it AK said "Needs changes" and moved it to Indica Atlas.
  - **Indica Atlas "7 in 10 wild tigers live in India. But where?" (`ia-tigers`): APPROVED by AK, 7 Dec 2026.** This is the first approved paper-look Short; use it as the reference for map Shorts.
  - **Indica Atlas W5-05 "4 foreign capitals closer to Chennai than Delhi" (`ia-chennaicapitals`): APPROVED by AK, 10 Dec 2026.** The first Week 5 Short in the paper look, with paper cutaways between the map scenes.
- **12 Dec 2026, Indica Atlas Week 5.** AK: "Yes, paper look". W5-06 to W5-14 are all made in the paper look, not mixed with the old map look.
  - **Indica Atlas W5-06 "Punjab's capital isn't in Punjab" (`ia-chandigarh`): APPROVED by AK, 12 Dec 2026.** A local map: a 380 km disc around Chandigarh, fine enough to show a 12 km city.

AK judges taste. Show AK a sample before rolling the look out on a channel, and never publish anything (AK uploads).

## Two versions of the same look

| | Remotion (React) | HyperFrames (HTML + GSAP) |
|---|---|---|
| Use it for | Katha / The Inner Chariot scenes, anything already in Remotion | Shorts and maps (Indica Atlas, India Ledger, Data Kadai) |
| Branch | `claude/spiritual-channel-research` (commit 5f2dcab) | `claude/paper-look-3d` (this branch) |
| Code | `src/katha/Paper3D.tsx`, with shapes from `src/katha/paper.tsx` and `src/katha/PaperSample.tsx` | `hyperframes/shared/lib/paper3d.js` |
| Libraries | `@remotion/three` 4.0.529, `three` 0.187, `@react-three/fiber` 9.8.2 (in package.json on that branch) | three.js from `hyperframes/shared/lib/three.module.min.js` |
| Render | `npx remotion render <entry> KT-paper-3d out.mp4 --gl=angle`: 330 frames in about 21 s on the Mini | `python3 hyperframes/tools/hf.py sync`, then `check <id>`, then `render <id>`: 35 s of video in about 30 s |
| Sample | KT-paper-3d (the chariot) | `hyperframes/shorts/ia-kedarnath-paper/` |

Both versions share the same parts: the grain texture, the card materials (face and lighter cut side), the lamp and the tone mapping. paper3d.js is a port of Paper3D.tsx.

## HyperFrames: how to use paper3d.js

1. Load three.js through an import map, then load the module:
   ```html
   <script type="importmap">{ "imports": { "three": "./assets/lib/three.module.min.js" } }</script>
   <script type="module">
     import * as THREE from "three";
     import * as P3 from "./assets/lib/paper3d.js";
   ```
   `hf.py sync` copies everything in `shared/lib` into each project's `assets/lib`.
2. Make the renderer: `P3.renderer(canvas, 1080, 1920, { exposure })`. It sets Neutral tone mapping and PCF soft shadows.
3. Add light. Use one `P3.lamp(scene, { dir, dist, intensity, box, map, target })` for the soft shadows. Add a HemisphereLight and a weak fill light, so the shadow side never goes black.
4. Make cards with `P3.card(shapes, { depth, color, edge, glow, repeat })`:
   - `shapes` are THREE.Shape objects in the xy plane, and the card's thickness grows along +z.
   - `repeat` sets the grain scale: 1/300 means the grain repeats every 300 scene units. Match it to your scene's units.
   - `P3.paper(color, { glow, repeat })` gives you the bare material.
   - Ready-made shapes: `P3.ellipseShape(rx, ry, wobble, seed)` and `P3.cloudShape(w, h, seed)`.
5. Build every mesh once, at load. HyperFrames seeks frames out of order, so `H.render(t)` must set every transform, opacity and camera from `t` alone. Never move anything step by step from one frame to the next. Use `P3.fold(t, at, dur)` for the pop-up rise and `P3.rnd(i, seed)` for any randomness.
6. Labels are HTML over the canvas. `P3.toScreen(vec3, camera, 1080, 1920)` gives the pixel position. In Shorts, keep tags clear of YouTube's buttons: clamp x to at most `1080 - 130 - width`.

### Paper relief maps from real elevation (Indica Atlas)

`hyperframes/tools/paper_relief.py <lat0> <lat1> <lon0> <lon1> <out.js> --zoom 13 --step 100 --res 15` cuts AWS Terrain Tiles into stacked contour sheets.
- Run it with `.venv/bin/python` in MMVideo-week4, which has rasterio.
- It needs `tools/terrain_dem.py`.
- In the page, `P3.relief(window.RELIEF, { color: (e, i) => ..., plinth })` returns the sheets. It also gives you `top(x, y)` (the paper surface height) and `local(lon, lat)` for placing pins, lakes and paths.
- `P3.ribbonGeometry(points, R3, { w, lift, u })` lays a paper ribbon on the relief, for rivers, floods and routes.

What AK's Kedarnath sample taught:
- A sheet every 100 m reads as paper. 150 m looks like cliffs.
- The top sheets need snow white, and the lamp must be bright, or the whole model reads olive.
- Cut-paper clouds should be flat and wide. Tall bumps look like tombstones.

### India as paper tiles (India Ledger, Data Kadai)

`hyperframes/tools/paper_states.py <out.js>` turns the district map (`shared/geo/india_districts.js`) into one tile per state.
- Each tile is cut slightly inside its border, so a seam shows between states.
- The output also has the national outline for a base card. Units are km.
- Run it with a Python that has shapely; on the Mini that is `~/docling-env313/bin/python`.
- The boundaries are community data (datta07/INDIAN-SHAPEFILES). They show India's full official outline, but swap in Survey of India boundaries before publishing.

`hyperframes/tools/paper_mount.py` cuts the stepped paper mount that India sits on: the national outline buffered by 45, 100 and 170 km (shapely, same Python as above). It writes `assets/data/mount.js` (`window.MOUNT`). It is a frame, not sea: no neighbours, no coastline claims.

### What AK's approved tigers Short taught (ia-tigers)

AK's four asks on the first cut were: bigger paper tigers, more paper feel, a stronger opening, less text on screen. What answered them:
- **Bigger means fewer.** On the whole-India map, figures under about 150 px read as small. Twelve die-cut tigers at about 200 px or more (1 figure = about 300 tigers) read as paper; 37 small ones did not. Use a lower map pitch (about 52 degrees) so the figures stand up.
- **Hide the map figures in close-ups,** or they fill the frame. Drive this from time (`P3.fold`), never from camera distance, or giant figures flash mid-move.
- **Paper feel:** a stepped navy mount (three rings, thick, real contrast, or it reads as a glow), state tiles at slightly different heights with a light cut edge, a lower lamp for longer shadows, and a cream backing card behind each die-cut figure.
- **Opening:** state the hook as objects in the first frame. Ten big tigers on a paper stage, 7 orange and 3 grey; the seven hop onto the map at the line, and hop back at the end so the Short loops.
- **Less text:** keep only names and numbers on screen. Sources, method notes and "positions approximate" go in the YouTube kit description; keep "illustration" tags on illustrated scenes.
- **Camera:** when pulling out of a close-up, go up first (an extra key above the spot), then across. A low swoop over the tiles looks wrong.

### Distances from one city: a map centred on it (ia-chennaicapitals)

`hyperframes/tools/paper_aeqd.py <out.js> [--center lon,lat] [--iso LKA,MDV,...] [--places ...]` cuts India's state tiles and neighbour cards in an azimuthal equidistant projection centred on one city (default Chennai).
- In this projection, the straight line from the centre to any point is its true great-circle distance. A paper ring of radius r around the centre is exactly "everything within r km". The tool prints a check: on-screen distance against great-circle distance for every place (W5-05: within 1 km).
- Neighbour cards come from Natural Earth 10m admin-0, India point-of-view edition (`ne_10m_admin_0_countries_ind`), with India's outline cut out, so no neighbour card ever covers India's official outline. Leave out countries the story doesn't need (W5-05 drew no Pakistan or China).
- Tiny islands (the Maldives) are under a pixel at this scale: draw them as enlarged chips, and say so in the description.
- `paper_mount.py` reads this output too (region.js), and mounts India and its neighbours together.
- Run both with `~/docling-env313/bin/python` (shapely).

What the W5-05 build taught:
- A portrait frame is narrow. A cutaway that compares lengths (the tape-measure race) must run up the screen, not across it. Make the objects narrower than the difference you want seen (tapes 50 km wide for a 46 km gap).
- A crow that flies to Delhi and then sweeps the ring like a compass reads at once: show how a shape is made, not just the shape.
- `shorts_build.py` cue names are shared by every beat. A name used twice overwrites the first.
- Hide a map tag when its anchor is off screen, or the tags pile up at the clamp edge.
- Set a tag's innerHTML only when its text changes, or `hf.py check` reports line_unread.

### A small place on a local map (ia-chandigarh)

`hyperframes/tools/paper_local.py <out.js> --center lon,lat --radius 380 [--fine Name:km,...] [--near "A>B"]` cuts only the states near one point, clipped to a disc, with finer detail for the states named in --fine. Use it when the subject is too small for paper_aeqd.py: its whole-India settings (3 km simplification, 3.5 km inset) would erase Chandigarh. `--near` writes the closest pair of points between two states, for a paper ruler (W5-06: Chandigarh to Himachal Pradesh, 12 km). No neighbouring country is drawn. Run it with `~/docling-env313/bin/python` (shapely).

What the W5-06 build taught:
- When a tile slides out to show a split (Haryana in 1966), bring it back before the close-up. Left out, it leaves bare paper that reads as a third state.
- A voice clip whose last word is soft can be misread by whisper. Pad the clip with 1 s of silence before `verify`; if it still fails, re-voice that beat with `shorts_build.py story <id> --fresh bN`.
- Map thickness should scale with camera distance, or a close-up on a small tile looks like a brick.

## Rules that still apply

- No CC BY-SA images. Pexels, Pixabay and AI images need AK's yes. The paper look is drawn in code, so it needs none.
- Inner Chariot figures keep the Katha no-colour-fill rule. Gold on the figures needs AK's word first.
- Label illustrations as illustrations, and mark approximate positions as approximate.
- Keep Shorts content clear of YouTube's top, right and bottom overlays.
- India Ledger: voice only, no music under the narration.

## Files on this branch

- `hyperframes/shared/lib/paper3d.js`: the kit.
- `hyperframes/tools/paper_relief.py`: elevation cut into contour sheets.
- `hyperframes/tools/paper_states.py`: India cut into state tiles.
- `hyperframes/tools/paper_mount.py`: the stepped paper mount around India.
- `hyperframes/shared/lib/ledger_short.js`: India Ledger Short helpers, used by `il-tiger`.
- `hyperframes/shorts/ia-kedarnath-paper/`: the Indica Atlas sample page, with its relief data. Its voice is the approved ia-kedarnath voice, muxed in after the render.
- `hyperframes/shorts/ia-tigers/`: **the approved Indica Atlas tigers Short** (page, story, script, YouTube kit, mount and state data). Build: `shorts_build.py story ia-tigers`, `hf.py sync`, `hf.py check ia-tigers`, `hf.py render ia-tigers`, then `shorts_build.py mux ia-tigers` (Indica music bed) and `shorts_build.py kit ia-tigers`.
- `hyperframes/tools/paper_aeqd.py`: India and its neighbours as paper tiles on a map centred on one city.
- `hyperframes/shorts/ia-chennaicapitals/`: **the approved W5-05 Short** (page, story, script, YouTube kit, region and mount data). Same build steps as ia-tigers.
- `hyperframes/tools/paper_local.py`: a local paper map, a disc around one point with fine detail, for small places.
- `hyperframes/shorts/ia-chandigarh/`: **the approved W5-06 Short** (page, story, script, YouTube kit, region and mount data). Same build steps as ia-tigers.
- `hyperframes/shorts/il-tiger/`: the first cut, made for India Ledger (voice only). Kept for comparison.

Fonts, CSS and `assets/lib` inside each Short are copied in by `hf.py sync`, so they are not committed. Voice mp3s and renders are not in git either; `shorts_build.py story` remakes the voice from the script (MiniMax, Diligent Man).

## Where the samples are on the SSD

- Inner Chariot: `Common/Visuals/Samples/Paper cutout (Inner Chariot)/` (v1, v2, v3 and the 3D test, with a README).
- Indica Atlas: `Indica Atlas/02 Shorts/Paper Look Samples/`, with a README: `09_kedarnath_PAPER-SAMPLE_2026-12-06.mp4` (awaiting AK) and `tigers_PAPER-SAMPLE_2026-12-07.mp4` (approved). The tigers YouTube kit is in `Indica Atlas/04 YouTube Kit/Paper Look Samples - Metadata/`.
- Indica Atlas Week 5: `Indica Atlas/02 Shorts/Week 5 - Shorts - DRAFT 2026-12-07/05_chennaicapitals.mp4` (approved), kit in `Indica Atlas/04 YouTube Kit/Week 5 - Metadata/05_chennaicapitals*`.
- India Ledger: `MMVideo/out/india_ledger/shorts/paper-samples/6-tigers_PAPER-SAMPLE_2026-12-07.mp4` (the first cut).
