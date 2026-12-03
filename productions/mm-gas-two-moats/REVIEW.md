# REVIEW: mm-gas-two-moats final (26 Nov 2026, reviewer, role 7)

Film reviewed: `out/productions/mm-gas-two-moats/mm-gas-two-moats-final.mp4` (6:23, 1920x1080, 24 fps).
Written in a fresh session over `ssh mini-ts` that did not build the film. I cannot watch or hear it. Every judgement below
comes from stills, the transcript (`final_transcript.txt`), `script.json`, the beat timings (`GasTiming.ts`, `GasShots.ts`),
the ledger (`research/claims.jsonl`, `research/verify.md`) and my own loudness and silence measurements. Feeling and rhythm
are left to AK as questions.

Stills I made (kept in `out/productions/mm-gas-two-moats/review_stills/`): `sheet_01..12.png` (one frame every 2 s,
16 per sheet, sheet n covers (n-1)x32 s to nx32 s); 0.2 s strips at each line-art board's entry (`strip_chain`, `_half`,
`_lanes`, `_bars`, `_streams`, `strip_ap` = gap, `_ships`, `strip_ump` = pump, `_licence`, `_2012`, `_stack`, `_end`) and
the reveal (`strip_reveal_a`, `strip_stack`); full-size frames `full_<seconds>.png` for the documents, boards and logos.

Narration is locked and AK kept all flagged lines as voiced. I flag wording only where it touches a rule below, and I found
no fact error in the spoken words: every spoken number matches its ledger claim, and every cited claim is VERIFIED-P.

Severity counts: **must fix 1 · should fix 14 · question for AK 17.**

## 1. Story (transcript and beat sheet)

- Every beat in `script.json` carries a BUT or THEREFORE link; the chain reads cleanly. No finding.
- 0:10-0:28 · question for AK · The puzzle is set by 0:17 ("Same gas. Same three months.") and the question is said at
  0:24-0:28 ("To see why one held and one leaked"). V2 asks for the question by 0:20. It lands about 4 s late. Is that fine?
- 5:22-5:36 · question for AK · The reveal (over ₹7 falling to ₹1.47) sits at 84% of the runtime; V2 §7.4 says about
  two-thirds. The treatment placed it there on purpose. Does it feel held too long?
- 6:09-6:23 · no finding · The ending returns to Raju, a Delhi auto at night and the pump display (86.98). It is a callback,
  not admin.

## 2. First-time viewer (where I was confused, reading the transcript cold)

- 0:14 · question for AK · "before other income, its business lost money" is accountant's English in the hook. It is
  locked; does it land for a non-market viewer?
- 1:21-1:30 · question for AK · "the toll lane" and "the resale lane" are named only by the board; the voice never says
  "resale lane" before using it. Do viewers follow the two lanes?
- 4:00 · question for AK · "kept its profit before tax above zero" (director's flagged line 8).
- 5:22 · question for AK · "before depreciation and other income" just before the reveal number (director's flagged line 6).
- 6:11 · question for AK · "eighty six ninety eight" has no unit, and the drawn pump display shows 86.98 with no ₹ or "/kg"
  either. The description says ₹86.98 a kg. Adding "₹" and "/kg" to the drawn display would cost nothing and is not new
  spoken text; AK to say if he wants it.

## 3. Picture (stills, strips)

### 3a. Right company or institution for each name

- **5:44-5:48 (s10f, "The growth is bought at much higher prices") · MUST FIX** · The picture is `lng_tanker_co`, Petronet's
  own photo from its Annual Report 2022-23, and an IGL logo sticker sits beside it (`full_346.png`). The line is about IGL.
  This is the RBI-for-SBI kind of mismatch: the viewer reads the ship as IGL's. It also breaks the fair-dealing basis in
  MEDIA.md: a company's own image is shown only while the voice discusses that company. Fix: use the CC0 `lng_tanker`
  (Minerva Amorgos) or the stream board here, and keep the IGL sticker off any Petronet image.
- 2:29-2:37 (s05a, "Petronet's results say Qatar's deliveries were disrupted") · should fix · The Petronet logo is stuck on
  the Ras Laffan photo, which is QatarEnergy's terminal in Qatar. It can read as "Petronet's terminal". Fix: put the logo on
  its own (or on a Petronet print) and let Ras Laffan stand alone for "Qatar's deliveries".
- 4:12-4:16 (s08b, "But IGL says there is a ceiling") · should fix · The IGL logo sticker lands on a Bharat Petroleum
  petrol-pump forecourt (`petrol_pump`), so it reads as an IGL pump. Fix: stamp the IGL logo off the photo (on the paper,
  apart from the print), or cut to the IGL logo first and bring the petrol pump in on "It's petrol".
- 0:38-0:39 (end of s02b) · should fix · The centre word "LNG" stays on screen after the cut to the DTC CNG bus (`cng_bus`),
  so the bus looks labelled LNG. Fix: end the word on the board shot, before the cut.
- 4:40-4:47 (s09b, "pipes under a crowded city") · should fix · The picture is `pipe_laying`, a trench in open Russian
  countryside. It shows the opposite of "a crowded city". Fix: use the drawn network or a Delhi street photo.
- 1:47-1:51 (s04b, "private cars ... then trucks") · should fix · "Private cars" shows the CNG radio taxi and "trucks"
  shows a street with buses and autos. Fix: a private CNG car photo, or hold the station photo through the list.
- 0:32, 2:45 · should fix · `lng_tanker_co` (Petronet's own image) also runs under "India ... buys a lot from abroad" and
  "India kept buying, government figures show", which are not about Petronet. Same fair-dealing basis as above. Fix: use
  the CC0 `lng_tanker` here.

### 3b. Format v2 frame

- Band (chapter top-left, source top-right) and disclaimer: present on every frame I checked; disclaimer small and centred.
  No internal labels (I saw no "SOUND", "ANIMATIC", beat IDs or file names). At most one centre word at a time. No finding.
- 0:40, 1:30, 2:25-2:29, 3:26, 3:32 and other photo shots · should fix · Prints slide up under the top band: on a dark or
  busy photo the band text is unreadable, e.g. at 2:27 "Source: Petronet LNG, Q2 FY27" is dark text on the black of space
  (`full_147.png`), and at 1:30 the chapter title runs onto the jetty photo. Fix: keep prints below the band (top edge at or
  below about 110 px), or give the band a paper backing.
- 2:16-2:24 and 6:12-6:23 (gap and pump boards) · should fix · The IGL logo sticker reaches x ≈ 1895 px (`full_140.png`),
  past the 5% safe line at 1824 px. 3:10-3:20: the Petronet call page spans x 60-1860 px (`full_199.png`). Fix: pull both
  inside 96-1824 px.
- 2:20-2:24, 3:52-3:54 · should fix · On the gap board the COST / RUNNING COSTS / PRICE labels are cut by the board's lower
  edge during the push, and "THE GAP" / "NOTHING LEFT" sit on top of them (sheet_05, sheet_08). Fix: keep the labels inside
  the clip during the push, or raise the baseline.
- 4:28-4:47 · should fix · The "Delhi outline" is a drawn polygon, not a real map base (V2 §3.8). Fix: Delhi NCT boundary
  from Natural Earth or a similar base, labels stripped.
- 0:00-0:04, 4:10, 6:11 · question for AK · The pump display is drawn (V2 §3.1: real photos for real things). AK approved
  it in v1; flagging only because V2 rules it out.

### 3c. Line art at phone size (boards viewed at about 390 px wide)

- Chain, bars, half (pie), gap, stack and pump boards read at phone size. No finding.
- 0:56-1:20, 2:53-3:03 (lanes board) and 2:37-2:43 (ships board) · should fix · The ship, contract and toll icons are about
  4% of frame height and sit in the top half; the 28 ship icons are smaller still. They are hard to read on a phone. Fix:
  scale the lanes drawing up about 1.5x and fill the board; make the ship icons bigger in fewer rows.
- Streams, stack and licence boards · should fix · The IGL logo inside these boards is about 50 px wide and unreadable on a
  phone, so the "logo whenever named" rule is met only nominally. Fix: use the full-size IGL sticker on these names.

### 3d. Holds and empty-looking frames

- 5:22.6-5:30.2 (s10d) · question for AK · The stack board shows only a cube and an arrow for about 7.6 s before the coins
  arrive with "over seven rupees". It is the run-up to the reveal; is it tension or dead air?
- 3:57-4:08 (s07c) · question for AK · The MNGL logo is the only picture for about 10 s, and it is still soft (builder's
  own note). A Maharashtra Natural Gas photo, or a vector logo from MNGL's report, would carry the line.

## 4. Flatness list (DIRECTOR.md section 8)

- Every sentence a new picture: not found; boards anchor each act.
- Reveal in the first minute: not found (reveal at 5:22).
- Three charts in a row: **found** at 4:54-5:36 (streams, streams, stack boards, one photo of autos between) and 1:56-2:25
  (streams, streams, gap). Question for AK whether these runs feel long; a photo between boards would break them.
- Whole film at one speed, loudness and bed: loudness range is only 3.8 LU and the music reuses the gold film's four
  tracks. Question for AK (I cannot hear it).
- Finished chart held in silence with nothing moving: not found in stills (the builder added a push and drift on holds).
- Transitions through an empty frame: not found.
- Ending as admin: not found.

## 5. Sound

- Loudness measured here (ffmpeg ebur128): **−14.0 LUFS integrated, true peak −1.4 dBFS, LRA 3.8 LU.** Meets "about −14".
- Silences (silencedetect, −40 dB, ≥0.8 s): 3:30 (2.2 s, after s06d), 4:26 (2.3 s, after s08c), 5:36 (1.5 s, after s10e),
  5:47 (2.3 s, after s10f), plus the 3.5 s tail. More than the two V2 asks for.
- should fix (records only) · `qa_final.json` reports `normalization_type: "dynamic"` for both loudnorm passes, while
  DIRECTOR_LOG says "two-pass loudnorm, linear". Dynamic mode compresses. Either re-run so it reports linear, or correct the
  log.
- Question for AK · Can't check by ear: that the voice is never masked, that each chapter has its own cue, and that the
  planned near-silences under s01d, s02d, s03d and s05b are audible.

## 6. Evidence

- On-screen numbers: ≈ ½ (0:52), 7% (1:28), 6 and the ship grid (2:37), −⅓ (2:57), ₹658 cr (3:12), ×5 (4:10), 2012
  (4:39), > ₹7 (5:30), ₹1.47 (5:33), 86.98 (6:11). Each matches its claim (PLNG-098, PLNG-065, PLNG-029, PLNG-003,
  PLNG-019, IGL-080, IGL-091, IGL-055) and appears only while spoken. The pie and the bars are drawn to the ledger
  (47.7%; 52.5% of volume and 7.0% of revenue). No finding.
- POL-114 and POL-115 never appear (no Qatar share, no "no pipe / chilled" picture). No UNVERIFIED, CONTRADICTED or DISPUTED
  figure is visible anywhere I looked, and nothing from PLNG-132 ("core PBT") or a "22.5" slide is shown. No finding.
- Document close-ups: AR FY26 p322 (1:16-1:22), Petronet call p6 (3:10-3:20) and IGL call p6 (4:23-4:28). Every unspoken
  figure is blurred; I could not read any blurred figure at full size (zoomed crops of `full_79.5.png` and `full_199.png`). No finding.
- 4:23-4:28 · question for AK · The highlighted IGL call line ("unless or until we maintain the delta with petrol and
  diesel, long term will be not favourable") is IGL-084's own quote, from Mohit Bhatia, Director (Commercial), as the
  voice says. But the voice paraphrases it and does not read it, and V2 §3.5 highlights the spoken phrase. Keep it as the
  "in its own words" moment, or have the highlight wipe only on "delta with petrol and diesel"?
- "<company> says": present on every management line (s01b, s01c first half, s03b, s03c "its annual report shows", s04b,
  s04c, s05a, s05b, s06b, s06c, s07a, s07b, s09c, s10b, s10c, s11b). Question for AK: filed-results figures with
  `self_claim` are stated plainly at 0:14 (s01c, the loss), 2:53 (s06a, revenue down a third), 3:57 (s07c, associates kept
  PBT above zero) and 4:10 (s08a, five price rises). COMMON §2 still wants "<who> says" or "<who>'s figure" for audited
  tables. The narration is locked; the source band names the filing on all four. Is the band enough for AK?
- "Our reading" lines: s01d, s03a, s03e, s04e, s05c, s09b, s10a-s10d are hedged in the voice, and s10a's "it is our reading"
  covers the s10 run. Question for AK: three labelled lines are said as plain fact: s06d (3:26, "Whoever's ship it was,
  Petronet got paid"), s11a (5:49, "Two moats, one storm ...") and s11c (6:09, "... the world decided what it cost").
  verify.md passes all three. s11c's "the world decided what it cost" sits uneasily with s04c (part of IGL's gas has a
  government-capped price); verify.md's note on s10e said "the world's price" overstates. Not a fact error by the
  fact-checker's ruling; flagged so AK sees it.

## 7. Rights and packaging

- Every picture, logo and document I saw on screen has a MEDIA.md row and a DESCRIPTION.md credit (CC BY authors and
  licences, the Sascha Ende CC BY 4.0 music credit, the trademark note and the AI-voice disclosure are present). No
  celebrity images; the people in the photos are passers-by.
- Company images on lines about other companies: see 3a (5:44 must fix; 0:32 and 2:45 should fix).
- should fix · DESCRIPTION.md is still headed "draft for the animatic v1", and the fair-dealing company images and
  logos are credited without timestamps (V2 §3.4 and §7.6 ask for timestamps). Fix: retitle it and add the MEDIA.md
  timestamps to each company-image credit. The chapter timestamps match the final.
- Packaging · question for AK · The first 30 s pay off "Same Gas, Two Moats" (both companies, both logos, "moats" on screen
  at 0:21). `package_check.py` has not been run, and no thumbnail has been picked (`thumb_proposal.png` exists).

## For the builder's one fix round

1. Must fix: 5:44-5:48, the Petronet image with an IGL sticker on an IGL line.
2. Should fix, in order of viewer impact: logo-on-other-company photos (2:29, 4:12); "LNG" on the CNG bus (0:38); the
   rural trench for "crowded city" (4:40); band legibility over prints; safe-area overruns (IGL sticker, call page); gap-board
   labels clipped; Petronet images on non-Petronet lines (0:32, 2:45); lanes and ships boards too small for a phone, and the
   tiny in-board IGL logo; the cars/trucks pictures (1:47); the Delhi map base; the loudnorm record; DESCRIPTION.md
   title and timestamps.
3. Then a short re-check by the reviewer before "ready for AK".

## Fix round

Builder, 26 Nov 2026, one round, from the list above. There are no wording, voice, fact or story changes. Stills of each
changed shot are in `out/productions/mm-gas-two-moats/stills_fix/`, and the new contact sheet is `mm-gas-two-moats-final_sheet.png`.

| # | Finding | Done |
|---|---|---|
| 1 | MUST 5:44 Petronet ship + IGL sticker | CC0 `lng_tanker`; stickers now end at the picture cut |
| 2 | 2:29 Petronet logo on Ras Laffan | logo on its own card on "Petronet's results"; Ras Laffan alone from "Qatar's deliveries" |
| 3 | 4:12 IGL logo on the BPCL forecourt | IGL logo card first; petrol pump from "It's petrol" |
| 4 | 0:38 "LNG" over the CNG bus | centre words end at a cut into a photo |
| 5 | 4:40 rural trench for "crowded city" | crowded Delhi road (CC0) with the pipes drawn under it |
| 6 | 1:47 cars/trucks | IGL's own private-car image; Indian truck (CC BY 2.0); CNG taxi on "taxis" |
| 7 | 4:28 drawn Delhi outline | Natural Earth Delhi NCT boundary (public domain), licence logged in MEDIA.md |
| 8 | 0:32, 2:45 Petronet image on non-Petronet lines | neutral carrier LNG Bonny (public domain) |
| 9 | band legibility over prints | paper backing behind the chapter, source and disclaimer |
| 10 | safe area: IGL stamp 2:16 / 6:12, call page 3:10 | stamps right-aligned inside 1800 px; page at most 1640 px wide |
| 11 | gap labels clipped 2:20 / 3:52 | baseline raised 60 px, re-frame kept level |
| 12 | lanes / ships too small; tiny in-board IGL logo | lanes 1.2x, ships 1.4x, no mid re-frame on them; in-board IGL logo 300 px |
| 13 | 10 s on the soft MNGL logo | about 2 s on the logo, then MNGL's own plant image with its logo |
| 14 | loudnorm mode record | pass 2 is now linear (limiter first); the DIRECTOR_LOG line is corrected |
| 15 | DESCRIPTION.md title and timestamps | retitled final; company images and logos carry their timestamps |

Measured after the fix:
- Loudness: -14.0 LUFS, TP -1.7 dBTP.
- Silences >= 1.2 s: 3:30.4 (2.2 s), 4:25.8 (2.2 s), 5:35.9 (1.5 s), 5:47.0 (2.3 s).
- STT: 98.0% of script words.

Skipped, with reasons:
- Not mechanical; all are questions for AK: the pump "₹/kg", the drawn pump, the call-highlight span, the hook and reveal
  timing, photos between board runs, the music reuse, and the "<who> says" and our-reading wording.
- The 7.6 s cube hold before "over seven" is left as the run-up to the reveal (question for AK).
- The 28 ships stay in 4 rows of 7: the count is the ledger's, so the icons were made bigger instead of fewer rows.

## AK final review (27 Nov 2026)

AK approved the film as final. His words: "Approved, final". He approved after being told the reviewer's open questions: three "our reading" lines said as fact (s06d, s11a, s11c); four filed figures said without "<company> says" (s01c, s06a, s07c, s08a); 86.98 shown with no unit; the hook's question at 0:24; the reveal at 84% of the runtime; the drawn pump; the reused music; and the thumbnail not yet picked. Those questions are closed by his approval; the
thumbnail is still his pick (thumb_proposal.png is one option).
