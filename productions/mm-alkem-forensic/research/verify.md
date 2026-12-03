# mm-alkem-forensic: independent verification (G6), 1 Dec 2026

Verifier: a fresh Claude Code session (fact-checker role) that did not do the research, on the Mac Mini. "PDF p" is the PDF page (1-based). Method: every claim script.json cites (23) and every spine claim (28; union = 31 claims) was re-opened on the saved PDF with a fresh `pdftotext -layout` extraction (not the researcher's `.pages.txt`), quote matched on the locator page after normalising spaces and punctuation, and each number, date and period read from the page. Absence claims re-run by me. Nothing in claims.jsonl needed editing.

Result on the claim side: 31 of 31 confirmed. Every evidence quote was found on its locator page (50 of 50 entries; the two absence entries are search records, see below).

## Calculations re-run (all reproduce)
| Figure | Inputs | Result |
|---|---|---|
| 15.81 cr vs Q2 FY27 revenue (ALK-032) | 15.81 / 4,551.99 cr (S04 p6: 45,519.9 mn) | 0.347% (0.35% on screen) |
| 15.81 cr vs Q2 FY27 profit after NCI (ALK-033) | 15.81 / 675.34 cr (S04 p6 item 11a: 6,753.4 mn) | 2.341% |
| 22.81 cr vs revenue / profit (ALK-034/035) | 15.81+7 | 0.501%; 3.378% |
| 5 cr vs revenue / profit (ALK-036/037) | | 0.110%; 0.740% |
| 10.81 cr vs revenue / profit (ALK-038/039) | 15.81-5 | 0.237%; 1.601% |
| 15.81 cr vs FY26 revenue (ALK-040) | / 14,712.27 cr | 0.107% |
| 21 Oct to 30 Nov (ALK-041) | calendar | 40 days |
| Net cash 49,054 mn (ALK-028) | /10 | Rs 4,905 cr |
| EBITDA margin (ALK-029) | 10,252 / 45,520 | 22.52%, matches 22.5%; Q2 FY26 23.0% gives the 50 bps drop |

## Per-claim results (spine and cited)
C = Confirmed. All are "Alkem says" claims unless noted.

| Claim | Source, PDF page | Result |
|---|---|---|
| ALK-001 | S01 p1 | C. Report dated 30 Nov 2026, from Grant Thornton Bharat LLP; filing signed 30 Nov (stamp 20:13). |
| ALK-002 | S01 p2 | C. "Independent Investigator", appointed by the Audit Committee. |
| ALK-005 | S01 p2 | C. Scope sentence exact: alleged misappropriation of funds, former employee's involvement in IT and cybersecurity procurement and vendor relationships. |
| ALK-006 | S01 p2 | C. "a fraudulent scheme involving the Company's former Chief Information Security Officer". |
| ALK-007 | S01 p2 | C. "certain IT and cybersecurity procurement and vendor selection processes" and "certain vendors" (the word "certain" matters, see beats). |
| ALK-008 | S01 p2 | C. Quote exact. Filing says "instances ... through practices including", so the list is not exhaustive. |
| ALK-009 | S01 p2 | C. "certain vendors subsequently made payments, directly or through intermediary entities, into bank accounts associated with" him and related persons/entities. The filing says "directly or through", not that some did each. |
| ALK-010 | S01 p2 | C. "payments aggregating approximately INR 15.81 crore were identified as having been received from certain vendors". |
| ALK-012 | S01 p2 | C. "potential further payments aggregating approximately INR 7 crore, which may be in addition to" 15.81; corroboration "currently under process". |
| ALK-013 | S01 p2 | C. Exact; it is Alkem's Annexure A summary, not the report text. |
| ALK-014 | S01 p2 | C. "the Former Employee has refunded INR 5 crore to the Company". Filing does not say what the 5 crore is set against. |
| ALK-015 | S01 p2 | C. "has admitted in writing his involvement in the fraudulent scheme". |
| ALK-016 | S01 p3 | C. List is: IT and cybersecurity procurement, vendor selection, competitive bidding, technical evaluations, conflict-of-interest mechanisms. No "second signature" or "people who check each other". |
| ALK-017 | S01 p3 | C. |
| ALK-020 | S02 p1 | C. 21 Oct 2026, Audit Committee, "recent incident involving alleged misappropriation of funds by a former employee". Role not named. |
| ALK-022 | S02 p1 | C. Grant Thornton Bharat LLP, "Name of the entity initiating the forensic audit". |
| ALK-023 | S02 p1 | C. "preliminary ESI ... review and market intelligence over procurement done by a former employee ... and independently investigate the suspected irregularities in certain transactions affecting the Company". |
| ALK-025 | S04 p6 | C. Revenue from operations Q2 FY27 45,519.9 mn (first column: 30.09.2026, Rs million) = 4,551.99 cr. |
| ALK-026 | S03 p2; S04 p6 | C. 6,753 mn (item 11a owners 6,753.4); down 11.7%. |
| ALK-027 | S04 p6 | C. FY26 147,122.7 mn (column 31.03.2026, audited). |
| ALK-028 | S03 p2 | C. "Net Cash stood at INR 49,054 mn (as on 30 September 2026)"; definition not given. |
| ALK-029 | S03 p2, p9 | C. EBITDA 10,252 mn, margin 22.5% ("EBITDA margin"), down 50 bps YoY. |
| ALK-030 | S04 p9 | C. Note 2: Audit Committee 11 Nov, Board 12 Nov 2026, "unmodified review report". |
| ALK-032 | S01 p2; S04 p6 | C. Derived, reproduces; revenue is only a yardstick, the payment period is not stated (claim says so). |
| ALK-042 | S03 p4 | C. "sixth - largest pharmaceutical company in the Indian market", "50+ years". Alkem's own About line. |
| ALK-053 | S07 p1 | C. Dr. Amrut Naik, Board 3 Nov, effective 11 Nov 2026. |
| ALK-054 | S08 p1 | C. Mr. Gopal Kothari, Board 12 Nov, effective 2 Dec 2026. |
| ALK-055 | S05 p1 | C. Warning letter dated 18 Nov 2026, Amaliya Daman; letter dated 19 Nov 2026. |
| ALK-057 | S05 p2 | C. "no material impact on current operation, financial or other activities of the Company". |
| ALK-060 | S04, S03, S05, S06 | C, absence re-run (below). |
| ALK-076 | S01 | C, absence re-run (below). |

Spine claims not cited by the script (ALK-002, 017, 026, 027, 053, 054, 055, 057) also confirmed above.

## Absence claims re-run
- ALK-060: fresh pdftotext of the Q2 results filing (35 pages, includes presentation), the press release and presentation (21), the Daman filing (2) and the earnings call transcript (18). Text layers complete (only the cover pages are image-heavy; I looked at the cover). Case-insensitive on text and on text with all spaces removed (the deck has letter-spaced lines): forensic, misappro, ciso, information security officer, vendor, fraud, investigat, former employee, irregular, cyber, procurement, embezzl, whistle: 0 hits in all four. "Audit committee" appears twice in the results filing, both in the review/approval note and Board notes, unrelated. CONFIRMED.
- ALK-076: the 30 Nov filing (3 pages): searched loss, provision, period, overpa, write, damage, cost: 0 hits. The only company-side money in it is "refunded INR 5 crore to the Company". No statement of Alkem's own loss, period, or provision. CONFIRMED.

## Script beats

### MUST FIX (wording; claims themselves are right)
1. s01d. Flat voice assertion, no attribution, and over-reaches ALK-007/009. "He had been steering who got Alkem's IT business" says all IT business; the filing says "certain" processes and vendors, and it is Alkem's summary of the audit. Suggest: "Alkem says the audit found he influenced certain IT buying decisions and helped certain vendors win business. And that certain vendors paid money into accounts linked to him." (Screen "LINKED TO HIM" is fine.)
2. s04b. "Alkem did not pay him fifteen crore" is an affirmative statement the filing does not make. ALK-009 note: the filing does not say Alkem paid him, nor that it did not. Suggest: "The filing says vendors paid him the fifteen crore. It does not say Alkem did." Also "fifteen" should be "fifteen point eight".
3. s04c. "So fifteen crore is not what Alkem lost" contradicts the unknown the film itself states in s04e ("could be more ... or less") and ALK-076 (loss not stated). Suggest: "So the fifteen point eight crore is not stated to be what Alkem lost. And the filing does not say what Alkem lost."
4. s06e. "the person whose job was to guard Alkem's systems was, the audit says, the one steering who sold to them": the CISO's duties are not in any claim (the filing gives the title only), "the one" implies sole control, "who sold to them" over-reaches "certain vendors". Suggest: "And in this case, Alkem says the audit found that its former Chief Information Security Officer influenced which vendors won certain IT business."

### SHOULD FIX
- s01b: spoken "one of India's biggest medicine makers" has no "Alkem says" (the screen has it). Suggest: "Alkem Laboratories, which calls itself the sixth-largest medicine maker in India's market". 
- s01e / s03a: "About fifteen point eight crore rupees" / "Vendors paid": add "the audit identified" and "certain vendors" ("identified as having been received"). Optional: ALK-011, the figure rests partly on bank statements the former employee provided.
- s02b: attribute ("Alkem said Grant Thornton Bharat would review the buying he had done"). Filing also says "suspected irregularities in certain transactions".
- s02e: "influence over which IT and cybersecurity vendors were chosen" over-reaches; use "influence over certain IT and cybersecurity buying and vendor-selection processes" and add "the filing says".
- s03c: "Another seven crore or so is still being checked": filing says "potential further payments ... may be in addition". Suggest: "A possible further seven crore or so is still being corroborated."
- s03f: "Fifteen crore" should be "Fifteen point eight crore" (0.347% is of 15.81). Add that the payments' period is not stated, so the quarter is only a size yardstick (ALK-032 note).
- s03g: add "Alkem says it had ... of net cash" (attribution in the line); "In money terms, this barely registers" is opinion inside a fact beat, move it to a verdict/our-reading line.
- s04f: Annexure A is Alkem's summary, so "Alkem's summary of the audit warns". Finish the quote: "...the entire quantum associated with the former employee's conduct."
- s05b: say "Alkem's results filing, investor presentation and analyst call" (the call was 18 Nov); consider noting the 21 Oct audit start had already been disclosed separately, so the point is about the results documents, not the exchange.
- s06d: "exactly those" is too strong; the filing does not mention checks by a second person (icon SECOND SIGNATURE). Say "including".
- s07b: "The scheme sat in one corner" asserts a limit the filing does not state (and s08b says how far it went is unknown). Suggest "As filed, the scheme is described only in IT and cybersecurity buying."
- s07c: "disclosed what it found" -> "disclosed a summary of what it found".
- s08c: Alkem reports an EBITDA margin, not an "operating margin"; "last quarter" -> "the July to September quarter". Say "EBITDA margin".
- s02a: claims list repeats ALK-020; s02c could cite ALK-041 (the 40-day derived claim).

No other beat conflicts with the evidence. Beats labelled our reading / our arithmetic / question / counter / verdict / illustration do not contradict any claim except as noted for s07b. Screen numbers (₹15.81 CR, ~₹7 CR, ₹5 CR, ₹4,552 CR, 0.35%, ₹4,905 CR, 22.5%, 6TH LARGEST, dates 21 OCT / 12 NOV / 30 NOV) all match.

G6: PASS
