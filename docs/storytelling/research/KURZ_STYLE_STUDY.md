# Kurzgesagt style study: visual language and storytelling craft (27 Nov 2026)

Purpose: a practical guide to the Kurzgesagt-LIKE genre (flat vector, rich, warm) for our Remotion (2D SVG) + Blender films, with ORIGINAL art. Production process (1,200 h, drafts, voice first) is in `docs/DIRECTION_RESEARCH.md` and not repeated.

**Evidence warning.** Kurzgesagt publishes very little about its look. No designer interview, Behance or Dribbble case study, or conference talk on layering, palettes or camera turned up in this search. Tags: **[STATED]** = Kurzgesagt's own words; **[THIRD]** = third-party write-up; **[WATCH]** = inferred from watching their videos and general craft knowledge. Treat every [WATCH] item as a hypothesis to test on our own frames, not a fact about them.

## 1. Visual grammar

- **[STATED]** The look is vector illustration plus pixel-based illustration plus infographics, mixing 2D flat animation with 3D elements "as needed". Roughly 200 illustrated panels per video, in Illustrator, mostly drawn from scratch rather than from a library. Illustrators match images to script words and add hidden "easter eggs". 2-3 illustrators for 8-12 weeks.
- **[STATED]** Scenes are drawn as hundreds or thousands of separate parts, then imported into After Effects and rigged; everything on screen is moved by hand, with few plugins. Lesson: the richness comes from many separate, individually animatable layers, not from one flat picture.
- **[THIRD]** A design agency note says the look drew on academic textbooks and annotated diagrams. Another analysis lists bright pinks, purples and warm yellows with round shapes.
- **Palette [WATCH]:** each video picks one dominant hue family plus one or two accents, and the mood sets the family. Wonder/space/hope: deep blue-violet backgrounds with warm yellow-orange accents. Danger/disease/collapse: reds, magentas and sickly greens against dark. Human/everyday: warmer, lighter, more saturated. Backgrounds are usually dark and desaturated so bright subjects pop. Accent colours are complementary to the background, not random.
- **Shape language [WATCH]:** rounded, chunky silhouettes; no outlines or thin outlines; characters are blobs with simple faces. Hard geometry (grids, factories, cities) is made of simple rectangles with small repeated details (windows, lights).
- **Depth [WATCH]:** flat shapes, but depth comes from overlap, scale and colour value (distant = lighter/bluer and less detailed, near = darker/more saturated and larger). Soft gradients inside shapes, a darker shade shape on one side and a lighter rim on the other, plus soft glows around light sources. Very light texture/grain on large fills. This matches a general flat-art principle that depth comes from overlap, scale and contrast rather than modelling [THIRD].
- **Density [WATCH]:** a typical wide frame holds one clear hero and 15-60 supporting items: many small repeated creatures, particles, dust, stars, floating bits, set dressing. "Empty" space is filled with a gradient plus soft particles, never flat colour alone. The hero is clear because of contrast and size, not because the frame is sparse.

## 2. Motion

- **Idle motion [WATCH]:** nearly everything has a small loop: breathing scale, bobbing, blinking, drifting particles, wobbling lines, pulsing glow. A frozen frame is rare. Crowds move out of sync.
- **Entrances [WATCH]:** things slide in, scale up from a point with overshoot, unfold, grow out of another object, or are revealed by a camera move or a wipe through a shape. Items rarely just cut in mid-shot. Characters often arrive already in motion.
- **Camera [WATCH]:** a virtual 2.5D camera: slow constant push-in or drift on almost every shot, plus parallax between layers. Big "zoom-through" moves go from a human scale into a cell, or out to a planet, as one continuous world.
- **Transitions [STATED in part]:** their sketch phase explicitly plans "transitions between ideas". In the finished videos [WATCH]: match cuts (circle becomes eye becomes planet), object morphs, zoom through a hole, a wipe carried by a moving object. Hard cuts are used for comedy and for jolts.
- **Pacing [WATCH, rough]:** shots change about every 3-6 s; within a shot something new happens every 1-2 s (new object, camera move, label, character action). The voice sets the clock; the picture changes on the narrator's key words.

## 3. Text and numbers

- **[WATCH]** Very little on-screen text: single words, short labels, numbers, a unit. Sentences are not subtitled. Labels sit near what they name, in clean rounded sans-serif, with large size and high contrast against a quiet patch of the background. Text is never behind objects; it is on the top layer and animates in with its object.
- **Numbers [WATCH]:** a big number is shown as a big count-up or as a physical thing (a stack, a crowd of tiny icons, a bar that grows past the frame). Huge numbers are made visible with a comparison object, then the camera pulls out until the comparison is small.
- **Charts [WATCH]:** bars and lines are drawn as illustrated objects in the same style (thick, rounded, coloured, animated growth), seldom a default chart with axes and gridlines. Few data points per chart, one message each.

## 4. Maps and scale

- **Scale [WATCH]:** the signature is a continuous scale ladder. Show the thing next to a familiar object, then pull back repeatedly until the familiar object is a dot. Comparisons use countable repeated icons (a crowd of identical figures, a grid of squares).
- **Maps [WATCH]:** maps are stylised silhouettes with a simple gradient fill, few colours, glowing dots for places, animated arrows or dotted lines for flows, then a zoom into one dot becomes the next scene. They avoid dense labelling; at most a few names per map. Routes are drawn on, not shown whole. Items moving along a route (tiny ships, trucks) are shown as small characters so the flow looks alive.

## 5. Storytelling

- **Hook [WATCH]:** first lines pose a vivid question, a surprising claim, or an absurd scale fact, often in second person ("you", "imagine you..."), and the picture shows it within seconds. A "why does this matter to you" bridge comes soon.
- **Structure [WATCH, widely observed]:** question, then a layered answer where each step explains one idea, a twist or complication in the middle (it is worse, or stranger, than thought), then a hopeful or existential closing that reframes the viewer's small place. The "optimistic nihilism" label is a third-party description of the tone, not a stated Kurzgesagt rule [THIRD, unconfirmed].
- **Characters as stand-ins [STATED]:** recurring quirky characters (their site names mitochondria and brown dwarfs) carry complex ideas. Each stand-in gets a personality and appears again.
- **Metaphors made literal [STATED + WATCH]:** the sketch phase finds one visual metaphor per idea (economy as machine or organism, a virus as a thief). The metaphor is drawn, animated and then used again, not abandoned.
- **Humour [WATCH]:** dry asides, a character reacting, a visual gag under serious narration, then back to the main line. Humour comes at points where the load of facts is heavy.
- **Complex numbers [WATCH]:** one number per beat, shown as a thing, compared with something familiar, repeated in a short recap line. Rounded numbers with plain units.
- **Recaps [WATCH]:** short "so far" sequences before the final turn, using the same icons as earlier so the viewer sees the whole chain again.
- **Narration [STATED]:** one narrator's recording sets the timing; he re-records sentences until the flow feels right. Music is original and composed to the finished picture; sound effects add a layer many viewers do not notice.

## 6. Rules for our films (checkable)

1. **No frame without ambient motion.** Every shot has at least 3 independent idle loops (bob, breathe, drift, glow pulse, particles). Check: pause any frame range; something must differ between frames 12 apart.
2. **No pop-ins.** Every object enters by slide, grow-from-anchor, unfold, wipe by another object, or a camera reveal, with 6-12 frame ease and slight overshoot. Check: scan for any opacity 0 to 1 jump under 4 frames.
3. **Nothing appears from nowhere mid-shot.** A new object must come from an existing object, an edge, or the horizon.
4. **Text lives in a top 2D layer in the safe area (about 90% frame).** Never rendered inside Blender, never behind an object. Check: z-order test, no overlap with a hero.
5. **Max 6 words per label, max 2 labels on screen at once, max 1 big number per beat.** No sentences on screen unless they are the point of the film.
6. **Five depth layers minimum per wide frame:** sky/gradient, far, mid, hero, foreground framing. Far layers lighter and less detailed; foreground darker and blurred or out of the way.
7. **Parallax on every camera move:** layers shift at different rates; no flat pan of a single picture.
8. **Constant slow camera:** a push-in or drift on every shot of 2 s or more; at least one big zoom-through per 90 s.
9. **Density target:** at least 20 visible small items per wide frame (props, creatures, particles, stars, dust). One hero identifiable at a glance by size and contrast.
10. **Change every 1-2 s, shot every 3-6 s.** Something new happens at least every 2 s: object, camera, label, character action. Hard cap: 8 s on one unchanged composition.
11. **One palette per film:** a dominant hue family (background, 2-3 values), 1-2 complementary accents, and a danger colour reserved for risk. Define as design tokens; no ad-hoc colours.
12. **Backgrounds dark-to-mid, desaturated; subjects saturated.** Gradient plus soft particles in the empty areas, never flat fill alone.
13. **Rim light and glow:** every hero has one lighter edge and one darker shade shape on the opposite side; light sources get a soft glow. Same direction across the whole film.
14. **Rounded, chunky shapes; no thin default outlines.** Hard objects built from rectangles plus small repeated details.
15. **3D only in flat-shaded or toon style with a limited palette** (Blender, no realistic materials, no default grey). Render to match the 2D palette, then composite with the 2D layers; add the same grain and glow. If a 3D object looks like a primitive, replace it with a layered 2D illustration instead.
16. **Maps are art, not data screens:** silhouette with gradient and subtle texture, 3-5 labels max, routes drawn on, tiny moving carriers on routes, zoom into a dot for the next scene.
17. **Scale by comparison:** each big number appears once as a physical object next to a familiar one, then the camera pulls out. Use countable repeated icons for quantities.
18. **Charts are illustrated objects:** thick rounded bars or lines that grow, 3-5 data points, one message each, no gridlines.
19. **Every idea transition is planned in the storyboard** (match cut, morph, zoom-through, wipe carried by an object). Hard cuts only by choice.
20. **One visual metaphor per idea and reuse it.** A stand-in character or object returns at least 3 times, with a personality and one visual gag.
21. **Hook in the first 10 s:** a question or surprising scale fact, second person, with the picture showing it. A "why you care" line by 30 s.
22. **Shape: question, layered answer, twist, hopeful reframe.** Recap with the same icons before the final turn.
23. **One number per beat, rounded, with a familiar comparison.** Each number gets a visual and, once, a recap.
24. **Picture lands on the narrator's key word.** Align cuts, entrances and label arrivals to word timestamps; check against the transcript timing.
25. **Pre-ship check:** scrub at 1 s steps; no empty frame, no hidden text, no pop-in, no shot over 8 s unchanged.

## 7. What not to copy

- No birds or any recognisable Kurzgesagt characters, no their blob-with-eyes creatures in the same design, no lookalike logos, title cards, outro, narrator voice style tags or branded phrases ("In a Nutshell", "Optimistic nihilism" as a tagline).
- No traced or screenshot-based reference frames; use their videos only to study principles, then draw our own shapes.
- Do not copy their palettes exactly; build our own around India (turmeric, indigo, laterite red, monsoon green) and keep it consistent.
- Their volume is 1,200 hours and ~200 hand-drawn panels per video; do not fake it with sparse scenes. Better to make fewer, denser scenes than many empty ones.
- Do not rely on any claim above tagged [WATCH]; verify by testing on our own work.

## Sources

- Kurzgesagt, "Our video process" (illustration, animation, music, hours): https://kurzgesagt.org/youtube/
- Transcript repost of "How to Make a Kurzgesagt Video (in Just 1200 Hours)" (200 panels, thousands of parts, After Effects, Cinema 4D, rigging, hand animation): https://www.lingq.com/it/imparare-inglese/courses/689474/how-to-make-a-kurzgesagt-video-in-120-4887128/ and summary at https://kottke.org/20/02/how-to-make-a-kurzgesagt-video-in-just-1200-hours
- Buck (agency), Kurzgesagt site redesign, textbook/annotated-diagram inspiration: https://buck.co/work/kurzgesagt
- University of Michigan arts blog, "Simple, Bright, Beautiful: The Work of Kurzgesagt" (could not be fetched; read via search snippet only): https://artsatmichigan.umich.edu/ink/2019/09/27/simple-bright-beautiful-the-work-of-kurzgesagt
- LiveCounts, "Kurzgesagt's Existential Hook" (palette, round shapes, tone; page returned 404 on fetch, snippet only; low reliability): https://livecounts.io/blog/youtube/kurzgesagts-existential-hook-optimistic-nihilism-as-a-branding-strategy
- Cliptude and Videotto style how-tos (flat style, dark backgrounds, glows, scale zooms; weak, vendor blogs): https://cliptude.com/styles/kurzgesagt-style/ , https://www.videotto.com/blog/how-to-make-a-kurzgesagt-style-animated-explainer
- Philipp Dettmer podcast (not transcribed, not used for claims): https://phdnet.mpg.de/208764/episode-25-kurzgesagt-and-visual-science-ft-philipp-dettmer
- Our own: /Volumes/DarwinSSD/MMVideo/docs/DIRECTION_RESEARCH.md
