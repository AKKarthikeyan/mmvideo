# Saffron long video: handoff to the Mac Mini

Indica Atlas long-form video on Kashmir saffron, written in a cloud session on 9 Dec 2026. **Nothing here has been built,
voiced or rendered yet.** By AK's rule (18 Nov 2026), all of that happens on the Mac Mini.

## Files
- `SCRIPT_STORYBOARD.md`: the narration, 23 scenes, the 2.5D build spec and a depth and camera plan for each scene.
- `CLAIMS_LEDGER.md`: every narrated claim with its primary source, plus myths, conflicts and the gate status.

## AK's decisions behind it (9 Dec 2026)
- Long form uses a Kurzgesagt-like look with rich illustration, built in **2.5D** (illustrated cards in a real 3D scene
  with a moving camera), not flat 2D. The Namakkal films are flat 2D with parallax only.
- Maps only where the story needs a place. **Map + Vox is for Shorts only**, not long form.
- **Primary sources only.**

## Steps on the Mac Mini
1. Bring in the Kurz engine (`src/looks/kurz/`) from `claude/intelligent-dijkstra-eqmiim`, and the three.js setup
   (`@remotion/three`, `three`, `@react-three/fiber`) from `claude/spiritual-channel-research` (`KT-paper-3d`).
2. Open the five pending primary sources in `CLAIMS_LEDGER.md` §1 (Lok Sabha 6 Feb 2024; J&K Assembly reply of 12 Feb 2026;
   *Ain-i-Akbari*; Godwin-Austen 1859; J&K Saffron Act 2007). Scenes S19 and S20 stay on HOLD until these are opened.
3. **Style test first:** build S05 (dawn harvest) and S13 (the lake drains, the terraces light up) in 2.5D. Render both
   and show AK before building the rest.
4. Then build the rest of the sets, the cast (Gaanth the corm), the props and the terrain insert (from `hyperframes/samples/s02-terrain`).
   Record the voice, time the scenes to it, run the Kurz pre-ship checks and render.

## Open decision
- Depth-of-field blur: add `@react-three/postprocessing` (a real bokeh pass), or fake the blur on each card by its
  distance. AK has not decided yet.
