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
2. Sources: four of the five were opened on 10 Dec 2026 (ledger P13–P16). **S19 is cleared.** Only the J&K Assembly
   written reply of **11 Feb 2026** (PP2) is still unopened: jkla.nic.in refuses cloud sessions, so open the 11 Feb 2026
   unstarred question list in a browser on the Mac Mini. If it isn't opened before the voice is recorded, S20 uses
   Fallback B (Lok Sabha figures only).
3. **Style test first:** build S05 (dawn harvest) and S13 (the lake drains, the terraces light up) in 2.5D. Render both
   and show AK before building the rest.
4. Then build the rest of the sets, the cast (Gaanth the corm), the props and the terrain insert (from `hyperframes/samples/s02-terrain`).
   Record the voice, time the scenes to it, run the Kurz pre-ship checks and render.

## Decided (AK, 10 Dec 2026)
- Depth-of-field blur: **fake it on each card by its distance** from the focus plane. Add `@react-three/postprocessing`
  only if the S05/S13 style test looks flat.
