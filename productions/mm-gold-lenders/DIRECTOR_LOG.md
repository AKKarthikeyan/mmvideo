# mm-gold-lenders: DIRECTOR_LOG (newest first)

## 24 Nov 2026 (late) · Director (role 5) · style frames + animatic on Draft 3

**Made (Mac Mini, nothing committed):**
- Style frames, 1920×1080, in `out/productions/mm-gold-lenders/style/`: `sf1_amma_chain.png` (Amma, chain, −14.5% tag, loan slip), `sf2_rewind.png` (the signature rewind), `sf3_doc_muthoot.png` (real Muthoot press release PDF p.9 table: only the row labels, 43%, 204 and 209 are in focus; crore cells, the credit-loss rows (0.06%, 74%) and every other row are blurred).
- Animatic: `out/productions/mm-gold-lenders/animatic.mp4`, **8:43**, 60 beats, one key frame per beat, scratch voice from macOS `say` (Rishi, en-IN, 165 wpm) plus the script's pauses (+1.2 s hold on c07k), "ANIMATIC · SCRATCH VOICE" on every frame. Each frame shows the planned sound state ("SOUND: …"); no music or effects are mixed in. Contact sheet `animatic_sheet.png` (one frame every 10 s). Builder: `productions/mm-gold-lenders/animatic/build_animatic.py` (PIL + PyMuPDF + ffmpeg).
- **Checks, done by me on stills (I can't watch or hear over SSH):** the only big figures are the 12 numbers, each on its own beat with a source or "<company> says" chip. Shot notes have every digit masked. Document pages are defocused except spoken cells. Text stays inside the 5% safe area and above the bottom 12%. Fixed after the first pass: c01e/c01f text ran out of frame; the gauge label overlapped the arc; the Muthoot deck blur was not strong enough.
- **Deviations:** the frames are PIL approximations of the Vox+ look, not Vox+ (Remotion) renders, to save usage. The builder matches TREATMENT.md, not these frames. Key frames are stills with no camera moves. The on-screen caption is the spoken line, for AK to follow the scratch voice, and is not part of the design. PHOTO/VIDEO shots are placeholders ("PHOTO TO FIND").

**For AK at the animatic (watch once at full speed, then answer):**
1. Where were you bored?
2. Where were you confused?
3. Did the reveal land (c07j–k, "What the gold price gave, it can take back", about 6:15)?
Also: Amma's look and name, highlighter-yellow accent, photo/video candidates, thumbnail pick.

## 24 Nov 2026 · Director (role 5) · treatment v1 + number cuts

**Decisions and why**
1. **Kit Vox Motion+, one look ("the pawn counter on the reporter's desk")**: Vox+ already has DocPage/Highlight for
   filings, Collage for photos and a cut-out character, BigType for number-objects and a ducking MusicBed. HyperFrames
   not used (one kit per film).
2. **Amma carries the film** (the script's "your mother", illustrated, labelled ILLUSTRATION), in the character style
   AK picks for the gas film's Amma. She is the answer to AK's "story full of visuals", and the chain is the callback.
   Name and style are AK's call (AGENTS rule 7).
3. **55 spoken numbers → 12**, each an object (list below). Dropped numbers leave the film entirely, document crops
   included (COMMON §11: on screen only when spoken).
4. **Signature shot "the rewind"** at c07j–k (~70%): the boom replays and then runs backwards; price and glow fall, the
   loan stack stays. Music peak then silence.
5. **Accent:** highlighter yellow (still a proposal, COMMON §12); gold drawn as muted brass so it never reads as a
   highlight. Red only for risk.
6. **Packaging:** the script's three titles offered; thumbnail "AFTER THE CRASH" not offered as written ("crash"
   overstates F1's 14.5% since 19 Oct).
7. **Sound:** two CC0 beds already in the kit (music_06 for acts A–C and E, music_07 for the ch.07 rise and peak); two
   planned silences (after c03e, on c07k); ambiences to source, CC0 only.

### Requests to the script writer (role 4): number cuts (facts and claim IDs unchanged; only figures leave the voice)

**Keep (12 spoken numbers, each tied to an on-screen object):**

| N | Beat | Spoken | Object on screen | Claim |
|---|---|---|---|---|
| 1 | c01c | about fourteen and a half percent (since 19 Oct) | value tag on Amma's chain drops | F1 |
| 2 | c01e (reused c04h–j, c08b) | nearly doubled | three lender cards each stack a second bundle (×2) | C6, C9, C10 |
| 3 | c03b (repeated in c03c) | forty-three percent | loan stack of notes rises | C1 |
| 4–5 | c03d | two hundred and nine tonnes → two hundred and four | locker shelf loses a tray | C2 |
| 6 | c04c | almost half as much again on every gram (our calculation) | gram bead; its loan slip swells | C1+C2 |
| 7–8 | c05b+c05c merged | a loan at seventy percent; gold falls thirty percent → cushion gone | LTV gauge hits the end stop | A1 |
| 9–10 | c07h | about one rupee in a thousand → about nine | jar of 1,000 beads, 1 then 9 turn red | C9 |
| 11 | c08c | about three rupees in every hundred (our calculation) | 100-coin grid, 3 gold | C11 |
| 12 | c09c | twenty-nine percent less gold by weight | weighing scale tips | W2 |

**Cut from the voice (and so from the screen), beat by beat:**

| Beat | Cut | Suggested wording (script writer's choice) |
|---|---|---|
| c02b | one lakh, sixty-five thousand, 65%, thirty-five thousand | "It lends you part of the value. The gap is the lender's safety cushion." (bar shows LOAN / CUSHION, no figures) |
| c02c | 85, 80, 75% | "The Reserve Bank caps it: small personal-use loans can go higher, bigger ones lower." |
| c03e | "almost half" | "The loans went up. The gold went down." |
| c04c | ₹6,000, ₹8,800 | keep only "almost half as much again on every gram" (N6) |
| c04d | ₹10,600, ₹13,500, 28% | "Part of it is the price: Muthoot valued each gram much higher than a year ago." |
| c04e | 57, 65, 43%, 35% | "The rest is lending more against the same gold. Muthoot's own safety cushion got thinner." (also removes the second "43%", which a first-time viewer would confuse with the book's +43%) |
| c04g | five lakh, six months | "Muthoot says it also added more active customers." |
| c04h | "almost doubled" (as a new figure), "a fifth" | merge c04h–c04j: "Manappuram and IIFL say their gold-loan books nearly doubled too." (same N2 object) |
| c04i | 57%, 64.5% | cut the beat |
| c04j | 70% (IIFL LTV) | cut (and avoids clashing with ch.05's illustrative 70%) |
| c05b–c | 20%, 87.5%, 100% | "Take a loan at seventy percent. If gold falls thirty percent, the loan is worth all of the gold. The cushion is gone." |
| c05e | thirty days | "the lower of yesterday's price or its recent average" |
| c06c | 90%, seven working days | "…adequate notice first, a fair reserve price, and any extra from the sale goes back to the borrower." |
| c07b | forty or ninety percent | "Growth like that becomes very hard to repeat." |
| c07g | "nearly doubled", "one rupee for every thousand" | "Muthoot says its credit losses went up. They're still tiny." |
| c08b | 89%, ₹1,37,000 crore, five in ten thousand | "SBI says its personal gold loans nearly doubled too, and almost none have gone bad so far." (N2 object) |
| c09b | forty-five percent | "gold in India cost far more than a year earlier, the World Gold Council says" (separate sentence from N12) |
| c09d | 21%, 31% | "And yet Titan says its India business income grew, and Kalyan says its revenue grew." |
| c09g | ₹536 crore, 53%, 18% | cut the beat (a side point; candidate for the article or a Short) |

Count check: 55 → 12 (N2 and N3 repeats are the same object). Runtime falls to about 9:10 (~1,450 words); peak at
~6:35 (~70%); if the animatic shows it late, trim c07d–c07e.

**Wording that reads like a lecture (please rewrite in Amma's terms):**
- c02a "First, how does a gold loan work?" → tell it at Amma's counter ("At the counter, the lender tests the chain…").
- c04a "It comes down to one simple equation… can grow in only three ways" → "A gold-loan book can grow only three ways: more gold, dearer gold, or more lent on each gram."
- c04k repeats c04b: shorten to one line or cut.
- c05d–c05e two rules in a row: one sentence each, lead with what it does to Amma's loan.
- c06c (68 words, a list of rules): condensed as above.
- c08a rulebook list ("same limits…, same way of valuing…, same auction rules"): "Since the April deadline, banks play by the same rulebook for new loans."
- c09h checklist ("don't stop at the revenue line. Ask how many grams…"): "With jewellers, count the grams, not just the rupees."
- Add Amma lines at ~3:00 (c04f: she looks at her own slip), ~4:40 (c06a: the letter arrives) and c08a (she could have gone to a bank): short illustration lines, no facts.

**Open for AK (before style frames):** Amma's look and name; highlighter-yellow accent; every PHOTO/VIDEO candidate
(none in the sources; PD/CC0/CC BY only); IBJA and WGC close-ups (rebuilt cards planned instead).

## 24-25 Nov 2026 · Director (role 5) · animatic v2 (Vox+ motion) and v3 (vox-style-video collage grammar)

**v2 (24 Nov night, AK: the stills had no motion):** `src/voxplus/GoldAnimatic.tsx`, composition `VOXPLUS-gold-lenders-animatic` (30 fps, 8:47, 44 shots over 60 beats, scratch voice `say`). Kept as `out/productions/mm-gold-lenders/animatic_motion_v2.mp4`.

**v3 (AK: "proper Vox format is missing"; kit change approved by AK):**
- Vendored SousekiL/vox-style-video (MIT, 302bc8d) into `src/voxplus/vendor/vox-style-video/` (8 files unchanged + LICENSE + NOTICE). fonts.ts and map.tsx not copied (they need packages MMVideo lacks); Remotion stays ^4.0.529, no npm install, no vendor scripts beyond `cutout.swift`.
- `src/voxplus/GoldVox.tsx` (generated from v2 by `animatic/mkvox.py`), composition `VOXPLUS-gold-lenders-vox`, 1920×1080, **24 fps**, 527 s. Devices in TREATMENT part 0: bold colour field per chapter, halftone photo cut-outs with torn sticker borders (Amma, chain, gold bars, necklaces), archive prints, a gold-casting clip, India map (d3-geo, Natural Earth India view), printed charts on a cream sheet, yellow headline strips on a 12-drawings-a-second clock, SOURCE line on every board, camera always moving (+3% push and drift on every shot), film grain.
- Media: 12 items (PD 3, CC0 4, CC BY 2.0 2, CC BY 4.0 3; no BY-SA) in `MEDIA.md`; one batch for AK in STATUS Blocked. Placeholders retired; the ch.09 empty frame (c09d) now has two necklaces from the first frame.
- Outputs: `animatic.mp4` (= `animatic_v3.mp4`, 278 MB), `animatic_small.mp4` (22 MB), `animatic_sheet.png`, `check_beats_0..2.png`, `check_rewind.png`. Render took about 2 h on the Mini (SVG filters are slow).
- **Frame check (one still per beat + rewind strip):** no placeholder, no empty board; figures appear only on their spoken beats (same 12 as v2; new text is non-numeric). Known, not fixed: c03b "+43%" source chip runs past the left safe edge once the camera pulls back; c10c opens on a blank card for about 1 s before the handwriting; the c07j bead and PRICE tag are still drawn shapes, not photos. Nothing committed, nothing published; session over SSH, so the cut was judged from stills, not watched or heard.

## 25 Nov 2026 · Director (role 5) · review cut v4 to docs/VIDEO_FORMAT_V2.md (AK rejected v3)

- **Voice:** MiniMax `English_Diligent_Man` (speech-2.6-hd), one call per line, per-line emotion (calm by default; surprised on the reveals; sad on the loss lines), 0.6 s pause after mid-line questions, 0.4–2.0 s rests between lines (longer after reveals and between chapters). Voiced 09:15 IST (inside the window). 1,323 words in 8:13 = **161 wpm** over the runtime (178 while speaking). Wording unchanged. Script: `animatic/gold_voice.py` → `src/voxplus/GoldTiming2.ts`, wavs in `public/voxplus/goldlenders/vo2/`.
- **Film:** `src/voxplus/GoldV4.tsx`, composition `MM-gold-lenders-v4` (1920×1080, 24 fps, graphics on twos, hard cuts). Frame per §2: chapter top-left, source top-right on fact lines, "Educational research, not investment advice" bottom centre, one picture plus at most one spoken word or number. Pictures are real photos (Amma, a gold chain, gold bars, rupee notes, RBI Mint Road building, RBI plaque, jewellery stalls, necklaces, bangles, a 1955 bank hall), company images (Manappuram and IIFL gold-loan pages, under fair dealing), logos on the spoken name, and the filing pages with yellow Multiply highlights. Drawn only where no photo can exist: the loan-vs-gold bar, the three stages, 1,000 dots (IIFL bad loans), 100 coins (SBI). Paper: AK's scans (stained base; newsprint / gold_fade / newspaper_folded boiling at 2.4 a second, Multiply 20%); kraft tape on prints. No procedural noise. Music: a cue per chapter (CC0, plus one CC BY 4.0 that needs credit), dropped under the key line of each chapter; CC0 paper, stamp, ding, highlighter effects. Loudness −14.3 LUFS.
- **Outputs:** `out/productions/mm-gold-lenders/animatic_v4.mp4` (8:13), `animatic_v4_small.mp4` (22.5 MB), `animatic_v4_sheet.png` (1 frame / 2 s). `MEDIA.md` (v4 rights log, 25 items, timestamps), `DESCRIPTION.md`.
- **QA (§8):** no SOUND / ANIMATIC / SCRATCH / TODO in the composition files; no empty frame on the sheet; every named company shows its logo; voice is MiniMax. Weak spots: the chain (a museum photo on white) reads small; the bar and stairs diagrams are small; Amma is a stranger's photo (CC BY), used in neutral beats only; nobody has watched or listened (session over SSH).
- **Lines for AK (read long aloud; wording not changed):** c06c (26 words in one sentence, "The rules say: adequate notice first, …"); c08c (26 words, "At SBI, gold is a small slice … in India."). Also c07c and c07h are long lines (two sentences, about 30 and 41 words).
- **Not found:** a free photo of a woman at a gold-loan counter (Amma is a portrait instead); a Manappuram logo on Wikipedia (taken from manappuram.com); Texturelabs Paper 284 (not on the Mini).


## 25 Nov 2026 · Director (role 5) · review cut v5 (AK's notes on v4)

- **Film:** `src/voxplus/GoldV5.tsx`, composition `MM-gold-lenders-v5` (24 fps, 8:13). Voice and timing unchanged (GoldTiming2.ts, vo2/; no re-voicing, no wording change).
- **Pictures:** the main print now fills the frame (fit box 1580×830), with up to two cut-outs overlapping its edges and a logo stamp; camera pushes 7.5% and drifts on every shot. Each chapter sits on a different scan of AK's (gold_light, newsprint, newspaper_folded, gold_fade, stained), with three more scans boiling over it in Multiply.
- **New media (28 items, `MEDIA.md` v5 section):** warm gold jewellery and jewellery worn (CC BY/CC0 via Openverse: heart necklace, chains, bangles on hands, bridal gold), RBI Mumbai HQ (CC BY 4.0), jewellery stall, Diwali sale, and the companies' own site images under fair dealing: Manappuram counter/gold-weighing/purity-test images, Muthoot campaign images, crowd and branch, Tanishq/Titan campaigns, Kalyan products. The museum chain, kalitiru and lakshmi are gone. Amma kept (no better free portrait found); her face now appears as a round cut-out on the LTV board.
- **LTV is now line art** on a dark board. The chain draws link by link and the scale draws itself. The gold's value is an outline box; the loan fills it in gold, ₹ notes slide to Amma, and the cushion is ringed with a dotted line. Labels (LOAN, GOLD'S VALUE, CUSHION, LIMIT, INTEREST) appear only on their spoken words. It is the same diagram at c02a/b/d, c04e/f, c05b (the value shrinks to the loan), c05d (an interest sliver), c06b (the loan is paid down) and c06d (the value falls under the loan, overflow in red). The stairs are drawn the same way.
- **QA:** −14.3 LUFS; `animatic_v5_small.mp4` 22.6 MB; `animatic_v5_sheet.png` (1 frame / 2 s), no empty frame; the banned-word grep is clean. Weak spots:
  - The companies' own images are small (401–760 px), so they are capped at 2.3× and read smaller than the CC photos.
  - The pour clip (c05a, c09a) is dark.
  - Some pictures still return two or three times, minutes apart: bars, notes, gold_scale, heart (heart only at the bookends).


**AK approved animatic v5, 25 Nov 2026: 'Approved'.** The narration is locked; the 28-item v5 picture batch is approved through that approval. The final build is handed to the builder (role 6).

## 25 Nov 2026 · Builder (role 6) · final film from approved v5

- **Output:** `out/productions/mm-gold-lenders/mm-gold-lenders-final.mp4`, 8:13. h264 High, 1920×1080, 24 fps, yuv420p (Remotion wrote full-range yuvj420p, so the master was re-encoded at crf 16 to limited range). −14.3 LUFS, true peak −1.3 dBFS.
  - Small copy: `mm-gold-lenders-final_small.mp4` (22.6 MB).
  - Contact sheet: `mm-gold-lenders-final_sheet.png` (1 frame / 2 s).
  - Thumbnail proposal: `thumb_proposal.png` (the opening frame: Amma with the gold bangles cut-out; no title text added).
- **Polish (no narration, fact or shot-order change):**
  - (a) Every Amitabh Bachchan image (Muthoot campaign) and the Akshay Kumar image (Manappuram campaign) is removed, because both actors hold court-protected personality rights. They are replaced with Muthoot's own celebrity-free images: heritage branch, branch building, and gold weighed at the counter. Noted in MEDIA.md.
  - (b) `rep.py` confirms that no photo returns within 90 s (Amma's round face on the LTV board is exempt as the character). The ch.03 filing pages now alternate with the heritage branch plus the weighing cut-out, the customers, gold on display, and pledged bangles.
  - (c) The pour clip was re-graded brighter.
  - (d) Company web images under 1,500 px were upscaled with Lanczos plus unsharp masking.
- **QA:** stills 0.1 s after all 112 cuts show no empty frame; the banned-word grep is clean.
- **Voice check:** mlx-whisper on the final finds 96.6% word match. The only gaps are numbers the transcriber wrote as digits (for example "14.5", "19 th"), so every script word is heard.
- **Not done:** the source files are not committed (coordinator: no commit).

## 25 Nov 2026: reviewer fix round on the final (builder)

- **M3 ruling:** AK 25 Nov: keep c06b as voiced, despite U3 being UNVERIFIED (ruled after the reviewer flagged it). The line and its picture are unchanged.
- Fix round applied to the final (M1, M2, highlighter, safe area, silences, two-pass loudnorm, no adverts as wallpaper, "nearly ×2", mechanical should-fixes). The full list is in REVIEW.md under "Fix round". Nothing committed or published.

## 25 Nov 2026: AK final review (step 7)

- AK approved the final film. His words: "Approved, final". Next: regional audio (Hindi, Tamil, Telugu) and YouTube text, per AK's standing rule. No upload.

## 26 Nov 2026: regional tracks and YouTube kit (AK's standing rule: hi/ta/te)

- **Output folder:** `out/productions/mm-gold-lenders/final/regional/`.
- **Tamil and Telugu:**
  - Files: `mm-gold-lenders.ta.m4a` and `mm-gold-lenders.te.m4a`, voiced with Maya-2-Native (voice Siddhant, local on the Mini).
  - Mix: the film's own music and SFX stem (GoldV5 rendered with voice=false), −16 LUFS, true peak −2.0 / −2.2.
  - Length: 8:13.12, the same as the film. Every beat is fitted to the English timing at atempo ≤ 1.12, with no overruns.
  - Previews: `work/preview_{ta,te}.mp4`.
- **Hindi: BLOCKED.** Gemini returned HTTP 402 ("prepayment credits are depleted") on the first request. No Hindi audio was made, and no request succeeded, so the daily cap is untouched. The translation is ready in `public/voxplus/goldlenders/regional/gold.hi.json`. To voice it once credits are restored, run `zsh -lic` with `scripts/voxplus/gold_regional.py all hi` and then `gold_regional_mix.py hi`.
- **Translations:**
  - Files: `public/voxplus/goldlenders/regional/gold.{hi,ta,te}.json`.
  - Scripts: `scripts/voxplus/gold_regional*.py`, copied from the marutiq2 scripts with paths changed only.
  - Independent back-translation check: fixed hi c01e/c04f/c09e/c10b, ta c02c/c04h/c10a/c10b and te c10b. ta c10a had said "buy gold" instead of "accept gold as a pledge".
- **Shortened to fit:** 26 Tamil beats and 16 Telugu beats, all facts kept. Each change is logged in `regional/shorten_log.{ta,te}.md`.
  - All shortened beats were re-checked independently.
  - Fixes from the re-check: te c01a was restored to a what-if, and te c09c got its full stop.
  - Softened words only: ta "tiny"→"small", dropped "actually"/"much"/"imagine"; te "a year earlier"→"last year", "Kalyan Jewellers"→"Kalyan".
- **YouTube text:**
  - `mm-gold-lenders.youtube.hi-ta-te.txt`: localized title and description per language, with the same chapter times, sources, disclaimer, picture and music credits, and AI-voice line.
  - `youtube_en.txt`: 3 title options, the description with chapters and an AI-voice line, and tags.
- `GoldV5.tsx` gained an optional `voice` prop (default true, so the approved film is unchanged).
- Nothing committed, published or uploaded.
