# mm-gas-two-moats: conflicts between sources

The three original conflict files, unchanged apart from heading levels and one addition. IDs (C1...) restart in each part.

## Added in conversion (24 Nov 2026)
- **K1. 'Record' for Petronet.** Petronet (P4, company claim) says Q2 FY27 was its 'highest ever PBT and PAT, for any Q2' (PLNG-135). The standalone filings show Q4 FY26 PAT of 1,338.05 above Q2 FY27's 1,235.40 (PLNG-136, a scan read by OCR). Not a conflict of facts, a difference of scope: the script's 'record' needs 'second-quarter'. Ranked: the filed numbers beat the adjective.
- **K2. IGL-055 H1 FY27.** Original ledger 1.45 against the fact-checker's 1.47 (264.39/1,804.57 x 10 = 1.465). Conversion uses 1.47 and keeps the old value in `orig_value_H1FY27`.
- **K3. India's LNG imports FY26.** PNGRB booklet 34,216 MMSCM against PPAC 34,427 (POL-099, DISPUTED). Neither number goes on screen; the 'about 50% import dependence' (POL-113) holds on both.

## Part A: IGL folder
C1. EBITDA margin basis. Lead series 11.8, 9.9, 10.5, 9.2, 5.8, -0.6 % (Q1 FY26 to Q2 FY27) = EBITDA / GROSS revenue incl. excise (we reproduce 11.8, 10.0 [consolidated 9.9], 10.5, 9.2, 5.9, -0.6 standalone). IGL's own performance indicators use NET revenue: 13.1, 11.0, 11.6, 10.2, 6.4, -0.6. Both are right on their own base; say which. Source: IGL-049, IGL-011.
C2. Recasts. The Feb 2026 and May 2026 filings re-state earlier quarters: Q3 FY25 revenue 4,146.39 -> 4,142.53 and EBITDA 363.63 -> 359.77; Q4 FY25 revenue 4,340.50 -> 4,337.30, EBITDA 497.23 -> 494.03; Q2 FY25 EBITDA 535.92 -> 531.75; FY25 EBITDA 1,978.63 -> 1,963.45; FY23 EBITDA 2,040 -> 2,025.46. The movement equals the revenue change (about Rs 3-4 cr a quarter moved to other income). Rule applied: latest recast used. Sources: UFR31122024_27012025175633.pdf p9 vs IGL1_12022026183929_IntegratedFinancialsDec2025.PDF p11; IGL1_27042025193159_AFR31032025.pdf p19 vs IGL1_18052026192546_AFR31032026.PDF p22.
C3. "PBT -43, net profit +26" in the lead. -43.20 is consolidated PBT before associates (IGL-015); standalone PBT is +9.59 (IGL-008); consolidated PBT is +9.03 (IGL-017); +26 is profit attributable to the parent 25.89 (IGL-019), group profit is 23.75, standalone profit 24.38. Resolved by filings.
C4. Spot LNG share on the 3 Nov 2026 call. Bhatia first says spot was "15% of this RLNG" (p6), later "1.5 MMSCMD of the total volume" (p12): 1.5 / 10.06 = 14.9% of total. Treat 15% of total, and note RLNG was about 5 MMSCMD so spot was about 30% of RLNG. Status: management says; disputed wording.
C5. Same call, p16-17: "APM was around 2.63% and new well was 1.67%" then "APM plus NWG put together was 3.88%". 2.63 + 1.67 = 4.30, not 3.88. Units are MMSCMD not %. Not voiced.
C6. Delhi exclusivity dates. PNGRB's own letter: three years 2 Jan 2009 to 1 Jan 2012 (IGL-091, P3). Rating-agency summaries found by search give marketing exclusivity end Dec 2011 / Dec 2012 and infrastructure exclusivity end Dec 2023 (not read at source; banned as evidence). PNGRB's 4 Mar 2024 notice does not list Delhi among expired infrastructure exclusivities (IGL-095), which does not fit a Dec 2023 end date. The PNGRB documents win; the infrastructure end date stays open.
C7. Management EBITDA per scm Q4 FY25 "6.03" (call) vs filed 497.23/826.40 = 6.02 (original) and 5.98 (recast). Rounding and recast. Use filed figures.
C8. Guidance wording: 7-8 per scm (Jan 2025, Nov 2025 calls), "around 7" long term (Aug 2026), "six to seven" for next year (Nov 2026). Not a contradiction but a drift, say all.
C9. Capex guidance FY27: Rs 1,800-2,000 cr (14 Aug 2026 call p12) vs Rs 1,700-1,800 cr (3 Nov 2026 call p8). Management says; later one wins.
C10. Q2 FY27 call says turnover 'more than Rs 5,500 crores' and 'gross turnover Rs 5,600 crores'; filed gross revenue 5,613.62 (standalone), 5,615.38 (consolidated). Consistent, rounded.
C11. OCR risk. The results PDFs have a poor text layer. Figures were cross-checked by arithmetic (expenses sum, EBITDA formula, cash-flow and balance-sheet totals). Items still dependent on OCR digits alone: consolidated Q3 FY25 revenue (not used), FY25 associates 361.29 (used in derived Q4 FY25 share, flagged).

C12. Petronet purchases FY26: IGL AR note 42 says Rs 71.27 cr incl. VAT (IGL-117); Petronet side reads Rs 69.87 cr. Gap 1.40 cr (2%) is consistent with VAT/CST inclusion; not confirmed. Qatar: IGL says 'close to 0.6 MMSCMD' traditionally and gives no cargo counts (IGL-116).

## Part B: Petronet folder
1. **Revenue Q2 FY27, 7,200.35 vs 7,202.22.** Standalone vs consolidated (subsidiary Petronet LNG Singapore revenue). The lead's 7,202 is consolidated; the company's press release uses standalone PBT/PAT (Rs 1,659 cr / 1,235 cr, +53%). The lead's "net profit +51%" is consolidated profit after JV share (1,256.43 vs 830.30) [PLNG-001, PLNG-002, PLNG-014].
2. **Truncated source.** The copy of the Q2 FY27 board-outcome PDF first placed in sources/ was 1,474,560 bytes; the file's own header says 7,399,137. It opened with zero pages. Re-downloaded in full from the same NSE URL (15 pages). Please do not use the old copy; it was replaced.
3. **EBITDA definition.** The filing has no EBITDA. 23.1% / 10.1% reproduce only when the "Impairment Loss / (Reversal) - Net" line is deducted; management's Nov 2025 statement (EBITDA Rs 1,117 cr, about 10%) uses the same treatment [PLNG-016, PLNG-017]. The impairment line contains UoP waivers and provision releases, so it swings with settlement timing (Q4 FY26: -495.79).
4. **FY23 RLNG sales.** AR FY23 note shows 57,453.33; AR FY24 comparatives show 57,409.28 (and 57,409 in its MD&A). Total revenue agrees (59,899.35/59,899.36). Regrouping between years. FY23 other operating revenue 928.00 in AR FY23 vs UoP 848.92 + others 123.14 = 972.06 in AR FY24 [PLNG-069]. Used the later (AR FY24) comparatives.
5. **FY22 regas revenue.** 2,321.96 in AR FY22; 1,906.05 in AR FY23 (UoP Rs 415.91 cr moved out): 2,321.96 - 1,906.05 = 415.91 [PLNG-070].
6. **Management's quarterly "regas revenue" vs the AR.** Calls give Q1-Q4 FY26 = 643 + 754 + 865 + 879 = 3,141; the AR's "Regasification services" for FY26 is 3,057.29 (diff 83.7). Q3 FY26 has two answers: 865 ("service income") and 779 ("third party regasification charges"). Jan 2025 call: first said 680, corrected to 840 on the call. Definitions are not disclosed; treat call figures as indicative [PLNG-130].
7. **Kochi FY26 send-out.** 1.31 MMTPA (Kochi section) vs 1.32 (five-year table); 68.21 TBTU both [PLNG-116, PLNG-092].
8. **Committed capacity.** Management says 16.25 MMTPA committed (7.5 + 8.25 + 0.5) [PLNG-100]; the AR lists capacity agreements of 2.5 + 1.5 + 1.0 = 5.0 MMTPA with GAIL, IOC, BPCL [PLNG-099]. The 7.5 appears to be the Qatar-linked sale block and 8.25 the regas block; not reconciled in the filings.
9. **Model description.** "We don't bring any molecule on our own" / "never take exposure of volume or price" [PLNG-030, PLNG-031] vs trading gains Rs 301 cr in Q1 FY27 and the Jan 2026 master agreement under which Petronet "shall procure LNG cargoes through its empanelled global suppliers" for MGL (AR p145, checked in text) and Feb 2026 call ("buying cargoes on their behalf"). Unresolved; flagged for the script.
10. **Utilisation rounding.** Q3 FY26 Dahej 94% (press release) vs 93.8% (Q4 call). Q1 FY27 66% vs 65.6%. Rounding only [PLNG-060, PLNG-061].
11. **Share-of-imports arithmetic.** AR MD&A quotes India imports of 26.0 (FY26) and 27.0 (FY25) MMT; PPAC gives 25.98 and 26.96. Used PPAC (owner) [PLNG-094]. Send-out (regasified) vs imports (arrived) are not the same measure.
12. **57.7 MMTPA India regas capacity.** Unclear whether it already counts Dahej's 5 MMTPA added on 31 March 2026 [PLNG-097, PLNG-098].
13. **OCR.** Seven quarterly result PDFs (Q3 FY25 to Q1 FY27) are scanned images; read with macOS Vision OCR. A few cells misread digits (e.g. "11,009.1ął"); only clean cells were used, and each column was re-checked with revenue + other income - total expenses = PBT (checked for Q3 FY26, Q4 FY26, Q1 FY27; others tie to the same-period comparative columns in later filings).

## Part C: Policy folder
1. LNG imports FY2025-26: PPAC 34,427 MMSCM (workbook updated 10.06.2026) vs PNGRB booklet 34,216 MMSCM (POL-099, POL-087). PPAC owns the number; use PPAC.
2. LNG imports FY2022-23 / FY2023-24: PPAC workbook 26,304 / 31,795 MMSCM vs MoPNG Lok Sabha answer (Jul 2024) 24,551 / 30,386 MMSCM. Different basis (provisional/DGCIS vs company data). Use PPAC, flag basis.
3. Terminal capacity: PPAC 58.5 MMTPA at 1 Nov 2026; MoPNG 57.5 (Jul 2026) after 52.5 at 31 Dec 2025; PNGRB booklet 53.5 at Mar 2026. Dates differ (Dahej 17.5 -> 22.5; Hazira 5.2 -> 6.0; Chhara added 2025). Always date the figure.
4. Dahej utilisation: PNGRB booklet FY26 91.9% on 17.5 MMTPA; PPAC Apr-Oct 2026 70.1% on 22.5 MMTPA. Not like for like (denominator changed).
5. NWG premium: gazette says 20%; a news item says 10% ($7.70). Gazette governs unless later notification found.
6. Ceiling word "ceiling": APM nomination ceiling (6.75/7.00) vs HPHT/deepwater ceiling (10.04, 9.72, 8.90, 9.89). Different documents; do not mix.
7. Delhi marketing exclusivity end: PNGRB addendum says 01.01.2012 (POL-076); a rating-agency lead said Dec 2011. PNGRB letter wins.
