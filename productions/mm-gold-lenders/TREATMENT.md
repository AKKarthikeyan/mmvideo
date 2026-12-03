# mm-gold-lenders: TREATMENT (v1, 24 Nov 2026)

**Director (role 5), treatment only.** Built on SCRIPT.md Draft 2 (F10 Paradox, 65 beats, 1,763 words, 55 spoken numbers,
~11:37). Facts and claim IDs are the script's and do not change. This treatment assumes the **number cuts** in
`DIRECTOR_LOG.md` (55 → 12 spoken numbers) and the lecture flags there; the script writer applies them. Times below are
estimates for the cut script (~1,450 words, about **9:10**); the scratch voice resets them. No style frames, animatic,
voice or render yet (session over SSH: nothing watched or heard; see dry-run notes in STATUS).

**Answering AK's standing note** ("an Economics Theory class full of numbers; people want a story full of visuals"):
1. **A person carries it: Amma** and her gold chain (the script's "your mother"), an illustrated paper cut-out labelled
   ILLUSTRATION, in the character style AK picks for the gas film's Amma. She opens, returns at ~3 min, ~4:40 and ~6:40,
   and closes the film.
2. **12 spoken numbers, each an object** (list in part 6 header and `DIRECTOR_LOG.md`). Every other figure leaves the
   film (COMMON: on screen only when spoken), including from document crops.
3. **A SEE line on every beat**: VIDEO (real footage), PHOTO (real photo, collage style), DOC (real filing page,
   highlighted), MOTION (drawn in code). The sources hold no photo or footage (dossier, Visual material); every PHOTO/VIDEO
   below is a **candidate to find** (public domain, CC0 or CC BY only, never CC BY-SA) and needs **AK's OK before style
   frames** (COMMON §11). Without them the film still stands on DOC + MOTION.

**Kit: Vox Motion+** (`src/voxplus/`, Remotion, 1920×1080): DocPage + Highlight for filings, Collage (PhotoPrint,
StickerLabel, TornBlock) for photos and Amma, BigType/PriceTag for the 12 numbers, ChartBuild only where a bar is the
object, Transitions `matchZoom`/`paperOver`/`whip`, Sound `MusicBed` + `SfxTrack`. HyperFrames not used (one kit).
**Look: "the pawn counter on the reporter's desk."** Vox+ paper desk under one warm lamp; every object is a paper
cut-out or a real page on that desk. Gold is drawn as **muted brass/ochre with a single specular glint**, never
fluorescent; **highlighter yellow** is the accent (proposal still open for AK, COMMON §12) and only ever marks a spoken
number or line, so the viewer never confuses "gold" with "highlight". Red is reserved for risk (gauge red zone, bad
beads, staircase step 3). Type: DM Serif Display for the 12 numbers, Inter for labels, Plex Mono for source chips,
Permanent Marker for Amma's handwriting on her loan slip. Grain + slow lamp drift always on. Top band, clear of the
bottom 12%: "Educational research, not investment advice · not SEBI-registered". 5% safe area on every camera move;
every caption still ≥ 1.5 s after it lands, +1 s per 15 characters.

---

## 0. Vox devices (added 24 Nov 2026, v3; AK: "proper Vox format is missing")

Kit change approved by AK: the vendored **SousekiL/vox-style-video** (MIT, commit 302bc8d) in
`src/voxplus/vendor/vox-style-video/`, grammar from its `style/collage-motion/13-vox-editorial.md` and `14-vox-collage.md`.
Our rules win where they clash: crops, numbers only when spoken, "<company> says" labels. The Moat 60 `VOX_STUDY.md` and
`FORMATS_SURVEY.md` were not found on the Air or the Mini; the vendor's own study (120 Vox thumbnails) stands in.
One line each, as used in the v3 animatic:
- **Torn-paper collage of real photos:** every object is a printed cut-out of a real photo (Vision `cutout.swift`), coarse halftone, grain, torn white sticker border, paper shadow, ±1° boil; prints keep their tone in a cream border.
- **Bold flat colour field per chapter:** blue, rose, wine, purple, red with paper fibre and a halftone dot gradient from one corner; a big disc behind Amma.
- **Amma the Vox way:** a halftone cut-out of a real photo of a woman seen from behind (face not visible), never clip-art; neutral scenes only.
- **Real documents with highlighter:** filing pages with one yellow (#FFF200, multiply) stroke on the spoken words, other figures blurred; the source line on screen.
- **Source line on every board:** "SOURCE · …" on a paper tag at the top (bottom 12% stays clear); illustrations say ILLUSTRATION.
- **Maps:** India (Natural Earth, India view, PD) drawn with d3-geo; dots marked as illustration, not data.
- **Printed charts:** gauges, bars, jars and stairs printed on a cream sheet laid on the colour field (one attention colour, red for risk only).
- **Kinetic editorial type:** headline strips (yellow box, black heavy sans, tilted) that slap in on a 12-drawings-a-second clock.
- **Layered depth, a camera that never stops:** each shot's own moves plus a slow 3% push and drift on every shot; colour field drifts separately.
- **B-roll under the voice:** archive prints and a gold-casting clip (CC BY) inside the collage; no news photos, no logos as art.
- **24 fps, hard cuts between arguments,** film grain and vignette over the frame.
- **Sound design:** restrained, as in part 8 (two silences, one peak, CC0 effects on actions).

## 1. Logline

Amma's gold chain hasn't changed, but since 19 October its price has fallen about 14.5%; the lenders who boomed by
lending more on every gram of dearer gold, not on more gold, now face the same sum run backwards, while jewellers may
quietly gain.

## 2. Benchmark (not our own; read about, not watched: session over SSH)

| Benchmark | What we take | What we don't |
|---|---|---|
| **Vox (Joss Fong's black-hole video and the team's practice, `docs/DIRECTION_RESEARCH.md` §1)** | Hold the payoff back until the viewer knows why it matters; one concrete object per idea; music starting and stopping as attention cues | Their look, music and footage |
| **Johnny Harris explainers (§1)** | The "I went through the documents" voice and the desk-with-papers grammar; one paper object that keeps coming back | His on-camera presence (we have none) and his cut pace |
| **NYT Visual Investigations (§1)** | The document and the method are the picture: a "how we know" crop on each big claim | Their footage forensics |

Our own sister answer (gas Draft 4: person, ~9 numbers as objects, SEE lines) is the in-house pattern, not the benchmark.

## 3. Three ways to tell it

1. **Follow the chain (chosen).** Amma's chain is pledged in October; we follow the loan slip from her counter into the
   lender's books (the +43% / less-gold paradox), learn the three-way sum, run it backwards onto her slip, then pull out
   to lenders, banks, jewellers, and end on her chain. The film's every number touches her chain or her slip.
2. **The ledger mystery (Draft 2 as written).** Open on "one table stopped me", solve the +43%/−2% puzzle, then
   consequences. Strong puzzle, but it is the "economics class" AK rejected: the viewer meets tables before people.
   **Kept inside 1**: the table is still the 2:00 turn, but it arrives on Amma's slip.
3. **Countdown to the auction.** Clock the days from a price fall to an auction. Most tension, **lost**: it would
   dramatise default, which the facts don't support (crossing the limit is not a default; losses are tiny so far, C5/C9),
   and it implies a forecast (O5).

## 4. Visual anchors (one per act; each comes back)

| Act (ch.) | Anchor | Real source (DOC) and crop | Comes back |
|---|---|---|---|
| **A. The chain** (01–02) | Amma's chain on the appraiser's scale with **two tags**: a brass value tag and her paper loan slip | IBJA rate card **rebuilt** (never the IBJA PDF; AK's OK needed for a close-up): `19 OCT ₹1,46,406 → 23 NOV ₹1,25,123 per 10 g · Source: IBJA` shown only as the support for the spoken 14.5% | ch.05 (her slip on the gauge), ch.06 (the letter), ch.10 (close) |
| | The cushion bar (LOAN vs CUSHION, no figures) | RBI Directions para 19/20 as a rebuilt quote card (regulator text, cleared) | ch.04 (bar thins), ch.05 (bar vanishes) |
| **B. The paradox** (03–04) | **The locker shelf vs the loan stack**: a stack of notes rising beside a shelf of gold trays that loses one tray | Muthoot press release **PDF p.9** (printed p.8) Business Highlights [S01]: show only the two rows gold-loan outstanding and gold jewellery pledged; **crop** branches, per-branch, accounts, ticket, employees, and **never 0.06% or 74%**. The two rows are not adjacent: two crops, joined by one highlighter stroke, labelled "rows from one table". Rupee crore cells defocused (unspoken) | ch.07 signature shot rewinds it |
| | **One gram bead** with a loan slip that grows | Muthoot deck **PDF p.30** (slide 29) [S02]: highlight the row label "gold price per gram" only, figures defocused; crop the borrower-equity line and intermediate quarters | ch.05 slip stays fixed as the bead's tag falls |
| **C. Run it backwards** (05–06) | **The LTV gauge** (green / amber / red) with Amma's slip as the needle | RBI paras 6(v), 17, 20, 40, 43 as rebuilt quote cards (no numbers shown that aren't spoken: no 90%, no 7 days) | ch.07 stage 3 |
| **D. The stages** (07, PEAK) | **The staircase into shadow** (1 GROWTH SLOWS / 2 PROFITS SQUEEZED / 3 LOSSES) | IIFL intimation **PDF p.2**: the Jain sentence, whole, highlighted; crop all figures on the page. IIFL **PDF p.16** GNPA table: gold row only, highlight 0.12% and 0.90% spoken as "one in a thousand → nine"; crop 0.61% and every other row. RBI press release sentence (banks slowing / NBFCs faster) rebuilt | Jar of 1,000 beads sits on step 3 |
| **E. Banks and jewellers** (08–09) | **The 100-coin grid** (3 gold coins) and **the weighing scale** (grams vs rupees see-saw) | SBI deck **PDF p.11** [S06]: personal gold loans row label only, figures defocused; **crop the auto row and every other segment and 7.53%**. WGC: **rebuilt** "−29% by weight · Source: World Gold Council" card (close-up of the WGC page needs AK's OK). Titan/Kalyan pages: logo-free text crops of "income"/"revenue" row labels only, figures defocused (scan: rebuild, never the OCR'd scan) | ch.10 |
| **F. Close** (10) | Amma's chain on the scale again; the moat drawn round the branch | — | callback to 0:00 |

## 5. The reveal and the signature shot

- **Reveal: c07j–c07k, about 6:25–6:40 of ~9:10 (≈ 70%).** What's held back: that the same sum that made every lender
  look brilliant can run in reverse on the lenders' books, not just Amma's slip. Ch.05 shows it on one loan; ch.07 lands
  it on the industry. If the animatic shows the peak late, trim c07d–c07e (stage 2/3 lines) to pull it to ~67%.
- **Signature shot (the only one): "The rewind."** On c07j ("When gold was rising, every gold lender looked
  brilliant") the ch.03–04 boom replays as one continuous shot: the gold-price tag climbs, trays glow, the loan stack
  rises, the gram bead's slip swells. On "What the gold price gave," music peaks; on "can take back" the shot **runs
  backwards** with a tape-rewind stutter: the price tag falls, the glow drains, the trays dim, but **the loan stack and
  the slip stay exactly the same height**. Music cuts to silence; the final line holds full-frame 1.2 s+; match-cut to
  Amma's slip on the counter (ch.08 opens from there). No other shot in the film reverses time.

## 6. Beat sheet (est. times on the cut script; SEE = VIDEO / PHOTO / DOC / MOTION)

**The 12 spoken numbers and their objects:** N1 14.5% → value tag on Amma's chain · N2 "nearly doubled" → three lender
cards each stacking a second identical bundle (×2) · N3 43% → the loan stack · N4–N5 209 t → 204 t → the locker shelf
loses a tray · N6 "almost half as much again" per gram → the gram bead's slip (our calculation) · N7–N8 70% loan, gold
−30% → the gauge hits the end stop · N9–N10 "one in a thousand → nine" → a jar of 1,000 beads, bad beads turn red ·
N11 "three in every hundred" → 100-coin grid · N12 29% less gold by weight → the scale tips.

Emotion (T8) shorthand: cur = curiosity, unease, surprise, relief, tension, insight, warmth.

| Beat | ~t | Said (short) | SEE | Emotion | Link |
|---|---|---|---|---|---|
| **01 Cold open** | 0:00 | | | | |
| c01a | 0:00 | Amma pledged her chain in October | PHOTO (to find): close-up of a gold chain in a palm, collage print; MOTION: Amma cut-out slides it across the counter | warmth | THEREFORE |
| c01b | 0:04 | Same weight, purity, box | MOTION: scale reads, stamp "SAME" ×3 (no figures) | calm | BUT |
| c01c | 0:09 | Gold fell ~14.5% since 19 Oct [N1] | MOTION: brass value tag drops a notch, BigNumber `−14.5%`; DOC (rebuilt): IBJA card, source chip | unease | BUT |
| c01d | 0:18 | Loan hasn't changed | MOTION: her loan slip does not move; hold 1.2 s | unease | THEREFORE |
| c01e | 0:21 | Every counter in India; books nearly doubled [N2] | VIDEO (to find, CC0/PD): street of jewellery/gold-loan shopfronts, no logos; MOTION: counters recede, three cards stack ×2 | surprise | THEREFORE |
| c01f | 0:31 | What happens to lenders, banks, jewellers? | MOTION: three doors: lender, bank, jeweller (labelled) | curiosity | THEREFORE |
| c01g | 0:41 | One table stopped me | DOC: Muthoot p.9 slides in, fully defocused, one highlighter stroke starts (teaser, no figure legible) | curiosity | THEREFORE |
| **02 How it works** | 0:48 | | | | |
| c02a | 0:48 | Tested, weighed, lent part of the value | PHOTO (to find): appraiser's touchstone/scale; MOTION: Amma's chain on the scale | cur | THEREFORE |
| c02b | 0:58 | Loan-to-value; the gap is the cushion (no numbers) | MOTION: cushion bar, LOAN in navy, CUSHION glowing | insight | THEREFORE |
| c02c | 1:08 | RBI caps it; small loans higher, big lower (no numbers) | DOC: RBI para 19 rebuilt quote card, caps shown as three steps of a ladder **without figures** | calm | BUT |
| c02d | 1:18 | Must stay inside the limit for the loan's whole life. Remember that | MOTION: calendar strip, bar under the line every day; "REMEMBER" sticker | tension | THEREFORE |
| **03 The number** | 1:30 | | | | |
| c03a | 1:30 | Muthoot, largest by its own description; 30 Sep, before the fall | DOC: Muthoot press release cover crop, `Muthoot says · standalone · 30 Sep` chip | cur | THEREFORE |
| c03b | 1:40 | Book grew 43% [N3] | MOTION: loan stack of notes rises, BigNumber `+43%`; DOC row 1 highlighted (crore cells defocused) | surprise | THEREFORE |
| c03c | 1:46 | Guess: how much more gold? | MOTION: empty locker shelf, question mark; **1.5 s hold** | curiosity | BUT |
| c03d | 1:57 | 209 t a year ago, 204 t now [N4–N5] | MOTION: shelf of trays, one tray slides out; DOC row 2 highlighted | surprise | BUT |
| c03e | 2:06 | Loans up. Gold down. How? | MOTION: stack and shelf side by side; **silence 1 s** (planned silence 1) | puzzle | THEREFORE |
| **04 The sum** | 2:15 | | | | |
| c04a | 2:15 | Book grows only three ways | MOTION: three jars GOLD · PRICE · LENT PER GRAM | insight | THEREFORE |
| c04b | 2:28 | At Muthoot the first went backwards | MOTION: GOLD jar dips | insight | THEREFORE |
| c04c | 2:33 | Each gram carried almost half as much again (our calculation) [N6] | MOTION: one gram bead, Amma-style slip on it swells; tag `our calculation` | surprise | THEREFORE |
| c04d | 2:45 | Part is price (no figures) | DOC: Muthoot deck p.30, row label highlighted, figures defocused; MOTION: price tag on the bead climbs | insight | BUT |
| c04e | 2:55 | Rest is lending more; cushion thinner (no figures) | MOTION: ch.02 cushion bar thins, label `Muthoot's "margin of safety"` | unease | BUT |
| c04f | 3:05 | Not wrongdoing; well inside RBI limits | MOTION: bar still under the RBI line; **re-engagement ~3:00**: Amma looks at her slip | relief | THEREFORE |
| c04g | 3:12 | Also more active customers | MOTION: a few new cut-out customers join the queue | cur | BUT |
| c04h–j | 3:17 | Manappuram and IIFL say books nearly doubled too [N2 again] | MOTION: card face-off, fast (quick-cut run 1); `<company> says` chips, group/standalone never on one card | momentum | THEREFORE |
| c04k | 3:30 | (shortened) the boom was price and lending, not more gold | MOTION: three jars settle: GOLD flat, other two full | insight | BUT |
| **05 Backwards** | 3:35 | | | | |
| c05a | 3:35 | The sum runs both ways; loans don't shrink | MOTION: price tag falls on the bead; slip stays (same move, reversed small: foreshadows signature without spending it) | unease | THEREFORE |
| c05b–c | 3:50 | Loan at 70%; gold −30%: cushion gone [N7–N8] | MOTION: LTV gauge, Amma's slip as needle, 70 → end stop; `our arithmetic` | tension | BUT |
| c05d | 4:10 | Bullet loans: interest counts too | MOTION: interest coins drop on the loan side | tension | THEREFORE |
| c05e–f | 4:20 | Lender uses the lower of yesterday's or the recent average; lower wins | DOC: RBI para 17 rebuilt; two price cards, lower lights | insight | THEREFORE |
| **06 The borrower** | 4:30 | | | | |
| c06a | 4:30 | Over the limit: each lender's policy decides | MOTION: **Amma receives a letter** (re-engagement / hook ~4:40); policy binder opens | tension | THEREFORE |
| c06b | 4:42 | Pay part or add gold; not a default | MOTION: two cards pull the needle back | relief | BUT |
| c06c | 4:52 | (condensed) can auction; notice, fair reserve price, surplus back (no numbers) | MOTION: envelope, gavel, return arrow; DOC: RBI paras 40/43 rebuilt, no figures | unease | BUT |
| c06d | 5:05 | Guard rails; but if gold keeps falling, harder | MOTION: gauge needle twitches; music drops out | tension | THEREFORE |
| **07 Stages (PEAK)** | 5:10 | | | | |
| c07a | 5:10 | In trouble? Stages, in order | MOTION: staircase into shadow appears (long held shot, 6 s, slow pull) | tension | THEREFORE |
| c07b | 5:22 | Stage 1: growth slows (no numbers) | MOTION: step 1 lights | insight | BUT |
| c07c | 5:30 | RBI: banks slowing, NBFCs faster | DOC: RBI press-release sentence rebuilt, split card | surprise | THEREFORE |
| c07d | 5:40 | Stage 2: profits squeezed | MOTION: step 2; a branch cut-out, rent/staff stickers | unease | THEREFORE |
| c07e | 5:47 | Stage 3: real losses only if… | MOTION: step 3 dark | tension | BUT |
| c07f | 5:55 | IIFL said it out loud | DOC: IIFL p.2, Jain sentence highlighted whole; **re-engagement ~6:00** | surprise | THEREFORE |
| c07g | 6:05 | Muthoot: losses up, still tiny (no number) | MOTION: a sliver on a huge bar, no label | relief | BUT |
| c07h | 6:13 | IIFL bad loans: one in a thousand → nine; September, before the fall [N9–N10] | MOTION: jar of 1,000 beads, 1 → 9 turn red; DOC: IIFL p.16 gold row; `30 SEP` stamp | unease | THEREFORE |
| c07i | 6:22 | Mostly stage one so far | MOTION: `WE ARE HERE` pin on step 1 | relief | BUT |
| c07j | 6:27 | Boom years hid it; every lender looked brilliant | **SIGNATURE SHOT** begins: the boom replays; music rises | awe | THEREFORE |
| c07k | 6:35 | What the gold price gave, it can take back | The rewind; music peak then **silence** (planned silence 2); line full-frame, hold ≥ 1.2 s | shock/insight | BUT |
| **08 Banks** | 6:40 | | | | |
| c08a | 6:40 | Same rulebook since the April deadline (condensed) | MOTION: bank and gold-loan branch cut-outs under one rulebook; Amma at a bank counter now (re-engagement) | cur | THEREFORE |
| c08b | 6:52 | SBI says gold loans nearly doubled; almost none bad [N2 again] | DOC: SBI p.11 row label, figures defocused, auto row cropped; MOTION: ×2 bundle | surprise | BUT |
| c08c | 7:05 | Gold is about three in every hundred SBI lends (our calculation) [N11] | MOTION: 100-coin grid, 3 gold | insight | THEREFORE |
| c08d | 7:15 | Lower price alone doesn't turn a loan bad | MOTION: coin grid holds; slow drift | calm | BUT |
| **09 Jewellers** | 7:25 | | | | |
| c09a | 7:25 | A twist | PHOTO (to find): jewellery shop window, no brand; whip transition | surprise | THEREFORE |
| c09b | 7:29 | Gold cost far more than a year earlier, WGC says (no number) | MOTION: price tag swells | cur | THEREFORE |
| c09c | 7:35 | India bought 29% less by weight [N12] | MOTION: scale tips up (separate frame from c09b); rebuilt WGC chip | surprise | BUT |
| c09d | 7:40 | Titan and Kalyan say sales still grew (no numbers) | DOC: row-label crops, figures defocused, `<company> says` | puzzle | THEREFORE |
| c09e | 7:47 | Fewer grams, higher prices: price-led | MOTION: see-saw GRAMS ↓ / ₹ ↑ | insight | BUT |
| c09f | 7:57 | Flip it: cheaper gold, more grams, maybe less revenue | MOTION: see-saw flips | insight | THEREFORE |
| c09h | 8:07 | (shortened) count the grams, not just the rupees | MOTION: grams counter beside a rupee counter | insight | THEREFORE |
| **10 Close** | 8:15 | | | | |
| c10a | 8:15 | Gold itself is not the moat | MOTION: gold tray outside a drawn moat | insight | BUT |
| c10b | 8:22 | Trust, reach, cheap money, discipline | MOTION: moat draws round the branch, four labels | warmth | BUT |
| c10c | 8:33 | Rising gold hid who has them; now we'll find out | MOTION: lamp shifts; music returns (thin) | resolve | THEREFORE |
| c10d | 8:40 | The question I'll track | MOTION: a notebook page, question handwritten | cur | THEREFORE |
| c10e | 8:52 | Amma's chain: same; only the price changed | MOTION: back to 0:00 framing, value tag settles, hold on the chain; music out | warmth | end |

## 7. Shot list (framing · move · ~duration · why)

| # | Beats | Framing | Move | ~s | Why |
|---|---|---|---|---|---|
| 1 | c01a–b | Insert, chain in palm → counter | Slow push | 9 | Open on an object every Indian family knows, not a chart |
| 2 | c01c | Close, value tag | Hold, tag drops one notch (step motion) | 9 | The premise number lives on the thing it changes |
| 3 | c01d | Close, loan slip | Hold 1.2 s, nothing moves | 3 | The stillness is the point |
| 4 | c01e | Wide, counters receding | Pull back + parallax (Layer) | 10 | From one family to the whole country |
| 5 | c01f–g | Medium, three doors → desk | Whip pan; DocPage drops, defocused | 17 | Sets the three questions; plants the table without spending it |
| 6 | c02a–b | Medium, scale → bar | matchZoom from scale pan to bar | 20 | The bar is the cushion all film long |
| 7 | c02c–d | Insert, rebuilt RBI card → calendar | Pan along the calendar strip | 22 | "Every day" read as motion, not text |
| 8 | c03a–b | Medium DocPage → loan stack | Push to row 1, highlighter | 16 | Proof first, then the object |
| 9 | c03c | Wide, empty shelf | **Hold** 1.5 s | 11 | Room to guess |
| 10 | c03d–e | Medium two-shot stack vs shelf | Tray slides out; static camera; 1 s silence | 18 | The paradox in one frame |
| 11 | c04a–b | Wide, three jars | Track left to right | 18 | Three ways, three objects |
| 12 | c04c | Extreme close, one gram bead | Rack focus bead → slip | 12 | One gram is something a child can picture |
| 13 | c04d–e | Insert DocPage p.30 → bar | Push, then paperOver to the bar | 20 | Show where the split comes from, then its effect |
| 14 | c04f–g | Medium, Amma with slip | Slow drift | 12 | Bring the person back at ~3:00 |
| 15 | c04h–k | Cards | **Quick-cut run** (6 cuts in 13 s) | 18 | Speed-up; the pattern repeats, so go fast |
| 16 | c05a | Close, bead tag falls | Small reverse move | 15 | Foreshadow; not the signature |
| 17 | c05b–c | Close, gauge | Needle sweep, camera shake at end stop | 20 | The cushion vanishing as a felt event |
| 18 | c05d–f | Inserts, coins + price cards | Drops; cut | 20 | Two rules, two physical actions |
| 19 | c06a–b | Medium, Amma and letter | Push in on the envelope | 22 | The rule becomes her afternoon |
| 20 | c06c–d | Inserts: envelope, gavel, arrow | Pan; music drops out | 18 | Guard rails as objects |
| 21 | c07a–b | Wide, staircase | **Long held shot** with slow pull (breathe) | 20 | Slow-down before the peak |
| 22 | c07c–e | Medium split card → steps | Tilt down the stairs | 25 | Stages read top to bottom |
| 23 | c07f | Insert DocPage IIFL p.2 | Push to the sentence | 10 | The company's own words |
| 24 | c07g–i | Close, jar of beads | Hold, beads turn red one by one | 22 | Counting 1 → 9 out of 1,000 makes it small but moving |
| 25 | c07j–k | **Signature: the rewind** | Continuous replay then reverse; hold title | 13 | The one shot people remember |
| 26 | c08a–b | Wide, two buildings → SBI DocPage | Match cut from slip; push | 25 | Banks under one rule |
| 27 | c08c–d | Top-down, 100 coins | Crane down (top shot) | 20 | Scale of gold in a bank, at a glance |
| 28 | c09a–c | Photo, shop window → tag → scale | Whip; separate frames for 45%-line and 29% | 15 | Twist energy; W2/W3 never in one frame |
| 29 | c09d–h | See-saw | Flip; hold | 35 | One object for "fewer grams, more rupees" |
| 30 | c10a–d | Wide, branch and moat | Moat draws (stroke animation) | 37 | Moat = the channel's question |
| 31 | c10e | Insert, chain on scale (shot 1's framing) | Slow pull-out, hold 3 s on chain | 18 | Callback ending, no admin |

Moves used: push, pull, pan, track, rack focus, tilt, crane/top-down, match cut, whip, hold, reverse (≥ 4 kinds). No
three push-ins in a row (shots 8/12/13 are separated by holds/track). Speed-up: shot 15. Slow-down: shots 9 and 21.

## 8. Sound plan

| Section | Room tone / ambience | Effects (kit `SFX`, CC0) | Music state |
|---|---|---|---|
| 01 | Counter ambience (TO FIND, CC0) | paper, stamp ×3 on "same", ding on −14.5% | none → low (music_06 enters on c01e) |
| 02 | Desk room tone (TO FIND, CC0) | paper, highlighter | low (music_06) |
| 03 | Desk | highlighter, paper; tray slide = paper | low; **drop-out** on c03c; **silence 1** after "The gold went down" (1 s) |
| 04 | Desk | ding on N6; whoosh ×3 in the card run | music_06 returns, slightly brighter |
| 05 | Desk | click on gauge, pop for interest coins | **new cue**: music_06 thinned (low strings only) |
| 06 | Amma's room: distant street (TO FIND, CC0) | paper (letter), stamp (gavel) | drop-out on c06d |
| 07 | Desk, lower | ding per red bead (sparse), whooshDeep into the rewind | **music_07 enters** at c07a, rising; **PEAK** on c07k first half; **silence 2** (voice only) on "can take back", carried 1.2 s |
| 08 | Bank hall murmur (TO FIND, CC0) | coin ding ×3 on the grid | none → low |
| 09 | Shop ambience (TO FIND, CC0) | whoosh on the twist; click on see-saw | music_06 back, light |
| 10 | Counter ambience (as 01: sound carries the callback) | stamp ×1 "same" | low, out on the chain hold |

Sound across a cut: (1) counter ambience leads into ch.10 a second early; (2) the rewind's stutter carries over the
cut into ch.08's match cut. Mix: −14 LUFS, voice always on top, `MusicBed` duck under voice.
**Licences:** `music_01_bed.wav` (COTTAGECORE.wav by lindseysewell, CC0; cut by `scripts/premium/a01v3_audio_prep.sh`) · `music_05_mini_fairytales_theme_saschaende.wav` (Sascha Ende, CC BY 4.0, credit in the description) · `music_06_curious_ambience_reg1n0ld.wav` (Freesound #503244, CC0) · `music_07_strings_with_percussion_buythefield.wav`
(Freesound #476808, CC0) · SFX in `public/voxplus/audio/` (paper Kingofgamers_cz, highlighter zembacraftworks, circle
elliottklein, stamp mpuffenbarger #683031, click cabledmess, whoosh branrainey, whooshDeep kinoton, pop conarb13, ding
greenvwbeetle), all CC0 per `src/voxplus/LICENSES.md`. Ambiences marked TO FIND: CC0 only, added to the film's
`LICENSES.md` before the animatic. AI voice: YouTube "altered or synthetic content: Yes".

## 9. Packaging (script's options; AK picks, log in `Common/Packaging/packaging_log.csv`; `package_check.py` not yet run)

Titles: (1) "43% More Loans, Less Gold. What Happens Now Gold Is Falling?" (2) "Gold Is Falling. What Happens to Your
Gold Loan?" (3) "When Gold Falls, Who Gets Hurt: Lenders, Banks or Jewellers?" (the working title).
Thumbnails (M&M rule: one number, ≤ 4 words): (A) Amma's chain on the scale, value tag slashed, `SAME CHAIN, −14.5%`:
paid off at 0:09. (B) the loan stack beside a near-empty gold shelf, `+43% LOANS. LESS GOLD.`: paid off at 1:40–2:06;
to meet T16's 30 s, c01g's defocused table teaser points at it. (C) gauge in the red, `YOUR GOLD LOAN?`.
**Do not use** the Draft 1 option "YOUR GOLD LOAN AFTER THE CRASH": "crash" overstates a sourced 14.5% fall since
19 Oct (F1/U1). Option "WHO BLEEDS?" is a forecast-tinged scare; offered only if AK wants it.

## 10. Re-engagement points

~0:45 the table teaser · ~1:46 the guess · **~3:00** Amma looks at her own slip ("what about my loan?") then the card
run · ~3:50 the gauge · ~4:40 Amma's letter · **~6:00** "IIFL has already said it out loud" · 6:35 the rewind ·
~7:25 the jeweller twist · ~8:52 the callback. No gap over ~50 s without a question, a turn or Amma.

## Director's self-check

- **Sound off, anchors only?** Yes: chain + slip → stack vs shelf → gram bead → gauge → staircase → coin grid / see-saw →
  chain. Retold: "the loan grew though the gold didn't; when gold falls the same sum bites, first slowly."
- **But/therefore everywhere?** Yes, per `script.json` `link`; c04k ("so…" summary) is the weakest: shortened in the
  cuts, could go.
- **Exactly one signature shot, reveal held back to it?** Yes, the rewind at c07j–k; c05a's small reverse is only a
  foreshadow (the stack is never rewound before ch.07).
- **Confusing for a first-timer?** (1) Two different "43%"s (book growth and Muthoot's 43% cushion): fixed by the
  cushion going unspoken. (2) "Loan-to-value" jargon: said once, then always "the cushion"/"the gauge". (3) Manappuram
  group vs standalone: no standalone figure is now spoken. (4) "Standalone"/"by its own description" read as small chips,
  not spoken twice. (5) 30 Sep vs the Oct–Nov fall: a `30 SEP · BEFORE THE FALL` stamp on every company card.
