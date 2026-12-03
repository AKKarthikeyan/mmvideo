# Moat & Margin long-film format, v2 (draft for AK, 25 Nov 2026)

Written from scratch after AK's review of the gold animatic v3. It replaces every earlier rule on **how a film looks and
sounds**: DIRECTOR.md sections on look, Vox+ README style notes, the illustration kit, and the scratch-voice practice.
Research behind each rule: `docs/research/VOX_STYLE_RESEARCH_2026-11-25.md` (sources cited there).

These rules do **not** change: facts come only from the claims ledger, "<company> says" for a company's own figures,
allegations stay allegations, and no buy/sell calls, price targets or valuations.

## 1. The idea in one line
A Vox film is reported journalism first: real evidence (photos, documents, maps, logos) placed on paper, explained by a
friendly voice. Nothing is drawn when a real thing exists. Nothing is on screen that the voice isn't saying.

## 2. The frame (fixed layout, every shot)

```
┌──────────────────────────────────────────────────────────┐
│ 03 · THE NUMBER THAT STOPPED ME           Source: Muthoot│  ← top band, small
│                                            Q2 FY27       │
│                                                          │
│                  THE PICTURE                             │
│        (one subject, big, on a paper texture)            │
│        + at most ONE spoken word or number               │
│                                                          │
│     Educational research, not investment advice          │  ← bottom, smallest
└──────────────────────────────────────────────────────────┘
```

- **Top-left: chapter**, number plus short title, small caps, about 2.2% of frame height, at 70% opacity.
- **Top-right: the source**, only when the shot shows a fact. One short name ("Muthoot Finance, Q2 FY27", "IBJA"),
  same size as the chapter. Full links go in the YouTube description with timestamps.
- **Bottom centre: "Educational research, not investment advice"**, about 1.6% of frame height, 60% opacity. Shown
  throughout.
- **Centre: the picture**, plus at most **one** word, phrase or number, and only while the voice says it. It appears
  on the word and leaves when the sentence ends.
- Everything stays inside the 5% safe area.
- **Banned on screen:** internal labels ("SOUND:", "ANIMATIC", "SCRATCH VOICE", "OUR CALCULATION", beat IDs, file
  names), explanations in sentences, bullet lists, paragraphs, credits. These go in the description.

## 3. Pictures: real, recognisable, evidence
1. **Real photos for real things.** A person, a jewel, a building, a regulator or a product is shown as a real
   photograph or real footage, never a drawing. If a viewer can't name it in one second, change the picture.
   - Example: Amma is a real photo of an Indian woman in a saree at a gold-loan counter or at home.
   - Example: the chain is a real gold chain photo.
   - Example: the RBI is the real Mint Street building or RBI seal.
2. **Company logo whenever a company is named** (AK, 25 Nov). It goes on screen as a printed sticker or cut-out on the
   paper, at the moment the name is spoken. Don't alter it, and don't make it look like an endorsement.
3. **Company material is welcome** (AK, 25 Nov): annual-report photos, investor-presentation pages, branch and product
   photos from the company's own site and filings, and press-release images. Show them as prints or pages being
   discussed, with the company named.
4. **Press and news photos under fair dealing** (AK, 25 Nov), used as objects under commentary:
   - Each one is a print on the desk, held briefly, while the voice comments on it. Never wallpaper.
   - Each is credited in the description with its timestamp.
   - The law in brief: India's s.52(1)(a) covers criticism, review and reporting of current events. US fair use is
     weaker for photos used only to illustrate (Warhol v. Goldsmith, 2023). Content ID can't judge either.
   - Keep `MEDIA.md` as the rights log: source, licence or fair-dealing basis, timestamp and purpose for every item.
     Paid-licence images (Getty and similar) only with AK's OK.
5. **Documents:** real filing pages, with the spoken phrase or number highlighted in yellow. Highlight with a Multiply
   blend, wiping left to right in about 0.5 s on the word. Defocus or crop every figure that isn't spoken.
6. **Drawn graphics only where no photo can exist:** a chart of real data, a map, or a simple diagram of an idea
   (loan vs cushion). They are drawn as if printed or cut from paper.
7. **One visual metaphor carries the film**, for example the pawn ticket for a gold loan. It returns in each chapter.
8. **Maps:** real map bases (Natural Earth or old printed maps), labels stripped to what is spoken, and one highlight
   colour.

## 4. Texture and motion
1. **Texture is real scans only.** Use AK's set (`hyperframes/videos/il-gold-v3/assets/textures/`): gold dark, gold
   fade, gold light, kraft tape, folded newspaper, newsprint and stained paper, plus Texturelabs Paper 284.
   - The background is a paper scan.
   - Overlays use Multiply or Overlay at 15–30%.
   - The texture "boils" by cycling 3–5 scans at 2–3 changes a second.
   - **No procedural grain or noise layer.**
2. **Cut-outs:** an irregular paper edge, a soft drop shadow 4–8 px down-right, and tape (the kraft scrap) on prints.
3. **Animate on twos:** graphics step at 12 fps inside a 24 fps (or 25 fps) master. The camera can glide, and cut-outs
   can jitter slightly. Avoid "too perfect" motion, which reads like an ad.
4. **Few transitions:** mostly hard cuts or a camera push across the paper. No wipes or spins.
5. **Shot length:** one idea per shot, a new picture every 3–6 s, and a held still of at least 1.2 s whenever there is
   text.
6. **Colour:** paper neutrals, highlighter yellow #FFF200 as the only accent, and one film colour chosen per film
   (gold for the gold film).
7. **Type:** one serif for numbers and the title moment, one bold sans for labels. Balto is Vox's face; it needs AK's
   OK as it is on Adobe Fonts.

## 5. Voice
1. **Every animatic AK reviews uses the real voice:** MiniMax `English_Diligent_Man`, voiced in the 06:45–22:10 IST
   window. Never macOS `say`. If the window is closed, AK waits; no other provider.
2. **Write for the ear:** about 13 words per sentence, "you" more than "we", 3–5 questions in a film, and no number
   that isn't needed.
3. **Pace:** 150–165 words per minute over the runtime, so 8–10 minutes is 1,250–1,600 words.
4. **Emotion and pauses:** voice each line separately. Set MiniMax's emotion per line (calm, curious, surprised, sad
   for the loss beats), add pauses of 0.4–1.2 s at the turns, and leave a 1–2 s rest after each reveal.
5. Emotion also comes from real material: a real person's photo, a real quote read out, a real sound. The narrator
   doesn't act.

## 6. Sound
1. **Music:** a library or royalty-free score with a licence logged, never commercial tracks. A new cue for each
   chapter.
2. **Real sound effects** (Freesound or licensed): paper slide, tape, stamp, coin, printer. They hit when an object
   lands.
3. **Silence:** the music drops out under the key sentence of each chapter, and at least twice in the film there is
   near-silence.
4. **Loudness:** about −14 LUFS integrated, and the voice is never masked.

## 7. Structure
1. **Cold open on a concrete thing:** "This is ___", or a dated scene. Never a definition or a thesis.
2. **The question by 0:20.**
3. **Chapters are questions or turns** (shown top-left), each with a hook in about the first 45 s and its own small
   reveal.
4. **The big reveal is held** to about two-thirds of the way through.
5. **The ending returns to the opening object or person, now understood.** No summary list.
6. **Description:** sources with timestamps, the media credits from `MEDIA.md`, the disclaimer in full, and anything
   cut from the screen that the viewer may want.

## 8. Before AK sees anything (QA)
- Contact sheet at 1 frame / 2 s.
- No banned label is visible (search the composition text for "SOUND", "ANIMATIC", "SCRATCH", "TODO").
- Every person, object or institution is recognisable in 1 s.
- Every named company shows its logo.
- No text is on screen that isn't being spoken (apart from the top band and the disclaimer).
- Nothing goes outside the safe area.
- The voice is MiniMax, not `say`.
- No empty frames.

## 9. Reference films (watch before directing)
1. Vox, "How we got to 10 million subs" (2021): the toolkit.
2. "How 4 companies control the beef industry" (2021): the closest model for a sector film.
3. "How IKEA gets you to impulsively buy more" (2018): a company explainer with the question by 0:20.
4. "Who actually pays for your credit card rewards?" (2019): finance, opening on a person.
5. "How the Hindenburg killed an entire industry" (2019): a whole story from one photo.
6. "The real reason Egypt is moving its capital" (2022): timestamped sources in the description.

URLs are in the research file.
