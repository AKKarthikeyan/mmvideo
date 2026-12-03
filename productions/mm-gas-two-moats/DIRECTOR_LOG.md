# DIRECTOR_LOG: mm-gas-two-moats (newest first)

## 27 Nov 2026: regional tracks and YouTube kit

- Made the same way as the gold film (scripts copied to scripts/voxplus/gas_regional.py, gas_regional_maya.py, gas_regional_mix.py; gold files untouched). Music + SFX stem rendered from GasFinal with voice=false.
- Translations (spoken, simple, full sentences; every number equal to the ledger; every "<company> says" kept): animatic/gas_translations.py -> public/voxplus/gastwomoats/regional/gas.{hi,ta,te}.json, then gas_translations_fit.py (pass 1, before voicing: 21 Tamil, 14 Telugu beats shortened) and gas_translations_fit2.py (pass 2, after voicing: 9 Tamil, 4 Telugu beats). Every change and its facts check is in out/productions/mm-gas-two-moats/final/regional/shorten_log.{ta,te}.md.
- Tamil and Telugu: Maya-2-Native (aruntemme/maya2-native-mlx-8bit), voice Siddhant, run locally. Fitted to the English timing at atempo <= 1.12 (max used 1.12), no overruns, no collisions; mixed over the stem at -16.0 LUFS, true peak -2.0 (ta) / -2.2 (te) dBFS, 6:22.57 (= English 382.56 s). Files: final/regional/mm-gas-two-moats.{ta,te}.m4a; previews in final/regional/work/.
- Hindi: one Gemini gemini-3.8-flash-tts (Charon) request (animatic/gas_hi_try.py) returned 402, prepayment credits depleted. Hindi AUDIO is PENDING; the Hindi translation is ready in gas.hi.json. To voice it later: `zsh -lic` + `/usr/bin/python3 scripts/voxplus/gas_regional.py all hi`, then `/usr/bin/python3 scripts/voxplus/gas_regional_mix.py hi`. No other provider used.
- Independent back-translation checks (three rounds, a separate agent each time): the full tracks (fixes: hi s02d, s05b, s07b; ta s04c; te s10f), the YouTube texts (fixes: hi "other income" wording and the logo line; ta "conference call", two added "only"s removed; te two added "only"s removed, "unaudited" wording), and the pass-2 beats (fixes: ta s09a "narrower" restored; ta s10c and te s10c now make "far above" stronger than "well above").
- YouTube kit: final/regional/youtube_en.txt (3 title options, description with chapters, sources, notes, credits, disclaimer, AI-voice line, tags) and mm-gas-two-moats.youtube.hi-ta-te.txt (localized title and description per language, same chapters), made by animatic/gas_youtube.py from DESCRIPTION.md. Both descriptions are over YouTube's 5,000-character cap (the gold kit's were too); AK will need to trim before pasting. Thumbnail still not picked.
- Delivered to /Volumes/DarwinSSD/Moat and Margin/01 Videos/ (see DELIVERED.txt there). No commit, no publish, no upload.

## 27 Nov 2026: AK final review (step 7)

- AK approved the final film. His words: "Approved, final".
- He approved after being told the reviewer's open questions: three "our reading" lines said as fact (s06d, s11a, s11c); four filed figures said without "<company> says" (s01c, s06a, s07c, s08a); 86.98 shown with no unit; the hook's question at 0:24; the reveal at 84% of the runtime; the drawn pump; the reused music; and the thumbnail not yet picked.
- Next: regional audio (Hindi, Tamil, Telugu) and the YouTube kit, per AK's standing rule. No upload.

## 26 Nov 2026: builder's fix round on the final (REVIEW.md)

- No wording, voice, fact or order change. Shots come from `GasShotsFinal.ts` (`animatic/gas_fixround.py`, run after
  `gas_mkfinal.py`). `GasShots.ts`, used by the approved v1, is untouched. Nothing committed or published.
- MUST FIX 5:44 (s10f): the CC0 `lng_tanker` replaces Petronet's carrier. Logo stickers now end at the picture cut, so the IGL
  sticker no longer rides onto the ship or the coins.
- Logos on other companies' photos: Petronet's logo gets its own card at 2:29, and Ras Laffan stands alone on "Qatar's
  deliveries". At 4:12, IGL's logo gets its own card and the BPCL forecourt comes in on "It's petrol".
- Pictures matched to words:
  - "LNG" ends at the cut, so it no longer sits on the CNG bus (0:38).
  - 1:47 is IGL's own image of a private car filling up (IGL AR 2024-25 p.4), then a truck, then the CNG taxi on "taxis".
  - 4:40 is a crowded Delhi road (CC0) with the gas pipes drawn under it.
  - The Delhi licence area is drawn on the real NCT boundary (Natural Earth, public domain).
  - 0:32 and 2:45 use a neutral LNG carrier (LNG Bonny, public domain).
- Frame:
  - The band and disclaimer sit on a paper backing, so they read over any print.
  - Board logo stamps are right-aligned inside 1800 px and sit below the drawing. The call page is at most 1640 px wide, so
    it stays inside 96-1824 px through the push.
  - Gap-board baseline raised 60 px, and the re-frame kept level, so COST/RUNNING COSTS/PRICE stay inside the board.
  - Lanes drawing 1.2x and ships 1.4x bigger, with no mid-hold re-frame on those two. The IGL logo inside the streams,
    licence and stack boards is 300 px wide (was 150).
  - The MNGL logo card is about 2 s, then MNGL's own plant image carries the line.
- Records: the master keeps loudnorm in LINEAR mode. A brick-wall limiter with no auto-level first trims the few peaks
  that would cross -1.5 dBTP. Mode is recorded in qa_final.json (`linear`). DESCRIPTION.md is retitled
  final, and every company image and logo credit carries its timestamps.
- Final QA:
  - -14.0 LUFS, TP -1.7 dBTP.
  - Silences >= 1.2 s at 3:30.4 (2.2 s), 4:25.8 (2.2 s), 5:35.9 (1.5 s), 5:47.0 (2.3 s).
  - STT 1000/1020 words (98.0%).
  - No photo repeats inside 90 s (`gas_fixcheck.py`).
  - Stills of every changed shot are in stills_fix/. I cannot watch video; this is judged from stills and the contact sheet.
- Skipped, as AK's questions rather than mechanical fixes: "₹/kg" on the pump display, the drawn pump (V2 §3.1), and the
  IGL-call highlight span. Also left as they were: the hook's question timing, the reveal position, photos between the
  board runs, the music reuse, and the "<who> says" and our-reading wording.

## 26 Nov 2026: final build (builder, agents/contracts/06_builder.md)

- Built `MM-gas-two-moats-final` (src/voxplus/GasFinal.tsx, generated from the approved GasV1.tsx by `animatic/gas_mkfinal.py`)
  on the locked MiniMax voice track. Words, shots and order are unchanged. Nothing is committed or published.
- Polish made (only the coordinator's list):
  - Board holds: the drawing gets a slow push and drift, plus a mid-hold re-frame toward the active side on holds over 8 s.
    It is clipped inside the board, so the band and disclaimer stay still. Slower progressive reveals on licence, streams and lanes.
  - Cap: a big yellow C-clamp closes on the orange stream with a CAP tag. "Shrinks": the orange stream narrows 72%
    (was 35%), with arrows pressing in.
  - lg_igl re-rendered from the vector logo on IGL AR 2025-26 PDF p.2 (Notice page), 900 dpi. lg_mngl (1600 px) and
    factory (1800 px) Lanczos two-step upscale with light unsharp (`animatic/gas_final_media.py`).
  - Band top 64 px, sides 96 px; disclaimer bottom 64 px.
  - True silence (music to zero) after s06d, s08c, s10e, s10f, s11c.
  - Doc highlighter check: GasDocs rects are [x0, y0, x1, y1] and Doc uses x1-x0 / y1-y0. The gold film's [x,y,w,h] bug is
    not here, and highlights render on all three docs (contact sheet).
- Master (`animatic/gas_master_qa.py`): two-pass loudnorm. Result -14.0 LUFS integrated, true peak -1.4 dBTP. CORRECTED in the
  fix round: ffmpeg ran pass 2 in DYNAMIC mode (qa_final.json said so), not linear as first written here.
  Video stream copied (h264 High, 1920x1080, 24 fps).
- QA (qa_final.json):
  - Silences >= 1.2 s at 210.4, 265.8, 335.9 and 347.0 s (2.2, 2.2, 1.5, 2.3 s), plus the end tail.
  - STT (mlx-whisper large-v3-turbo) vs script.json: 997/1020 words, 97.8%. Every difference is a spelling or number
    form (7 vs seven, 658, 86.98, metre/meter) or an ASR slip ("IGL. IGL" heard once, "dearer gas" heard as "deerogas",
    "spot" heard as "sport"). No line is missing.
  - Banned-label grep (SOUND, ANIMATIC, SCRATCH, TODO, POL-114/115) is clean. The contact sheet has no empty frames.
  - I cannot watch video; motion is judged from stills and the sheet.
- Weak spot: the MNGL logo is still soft (small web source, upscaled). A vector source from MNGL's own report would fix it.

## 26 Nov 2026: AK approved animatic v1; narration locked; build started

- **AK's words (relayed by the coordinator, 26 Nov 2026):** "Approved".
- Narration is locked as voiced (MiniMax English_Diligent_Man, `GasTiming.ts`, `public/voxplus/gastwomoats/vo/`).
- The v1 picture batch (30 photos, 7 logos, 3 filing crops; MEDIA.md) is approved by AK through that approval.
- Flame blue #4F93E0 stays as the film accent. Orange stays as the Indian-gas stream only. Both are kept as proposed.
- The eight flagged lines stay as voiced: AK approved without changes.
- Builder polish allowed (coordinator, 26 Nov): shorter-feeling board holds through motion and progressive reveals
  (no voice cut), bigger cap and "shrinks" moves, clean upscale of the IGL/MNGL logos and the factory photo, -14 LUFS
  master (two-pass loudnorm, true peak <= -1 dBTP), the yellow highlighter on every document, top band and disclaimer at
  least 64 px inside the edges, and at least two silences of 1.2 s or more at the planned moments.

## 25 Nov 2026, evening: animatic v1 for AK's review (director, Mac Mini over SSH)

**What AK reviews:** `out/productions/mm-gas-two-moats/animatic_v1.mp4` (6:23, 1920x1080, 24 fps), small copy
`animatic_v1_small.mp4`, contact sheet `animatic_v1_sheet.png` (1 frame / 2 s). I cannot watch video: every judgement below
is from stills and the contact sheet. Nobody has watched or listened to it yet.

**Decisions and why**
- **Voice:** MiniMax `speech-2.6-hd`, `English_Diligent_Man`, speed 1, one call per line with per-line emotion, voiced
  21:03-21:06 IST (inside the window); `animatic/gas_voice.py` → `src/voxplus/GasTiming.ts`, wavs `public/voxplus/gastwomoats/vo/`.
  992 words in 6:23 = **156 wpm** over the runtime (176 while speaking); the script's 7.1 min estimate assumed 150 wpm while
  speaking plus 30 s of pauses. Wording unchanged.
- **Kit:** the approved gold v5 grammar, copied (not imported) into `GasV1.tsx` so the gold film's files stay untouched:
  Card/Sticker/Collage/Doc/Board/Word/Band/Paper, same audio set and ducking.
- **Film colour (proposal for AK): flame blue #4F93E0** (LNG, the gas flame, Petronet's gate). Because the script itself says
  "the orange stream" (s10b) and "remember those two colours" (s04d), a second stream colour is unavoidable: **orange
  #EC8A3C is used only for the Indian, government-capped gas stream**; red only for spot gas, losses and the petrol ceiling.
  Highlighter yellow stays the accent for the spoken word and money. This bends VIDEO_FORMAT_V2 §4.6 (one film colour);
  AK to rule.
- **Textures:** newsprint, stained, newspaper_folded per chapter, kraft scrap corner and tape; gold scans only as a faint
  boil overlay (gold_fade); boards are newsprint under an 86% blue-black wash, not gold_dark.
- **Raju** is not a person on screen: he is carried by CNG autos, Raju's pump (IGL station photo) and the drawn pump display,
  so no stranger's face is presented as "Raju". DESCRIPTION.md says he is an illustration. No "Illustration" label on screen
  (V2 bans labels).
- **Numbers:** only the 10 spoken numbers appear, each once, as the centre word or as the drawn object (pie, 7% bar, 28 ships /
  6, bag minus a third, ₹658 cr, five clicks, 2012 padlock, coin stack >₹7 → ₹1.47, 86.98 on the pump). Every other figure the
  script's SCREEN lines carried (+51%, 52.5%, +37%, $7/$12, $9.8, $22-30, 184 of 954, ₹77.09) moved to DESCRIPTION.md, as V2
  requires.
- **Hedges on screen:** "Petronet says", "IGL says", "our arithmetic" are spoken, so they are not printed; the source band
  names the filing for each fact line (e.g. "Source: Petronet LNG, Q2 FY27").
- **Documents:** three crops (`animatic/gas_docs.py`), every unspoken figure blurred into the image. The 658 crore is shown
  only on the call transcript, never the results page. Locator note for research: PLNG-019's quote is on PDF p.6 (as the
  ledger says); a near-duplicate wording ("efficiency, that comes to INR 658 crores") is on p.7.
- **No PNGRB page:** the Delhi authorisation (S49) is a scan with no text layer, so I could not place a highlight reliably;
  s09a uses the drawn padlock instead. A crop can be added at build if AK wants the real page.
- **Logos:** a sticker on every spoken company name (Petronet, IGL / Indraprastha Gas, GAIL, IOC, BPCL, Maharashtra Natural
  Gas); boards that carry the logo inside skip the stamp. ONGC is not named in Draft 5, so its logo (downloaded) is unused.
  "Oil companies" (s09c) gets no logos: HPCL's is missing and the claim does not split the pumps by company.
- **Photo rule:** no photo returns within 90 s (checked by `gas_shots.py`); 25 of 30 photos used.

**Mechanisms (AK's list)**
- City-gas licence and area: Delhi outline, IGL's network, a padlock that opens on "It ended in 2012"; a second network in red
  dashes on "costly to build twice"; pump dots with few in IGL blue on "oil companies own most".
- Ship → terminal → pipeline: the chain board (ship with blue liquid, unloading arm, tanks filling, warmers, the gate, the
  pipe with gas flowing, city and pump).
- **Take-or-pay: not drawn as such.** Draft 5 never says "take-or-pay"; it says Petronet "buys gas on long contracts ... and
  sells it on to its owners ... on matching terms". The lanes board shows exactly that (two mirrored contract sheets, the money
  bag passing straight through to GAIL / IOC / BPCL). If AK wants take-or-pay explained, the script needs a line and a claim.
- Regas tolling fee: the toll booth lane, other buyers' ships passing, a coin per ship; the coins pile up in s06b.

**Lines for AK that may read badly aloud (not changed; script writer's call)**
1. s06c (15.8 s): "...six hundred and fifty eight crore rupees, unaudited, from what it calls 'operational and commercial
   efficiencies'. It used to say what was inside. Now, it says, it will give just one number." Three ideas, a number, a quote
   and two hedges in one breath; the longest line in the film.
2. s03b (14.9 s): three company names plus "on matching terms" plus "a huge revenue number that mostly passes straight
   through" in one line; consider splitting.
3. s04b (15.1 s): the list "private cars ... then trucks, taxis and buses; autos like Raju's are a small slice" reads as a list;
   the semicolon is lost in the voice.
4. s04c: "Much of it is Indian gas, IGL says, and city gas gets it first; the cheapest part carries a price the government
   caps." Two hedges and two clauses; the "cheapest part" is hard to follow by ear.
5. s10b: "That cheap gas is supplied only up to what is available" sounds circular aloud.
6. s10d: "That's our arithmetic." sits between the setup and the number, so the number lands after a break in sense.
7. s11c: "eighty six ninety eight" has no unit; a first-time viewer may not hear it as rupees a kilo.
8. s07c: "kept its profit before tax above zero" is accountant's English for a non-market viewer.

**Weak spots (honest list)**
- Not found: a PNG kitchen pipe / meter photo and a gas control-room photo (the stove flame and Petronet's regas pipework stand
  in). `auto_queue` is autos parked in a row, not queued at a CNG pump. `pipe_laying` (Russia) and `pipeline` (Germany) are not
  Indian. `factory` is a 1024 px glass-furnace photo. `lng_tanks` does not say which terminal. IGL's and MNGL's logos were
  upscaled from small originals and may look soft. `regas` is my reading of Petronet's AR photo (process pipework).
- Boards hold long on the long lines (s03b, s04b, s06c); the lanes board is sparse in its first seconds.
- The cap clamp and the "shrinks every year" narrowing on the streams board are subtle at phone size.
- Music reuses the gold film's four tracks (licensed); a gas-specific score is a build question. Loudness not normalised.
- All photos still need AK's OK (brief line blank); the fair-dealing company images are listed in MEDIA.md.

**QA (VIDEO_FORMAT_V2 section 8), 26 Nov 02:00 IST, on the composition and the 1-frame-per-2-s sheet**
- `grep -E "SOUND|ANIMATIC|SCRATCH|TODO"` over GasV1.tsx, GasShots.ts, GasIndex.ts, GasDocs.ts, GasMedia.ts: no match.
- Empty frames: the first render had two near-empty boards (the bars and gap boards for 1-2 s before their first spoken
  cue); both now show their empty outlines from frame 0, re-rendered. The sheet's last tile is padding after the film's end.
- Logos: every spoken company name has its logo (23 stamps plus logo boards and in-board logos; checked in `gas_shots.py`).
- Safe area: cut-outs moved in so the print edge stays inside 5% (x <= 1824); band, disclaimer, words and stamps inside.
- Voice is MiniMax (no `say`). No photo repeats within 90 s. Loudness -18.3 LUFS integrated, not normalised (build: -14).

**Open for AK:** film colour (blue + orange stream); the eight lines above; take-or-pay line or not; the photo set; the three
review questions (bored? confused? did the reveal land?).
