G6: PASS. All 47 spine claims (every claim script.json cites is among them) and a seeded sample of 31 of the other 307 were re-opened on the saved sources, every quote was found and every calculation reproduced; two of the 12 new claims (POL-114, POL-115) overreach and are set DISPUTED, and 24 script lines need changes before the animatic (STATUS.md).

# mm-gas-two-moats: independent verification (G6), 24 Nov 2026

Verifier: a fresh Claude Code session (fact-checker role, contract 02) that did not do the research, on the Mac Mini over ssh. "PDF p" is the PDF page (1-based index), "printed p" the number printed on it. Nothing in the research was edited except two claim statuses (POL-114, POL-115, with notes).

## Scope (logged deviation from contract 02) and the draw
The folder holds 354 claims (converted from three older folders) and the film speaks a few dozen. Contract 02 (every spine claim plus one in three of the others) would mean about 100 more claims that nothing in the film uses, so the scope was set by the caller:
- **Every claim script.json cites (35) plus every spine claim (47; the 35 cited are all spine, plus the 12 new ones: IGL-121 to 125, PLNG-135 to 138, POL-113 to 115) = 47 claims.**
- **A seeded one-in-ten of the remaining 307 non-spine, uncited claims, rounded up: k = ceil(307/10) = 31.** Line used: `random.Random(20261124).sample(sorted(non_spine_uncited_ids), 31)`. Drawn: IGL-001, IGL-002, IGL-016, IGL-026, IGL-042, IGL-051, IGL-052, IGL-107, IGL-109, PLNG-004, PLNG-009, PLNG-043, PLNG-053, PLNG-055, PLNG-057, PLNG-080, PLNG-096, PLNG-112, POL-016, POL-023, POL-029, POL-030, POL-038, POL-051, POL-073, POL-081, POL-084, POL-091, POL-097, POL-104, POL-107.
- **Total 78 claims, 91 evidence entries.** Not checked: the other 276 claims.
- Method: every evidence entry was searched mechanically in a fresh PyMuPDF extraction of the saved PDF (not the researcher's `.pages.txt`), on the page the locator names, quotes split at "..." and matched after normalising hyphens, spaces and punctuation; then each number was read from the page and each calculation re-run. **Scans (no text layer) were read as page images, not through Vision text:** Petronet's Q4 FY26 results (PDF p6), the PPAC price notices for Jan, Jul, Aug and Nov 2026, the PNGRB Delhi letters of 9 Jan and 2 Feb 2009, IGL's Gurugram acceptance and PNGRB's reply (PDF p1-3 and p14 of 46), and AR FY26's Five-Years table (PDF p23). Spreadsheets (.xls/.xlsx) were converted to CSV with LibreOffice and read from the cells. The IGL decks were read from the slide XML.
- Result: **91 of 91 quotes found** (mechanical hit, or by image where scanned). Seven locators are loose (IGL-013, IGL-072, IGL-084, IGL-116, PLNG-136, POL-070, POL-107); none points to a wrong fact.

## Calculations re-run (all reproduce)
| Figure | Inputs (source, page) | Result |
|---|---|---|
| Petronet profit +51.3% (PLNG-014) | 1,256.43 / 830.30 (S73 PDF p12) | +51.32% |
| Standalone revenue -34.6% (PLNG-003) | 7,200.35 vs 11,009.13 (S73 p5) | -34.60% (consolidated -34.58%) |
| Regas share of volume and revenue (PLNG-065) | 473/(473+428) TBTU; 3,057.29/43,494.91 (AR FY26 PDF p148; printed p146) | 52.50%; 7.03% |
| Three PSUs' share of RLNG sales (PLNG-078) | (22,032.66+11,641.25+6,188.30)/40,289.26 (AR p322) | 98.94% |
| Petronet share of India capacity (PLNG-098) | 27.5/57.7 (AR p142-143); also 27.5/58.5, /57.5, /53.5 | 47.7%; 47.0%; 47.8%; 51.4% |
| Regas revenue 754 to 1,272 (PLNG-137) | eight call figures re-found (below) | +68.7%; highest of the eight |
| Throughput (PLNG-137) | 231/228 TBTU; Dahej 216/211 (press release) | +1.32%; +2.37% |
| Q4 FY26 vs Q2 FY27 profit (PLNG-136) | PAT 1,338.05 vs 1,235.40; PBT 1,794.97 vs 1,659.10; PBT ex reversal 1,794.97-495.79 | Q4 FY26 higher; 1,299.18 |
| H1 FY27 PBT and PAT (PLNG-135) | 1,659.10+1,514.43; 1,235.40+1,132.72 | 3,173.53 (3,174); 2,368.12 (2,368) |
| Cost of gas per scm (IGL-030) | 4,646.01/925.59; 3,141.49/856.70 (S30 p2, p15) | 50.195; 36.670; +36.9% |
| EBITDA per scm (IGL-055) | H1 FY27 264.39/1,804.57 (p16); FY22 1,881/2,551 (UFR Mar 2022 p15); FY23 2,025.46/2,951.96 and FY24 2,366.85/3,084.47 (AFR Mar 2024 p17); FY25 1,963.45/3,280.87 and FY26 1,850.04/3,427.21 (AFR Mar 2026 p21) | 1.465, **1.47 confirmed (1.45 was wrong)**; 7.37; 6.86; 7.67; 5.98; 5.40 |
| EBITDA excludes other income (IGL-013) | PBT 9.59 + finance 2.34 + depreciation 142.85 - other income 185.89 | -31.11 = IGL's filed EBIDTA (p15); with other income 154.78 |
| Consolidated (IGL-021, s07c) | PBT before associates (43.20) + 52.23 = 9.03 (S30 p8); MNGL 44.15 + CUGL 8.08 | 52.23; group pre-tax profit is positive only because of associates |
| Associates by quarter (IGL-107) | 81.91, 82.65, 77.56 (Dec 2025 p6); 74.77, 56.83, 66.03 (Jun 2026 p6); 108.10 (AFR FY26 p11); 52.23 | all agree; derived Q4s equal the filed Q4s (361.29-253.19; 301.01-234.98) |
| Stations owned (IGL-102) | 184/954; 620/954; Sep 2025 186/929 | 19.3%; 65.0%; 20.0% |
| LNG imports Jul-Sep (POL-095/096) | 10,208.99 vs 9,017.52 MMSCM; USD 5,264.89 vs 3,507.89 m; 7.705 vs 6.806 MMT; 52.58 MMBtu/t | +13.21%; $13.00 vs $9.80 per MMBtu (+32.6%); July +15.85% |
| Dahej share of imports (PLNG-096) | AR FY26 PDF p23: Dahej send-out 15.32, 13.61, 16.71, 16.91, 16.09 MMT over PPAC 23.417, 19.852, 23.996, 26.959, 25.982 | 65.4, 68.6, 69.6, 62.7, 61.9% |
| Import dependence (POL-113) | 34,216/68,542 (also 34,427/68,542) | 49.9% (50.2%) |
| 10% of ICB (POL-038) | 0.10 x 119.91 | 11.99 vs APM 12.00 |
| Qatar term gas against tie-ups (POL-114) | 9.925/20 | 49.6%, **but it mixes two statements: see verdicts** |
| Vehicle mix (IGL-124) | 12+19+14+7.5+49 | 101.5%: management's rounded answers, as the claim says |

## Per-claim verdicts
C = Confirmed.

| Claim | Source and page I read | Verdict and what I found |
|---|---|---|
| IGL-006 | S30 p2 | C. Other income 185.89 (Q1 103.14, Q2 FY26 162.57, H1 289.03 all on the page). |
| IGL-013 | S30 p2, p15 | C. Derived, "our arithmetic" present, reproduces. Locator lists only p2; "EBITDA -31.11" is on p15. IGL's EBIDTA is before other income, so "before other income, its business lost money" is IGL's own filed figure. |
| IGL-021 | S30 p14 paras 8(a), 8(b) | C. MNGL 44.15 reviewed by another auditor, not the Group auditor; CUGL 8.08 likewise. |
| IGL-030 | S30 p2, p15 | C. Derived, reproduces (+36.9%). It is the purchase line as booked (gas, transmission, taxes), not an IGL-defined cost of gas. |
| IGL-055 | S30 p16; S66 p15; S01 p17; S20 p21 | C. **1.47 is right.** Notes: FY25 uses IGL's recast 1,963.45 (the original filing said 1,978.63, which gives 6.03); FY22 comes from figures IGL rounds to whole crores. EBITDA per scm is before depreciation and other income, so the script must not say "what IGL kept". |
| IGL-069 | S61 p2, p6, p8, p9, p12 | C. 3% to 15% spot, 1.5 MMSCMD of total volume (the p6 "out of this RLNG" is corrected on p12, conflicts C4), $22 now $30+, pool gas not there. Management says. |
| IGL-070 | S61 p3, p6, p7, p9 | C. HPHT about $9.8, 25/50/75/100% phasing to Sep 2027 (p7), spot to 10-12% (p9). Management says. |
| IGL-072 | S61 p9, p11 | C. "5% to 7% APM allocation has to go down year-on-year" is p11 (locator lists p9 and p11). Management says. |
| IGL-074 | S04 PDF p161-163 | C. GAIL 10,047.91, BPCL 712.75, GAIL Gas 235.66, Petronet LNG 71.27 (FY25 nil); P&L purchases 12,387.72. |
| IGL-080 | S43 Delhi column (CSV) | C. 77.09 (3 May 2025) to 79.09, 80.09, 81.09, 83.09 (15, 17, 23, 26 May 2026) and 86.98 (29 Aug 2026): five rises. IGL's own price list. |
| IGL-084 | S61 p5, p6, p7, p16 | C. "very, very mindful", "maintain the delta with petrol and diesel" (p6), "pricing is one lever" (p7), "appropriate pricing measures" (p5). **The CFO declining to give a break-even hike is p16, not "p14-15".** The p6 speaker is Mohit Bhatia, Director, Commercial (p1). |
| IGL-091 | S49 PDF p3 (scan, image) | C. Addendum dated 2 Feb 2009: exclusivity "Three Years ... 02.01.09 till 01.01.2012". The letter does not say which exclusivity; "marketing (common/contract carrier) exclusivity" rests on the 9 Jan letter para 4 and Reg 6(2)(a) (IGL-093; Exclusivity Regs PDF p3, p10). Accepted. Infrastructure exclusivity (25 years, Reg 5) is a separate right whose Delhi end date is not documented (POL-078 UNVERIFIED). |
| IGL-102 | S46 slide 12; Q2 FY26 deck slide 15 | C. 184 of 954 (19%), OMC 620 (65%), DTC 64, DODO 86; Sep 2025: 186, 622, 35, 86 = 929. IGL's own presentation. |
| IGL-110 | S61 p3, p4, p5, p8 | C. 10.06 first quarter above 10 MMSCMD (p3); 27,000 a month and "25% registration of new vehicles into CNG" in July (p5); capex 712 H1 and 1,700-1,800 (p4, p8). Management says. |
| IGL-116 | S61 p2, p8, p13, p14 | C. MD p2: "continued force majeure situation with respect to the term LNG contracts"; Qatar "close to 0.6 MMSCMD" is p13 (unnamed "Management"); domestic allocation "more or less same" p8; Hormuz p14. IGL gives no cargo counts. |
| IGL-121 | S61 p7 | C. Kumar Shanker (MD), replying to the analyst's "live with the losses in the near term": "That is a temporary thing". The MD also calls the Hormuz stoppage "a bit of a temporary phenomena" (p14) and Bhatia calls the capex situation "a temporary phenomenon" (p8): different senses, do not merge. |
| IGL-122 | S61 p6; S58 p4 | C. "domestic is still around 48% to 50%", APM and new gas about 40%, HPHT 10% (October), RLNG 52%; Q1 48/52. |
| IGL-123 | S04 p76, p15 | C. Both quotes on the pages. |
| IGL-124 | S58 p10 | C. 12, 19, 14, 7-8, 48-50% of "our 7 million" CNG sales (Mohit Bhatia). The Q2 call p15 repeats the split and management says "broadly the same". |
| IGL-125 | S61 p3-p13; S147 p1 (image) | C. Composite of IGL-069, -070, -072 and POL-033. The $7.00 ceiling is "for the gas produced by ONGC/OIL from their nomination fields" (image checked). Management says. |
| PLNG-003 | S73 p5 | C. |
| PLNG-014 | S73 p12 | C. Consolidated "profit after share of joint ventures" 1,256.43; it includes the unaudited gain line (PLNG-019). |
| PLNG-019 | S80 PDF p6 (printed p5) | C. Satpathy: "one figure ... INR 658 crores". **It is on the call, not in the filed results** (no 658 on S73 p5). Unaudited. Management says. |
| PLNG-022 | S80 p10 | C. "Corresponding quarter, it was INR41 crores" (answer to the same question). |
| PLNG-029 | S80 p14 | C. Vivek Mittal: 28 cargoes due, 6 delivered, "equivalent to 6 standard cargoes ... Q-Flex". Management says. |
| PLNG-032 | S80 p12 | C. CFO Saurav Mitra. Management says; the same page also says it "gains through trading" when spot is high. |
| PLNG-038 | S73 p8 | C. "Force Majeure (FM) conditions, which commenced in March 2026, continued till the quarter ended 30 September 2026"; conflict began 28 Feb. Petronet's own note: attribute it. |
| PLNG-064 | S75 PDF p148 (printed p146) | C. 428 TBTU Rs 40,289.26; 473 TBTU Rs 3,057.29; total Rs 43,494.91. |
| PLNG-065 | S75 p148 | C. Derived, "our arithmetic" present, reproduces: 7.0% of revenue, 52.5% of volume. The 473 TBTU is all regas-service volume, including cargoes the owners bring. |
| PLNG-072 | S75 p43 | C. "materially back-to-back in terms of duration, quantity, price, foreign exchange fluctuation"; the 7.50 MMTPA GSPA with GAIL, IOCL, BPCL 60:30:10. Management says. |
| PLNG-078 | S75 p322 | C. Derived, reproduces 98.94%. **The same page shows the toll customers are the owners: regas income GAIL 1,493.01, IOCL 479.01, BPCL 338.44** (the last two include "other operating revenue"), about 76% of the Rs 3,057.29 cr, so "a toll to everyone else" is wrong (s03c). |
| PLNG-098 | S75 p142-143, p23 | C with caveat. 57.7 is Petronet's own "currently" (p142). Dahej 22.5 exists only after March 2026 (the Five-Years table shows Dahej 17.5 for FY26 with a footnote: expansion "commissioned on 31st March 2026"). 47-48% on the Petronet, PPAC (58.5 at 1 Nov 2026) and MoPNG (57.5, Jul 2026) totals; 51% on PNGRB's 53.5 at Mar 2026. "About half" is safe, "almost half" the most it can say, and only with a date. |
| PLNG-130 | S80 p7; Q1 FY27 p11; Q4 FY26 p6; Q3 FY26 p4, p10; Q2 FY26 p11; Q1 FY26 p6; Q4 FY25 p10; Q3 FY25 p3 | C. All eight numbers found (840, 589, 643, 754, 865, 879, 1,214, 1,272; 779 answers a different question). Said on calls with changing definitions (Q3 FY25 first said "680", then corrected to 840). Management says. |
| PLNG-135 | S88 press release; S80 p3 | C. "Highest ever PBT and PAT, for any Q2, of Rs 1,659 Cr and Rs 1,235 Cr" and best-ever H1. A record for a second quarter only. |
| PLNG-136 | S99 PDF p6 (image; printed "Page 4 of 17"); S73 p5 | C. Standalone Q4 FY26: PBT 1,794.97, PAT 1,338.05, impairment (reversal) net (495.79); Q2 FY27 PBT 1,659.10, PAT 1,235.40. So Q2 FY27 is **not** Petronet's highest quarter. The claim's locator ("page marks not kept") should read PDF p6. |
| PLNG-137 | S80 p7; S88 | C. +68.7%, highest of the eight quarters quoted; throughput +1.3%. Supports "earned far more", not "busier". |
| PLNG-138 | S75 PDF p195; S76 PDF p147 | C. Jetty, tanks at -160 deg C, regasified and dispatched, from the company's own BRSR. Does not say how LNG reaches India; for that see S73 PDF p8 (vessels Disha, Raahi, Aseem). |
| POL-033 | S147 p1 (image) | C. Dated 31.10.2026: US$12.00/MMBtu GCV for Nov 2026; ONGC/OIL nomination fields subject to a ceiling of US$7.00. |
| POL-048 | S165 p1 | C. Dated 10 Aug 2022: supply "only upto the quantity available and allocated to GAIL for CNG(T)/PNG(D) segment instead of [x]% of consumption level in previous quarter". The claim's sentence "the policy basis on which APM volumes could later be cut" is the researcher's inference, not on the page. |
| POL-066 | S175 p2 | C. Reg 5(1)(a): "economic life ... normally expected to be twenty five years". |
| POL-070 | S175 p5-6 | C. Third-party access, "twenty five meters" tap-off, compression charge; the locator's regulation numbers ("8(3) and 9") are not what the page numbers; cite by page. |
| POL-075 | S177 PDF p1 (image) | C. Dated 9 Jan 2009; "hereby grants exclusivity to M/s IGL for Delhi CGD Network (National Capital Territory of Delhi only)"; MoPNG letter 15 May 2008. |
| POL-095 | S107 (CSV) | C. Derived, reproduces; Sep 2026 is prorated ("DGCIS data for Sep 26 is awaited"). |
| POL-096 | S107, S106 | C. Derived, reproduces $13.00 vs $9.80. A customs unit value, blended term and spot. |
| POL-113 | S182 p15 | C. Table 1.2 and the sentence "Import dependence is ~50% of Natural Gas consumption". |
| POL-114 | S181 p5, p15 | **Embellished: set DISPUTED.** Both quotes are there (about 20 MMTPA tie-ups; "Most buyers of long term R-LNG sourced from Qatar (9.925 MMTPA) are CPSEs"), but the paper does not say they are Petronet's buyers, and the ratio mixes all Indian tie-ups (including USA, Russia, UAE) with the Qatar R-LNG figure. Usable: the two statements separately. |
| POL-115 | S181 p7 | **Embellished: set DISPUTED.** The quote is exact but its context is road-tanker distribution of LNG to areas with no pipeline (L-CNG), not shipping import LNG across the sea. |
| IGL-001 | S30 p2 | C. 5,613.62 (Q2 FY26 4,445.89, +26.3%; Q1 5,040.15). |
| IGL-002 | S30 p2 | C. 4,646.01; 3,141.49 (+47.9%); 3,810.86. |
| IGL-016 | S30 p8 | C. 52.23 (-36.8% on 82.65). |
| IGL-026 | S30 p3 | C. Derived, reproduces 4,524.18 (1,303.90 current investments, 3,057.06, 163.22); equity 9,986.73. |
| IGL-042 | S29 p2, p9 | C. Q1 FY26 net revenue 3,913.85, EBIDTA 511.75 (rebuilds from the lines), volume 830.87. |
| IGL-051, IGL-052 | S01 p17 | C. FY24 and FY23 columns agree with every figure in the claims (the page prints "VEAR"). |
| IGL-107 | S12, S16, S30, AFR FY26 p11 | C. All eight quarters. The Q4s marked "derived" are also filed as quarters (108.10, 66.03). |
| IGL-109 | S52 PDF p1-3, p14 (images) | C for what I saw: Gurugram-1 acceptance dated 13 Apr 2026 "without prejudice" (p1-2); PNGRB reply 11 May 2026 asks a PBG of Rs 8 crore (p3); Faridabad-1 300 months and 60 months (p14). The Faridabad PBG of Rs 3 crore was not re-found on the pages I opened. |
| PLNG-004, PLNG-009 | S73 p5 | C. |
| PLNG-043 | S88 | C. 231/228 TBTU; Dahej 216/211. |
| PLNG-053 | S95 PDF p6 (standalone) | C. 12,315.75; 10,831.61; PBT 1,445.83; PAT 1,070.18. (p14 is the consolidated statement: 1,443.11 and 1,067.58.) |
| PLNG-055 | S73 p5 | C. |
| PLNG-057 | S99 PDF p6 (image) | C. 9,442.09; 7,746.04; 1,794.97; 1,338.05; impairment (495.79). |
| PLNG-080 | S80 p8 | C. "the Dahej tariff is the lowest in the country" (CFO). Management says. |
| PLNG-096 | AR FY26 PDF p23 (image); PPAC historical (CSV) | C, reproduces all five. Gap: the claim cites only the PPAC sheet; the numerator is Petronet's AR table, and `self_claim` is empty although the numerator is Petronet's. |
| PLNG-112 | S86 p7 | C. UoP booked as LD revenue; later cargoes at the current tariff; leftover reversed as waiver. Management says. |
| POL-016 | S125 p1 | C. 6.41 APM; "also US$ 6.41". |
| POL-023, POL-029, POL-030 | S133, S140, S141 p1 (images) | C. 6.25/6.25 (Jan 2026); 8.73/7.00 (Jul); 7.86/7.00 (Aug). |
| POL-038 | S190 p5; S147 | C. ICB 119.91 for October 2026; 11.99 against 12.00. |
| POL-051 | S155 p1 | C. "two quarter advance basis". |
| POL-073 | S172 p22-23 | C. Extensions of two years and one year. |
| POL-081 | S150 p1 | C. 309 GAs; both connection figures. |
| POL-084 | S189 CSV | C. 26,304 MMSCM, 19.852 MMT, US$17,114 m (17,113.6). |
| POL-091 | S107 CSV | C. 3,327 MMSCM, 2.511 MMT, US$1,663 m, +15.9%. |
| POL-097 | S190 p36 | C. Rs 2,471/MMBtu at 95.51 = US$25.9; 379 MMSCM. |
| POL-104 | S176 p9 | C. All seven utilisations, total 50.5%, 47.7 MMTPA. |
| POL-107 | S176 p14-15 | C. The quote runs from p14 (para 5.3) to p15; "22.5" is on p14. A regulator's staff view. |

Sample hit rate: 0 of 31 sampled claims failed; 2 of the 47 spine claims failed (both new, neither cited by the script). A failure rate above about 10% among the 276 unchecked claims is unlikely, and the script cites none of them.

## Non-Confirmed claims
| Claim | Verdict | Script lines that use it |
|---|---|---|
| POL-114 | Embellished, set DISPUTED | none yet (STATUS plans it for s02a). |
| POL-115 | Embellished, set DISPUTED | none yet (STATUS plans it for s02b). |

Both are spine, so gate G2 now fails until the research role splits them or sets `spine` to false; that is the only failing gate. No script-cited claim is Contradicted or Unverifiable. The failures below are in the **lines**, not the claims.

## Script lines that fail or need changing
| Beat | Problem | Supported wording |
|---|---|---|
| s01b | "record money": Q2 FY27 is a record second quarter only (PLNG-135, -136); the profit includes management's unaudited Rs 658 cr; no attribution. | "its best second quarter ever, Petronet says"; add PLNG-135/136; consolidated profit up by half, Petronet's results show. |
| s01c | "its busiest quarter ever" is IGL's own claim (IGL-110), no "IGL says". | "IGL says it sold more gas than ever", then the EBITDA line (IGL's filed -31.11, before other income). |
| s02a | Cites PLNG-038 (force majeure), which supports neither sentence. "Buys a lot from abroad": POL-113 (about 50%). "Much of it comes from Qatar": no narratable support (POL-114 DISPUTED; PPAC gives no origin split). | Drop the Qatar sentence, or say "its long-term contracts are mostly Qatar's" from a new claim on Petronet's AR (7.5 MMTPA Qatar contract, AR p43). |
| s02b | "no pipe across the sea / chilled / poured into tanks on a ship": no saved source (POL-115 is inland). | Label "illustration", or add a claim from S73 PDF p8 (LNG vessels) and PLNG-138 (-160 deg C). |
| s03a | "almost half": 47-48% on Petronet's, PPAC's and MoPNG's totals, 51% on PNGRB's; Dahej 22.5 only since March 2026; unattributed. | "About half, on Petronet's own count of India's capacity". |
| s03b | "matching terms" is Petronet's statement (AR p43), no "Petronet says". | "Petronet says its contracts match Qatar's terms." |
| s03c | "a toll to everyone else": AR p322 shows about 76% of regas-services income is from GAIL, IOCL and BPCL themselves. | "a fee to buyers who bring their own gas, mostly the same owners". Needs a new claim (research). |
| s03d, s03e | 52.5% and 7% are our arithmetic and are not printed in the AR; the label "our reading" is not enough. | Say "our arithmetic". |
| s04c | Cites IGL-069 (spot share); use IGL-122 for "about half is Indian gas" (IGL says). "A price the government sets" holds only for APM/nomination gas ($7.00 ceiling, POL-033), not new-well gas or HPHT (about $9.8). POL-048 does not speak of price. | "Close to half is domestic gas, IGL says; the cheapest part carries a government ceiling." |
| s05a | "Qatar's supplies were hit ... all summer" is Petronet's filing note (PLNG-038), unattributed. | "Petronet's results say force majeure ran through the September quarter." |
| s05c | "found gas elsewhere": no origin data in PPAC. "Much more": +32.6% is a blended customs value, September prorated. | "Government data, with September estimated, show imports up 13 percent, at a price per unit about a third higher. Our arithmetic." |
| s06a | "less gas to resell" is inference; revenue also fell with prices (cost of materials fell by more than revenue). | Mark "our reading", or say only "its revenue fell by a third". |
| s06b | "busier than ever": throughput +1.3% (PLNG-137); the series starts at Q3 FY25. "They came to Dahej" is PLNG-134 (management says; not checked: non-spine, uncited). | "earned far more from the toll lane: 1,272 cr against 754 cr, Petronet says." |
| s06c | "one more line in its results": the 658 is **not in the results**, only said on the call, unaudited. | "On the call, Petronet gave one number, 658 crore, unaudited." |
| s07a | No attribution for "imported gas cut" and "spot at whatever sellers asked". | "IGL says its long-term LNG was cut by force majeure and it bought spot." |
| s07b | "more than ever" is IGL's claim (no "IGL says"); "gap closed almost to nothing" is not in IGL-030/-110: gross margin per scm fell from 10.30 to 5.09, and after running costs EBITDA per scm was -0.34 (IGL-049 data, S30 p15). | "below zero after running costs", add IGL-049, our arithmetic. |
| s08b | "a ceiling set by petrol" paraphrases IGL-084 (the commercial director's "maintain the delta"); no "IGL says". | Add "IGL says". |
| s09a | "its exclusive right to sell gas through its own pipes ended in 2012" is right only for **marketing exclusivity** (the exemption from carrying others' gas). Infrastructure exclusivity (the right to build the Delhi network) has no end date in any document (POL-078 UNVERIFIED). | "The regulator gave it three years of protection from sharing its pipes, and that ended in 2012." Never "monopoly ended". |
| s09c | "mostly not its own": IGL's own presentation, no "IGL says". | "IGL's own slide shows 184 of 954 stations are its own." |
| s10c | "runs on the world's gas": IGL-070 contradicts it (HPHT is domestic, about $9.8). | "New demand is met with gas at nearly $10 and spot at $22-30, IGL says" (IGL-125). |
| s10d | IGL-055 values right; "what IGL kept" is not what EBITDA is; no "our arithmetic". | "Operating profit before depreciation per cubic metre, our arithmetic: 7.37 in 2021-22, 1.47 in the first half of this year." |
| s10e | "The licence protects IGL's pipes" is a present-tense legal claim whose basis (infrastructure exclusivity) is unverified (POL-078). "Bought at the world's price" overstates (HPHT about $9.8). | "The network protects it." Use IGL-125 for the price. |
| s11b | "IGL calls this quarter temporary": the MD called "the losses" (the analyst's summary) a temporary thing (IGL-121). | "IGL's MD calls the losses a temporary thing." Add IGL-121. |

Lines that pass: s01a, s01d, s01e, s02c, s02d (with PLNG-138 added), s04a, s04b (add IGL-123, -124 and "cars"), s04d, s04e, s05b, s06d, s07c (say "before tax"), s08a, s08c, s09b, s10a, s10b ("IGL says" present; "cap" applies to nomination gas only), s11a, s11c.

**No spoken number fails.** Checked: 77 to 87 rupees and five rises, 28 and 6 cargoes, 658, a third, 52.5% and 7%, 1.47 and "over seven", 86.98, 2012, one in five, more than a third. The only conditional number is s03a (above).

**Management lines lacking "IGL says" or "Petronet says"** (SCRIPT.md S10 lists six; this is the full list): s01b, s01c, s03a, s03b, s05a, s07a, s07b, s08b, s09c, s10c. Lines that have it: s05b, s06c ("what it calls"), s08c, s10b, s11b. Lines that need only "our arithmetic": s03d, s03e, s05c, s07b, s10d.

## Tier and `self_claim` re-judgement
- **"management says" mapped to VERIFIED-P: accepted.** The quote is a P4 primary document and every such claim carries `self_claim` (IGL or Petronet LNG); the status holds only if the script writes "<who> says". It does not make the statement true. Re-judged and kept: IGL-069, -070, -072, -084, -102, -110, -116, PLNG-019, -022, -029, -032, -072, -080, -112, -130.
- **"derived" mapped to VERIFIED-P: accepted for all 13 checked.** Each carries "our arithmetic" in notes and reproduces: IGL-013, -026, -030, -055, -107, PLNG-003, -065, -078, -098, -096, POL-038, -095, -096. (POL-114's ratio reproduces but fails on substance.)
- **Tier codes:** the PNGRB staff papers and statistical booklet (S176, S181, S182) are tagged P2 ("court judgment or regulator order", COMMON.md section 2) but are staff views and statistics, not orders; the script must say "a PNGRB staff paper". The PPAC data files (S106, S107, S189, S190) are tagged P4 (company documents) though they are a government cell's data. The codes do not change what may be narrated.
- **`self_claim` missing:** PLNG-096 (numerator is Petronet's own AR table). IGL-080 (IGL's own price list) has it; the screen should say "IGL's price list".
- **Off-site copies:** none used; every source is the publisher's own file. The PNGRB scans carry the Board's letterhead and signature or the eOffice footer ("Generated from eOffice ... PNGRB 26/05/2026").

## G7
The researcher's proposed `G7: PASS` stands. Confirmed and unexpected for a viewer: autos are 7-8% of IGL's CNG sales and cars about half (IGL-124); one in five CNG stations is IGL's own (IGL-102); the Delhi marketing exclusivity ended in 2012 (IGL-091, within the limit above); Petronet's profit includes an unaudited Rs 658 cr "efficiency" line against Rs 41 cr a year earlier (PLNG-019/022); Petronet's toll is paid chiefly by its owners (AR p322, new). Two cautions: fresh angle 1 in dossier.md says the rise is "mostly a disclosure change", but the arithmetic only shows that the gain line (658 against 41) explains most of it; and the cars angle is not in the script yet (add it to s04b).

## Visual material
The researcher's flagged pages are right: S73 p5 does not carry the 658; the Nov 2026 PPAC notice (S147) is the one price page to show (12.00 and 7.00); the Q4 FY26 results page is a scan. I add: (1) AR FY26 PDF p23's table shows Dahej 17.5 with a footnote, so any slide of "22.5" must carry the March 2026 date; (2) AR p322 (related-party table) shows the owners' regas income next to their RLNG purchases: crop to the rows the voice says; (3) Q2 call PDF p16 holds the CFO's refusal line beside a vehicle-count answer.

## Ledger CSV (`data/eight_quarters.csv`, `quarterly_pl.json`)
Re-checked against the filed pages: revenue, cost of materials, PBT and PAT for Q3 FY25, Q4 FY25, Q2 FY26, Q3 FY26, Q4 FY26, Q1 FY27 and Q2 FY27 (7 of 8 rows; Q1 FY26 not re-opened); volumes 216/231 (press release); the regas revenue column equals PLNG-130. The derived columns (EBITDA after impairment, core PBT) were not re-run; the script does not use them (PLNG-132 stays out, as the dossier says).

## Dry-run notes for the contracts
- **Contract 02 needs a rule for large converted folders.** "Every spine claim plus 1 in 3 of the others" meant about 100 uncited claims here. Used instead: every claim the script cites plus every spine claim, plus a seeded 1-in-10 of the rest (k = ceil(n/10)), with the seed logged. The contract should say when that is allowed (a converted folder of more than about 100 claims whose script is already written) and require the hit rate on the sample.
- Check the **lines** as well as the claims: most of the 24 failing lines cite claims that are themselves Confirmed. Contract 02 judges claims; contract 04 (or 02 on a pre-written script) should have the fact-checker confirm each spoken line against its cited claims.
- Locators drift in converted folders (seven here, plus scans with no page marks). The contract should say that a locator wrong by a page is a note, not a failure.
- Spreadsheets cannot be read with the system Python (no openpyxl or xlrd). `soffice --headless --convert-to csv` with the all-sheets filter works over ssh (`/Applications/LibreOffice.app/Contents/MacOS/soffice`); add it to COMMON.md section 9.
- The converter set `self_claim` from the cited source, but one derived claim (PLNG-096) has none because its numerator is not in its evidence; the gate cannot see this.
