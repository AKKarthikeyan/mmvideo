# Indica Atlas: Kashmir Saffron (v3)
## Script and Kurz-look storyboard: long form, primary sources only

**Working title:** *An Emperor Wrote That Saffron Grows Only Here. The Answer Is a Lost Lake.*
**Alt titles:** *Why Saffron Grows Only in This Corner of Kashmir* · *The Spice Born From a Lost Lake*
**Film id:** `LONG-saffron` · 1920×1080, 60 fps · brand `indicaatlas` · ≈ 10:30 (≈ 1,550 words)
**Look:** Kurzgesagt-*like* illustration built in **2.5D**, not flat 2D (AK, 9 Dec 2026): flat-shaded illustrated layers placed at real depths in a 3D scene, shot with a moving perspective camera (Kurz engine art + `@remotion/three`; original art). **Maps only where the story needs a place.** No Map + Vox cut-ins (AK, 9 Dec 2026: that format is for Shorts). No paper look.
**Facts:** every narrated line carries claim IDs from `IA_Saffron_v3_Claims_Ledger.md`. Lines marked **HOLD** wait for their primary source to be opened; each has a fallback.
**Machine:** build, voice and render on the **Mac Mini**.

**Thumbnail:** a richly lit Kurz illustration. On the left, a Mughal emperor's open memoir book glows (drawn, generic, no real portrait). On the right, a purple crocus plateau sits on top of a cut-away blue ghost lake. Text: **"ONLY HERE?"** The video must show the book line, the plateau and the lake (critical components).

---

## Look bible (richer illustration spec)

**Palette (tokens `S`):** night `#0E1030` · indigo `#232A6B` · haze `#4A4FA0` · **crocus** `#8A5CF0` (hero) · crocusL `#C9B3FF` (rim) · **stigma** `#E0322B` (the only red in the film) · gold `#FFC23D` (sun, saffron colour in water) · loess `#D8B98A` · basin green `#3FA66B` · ghost lake `#3FB6D9` (always semi-transparent) · **dust** `#8D8F99` (danger only).
**Light:** one key light, low autumn sun from the upper left, for the whole film.

**Richness, scene by scene (the Kurz study rules 1, 6, 9, 13, 14):**
- **5 depth layers** in every wide frame: gradient sky with stars or sun haze; far ranges (Pir Panjal, snow caps); haze band; mid plateau; hero; and an out-of-focus foreground (crocus, chinar leaves, a basket rim).
- **≥ 30 small living items** in every wide frame: pollen motes, drifting chinar leaves, distant pickers, crows on a wire, smoke threads from tin-roofed houses, poplars swaying, a sheepdog, kids running on a bund, mist strips. Crowds move out of step.
- **Every shape** gets a lit face, a straight-cut shade face, a lilac rim and a soft long shadow, plus fine grain on big fills and a few hatch marks on the earth.
- **Ambient loops:** ≥ 3 per shot (petal breathe 2.4 s, mote drift, haze slide, smoke curl, leaf fall).
- **No pop-ins:** everything grows from an anchor, slides from an edge, unfolds, or is revealed by the camera. 6–12 frame eases with a slight overshoot.
- **Camera:** a real 3D camera in every shot (see the 2.5D spec). At least one fly-through every 90 s.
- **Text:** at most 6 words a label and 2 labels on screen. Numbers through `KBadge` from `figures.json` only. A source line on a small panel.

**Recurring stand-ins (original designs):**
- **Gaanth the corm**: a round bulb with dot eyes and a papery coat. It appears in 6 scenes (planted, cloned, riding down the soil layers, trench gag, dusty cough, sleeping at the end).
- **The Book**: Jahangir's memoir as a glowing illustrated codex. It opens the film, returns mid-film, and closes it.
- **The Ghost Lake**: a translucent blue sheet that ripples in whenever the past is mentioned.

**Honesty pills:** `ILLUSTRATIVE` on the emperor scene, the legend, the pickers and the lake outline. `DRAWING, NOT THE MANUSCRIPT` on the book pages.

**Sound:** an original score with a santoor motif over low strings. CC0 SFX: petal rustle, soil crunch, water seep, mill hum. Voice first; picture lands on the key words.

---

## 2.5D build spec (replaces flat 2D)

**What 2.5D means here:** every scene is a real 3D stage made of **flat-shaded illustrated cards** (the Kurz look) standing at different depths, plus a few **chunky toon-shaded hero objects**, filmed by a **perspective camera that actually moves through the space**. Parallax, occlusion, depth haze and soft shadows come from the geometry, not from sliding 2D layers.

**Stack (Remotion, already proven in the repo):**
- `@remotion/three` 4.0.529 + `three` 0.187 + `@react-three/fiber` 9.8.2, as added for `KT-paper-3d` on `claude/spiritual-channel-research`. Render with `--gl=angle` on the Mac Mini.
- Scenes stay functions of the frame `f` (CONTRACT_KURZ rules): camera, lights and every idle loop are computed from `f`, never from stored state.

**Building blocks:**
1. **Illustrated cards.** Each Kurz layer (sky, far range, haze band, plateau, trees, pickers, foreground flowers) is drawn as our own SVG and turned into flat `THREE.Shape` meshes, or into an SVG texture on a plane with alpha. Cards sit at real z-depths: sky at −400, far range −250, haze −180, mid plateau −90, hero 0, foreground +40 (scene units). No card is a photo.
2. **Toon hero objects with volume:** Gaanth, the Book, jars, the scale, the plough-blade, the crocus heads in close-ups. Bevelled extrusions or low-poly forms with a 3-step toon ramp (lit / shade / rim) in the `S` palette, never realistic materials or default grey (Kurz rule 15).
3. **Instanced flower fields:** thousands of crocus sprites as `InstancedMesh` across the plateau depth, each with its own breathe phase. Up close they become toon heads; far away, small cards.
4. **Light:** one low warm key from the upper left (the autumn sun) with **soft shadows** cast by cards onto the ground cards (PCF soft), a cool hemisphere fill so shade never goes black, and **light shafts** as additive gradient planes angled through the haze.
5. **Depth atmosphere:** exponential fog tinted `S.haze`, so far planes go lighter and bluer; floating motes as a particle volume (`three.quarks` is in `hyperframes/shared/vendor/` if needed).
6. **Depth of field (AK, 10 Dec 2026): fake it per card**, a CSS/texture blur set by each card's distance from the focus plane, animated for the focus pull on the narrator's key word. No `@react-three/postprocessing` unless the S05/S13 style test looks flat.
7. **Finish:** the same grain, vignette and slight bloom as the 2D kit, so 2.5D and the terrain insert match.

**Camera grammar (the reason to go 2.5D):**
- Every shot moves: a dolly-in 3–6 % or a lateral truck with real parallax. Small orbits stay within ±8°, so the cards never show their edges.
- **Fly-throughs:** the camera passes *through* the foreground flower layer into the next depth (S03→S04, S05, S14), the signature Kurz zoom-through done in real space.
- **Crane moves:** ground level to top-down (S16 beds), and plateau top down the cliff face to the basin (S04).
- **Rule:** no card is seen edge-on and no camera move exposes the world's end. Each set is built 30 % wider than the frame at every depth.

**Text stays 2D:** labels, numbers and source panels are drawn in a flat overlay above the 3D canvas (Kurz rule 4), never inside the 3D scene.

**The terrain insert (S11–S13)** is true 3D from the DEM. Re-shade it with the same toon ramp and fog so it cuts in with the illustrated sets.

### Depth and camera plan per scene

| Scene | Depth planes (far → near) | Camera move |
|---|---|---|
| S01 camp | sky + stars · Pir Panjal · haze · tents and banners · feast carpet · foreground crocus | slow dolly toward the lamp tent, focus pull onto the Book |
| S02 Book | dark room · the Book (toon hero, real page bend) · floating motes | push into the page as the line writes on |
| S03 map | Kurz map plates at 3 depths (India, valley, glow dots) | fly-down from high above India into Kashmir |
| S04 cliff | sky · ranges · haze · plateau top · cliff face · basin fields · foreground stubble | crane from the plateau top down the cliff to the basin, then back up |
| S05 harvest | sun disk · ranges · chinars · houses and smoke · pickers (3 rows) · basket rim (out of focus) | lateral truck along the picking line; fly through the foreground flowers |
| S06 scale ladder | macro petal → basket → courtyard → field | one continuous dolly-out through four set-ups |
| S07 types | three pop-up cards on a dark stage | slight orbit (±6°) as each card rises |
| S08 soil | flower layer · topsoil · Gaanth chamber | dive down through the stem into the soil |
| S09 Kalhana | glowing shelf · page · icons floating at 3 depths | push in; icons drift at different parallax rates |
| S10 legend | stars · ring of mountains · lake surface · demon swirl under the water · plough-blade (toon hero) | low glide over the water, then tilt up to the blade striking |
| S11–S13 | real DEM | orbit low from Baramulla; rise to an oblique view as the lake drains |
| S14 layers | terrace top · loess band · lake clay band · shaft | vertical dolly down the shaft with Gaanth's lift |
| S15 split | two cutaway stages side by side in depth | slow truck between them |
| S16 beds | field grid on the ground plane · farmers · bunds · far ranges | crane from eye level to top-down, then back to oblique |
| S17–S20 | ridge · fields · dust volume · lab bench or scales | slow push; dust as a fog volume drifting through the planes |
| S21 recap | five toon icons on a line in depth | track along the line |
| S22–S23 | S01 framing → today's plateau → down into the soil | match dolly with S01, then sink through flowers to Gaanth |

## Script + storyboard

Format: **VO** (claim IDs) · **Scene** (kind · set) · **What we see** · **In →** (transition).

### ACT 1: An emperor's question (0:00–1:10)

**S01 · 0:00–0:14** · `stage` · NEW set `mughal-camp` (`tint: "warm"`)
**VO:** "Four hundred years ago, an emperor of India pitched his camp in a saffron field in Kashmir — and wrote down something strange." *(C01, C02)*
**See:** Pre-dawn. A Mughal camp of white tents on a purple plateau. Lanterns glow; a feast carpet is laid among the flowers; tiny attendants carry trays; banners stir; mist strips drift. The camera drifts in toward one tent where a lamp lights an open book. ILLUSTRATIVE pill.
**In →** opens on black. A single crocus unfolds in the lamplight, and the camera pulls back to reveal the camp.

**S02 · 0:14–0:26** · `quote` (`kind: "recollection"` restyled as **The Book**)
**VO:** "*'In the whole country of Kashmir, there is saffron only in this place.'*" *(C01)*
**See:** The Book opens toward the camera. The line writes on in ink, word by word, and a purple pressed flower slides between the pages. Credit pill: "Jahangir, *Tuzuk-i-Jahangiri* · tr. Rogers & Beveridge, 1914".
**In →** a page turn wipes from S01.

**S03 · 0:26–0:44** · `share-map` (map beat 1 of 3)
**VO:** "This place was Pampur — today's Pampore, about 25 kilometres from Srinagar. Today's official saffron map also takes in Budgam, the edge of Srinagar and faraway Kishtwar — a place Jahangir described separately, and whose saffron he called finer — but the heart is still here." *(C01, C05, C26)*
**See:** Kurz map art. India as a gradient silhouette with glowing dots, then a zoom-through into the Kashmir valley. A crocus-violet glow at Pampore, then three smaller glows for Budgam, Srinagar and Kishtwar. At most 4 labels. "Map: Survey of India view" on a panel.
**In →** zoom-through from the Book's pressed flower, which becomes the purple dot.

**S04 · 0:44–1:10** · `stage` · NEW set `karewa-edge`
**VO:** "So why does this spice keep to a few flat-topped tablelands? To answer that, we need a flower, an old book of legends — and a lake that isn't there anymore." *(C05, C17)*
**See:** A wide side section: the purple plateau on top, its steep earth face, green basin fields below with water glinting and paddy stubble. A pause on the cliff line. Then the **Ghost Lake** ripples across the whole frame for 1.5 s and vanishes.
**In →** camera pulls out of the map into the land.

### ACT 2: The flower (1:10–2:40)

**S05 · 1:10–1:35** · `stage` · NEW set `harvest-dawn`
**VO:** "The crocus here blooms for about three weeks — from late October into early November. Families pick before about nine in the morning." *(C06)*
**See:** The richest scene in the film. A dawn harvest across 5 layers: families in pherans with wicker baskets, chinar trees in fire colours, tin roofs steaming, poplars, mist, and a sun disk rising behind the Pir Panjal. In the foreground, hands pluck flowers in loops. A tiny clock prop hangs in a tree, swinging toward 9. ILLUSTRATIVE pill.
**In →** match cut: the Book's purple flower becomes a real flower in a picker's hand.

**S06 · 1:35–2:00** · `stage` · macro → `counter` (`visual: "flowers"`, NEW)
**VO:** "Each flower has three red threads. That's the saffron. Kashmir's own records say a kilo of fresh flowers gives just twenty to twenty-two grams of it. So one kilo of saffron takes forty-five to fifty kilos of flowers — somewhere between one and one-and-a-half lakh of them, each picked by hand." *(C07, C08)*
**See:** **A scale ladder.** A macro of three threads glowing red against a dark petal. Pull back to a basket, then a courtyard pile, then a field-sized carpet. A 1 kg jar sits on a scale; counters grow from 20 g to 1 kg and from "45–50 kg flowers" to "1.1–1.5 lakh flowers". Source panel: "GI Journal 127 · SKUAST-K".
**In →** a petal flips toward the camera and fills the frame.

**S07 · 2:00–2:20** · `counter` · `trio`
**VO:** "Cut away the pale tail and keep only the red, and you get *Mongra*. Keep the tail and it's *Lachha*. Tie bundles with thread, as growers in Kishtwar do, and it's *Guchhi*." *(C09)*
**See:** Three illustrated cards rise like pop-ups: a red-only thread, a thread with a yellow tail, and a bundle tied with cotton. Fingers snip on "cut away".
**In →** the threads fall from S06's jar onto the cards.

**S08 · 2:20–2:40** · `stage` · NEW set `soil-cut` (cutaway)
**VO:** "And here's the odd part. This flower can't make seeds. It's sterile. Every saffron plant is grown from a bulb — a *corm* — that a farmer digs up and plants again." *(C10)*
**See:** **Gaanth intro.** The camera dives under the flowers into the soil. Gaanth sits plump and breathing. It splits into 2, then 4 identical Gaanths with matching tags, and a farmer's hands lift them up and replant them. A tiny "no seeds" icon (a seed with a cross) pops out of a flower and falls off-frame.
**In →** a zoom-through down a flower stem.

### ACT 3: The book of legends (2:40–3:50)

**S09 · 2:40–3:00** · `quote` (`kind: "study"`)
**VO:** "Kashmiris have been proud of this flower for a very long time. In the twelfth century, the chronicler Kalhana listed what made his valley special — things, he said, hard to find even in heaven. Saffron is on the list." *(C04)*
**See:** A palm-leaf-style page lifts out of a glowing shelf. Four tiny illustrated icons hover over the line: a hall of learning, a saffron flower, a cup of icy water, grapes. The saffron icon glows. Credit: "Kalhana, *Rajatarangini* I · tr. Dutt 1879". Pill: DRAWING, NOT THE MANUSCRIPT.
**In →** dust motes in S08's soil become the glowing letters.

**S10 · 3:00–3:50** · `stage` · NEW set `satisar` (`tint: "sepia"`)
**VO:** "An even older Kashmiri text, the *Nilamata Purana*, tells how this valley began. It was once a lake — Satisaras. A demon, Jalodbhava, 'born of water', lived in it and could not be beaten while he stayed in the water. So the gods had the lake emptied: Ananta took a plough and broke through the mountain, and the water rushed out." *(C20)*
**See:** Illustrated as layered cut-paper-flat Kurz art, not the paper look. A wide lake under stars, ringed by mountains. A dark shape swims beneath, drawn as a swirl of water with two glowing eyes. A giant golden plough-blade cuts the mountain wall; a crack of light opens and water pours out in sheets. Pill: "ILLUSTRATIVE · as told in the Nilamata Purana (tr. Ved Kumari)". *(No Varaha: the verses read say Ananta, with a plough.)*
**In →** Ghost Lake ripple.

### ACT 4: The lake was real (3:50–6:00)

**S11 · 3:50–4:15** · **terrain insert** (HyperFrames `s02-terrain`, real DEM, re-skinned to the Kurz palette; map beat 2 of 3)
**VO:** "Geologists now say the old story was right about one thing. There really was a lake. As the Pir Panjal range rose, it blocked the valley's rivers, and the water backed up behind it." *(C11)*
**See:** The real Kashmir basin terrain (AWS Terrain Tiles) in flat Kurz shading: stepped colour bands, rim light, no photoreal texture. The Pir Panjal ridge rises gently. River lines (Natural Earth) glow and stop, pooling. Source panel: DEM + JGSI 2022.
**In →** the crack of light in S10 becomes the ridge line.

**S12 · 4:15–4:45** · same insert (THE WOW)
**VO:** "It was a cool, shallow lake. Wind carried dust into it. Rivers carried mud. For an immensely long time the mud piled up — until the layers were about thirteen hundred metres thick." *(C12, C13, C15)*
**See:** The Ghost Lake fills the basin layer by layer. Wind ribbons drop dust onto the water; little river arrows bring mud. A vertical **depth gauge** grows beside the basin to "~1,300 m", and the camera tilts to follow it down past the frame. Pill: LAKE OUTLINE: ILLUSTRATIVE.
**In →** continuous camera.

**S13 · 4:45–5:15** · same insert
**VO:** "Then the lake drained — out through the Baramulla side of the valley. Not because it dried up, geologists say, but because the ground itself moved. And when the water was gone, the old lake floor was left standing as flat-topped tablelands: the Karewas." *(C14)*
**See:** The rim at Baramulla opens; the lake drops in steps toward the gorge; the Jhelum carves the basin below. Flat terraces are left high and dry, then **light up crocus-violet exactly where the saffron grows today**. The camera holds on that match.
**In →** continuous.

**S14 · 5:15–6:00** · `stage` · `soil-cut` (vertical)
**VO:** "On top, the wind kept working, laying down a blanket of fine silt called loess. Dig into a saffron field today and you are digging into an old lakebed: soil born in that lake, with lime from the lake still in the subsoil." *(C16, C17, C18)*
**See:** A zoom-through into one violet terrace. **Gaanth rides a lift** down labelled bands — "loess", "lake clay" — with tiny chalk sparkles (CaCO₃) in the lower layer, and a "~1,300 m" sign at the bottom of the shaft. Gaanth looks down, gulps, and rides back up.
**In →** zoom-through from the S13 terrace.

### ACT 5: The twist: the lake and the farmers (6:00–7:30)

**S15 · 6:00–6:40** · `stage` · `karewa-edge` cutaway, split
**VO:** "So is the secret magical soil? Not exactly. Kashmir's soil surveys describe these saffron soils as heavy clay loam. The difference is *where* they sit. Up on the Karewas the land is well drained. Down in the valley basin, the soils are poorly drained. And the people who grow saffron go to real lengths to keep water from collecting." *(C17, C19)*
**See:** A split side section. Rain falls on both sides. On the plateau, water runs off across the slope and soaks away; Gaanth breathes. In the basin, water pools and rises; a second Gaanth pulls on a tiny snorkel (the visual gag; no claim about rot). Labels: "Karewa: well drained" / "Basin: poorly drained". Source panel: SKUAST-K soil survey, 2010.
**In →** rain from S14's surface.

**S16 · 6:40–7:30** · `stage` · NEW set `beds-trench` (top-down to oblique)
**VO:** "And the farmers finish the job. They shape the fields into square beds, about a metre and a half across, with a narrow trench on every side — so water never collects. The lake made the ground. People made it work." *(C19)*
**See:** A crane-up from ground level to a top-down view of a field grid: square beds and trench lines drawn on in sequence, with tiny farmers with spades and a girl walking a bund. Rain falls; water runs into the trenches like silver threads and away. Gaanth gives a thumbs-up from inside a bed (gag beat). Then the camera tilts back to oblique, the beds bloom purple, and a hero light sweeps across.
**In →** the split divider in S15 becomes the first trench line.

### ACT 6: The pressure (7:30–9:35)

**S17 · 7:30–8:00** · `chapter` → `stage` · `karewa-edge`
**VO:** "And this ground is under pressure." *(framing line, no fact)*
**See:** A chapter card "3", then the cliff from S04 at dusk. Pickers are gone; the light cools and the Ghost Lake flickers once.
**In →** the Book page turns to black.

**S18 · 8:00–8:40** · `stage` · NEW set `kiln-ridge` + `counter` (pair)
**VO:** "Take dust. In a controlled experiment, a Kashmir scientist dusted saffron plants with cement dust. In the first year, yield fell by about eleven to seventeen percent — and more dust meant more loss. Strangely, the colour compound, crocin, didn't change. The dust takes the harvest, not the colour." *(C21)*
**See:** A grey `S.dust` haze drifts across violet fields and petals dull (ILLUSTRATIVE; no place named). Cut to an illustrated lab bench: two pots, clean vs dusted, with `KBadge` "−10.7 to −16.7 %". A crocin vial stays gold. **Gaanth coughs** under a dusty leaf. Source panel: "Lone, J. Ind. Bot. Soc. 84 (2005)".
**In →** the wind from S17 turns grey.

**S19 · 8:40–9:05** · `stage` · `kiln-ridge` · **CLEARED (C25 verified, P13, 10 Dec 2026)**
**VO:** "Yet when Parliament asked, the government's reply said it had received no report of cement dust harming the flowers." *(C25)*
**Fallback VO:** cut this line; S18 ends on its own.
**See:** The same ridge; a scroll with a red ribbon floats up (no doc cut-in), and the camera glides past it.

**S20 · 9:05–9:35** · `stage` + `timeline` · **HOLD for the main VO (C22: the 23.53 MT half needs PP2); Fallback B is cleared**
**VO (when PP1 and PP2 are opened):** "Even how much saffron Kashmir grows is disputed. For the 2023–24 crop, one official reply to Parliament put it at two-point-six tonnes. The J&K government's own reply to its Assembly said twenty-three-point-five. Same crop. Same year. Two official numbers." *(C22)*
**See:** Two weighing scales drop from the sky onto the plateau. The left one, under a tiny Parliament dome icon, holds 3 jars; the right one, under the Assembly icon, holds 24. Both tip and wobble; a red "?" assembles from three saffron threads. Each scale names its source on a small panel.
**Fallback VO (if not opened in time):** "And nobody agrees on how much saffron the valley really grows. Official figures for the same year don't match." → still HOLD; this needs at least PP2 to say "official".
**Fallback B (cleared, P13 only):** "Even the official numbers are shrinking. In a reply to Parliament, the government said Kashmir's saffron crop fell from eight tonnes in 2010–11 to two-point-six in 2023–24: down about two-thirds." *(C22b)* **See:** one scale under the Parliament icon; 8 jars drain to under 3, year labels 2010–11 → 2023–24, source panel "Lok Sabha, 6 Feb 2024". Use this if PP2 is not opened before the voice is recorded.

### ACT 7: Payoff (9:35–10:30)

**S21 · 9:35–9:55** · `counter` recap (same icons)
**VO:** "So: a rising mountain made a lake. The lake laid down a floor of fine mud. The lake drained and left that floor standing high and dry. And farmers cut it into beds that shed the rain." *(C11, C14, C17, C19)*
**See:** The recap row (Kurz rule 22): mountain icon, then lake, then mud layers, then terrace, then a trenched bed. Each icon slides in on its word and links with a glowing line. Gaanth rides along the line.
**In →** icons fly out of S20's jars (or S18's lab, if S20 is dropped).

**S22 · 9:55–10:20** · `stage` · `mughal-camp` → `karewa-edge` (match cut)
**VO:** "That's why an emperor could stand in one field and write that there was saffron only in this place." *(C01)*
**See:** Back to the Book, open on Jahangir's line. The page dissolves into the same plateau at today's dawn: the camp is gone, and modern pickers stand where the tents were (identical framing to S01). The Ghost Lake ripples over the whole valley one last time.
**In →** match cut on the S01 camera.

**S23 · 10:20–10:30** · `stage` · `soil-cut`
**VO:** "He was standing on the floor of a lake." *(C14)* — **cut to black on "lake".**
**See:** The camera sinks through the flowers into the dark soil. Gaanth is asleep, breathing slowly. Black. End screen only.

---

## Map use (only where needed)

1. **S03:** where Pampore is (India to Kashmir). Kurz map art.
2. **S11–S13:** the lake fill and drain on the real DEM, Kurz shading.
No map for the cement beat: the experiment's site is not named in what was opened, so no place is shown.

## Build list (Mac Mini)

- **New sets** (5 layers, ≥ 3 idle loops, ≥ 30 items each): `mughal-camp`, `karewa-edge`, `harvest-dawn`, `soil-cut`, `satisar`, `beds-trench`, `kiln-ridge`.
- **New cast:** `gaanth` (breathe, split, ride, droop, thumbs-up, cough, sleep), `picker` ×2 looks, `farmer-spade`, `attendant` (camp, generic).
- **New props:** `crocus` (instanced), `thread`, `jar`, `scale`, `book` (The Book), `plough-blade`, `chimney`, `pot`, `vial`, `depth-gauge`.
- **New counter visual:** `flowers` (scale ladder).
- **Terrain insert:** copy `hyperframes/samples/s02-terrain`. Fetch the DEM with `terrain_dem.py` for the Kashmir basin (check the bounds against the house map), re-skin it to the `S` palette, add the lake sheet and the Baramulla opening, and render it to composite in Remotion.
- **figures.json:** `sf_g_per_kg` 20–22 · `sf_flowers_kg` 45–50 · `sf_flowers_count` 1.13–1.50 lakh · `sf_mud_m` 1300 · `sf_bed_m` 1.5 · `sf_dust_loss` 10.71–16.66 · `sf_prod_union_1011` 8.0 · `sf_prod_union_2324` 2.6 (P13) · HOLD: `sf_prod_jk_2324` 23.53 (PP2).
- **Checks before render:** the Kurz pre-ship check (no frame without motion, no pop-in, no shot unchanged over 8 s, text in SAFE), every number through `KBadge`, honesty pills present, and every VO line's claim IDs matched against the ledger.

**Style test first:** S05 (harvest dawn in 2.5D: the density and parallax benchmark) and S13 (the lake drains and the terraces light up). Show AK both before building the rest.
