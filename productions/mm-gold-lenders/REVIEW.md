# REVIEW: mm-gold-lenders final (8:13), 25 Nov 2026

Reviewer (role 7, `agents/contracts/07_reviewer.md`), a fresh Claude Code session that did not build the film. Run over
`ssh mini-ts`. **I could not watch the film or hear it.** I judged from stills (one every 2 s, 247 frames; full-resolution
frames at 18 chosen moments; 0.2 s strips around the three LTV line-art passages, the ch.03 reveal and the c07j–k
rewind), the voiced lines (identical to `script.json`, all 60 beats checked), `GoldTiming2.ts`, the composition source
`src/voxplus/GoldV5.tsx`, and ffmpeg measurements. Feeling and rhythm are left to AK as questions.
Review stills: `out/productions/mm-gold-lenders/review/` (page_*.jpg, full_*.jpg, strip_*.jpg).

Counts: **3 must fix · 29 should fix · 8 questions for AK** (S-1, F-1, N-3, R-5, R-6, R-8, K-1, K-2).

## Must fix

| # | Time | Check | Finding | Suggested fix |
|---|---|---|---|---|
| M1 | 5:26.8–5:29.8 | Evidence | On the IIFL asset-quality crop (`doc:gnpa`), **"0.90%" is sharp from the first frame of the shot**, about 3 s before the voice says "about nine" (and "0.12%" about 1 s before "one rupee"). The two figures are baked sharp into `docs/gnpa.png`, and the highlight that was meant to mark them does not render (S5). This breaks "a number appears only when spoken" (COMMON §11). | Blur both cells in the crop. Unblur each one with its wipe on its own word: "0.12%" on "one rupee", "0.90%" on "about nine". Or cut to the doc on "about nine". |
| M2 | 6:17.7–6:22 | Picture / evidence | c08c "At SBI, gold is a small slice…": the picture is the **Reserve Bank of India's Kolkata plaque** ("RESERVE BANK OF INDIA … APRIL 1, 1935") with an SBI logo stamped on it. That shows the wrong institution: a viewer reads "Reserve Bank" while the voice says SBI. MEDIA.md lists `rbi_plaque` only as "the Reserve Bank's rules". | Replace it with an SBI picture: an SBI branch photo (CC/PD), SBI's own deck page, or the SBI logo on its own. Keep the plaque for the RBI only (c02d). |
| M3 | 3:55.8–4:04.4 | Evidence (our reading) | c06b is labelled "our reading" in `script.json`, but it is voiced and shown as fact. It is also the content of **U3 (UNVERIFIED, not narratable)**: "She can pay part of the loan back, or add more gold… Crossing the limit is not a default", with "PAY PART BACK", "ADD MORE GOLD" and "NOT A DEFAULT" on screen. The fact-checker's note: the RBI Directions do not state the pay-part/add-gold step, and "not a default" is our framing. The line just before (c06a) says each lender's own policy decides. | Re-voice this one line (narration is locked, so AK must OK it) as a reading. For example: "Usually, she could pay part of it back or add more gold, and either would bring the loan back inside the limit. Crossing the limit isn't, by itself, a default." Drop "NOT A DEFAULT" from the screen. Or source it from a lender's published gold-loan terms and add the claim to the ledger. |

## 1. Story

| # | Time | Sev. | Finding | Suggested fix |
|---|---|---|---|---|
| S-1 | 0:30 | Q for AK | Every beat has a BUT/THEREFORE link (script.json), the big reveal (c07j–k rewind) lands at 5:44–5:57 (70%), and the ending returns to Amma's chain (a callback, not admin). But **the film's question arrives at 0:30** (c01f), not by 0:20 as VIDEO_FORMAT_V2 §7.2 asks. The premise (−14.5%) is at 0:08. | AK: keep it, or tighten c01d–c01e so c01f starts by about 0:20. |
| S-2 | 4:34–4:43 | should fix | c07b "Fewer top-ups." is an unsourced specific, stated as fact inside an "our reading" beat. | Cut "Fewer top-ups.", or say "likely fewer top-ups". |
| S-3 | 7:40–7:42 | should fix | c10b names "cheap money to lend" as part of the moat. The film never discusses funding cost, and the related claim U5 (banks' cheaper funding) is UNVERIFIED. On screen, "CHEAP MONEY" sits on a Manappuram advert, which reads as a claim about Manappuram. | Keep the words (they are a generic moat test), but show them on a neutral picture, not a lender's advert. |

## 2. First-time viewer ("I was confused here")

| # | Time | Sev. | Confusion | Suggested fix |
|---|---|---|---|---|
| V-1 | 1:02 | should fix | "Small personal-use loans can go higher, bigger ones lower." Higher than what? No cap is given (the numbers were cut). | Show the three caps on the board as a picture with no figures, or say "the cap is higher for small loans". |
| V-2 | 2:37–2:41 | should fix | "Amma looks at her own slip." No slip or pawn ticket has been shown, and the picture is a different woman at a door. | Show a pawn slip (a ticket in Amma's hand), or cut "looks at her own slip". |
| V-3 | 3:15–3:25 | should fix | After c05b ends "CUSHION GONE", c05d's board (3:24.6) starts again from blank with a cushion back (value 0.8 against loan 0.7). That reads as a contradiction. | Keep one continuous board from c05b to c05d (no redraw), or say on screen that c05d is a new example. |
| V-4 | 5:59–6:08 | should fix | c08a "Since the April deadline": which April, and which deadline? It is not set up anywhere. | Add "April 2026", or the rule's name at c02c. |
| V-5 | 7:04 | should fix | c09e "The World Gold Council calls it…": the WGC is never introduced. Its logo appears at 6:49. | Fine if the logo lands on the first mention (6:47). A one-word subtitle on the logo ("gold-industry body") would help. |
| V-6 | 0:02–0:10, 8:03–8:13 | should fix | "Amma's gold chain" is a **diamond-studded heart pendant** on black velvet, which looks like a Western jewellery advert. VIDEO_FORMAT_V2 §3.1 asks for a real gold chain that a viewer names in one second, and "same purity" sits oddly on diamonds. | Use `chain_box` (W.carter, a plain gold chain, CC BY 4.0), which is already in the film, as Amma's chain at both bookends. |
| V-7 | 0:00, 2:39, 3:13, 6:01, 6:35 | should fix | Amma is played by **three different women**: the portrait (`amma`), an elderly woman at a door (`amma3`, "amma_door") and a woman from behind (`amma2`). A first-time viewer may think these are three people. | Use only the portrait (and her round cut-out) for Amma. Use the others only where the voice talks about borrowers in general. |

## 3. Picture

| # | Time | Sev. | Finding | Suggested fix |
|---|---|---|---|---|
| P-1 | whole film | should fix | **Safe area:** the top band is at `top: 46` and the disclaimer at `bottom: 46`, but the 5% safe area is 54 px. Both sit about 8 px outside it (seen on full frames). | Set both to 56 px. |
| P-2 | 1:31, 4:45–4:51, 6:17–6:21 (and others) | should fix | **Prints cover the top band:** the tape and photo edges sit over the chapter label, and at 6:18 "08 · What about banks?" is hidden under the plaque print. Dark text on photos is unreadable. | Keep prints below y ≈ 90, or draw the band on a paper strip above the pictures. |
| P-3 | 1:32, 1:49, 1:52, 1:54, 2:22, 5:08–5:20, 5:27, 6:14 | should fix | **The yellow highlighter never renders on any document.** In `GoldV5.tsx` `Doc`, the width and height are computed as `r[2]-r[0]` and `r[3]-r[1]`, but `GoldDocs.ts` rects are `[x, y, w, h]`. That makes them negative, so nothing shows. (The yellow box on SBI's "Personal Gold" is the slide's own colour.) VIDEO_FORMAT_V2 §3.5 is not met, and M1 follows from it. | Use `r[2]` and `r[3]` as the width and height. Re-check every doc shot. |
| P-4 | 2:43, 3:15.6, 3:24.6, 3:57, 4:18, 4:27 | should fix | **Near-empty frames:** each time the LTV board or the stairs come back, they redraw from a blank dark board. At 2:43, "NOT WRONGDOING" sits on an empty board for about 1 s. At 3:24.6, the board blanks and redraws between two adjacent beats. | Draw the board once per run of beats, and only animate the changes. |
| P-5 | 4:27–4:43, 4:53–5:09 | should fix | **Held diagram:** the stairs stay on screen for about 16 s twice, against "a new picture every 3–6 s". (Flatness list: "a finished chart held… with nothing moving".) | Cut in a photo for c07d (branches, staff) and c07e (an auction), and return to the stairs only for the number change. |
| P-6 | 2:05, 6:51, 7:09, 7:17–7:21 | should fix | **Not gold:** `jshop_stall` is "Costume jewellery shop at Shilparamam" (its Commons title), shown on "more gold" (c04a) and on "a jeweller can sell more gold" (c09f). `shop` (Jaipur) and `street` (Janpath) also show costume or silver jewellery, under "fewer grams" and "29% less gold". | Swap them for gold-jewellery shop photos (CC/PD), or for Titan or Kalyan store images used under fair dealing. |
| P-7 | 6:55–6:58 | should fix | "INCOME GREW" (Titan's line) is held over Kalyan's Candere advert after the cut. | End the word at the "Kalyan" cut, or hold the Titan picture until "revenue grew". |
| P-8 | 4:17–4:20 | should fix | The auction lines ("RESERVE PRICE", "any extra… goes back to the borrower") play over Kalyan/Candere's "Heer Diamond Mangalsutra … SHOP ONLINE" advert. A shopping advert sits on an auction beat, with Kalyan not named. | Use a neutral picture (gold on a scale, or a gavel photo). |

## 4. Flatness list (DIRECTOR.md §8)

| Item | Found? |
|---|---|
| Every sentence gets its own new picture | Partly: 112 cuts in 8:13 (about 4.4 s each), many one per sentence. Ch.03 (the table) is grouped well. **Q for AK** (F-1): is ch.04–05 restless at full speed? |
| Reveal in the first minute | No. |
| Three charts in a row | Nearly: 5:24–5:44 runs beads, IIFL logo, GNPA table, beads, stairs (should fix, F-2: put a photo between). |
| One speed, one loudness, one bed | Partly: LRA is 4.0 LU, and four music files serve ten chapters (see N-3). |
| Finished chart held with nothing moving | Yes: the stairs (P-5). |
| Transitions through an empty frame | Yes: the board redraws (P-4). |
| Admin ending | No. It ends on Amma's chain. |

## 5. Sound

| # | Time | Sev. | Finding | Suggested fix |
|---|---|---|---|---|
| N-1 | whole film | pass | −14.3 LUFS integrated, true peak −1.3 dBFS, LRA 4.0 LU (ebur128 on the final). | none |
| N-2 | 2:01–2:03, 5:57–5:58 | should fix | **Silences are thin.** At silencedetect −35 dB / 0.7 s there is only one gap (3:04.9–3:05.7, a pause inside c05a). At −30 dB there are seven, each 0.7–1.25 s. The treatment's **silence 2** after "can take back" lasts about 0.5 s (−50 dB at 5:57.0), and then the music is back at about −20 dB RMS by 5:57.5, against the planned 1.2 s. Silence 1 (after c03e) is about 0.7 s. The `QUIET` tail is only 12 frames. Also, `postfinal.sh` runs single-pass `loudnorm`, which is dynamic and lifts quiet passages. | Mute the music for ≥1.2 s after c07k and after c03e. Normalise with two-pass (linear) loudnorm or a plain gain. Re-measure. |
| N-3 | chapter heads | Q for AK | "A new cue for each chapter" (VIDEO_FORMAT_V2 §6.1): ten chapters share four files at different offsets. music_06 is used in ch.01, 03 and 08; music_05 in ch.02, 06 and 10. | AK to judge at full speed. |
| N-4 | (doc) | should fix | The TREATMENT licence list names only music_06 and music_07. `music_01_bed` (it is COTTAGECORE.wav by lindseysewell, CC0, cut by `scripts/premium/a01v3_audio_prep.sh`) and music_05 (Sascha Ende, CC BY 4.0) are missing. MEDIA.md calls music_01 only "CC0, Freesound; see LICENSES.md". | Add both rows, with source and licence, to TREATMENT §8 and MEDIA.md. |

## 6. Evidence

All on-screen figures were checked against the ledger: −14.5% [F1], 30 SEP, +43% [C1], 209 t / 204 t [C2], ≈1½× [C1+C2],
70% / −30% [A1], 1 IN 1,000 / 9 IN 1,000 [C9], 3 IN 100 [C11] and −29% BY WEIGHT [W2]. Each one appears on its spoken word. The
exceptions are M1 and E-2. No UNVERIFIED, CONTRADICTED or DISPUTED figure is visible on any document close-up: the
Muthoot table and the deck are blurred apart from the spoken cells (0.06% and 74% are not legible), and the SBI auto row is blurred. IBJA and Titan are not shown as documents.

| # | Time | Sev. | Finding | Suggested fix |
|---|---|---|---|---|
| E-1 | 0:29, 2:57, 6:17 | should fix | "×2" on screen for "nearly doubled". The ledger says +92.5% / +90% / +89.31%, so "×2" states more than was said. | "NEARLY ×2". Likewise "≈1 IN 1,000" for 0.12%. |
| E-2 | 5:21.6–5:24 | should fix | c07g "But they're still tiny": the bead chart shows **1 red in 1,000** under "Source: Muthoot Finance". That is the 0.10% figure, which the director cut from the voice, so it is an unspoken number shown as a picture. (C5's 0.10% is also of all gross AUM, not of gold loans.) | Use a picture with no quantity (a tiny mark, or "STILL TINY" alone), or voice "about one rupee in a thousand of its loans". |
| E-3 | 2:15–2:22, 6:17–6:29 | should fix | The voice says "By our calculation" (C1+C2, C11), but the top-right band says "Source: Muthoot Finance, Q2 FY27" and "SBI, Q2 FY27". That credits our arithmetic to the company. | Change the band to "Our calculation from Muthoot Finance, Q2 FY27" (and the same for SBI). |
| E-4 | 0:20–0:29 | should fix | c01e "Some lenders say their gold-loan books nearly doubled" rests on C6, C9 and C10 (Manappuram, IIFL, SBI self-claims) without naming them. A Manappuram advert is on screen, with "Source: Lenders' Q2 FY27 filings". | Name them ("Manappuram, IIFL and SBI say…") or show the three logos on the line. |
| E-5 | 5:24–5:38 | should fix | c07h IIFL's NPA figures have no "IIFL says". The band reads "Source: IIFL Finance", which is borderline under COMMON §2. | Band "IIFL's figures", or voice "IIFL says". |
| E-6 | 5:13–5:20 | should fix | The IIFL quote on screen is 17 words; the C9 note says keep it under 15 on screen. | Crop the line to "As gold loan growth moderates, we expect home loans… to gain momentum". |
| E-7 | (labels) | pass | The other "our reading" beats (c04b, c04k, c05a, c06d, c07a–e, c07i–k, c08d, c09f–h, c10a–e) read as framing or arithmetic, not fact. The exceptions are M3, S-2 and S-3. "Company says" is present wherever self_claim applies, except E-4 and E-5. | none |

## 7. Format v2 and rights

| # | Time | Sev. | Finding | Suggested fix |
|---|---|---|---|---|
| R-1 | whole film | pass | The chapter is top-left, the source top-right on fact lines, and "Educational research, not investment advice" small at the bottom throughout. No internal labels: the grep of GoldV5.tsx and GoldMedia5.ts is clean, and none are seen on stills. At most one spoken word or number is in the centre at a time. The LTV line art draws a chain and a scale; AK asked for line art in his v4 notes. | none (safe-area fix in P-1) |
| R-2 | 2:22–2:37 | should fix | **Logo on naming:** at c04d ("Muthoot's own presentation") and c04e ("Muthoot's own safety cushion"), Muthoot is named but no logo is stamped. The deck's own logo is blurred. | Add `lg_muthoot` stamps to `L` for c04d and c04e. |
| R-3 | 0:21, 0:25, 0:33–0:39, 0:47, 2:09, 3:11, 3:37, 4:17, 5:45, 6:39, 7:33, 7:41, 7:43 | should fix | **Company adverts used as wallpaper.** Manappuram's "Gold Rate for Gold Loans", "How to check Gold Purity?" and "Can You Buy Gold on EMI…", Candere's "SHOP ONLINE" and IIFL's "HOW TO AVAIL A GOLD LOAN?" appear on lines that do not discuss those companies. Their copy is unspoken text on screen. VIDEO_FORMAT_V2 §3.4 says "never wallpaper", and the s.52(1)(a) basis in MEDIA.md ("a print under discussion") holds only where the voice comments on the item. | Keep each company image only on lines that name or discuss that company (c04h, c07f, c09d). Elsewhere use CC/PD photos, or crop the advert copy out. |
| R-4 | 5:49–5:51, 7:47–7:52 | should fix | The Muthoot, Manappuram and IIFL logos sit under "LOOKED BRILLIANT" and "NOW WE'LL FIND OUT" while the voice names no company ("every gold lender", "who had those things"). On screen that singles out three named companies for an insinuation the voice does not make. | Use a neutral picture (a row of unbranded gold-loan signs or counters) or drop the logos there. |
| R-5 | 1:31, 5:21, 7:57; 6:39; 6:55; 0:37, 6:52; 0:33, 2:55, 5:11; 0:25, 7:41 | Q for AK | **Celebrities:** the builder removed Amitabh Bachchan and Akshay Kumar. I cannot tell whether anyone in `mu_crowd` (Muthoot campaign crowd), `ti_bridal`, `ti_imprint` (five models), `ti_durga`, the IIFL presenter in `iifl_ad`, or the `mana_ad` family is a known actor or influencer. Tanishq and Muthoot campaigns often use them. | AK to confirm none is a celebrity, or swap them for celebrity-free images. |
| R-6 | 0:00, 0:19, 3:47, 4:17, 8:01; thumbnail | Q for AK | **Amma is a real, identifiable stranger** (Flickr, CC BY 2.0, no model release). She is cast as a borrower who pledged her chain and got an over-limit letter, and the thumbnail proposal uses her face. CC BY covers copyright, not how a real person is portrayed. | AK: accept, or use a back-view or hands-only "Amma" and keep her face off the thumbnail. |
| R-7 | (MEDIA.md) | pass | Every picture on screen has a MEDIA.md final row and a DESCRIPTION.md credit (company images and logos included). CC BY credits are present, and the CC BY 4.0 music credit is present. I re-checked ten Commons licences against the Commons API (heart, chains4, chain_box, hands_bangles, bride_nose, woman_saree, rbi_hq, jshop_stall, diwali_sale, wedding): all match MEDIA.md, and none is BY-SA. The rest were not re-checked (the API rate-limited me). | MEDIA.md: add the 6:17 SBI use to `rbi_plaque`'s purpose, or drop that use (M2). |
| R-8 | 5:53–5:55 | Q for AK | The signature "rewind" is seven photos at about 0.3 s each, then the gold bars held for about 5 s with "IT CAN TAKE IT BACK". TREATMENT planned a continuous replay then reverse. One frame of it flashes Manappuram's advert copy. | AK to judge at full speed whether it reads as a rewind. |

## 7b. Packaging

| # | Sev. | Finding |
|---|---|---|
| K-1 | Q for AK | Working title "When Gold Falls, Who Gets Hurt?" is paid off by 0:30: the fall at 0:08 and the three questions at 0:30. `thumb_proposal.png` is the opening frame (Amma and bangles) with no text, while the M&M thumbnail rule in TREATMENT §9 is one number in ≤4 words. Options for AK per `Common/Packaging/PACKAGING_CHECKLIST.md`; see also R-6. |
| K-2 | Q for AK | Pace: 161 wpm over the runtime, and the long lines (c06c, c08c, c07h about 41 words) were flagged by the director. AK to judge delivery at full speed. |

## Not judged
Feeling, rhythm, voice delivery, music fit and whether the rewind "lands": I could not watch or listen. Those are AK's (S-1, N-3, R-8, K-1, K-2, F-1).

## Fix round (25 Nov 2026, builder)

**Must fix**
- **M1 fixed.** The 0.90% and 0.12% cells in `docs/gnpa.png` are blurred (`gnpa_blur.png`, made by `animatic/gblur.py`). Each cell wipes in sharp only on its spoken words: 0.12% on "one rupee", 0.90% on "about nine" (c07h).
- **M2 fixed.** At "At SBI…" (c08c) the RBI Kolkata plaque is replaced by `sbi_hq` (SBI HQ Mumbai, Digamber, CC0) with the SBI logo stamp. It is logged in MEDIA.md (Fix round) and DESCRIPTION.md. rbi_plaque remains only on the RBI line c02d.
- **M3 kept.** AK 25 Nov: keep c06b as voiced, despite U3 being UNVERIFIED (ruled after the reviewer flagged it). The line and its picture are unchanged.

**Fixed (other)**
- **Highlighter:** Doc rects are now read as [x, y, w, h]. Nothing is drawn before the highlight starts. Highlights render on every document, including the reveal cells (checked on stills).
- **Safe area:** the top band (top 64 px) and the disclaimer (bottom 64 px) sit at least 8 px inside the 5% safe area (54 px).
- **Silences:** music is muted for 1.6 s after c03e and 1.8 s after c07k. Measured on the final with silencedetect at −45 dB: 1.57 s at 2:01 and 1.83 s at 5:57. Both are ≥1.2 s, and they are the only silences of 1 s or more.
- **Loudness:** `postfinal.sh` now runs a two-pass loudnorm (measure, then apply the measured values with linear=true). Result: −14.0 LUFS integrated, true peak −1.5 dBTP. Note: the +3.9 dB gain would have pushed the peaks over −1.5, so ffmpeg's second pass applies its own limiting. The source LRA is only 4.6 LU, and both silences survive.
- **Adverts as wallpaper (P-3 and related):** a company's own image appears only on lines about that company. Neutral context photos are used elsewhere (bank hall, jewellery counter, bangle display, Amma at the door). The bookend chain is now a real chain photo (`pohar`), not a company advert.
- **"×2":** now reads "NEARLY ×2". INCOME GREW ends on "Kalyan".
- **Mechanical should-fixes done:** P-1, P-2, P-4/V-3, P-5, P-6, P-7, P-8, R-2, R-3, R-4, S-3, E-1, E-2, E-3, E-4 (the "Some lenders say" logos), E-5, F-2, N-2, N-4 (music_01 = COTTAGECORE by lindseysewell, CC0; music_05 = Sascha Ende, CC BY 4.0; now in TREATMENT §8, MEDIA.md and DESCRIPTION.md), V-6, V-7, R-7.
- **Sources:**
  - "our calculation" labels on c04c (Muthoot) and c08c (SBI); "IIFL's figures, Q2 FY27" on c07h;
  - "Muthoot's own presentation" and "Muthoot's own safety" stamps on c04d and c04e;
  - the ≈1 IN 1,000, ≈9 IN 1,000 and ≈3 IN 100 words.
- **No-repeat check:** `rep.py` reports 0 photo repeats within 90 s.

**Skipped, and why**
- **S-2, V-1, V-4, V-5:** they need new wording or new information. The narration is locked, so there is no re-voicing.
- **V-2:** there is no rights-clean pawn-slip photo. The Amma portrait is used instead.
- **E-6:** it needs a new crop from IIFL's own quote. This is left for the next pass.
- **Questions for AK, not changed:** S-1, N-3, R-5, R-6, R-8, K-1, K-2, F-1.

**Outputs**
- `out/productions/mm-gold-lenders/mm-gold-lenders-final.mp4`: 8:13, h264 High, 1920×1080, 24 fps, yuv420p, 569 MB.
- `mm-gold-lenders-final_small.mp4`: 22.5 MB.
- `final_sheet.png`.
- 113 cut stills; the banned-word grep is clean; the voice check matches 96.6% (only number-as-digit gaps).
- Nothing committed or published.

## AK final review

- 25 Nov 2026: AK approved the fix-round final. His words: "Approved, final".
