# Indica Atlas and Moat & Margin: the anti-slop plan (draft for AK, 10 Dec 2026)

Built from the report AK shared on 10 Dec 2026 ("Breaking Out of the AI Slop Trap"), after a claim-by-claim check
([`ANTISLOP_FACTCHECK.md`](ANTISLOP_FACTCHECK.md)). Where the report and our measured rules disagree, the rules win and
the reason is given. Shorts still follow [`SHORTS_FORMAT.md`](SHORTS_FORMAT.md) and [`SHORTS_RULES.md`](SHORTS_RULES.md)
in full. India Ledger already runs on this model ([`INDIA_LEDGER_PLAN.md`](INDIA_LEDGER_PLAN.md)), and this plan reuses
its cadence and YPP arithmetic. Decisions that are AK's are listed at the end.

**The report's core diagnosis holds:** both channels hold research nobody can prompt into existence, but they package it
the way content farms do. Our part is the packaging. Below: what to fix now, what to adopt, and what not to.

## 0. Fix now: the upload leaks (this week)

Live descriptions leak our working files. One leak is confirmed, and the other matches our packagers' default output
(fact-check, "The channels").

| # | What | Who | How |
| --- | --- | --- | --- |
| 1 | The Buffett Short shows "Script + fact checks: Moat and Margin/Docs/Shorts pack 2026-12-03 (BUFFETT_SHORTS_v2.md, sources/hft)" | AK, in Studio | Replace that line with "Script and fact-check: Moat & Margin." Check the other Shorts from the same pack: they were probably packaged the same way. |
| 2 | The Alkem audit description shows "[ Holdings disclosure: AK to fill]" | AK, in Studio | Write the real line ("The author holds no position in Alkem Laboratories." or the truth), or remove it. |
| 3 | Every other live description, all three channels | AK, in Studio (or a session with YouTube Data API access) | Search Studio → Content for "fill", ".md", "Docs/" and "sources/". Fixing a description does not re-upload the video (O4 is safe). |
| 4 | Stop it happening again | **Done in this commit** | `scripts/upload_check.py` fails any placeholder or internal path, a missing finance disclaimer, buy/sell/target language and titles over 100 characters. It warns on titles over 70 (50 for Shorts) and on market prices. `package_story.py` now prints the command when a kit still has placeholders. **Run it on every upload, every channel.** It caught both live leaks in testing. |
| 5 | @MoatMarginResearch bio lists "cornered resources, scale" as dimensions; the site lists "intangibles, efficient scale" | AK, in Studio | Use the site's seven names (draft below). |
| 6 | The Indica Atlas bio promises "in under a minute" and "New Shorts every day" | AK, in Studio | Bio draft below. Daily Shorts also break our K5 (2–5 a week). |

**Bio drafts** (AK to edit; every fact is checked):

> **Indica Atlas.** India's hidden economic geography. Why is India's No. 1 textile-export district 170 km from the sea?
> Why does Kerala leave so little land idle? We explain how a district, a river or a law beats the map, with real maps and
> the documents behind them.
> ✔ Every number sourced on screen and listed in each description
> ✔ Long investigations, and Shorts that each answer one question
> ✔ Neutral, map-first: India's official boundaries, no side taken

> **Moat & Margin**, replace the dimensions sentence with: "Every company we cover gets a MoatSCORE, our score of
> competitive advantage across seven dimensions: network effects, switching costs, cost advantage, price discretion,
> intangibles, efficient scale and counter-positioning. 507 Indian listed companies are scored so far, and none has a
> wide moat." (Re-read the Screener's count and version on the day: it showed MoatSCORE 6.1 on 9 Dec.)

## 1. What changes

| From the report | Adopted? | How |
| --- | --- | --- |
| Make long videos the main product, Shorts feeding them | **Yes** | The same call as India Ledger: 8,000 watch hours is the only realistic YPP route (section 5). |
| Indica Atlas: own "India's hidden economic geography" (districts, river basins, port corridors, crop belts) | **Yes** | Our best research already lives there: TP01 Tiruppur, SV01 Sivakasi, ON01 onions, W3-10 Kerala. Global topics (antimony, Spruce Pine, Hormuz) stay only when framed as India's exposure. Drop pure world trivia (China's clock, Baarle) from new uploads. |
| Moat & Margin: own "adversarial, filing-backed moat forensics", with "507 scored, none wide" as the flagship | **Yes** | It is the channel's single most original finding, and nobody else can make it. |
| Retire @MoatAndMarginHQ | **Stop uploading; the rest is AK's call** | 4 subscribers, US business lore in the most crowded faceless niche, under nearly our name. Options in section 7. |
| Pause routine quarterly recaps | **Recommend, AK's call** | The report's view figures are unverified, but the logic holds: perishable recaps in a 96-video catalogue look like volume (O1). Results can feed the site's Daily Filing Digest instead. |
| Five-act long-video spine for each channel | **Yes, as a spine, not a template** | Sections 2 and 3. The same five scenes with new numbers is the template the policy names (O1). Each episode keeps its own format (Indica Atlas rotation rule: never the same engine twice in a row, `docs/geo/INDICA_ATLAS_PLAYBOOK.md`). |
| On-screen receipts: the document itself, highlighted, with page and date | **Yes** | Already our rule (source on screen). Section 4 names the three new graphic cards for Moat & Margin. |
| Real GIS maps: Survey of India boundaries, real elevation | **Yes, inside HyperFrames** | Our HyperFrames README already says to replace community boundaries with Survey of India's before publishing. SoI's Administrative Boundary Database is free (1:1M, sign-in, attribution). Elevation: AWS Terrain Tiles (already in s02). QGIS prepares layers. Rendering stays in HyperFrames on the Mac Mini; no DaVinci Fusion or GeoLayers. |
| Retire the AI voice; AK narrates | **Long videos: yes, if AK will record. Shorts: test first** | Section 3. |
| Clone AK's voice for secondary Shorts, "exempt from disclosure" | **No** | False: YouTube lists voice cloning for voiceovers as needing disclosure when realistic. If AK clones his own voice, disclose it. |
| "Proof of human" 10–15 s cold open (hands on a filing, a QGIS layer, one line to camera) | **Test** | One upload per channel against the faceless open, judged on 30-second retention against the channel's own median. |
| 1 flagship + 2–3 native Shorts; Related video on each Short; no cliffhanger cut-downs | **Yes (already our rules)** | Native Reveal Loop scripts (SHORTS_FORMAT), K3 Related video, O6 the Short pays its own hook. |
| Shorts 22–45 s | **Yes** | Within our 24–38 s default (45–60 s for maps, S-length). |
| Thumbnails: real imagery, at most 3 focal points, 3–4 words, bottom-right clear | **Yes** | But export at 3840×2160 (up to 50 MB on desktop), not "1920×1080 under 2 MB". |
| Titles: lead with the tension | **Yes, with checked facts** | The report's Panipat title states a fact it doesn't have (58% is the US share of imports, not Panipat's share). Titles at most 70 characters (50 for Shorts), and `upload_check.py` warns. |
| Exclude stock prices of the last 30 days | **Already stricter** | Our O5 keeps three months. SEBI's legal window is now 30 days (circular of 8 May 2026, from 1 Jul 2026). AK's call whether to relax to 30 days. |
| Broker-funded creator money is barred | **No such bar for pure educators** | False as stated. Taking broker money would break the site's "no affiliations" line, so the answer is still no. |
| "Qualify before 1 Feb 2027" urgency | **No** | 53 days away, from about 100 views an upload. Plan for the 8,000-hour bar (section 5). |

## 2. Indica Atlas: the long video (12–16 min)

The report's five acts map onto formats we already have. Each episode picks its own format and keeps the source rules of
`docs/geo/RESEARCH_RULES.md` (claims, sources, verify pass).

| Act | Time | Job | Picture (start from the HyperFrames sample) |
| --- | --- | --- | --- |
| Cold-open paradox | 0:00–0:30 | Two checked facts that clash ("170 km from the sea; rivers that run only in the monsoon; India's No. 1 textile exporter"). No channel intro. | SoI district boundary zoom (s15 base), the rank on screen with its source |
| 1. The geographic trap | 0:30–3:30 | Why the place should have failed: distance, rain, terrain, history. | Terrain (s02), true-scale distance lines, rainfall layer |
| 2. The mechanism | 3:30–7:30 | Two or three unlocks (law, infrastructure, capital, clustering), each from a document. A re-hook near minute 5. | Document close-up (s03) of the 1887 Manual, the gazetteer, the order; flow map (s07) |
| 3. The reversal | 7:30–11:00 | The cost: effluent, a court order, a trade shock. | The High Court order (s03), satellite before/after (s01), bar chart |
| 4. The India lens and the bridge | 11:00–13:30 | What this district says about India, then a 7-second bridge to the next episode. | All-India cluster map (s15), end screen to the next episode |

**First three flagships** (research already done or nearly done; every number re-pulled before scripting):
1. **Tiruppur** (TP01): the report's own showcase, already researched to the 548-district rank, the 53.5 km NTADCL main and the
   ZLD orders. Needs an elevation profile (DEM) before any "uphill" claim.
2. **Kerala's idle land** (W3-10): 5.6% against India's 21.0%. Say Punjab and West Bengal have less.
3. **Sivakasi** (SV01) or **onions** (ON01), whichever finishes its verify pass first.
Panipat (the report's pick) needs its numbers found first: the 160,000 t and 58% are unverified (re-derive from DGCIS HS 6309).

## 3. The voice

The report says to retire TTS everywhere. Our evidence is thinner: about 7% fewer shares, in the only large study
(21,541 TikTok videos, SHORTS_FORMAT section 5, which also sets out the 10-vs-10 voice test). Where the two meet:
- **Long videos (both channels): AK's own voice, if AK will record.** Ten minutes of a stock voice mispronouncing Tiruppur,
  Kuttanad or Alkem is where TTS costs most, and "a named person stands behind this" matters most in finance. Recording
  happens on the Mac Mini, and WhisperX word timings replace TTS timestamps (TOOLS_RADAR).
- **Shorts: run the 10-vs-10 voice test** from SHORTS_FORMAT section 5 before changing every Short.
- **If a cloned voice is ever used, disclose it** (fact-check: there is no own-voice exemption).
- A disclosed narrator reading our own sourced, no-advice script is not the "synthetic expert persona" YouTube demonetises.
  A TTS voice saying "I recommend" would be one. Scripts never put advice in the narrator's mouth (O5).

## 4. Moat & Margin: the long video (10–15 min) and its three cards

| Act | Time | Job | Picture |
| --- | --- | --- | --- |
| The filing anomaly | 0:00–0:30 | The consensus story against a quote from the company's own filing. Disclaimer banner. | Filing receipt card; score card shown blurred |
| 1. The moat | 0:30–4:30 | The two or three strongest dimensions, each from a verbatim quote. Name the dimensions with no evidence ("No evidence · floor"). | MoatSCORE meter building, receipt cards |
| 2. The margin | 4:30–7:30 | Does the advantage show in multi-year economics? No market prices inside our O5 window. | Single-axis multi-year charts |
| 3. The gate and the counter-case | 7:30–10:30 | The barrier gate (the worse of replicate vs bypass), and the strongest challenger steelmanned. | Gate card; incumbent vs challenger table |
| 4. The verdict and the bridge | 10:30–12:30 | Score, three falsifiable watch items, the Moat Screener, a 7-second bridge to a sector rival. | Summary card, watch-item list, end screen |

**Three recurring cards to build** (HyperFrames samples first, so both engines can copy them):
1. **Filing receipt card:** a cropped filing page with the sentence highlighted, stamped "✓ verbatim · [document] · p.[n] ·
   [date]". Builds on s03 (document close-up).
2. **MoatSCORE meter:** the seven dimensions filling one by one, with "Inferred" and "No evidence · floor" shown, not
   hidden. Data from the site's scorecard, never re-typed.
3. **Barrier gate clamp:** replicate and bypass bars, the gate taking the lower one and capping the verdict.

**Flagship order:**
1. "We Scored 507 Indian Companies. None Has a Wide Moat." Script from the site's own method page. Pin the version and the
   date on screen (6.0 on About, 6.1 on the Screener on 9 Dec).
2. The paint sector ("6 companies, 0 wide moats"), with Birla Opus as the counter-case.
3. ICICI Bank vs HDFC Bank. Every bank figure comes from filings; the site says all 26 banks score narrow.

Each flagship gets two native Shorts (one finding each), linked as the Related video.

## 5. Cadence and the YPP target

- **Indica Atlas:** one flagship every 10–14 days, plus 2–3 native Shorts a week, down from daily (K5: 2–5 a week).
- **Moat & Margin:** one audit a week if AK records weekly; otherwise every two weeks. Two native Shorts per audit.
- **Target for each channel:** 1,000 subscribers and 8,000 long-form watch hours in 365 days. At 5–6 minutes watched,
  that is 80,000–96,000 long-form views in a year, about 1,500–1,850 a week (our arithmetic). The 500-subscriber tier
  (3,000 hours) unlocks memberships first.
- **Measure at 7 days:** 30-second retention, average view duration and click-through, each against the channel's own
  median (not vendor benchmarks). Shorts: the 48-hour read (SHORTS_RULES section 7).
- **Keep the proof of authorship** (scripts, research folders, voice takes) in the repo and on the Mac Mini. It is our
  answer if a YPP review asks whether the channel is mass-produced.

## 6. What we are not adopting

- **DaVinci Resolve Fusion, After Effects or GeoLayers.** HyperFrames and Remotion render everything (CLAUDE.md).
- **The report's vendor figures** (retention, RPM, CTR and Shorts-share numbers): direction only, never quoted.
- **The Panipat and Alkem titles** until their facts are read at source.
- **SEBI "Press Release 48/2026":** not found; don't cite it.

## 7. AK's calls

1. **Narrator.** Will AK record the long videos on both channels (and India Ledger, the same open question)? Run the 10-vs-10
   voice test on Shorts?
2. **@MoatAndMarginHQ.** (a) Keep it public and dormant. (b) Make its videos private (the cleanest signal, and it frees
   the name). (c) Bring its best US-company explainers to @MoatMarginResearch? We don't recommend (c): new uploads of old
   videos count as re-uploads (O4), and the topic is off-niche.
3. **Quarterly recaps.** Stop standalone recaps on YouTube and send results to the site's Daily Filing Digest? This changes
   the daily-filings session's work (README), so it needs AK's word.
4. **Old Indica Atlas Shorts on world trivia** (China's clock, Baarle): leave them up, or make them private? Private is the
   cleaner channel-wide signal; don't delete and re-upload (O4).
5. **O5 window.** Keep our three months, or relax to SEBI's 30 days? We recommend keeping three months: it costs little for a
   channel about structural moats.
6. **Proof-of-human cold open.** Will AK appear (hands, desk, or one line to camera) for the A/B test?
7. **Survey of India data.** Sign up at onlinemaps.surveyofindia.gov.in and request the Administrative Boundary Database
   (country, up to taluk). A sign-in is needed, so AK makes the request.
