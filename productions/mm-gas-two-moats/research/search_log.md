# mm-gas-two-moats: search log

Converted 24 Nov 2026 (research role, Mac Mini over ssh) from three research logs written on 19 Nov 2026 (originals below, unchanged). The conversion searched nothing new except the gap-fills for the script's blocked lines, each inside the sources already saved or one official alternative (PNGRB documents already saved). No news, broker or aggregator figure is used.

Examined sources: 190 saved files (109 cited in claims; the rest were downloaded and not used). Tier P: 190 (company filings and call transcripts P4; PNGRB, MoPNG, Lok Sabha and PPAC price notices P2; PPAC data P4). No tier X evidence.
Saturation: yes. Each original lead recorded that its last documents added nothing new (IGL log, "Last three documents opened added nothing new"; Petronet and policy logs end in dead ends listed below); the conversion's gap-fill reads each found their answer in sources already held, and no new source was needed.

## Category 1
Patents: not applicable (an analysis film, not an invention story). Nothing searched.

## Category 2
Newspapers from the time: not used as evidence. Press reports of management remarks (Baird Maritime, PGJ, India Shipping News, ChemAnalyst, Energy News, Maritime Professional) were listed only so each could be checked against a filing; none is evidence (CALLS_AND_INTERVIEWS.md).

## Category 3
Digitised books and periodicals: not applicable.

## Category 4
Journals: not applicable. The two PNGRB staff papers (Dec 2024 LNG case study, Dec 2025 regas paper) are listed under Category 7 and carry the authors' views.

## Category 5
Archives and company records: NSE corporate-announcements API for IGL (Apr 2022 to Nov 2026) and Petronet (Jan 2025 to Nov 2026); company investor pages (iglonline.net via the browser pane; petronetlng.in); BSE not needed.

## Category 6
Oral histories and interviews: management calls (eight IGL and eight Petronet transcripts, read in full for Q2 FY27); no standalone interview by IGL's MD or Petronet's CEO found on either company's site or in a filing.

## Category 7
Official records: PNGRB (CGD authorisations, exclusivity and authorisation regulations, statistical booklet, case studies, landmark judgments), MoPNG (gas pricing and allocation policies, 7 Apr 2023 gazette), PPAC (monthly domestic gas price notices Apr 2023 to Nov 2026, ceiling notices, LNG imports), Lok Sabha written answers (sansad.in). Dead ends are in the original policy log.

## Category 8
The companies' own publications: annual reports (IGL FY22-FY26, Petronet FY22-FY26), investor decks (IGL), press releases and results (Petronet), results filings (both).

## Category 9
Data owners: PPAC LNG import workbooks and monthly gas report; PNGRB statistical booklet; company filings.

## Category 10
Original language: all sources are English-language filings and government documents; no Hindi or Gujarati source was searched.

## Conversion gap-fill reads (24 Nov 2026)
| Line | Where looked | Result |
|---|---|---|
| s01b | Petronet Q2 FY27 press release and call p.3; Q4 FY26 results (OCR) | PLNG-135, PLNG-136 |
| s02a | PNGRB statistical booklet p.15; PNGRB Dec 2025 regas paper p.5, p.15; PPAC snapshot; Lok Sabha AU1991 (no Qatar split found) | POL-113, POL-114 |
| s02b-c | PNGRB Dec 2025 regas paper p.7; Petronet AR FY26 p.195 and FY25 p.147 | POL-115, PLNG-138 |
| s04b | IGL AR FY26 p.15, p.76; IGL Q1 FY27 call p.10 | IGL-123, IGL-124 |
| s04c | IGL Q1 and Q2 FY27 calls | IGL-122 |
| s10c | IGL-070, IGL-069, POL-033 re-read; no new source | IGL-125 (script change needed) |
| s11b | IGL Q2 FY27 call p.7 | IGL-121 |
| s06b | PLNG-130, PLNG-043, PLNG-134; Q2 FY27 transcript | PLNG-137 (script change needed) |

# Original search logs (unchanged)

## Part A: IGL folder
Date of work: 19 Nov 2026. Environment: Mac Mini over ssh; browser pane used only for IGL's own website pages that curl cannot load.

#### Read first
- /Volumes/DarwinSSD/AGENTS.md (channel handover) and RESEARCH_RULES.md (Moat Atlas): read before starting.

#### Documents already in sources/ at start
- IGL1_30102026194508_IGLUFRSep2026.pdf (Q2 FY27 results, 17 PDF pages; text layer poor, arithmetic-checked), IGL1_03112026203827_Earning_Call_audio_link_intimationQ2.pdf.

#### Searches and fetches (all)
1. curl iglonline.net/ and /investors -> returns a JavaScript browser-fingerprint page, not content. Not bypassed. Dead end for curl; the uploads/ file path works with curl (PDF, xlsx, pptx, mp3).
2. mp3 link in the 3 Nov 2026 intimation: returned 200 (6.9 MB) on 19 Nov; downloaded to /tmp, examined only for existence, deleted. Not used because IGL filed the transcript (6 Nov 2026).
3. NSE corporate-announcements API for IGL (nseindia.in after 301 from .com): Oct 2024 - Nov 2026 (118 rows) and Apr 2022 - Oct 2024 (135 rows). Saved as nse_announcements_*.json. Used to find results, transcripts, Reg 30 letters, annual reports.
4. Downloaded results for Q2 FY25 to Q1 FY27, FY22-FY26 annual results, eight transcripts (links inside the NSE letters, hosted at iglonline.net/uploads), Reg 30 letters on gas allocation (Oct 2024, Nov 2024, Jan 2025, Apr 2025), PNGRB order letter (25 Apr 2023) and IGL replies (22 May 2023), annual reports FY22-FY26.
5. BSE API: not used (NSE gave complete listing).
6. Web search: "PNGRB Indraprastha Gas Delhi NCT authorisation marketing exclusivity infrastructure exclusivity expiry date pngrb.gov.in" -> returned rating-agency PDFs (CARE, ICRA), a 2016 news item, a Nov 2026 news item, an NGS India item. None opened or used as evidence. They gave leads only (dates differ from PNGRB; see conflicts C6, myths 8).
7. pngrb.gov.in (curl): home, cgd-auth.html, regulation-cgd.html, data-bank, public-notice, whats-new, cause-list, statistics, MWP, guideline JS data files. Downloaded: CGD authorisation JSON (all areas), PNGRB Exclusivity Regulations 2008 (post-2015 amendment), public notice of 4 Mar 2024 on expired exclusivity, Delhi 99.01 authorisation letters (scanned, OCR with macOS Vision), Noida, Ghaziabad, Faridabad-1, Gurugram-1 files. Searched notices 2024-2026 for 'exclusivity', 'Delhi', 'IGL': nothing newer than the 4 Mar 2024 list.
8. iglonline.net pages read in the Claude browser pane (normal page loads, no check bypassed): home (stations/PNG counts at 31 Oct 2026), /cng-png-prices (prices at 19 Nov 2026), /latest-presentation (only two decks), /annual-reports (links FY15-FY26). Text saved as IGL_website_*.txt.
9. Downloaded from iglonline.net/uploads: CNG price chronology xlsx (two versions), executive summary Feb 2026 (image PDF, not read), investor decks (Jun 2025, Q2 FY26; chart data read from pptx chart XML), annual reports FY22 and FY23.
10. Searched transcripts/ARs for: exclusivity, common carrier, third-party access, price hike, EBITDA per scm, APM/NWG/HPHT, spot, EV, DTC, expiry, tariff. Hits recorded in claims.
11. Not found: any IGL-filed investor deck for Q2 FY27 (IGL files 'performance indicators' inside the results PDF instead); Q4 FY26 call transcript; any post-2024 PNGRB expiry list; Delhi infrastructure-exclusivity end date.

#### Last three documents opened added nothing new
Faridabad-1/Gurugram-1 PNGRB file (added claims 98, 109 only), FY22 AR p65 (consistent with FY24 text), TR_Q1FY27 (already covered in Q2 call).

## Part B: Petronet folder
All fetches from the Mac Mini with a browser user agent. Nothing from a search result, news piece, broker note or aggregator was used as a figure.

| # | What | Result |
|---|---|---|
| 1 | Read the two files already in sources/ | Q2 FY27 board-outcome PDF was truncated (0 pages); audio intimation PDF is a link-only letter |
| 2 | NSE archive URL for the Q2 FY27 outcome | Full 7,399,137 bytes, 15 pages; replaced the truncated copy |
| 3 | petronetlng.in home, /investors, /investor-relations | /investor-relations 404; /investors lists press releases |
| 4 | petronetlng.in /financial-performance, /annual-report, /press-release, /shareholders-information, /disclosures-under-regulation-46-of-the-lodr | Annual-report page links FY22-FY26 PDFs; Reg 46 page points to /transcripts, /audio, /investor-conference-meet |
| 5 | /transcripts | 19 filed transcripts, Nov 2026 back to May 2022; downloaded eight (Jan 2025 to Nov 2026) |
| 6 | /audio | Audio MP3 links only; not downloaded (filed transcripts exist) |
| 7 | /investor-conference-meet (presentations) | Section is empty: no investor presentation file found. Dead end |
| 8 | Annual reports FY2021-22 to FY2025-26 | Downloaded all five (268 to 432 pages) |
| 9 | Press releases on petronetlng.in (/w/press-release-...) | Q1 FY26 to Q2 FY27 downloaded; quarterly volumes and utilisation |
| 10 | NSE corporate-announcements API for PETRONET, 1 Jan 2025 to 19 Nov 2026 (cookie + Referer) | 190 announcements. Downloaded the seven results filings, GST writ, Gruner term sheet, ONGC/MGL release, rupee-term-loan, CRISIL rating |
| 11 | NSE results API (/api/corporates-financial-results) | Returned XBRL links only up to Jan 2025; stale. Dead end for later quarters |
| 12 | Scanned results PDFs (7 of them) | Text layer empty; read with macOS Vision OCR via a Swift script; rapidocr failed (no onnxruntime) |
| 13 | PPAC site (ppac.gov.in) LNG imports page | Downloaded NG-H (historical xlsx, parsed) and NG-C (current xls, not parsed). Terminal-wise paths guessed: 404 |
| 14 | NSE announcement 5 Nov 2026 "press release 3 Nov 2026" | Newspaper clippings of the call as images; news, not used. Not saved as evidence |
| 15 | NSE announcements 30 Oct 2026 (GST SCN) and 22 Oct 2026 (Gruner CBG JV) | Read and used |
| 16 | Search for a PNGRB/MoPNG terminal list | Not attempted in this run (see open_questions) |

Rule check: no web-search result was used as a figure; no third-party recording was downloaded.

## Part C: Policy folder
Fetching: all from the Mac Mini with curl; PDFs read with PyMuPDF; scanned PDFs read by macOS Vision OCR (scans flagged "OCR" in claims).
- ppac.gov.in/natural-gas/gas-price pages 0-10: found 89 notices; downloaded Apr 2025-Nov 2026 monthly notices, HPHT ceiling notices, Apr-May 2023 notices.
- ppac.gov.in all-govt-not-laws pages 0-12: no 2023 gazette (found only 2014 guidelines, 2018 rules). Dead end; used MoPNG site instead.
- mopng.gov.in/en/natural-gas/policies-guidelines: found 7 Apr 2023 gazette, modalities, CGD allocation guidelines (2013-2026).
- mopng.gov.in/en/page/21 (orders): only 2010-2020 items. No 2026 supply order text there. Dead end.
- ppac.gov.in all-circular-notices, all-imp-news, all-whats-new: no pooled-gas-price or allocation notice.
- ppac.gov.in/natural-gas/import, consumption, production, sectoral, CGD network, pipeline: tables sit behind direct xlsx links; got LNG import workbooks (FY12-FY27), CGD network and sectoral files.
- PPAC reports: Monthly Gas Report Sep 2026, Snapshot of India's Oil & Gas (Nov 2026 edn, Oct data), Flash report Oct 2026, ICR Sep 2026, ICB ratio Nov 2026.
- pngrb.gov.in: regulation-cgd.html (auth + exclusivity regs and amendments), cgd-auth.html data file (GA 99.01 Delhi), CaseStudies PDFs (Dec 2024 LNG study, Dec 2025 CGD paper), Statistical Booklet Sep 2026, Landmark Judgments Jun 2026.
- sansad.in API (qetFilteredQuestionsAns, Lok Sabha 18, sessions 1-8): listed 597 Petroleum-ministry questions; downloaded AU4661, AU6242, AU6432, AU1991, AU642, AU2061, AU2058, AU38, AU1952, AS268.
- Web searches (to find documents only): Parikh formula, CGD APM cuts, Supply Order 2026, PNGRB exclusivity, IGL Delhi exclusivity, Rajya Sabha Q&A. Search snippets and news were NOT used for any figure.
- Dead ends: eparlib.sansad.in Standing Committee report (connection timed out from Mini); sansad.in AU939 Rajya Sabha (HTTP 500); Rajya Sabha question archive not queryable by plain curl; PIB releases not fetched (rule); PNGRB expert committee report (Nov 2025) not found on pngrb.gov.in; PNGRB original 2008 PDF for IGL "Central Govt authorisation 15 May 2008" letter not found; Delhi HC 2025 file (W.P.(C) 8902/2024 batch) is a cause-list order, no use.
- Delhi HC IGL-vs-PNGRB 2016 exclusivity order: text not reachable.
