# E3 G6 review (independent fact-check of E3_script_v1.md)

Checked 2 Dec 2026 against moat60 scripts, reviews, sources/india, and the HUL pack (qpacks/HINDUNILVR/PACK.md). No web. Paths below are under ~/mm-content/contentengine/ (m60 = moat60).

**VERDICT: PASS WITH FIXES.** Most numbers match their sources. Nine items must change before voicing. The biggest are the HUL cash line (B36), the Voltas quarter and quote (B19), the Maggi "noodle market" (B24), and the unsourced HUL reasoning (B30, B35).

## MUST FIX

| Beat | Problem | Source evidence | Replacement |
|---|---|---|---|
| B36 | "turns about ninety five of every hundred profit into cash, year after year": the filing says "above 95%" for FY2026 only. "About 95" understates it, and "year after year" is an invented multi-year run. | m60/reviews/A09.md:28 (row 16: "has stayed" implied a multi-year run, fixed). qpacks/HINDUNILVR/PACK.md:892: "Cash conversion remained consistently above 95%" (FY2026 AR p.44). "Cash conversion = profit into cash" is only our gloss (A09 row 51). | "In its FY2026 report, HUL says its cash conversion, how much of its profit turns into real cash, stayed above ninety five percent." Screen: "FY2026 AR p.44". |
| B19 | "In its June 2026 quarter, its costs rose about ten to twelve percent": the source gives "this year", not the quarter. "Very close to fully" and the screen "prices ≈ +10–12%" drop the speaker's "maybe a percentage or 2 lesser, if at all". | m60/scripts/D15:17 ("10% to 12% cost figure and its 'this year' wording"); D15:35-36 quote, p.9; A03:201 full quote. | "Voltas said its costs rose about ten to twelve percent this year, and it passed on 'very close to that number', maybe a point or two less. Room AC volumes still grew about forty five percent in the quarter." Screen: "prices ≈ +9–12%". |
| B24 | "its share of the noodle market": the reports give no category or unit for the 0% and 33.3%. Only the 2016 report says "noodle category". The sentence "A name that strong pulls customers back by itself" is stated as fact. The ban also was not in force for five months: it was revoked in Aug 2015 and Maggi stayed off shelves until 9 Nov. | m60/reviews/D18.md:14 (row 4, "market share" with no category), :21 (row 11), :24 (row 24: "rests on two walls", our reading). D18:19 ("about 5 months" = empty slot, 5 Jun to 9 Nov). | "Maggi was pulled and kept off shelves for about five months. On 9 November 2015 its market share was zero. By 31 December, Nielsen figures in Nestle's report put it at a third, and the next year's report says about sixty percent. Our reading: a name that strong brings shoppers back." |
| B30 | "Going all in on the new channels could annoy the shops that built HUL": not in any source. The ₹3,500 crore is "bolt-ons" (add-on buys), not "younger brands". | m60/scripts/A09:107-109 and D03:111-120 hold only the quick-commerce team under the sales head, the ₹3,500 crore of FY26 bolt-ons (Minimalist, OZiva), and "strategy or toll payment unresolved". | "HUL set up a quick-commerce team reporting to its head of sales, and bought about ₹3,500 crore of add-on brands in FY26, including Minimalist and the rest of OZiva. Our reading: this is the kind of move that could strain its link with the shops. Whether it works is still open." (Label the first half "our reading" on screen.) |
| B35 | HUL row verdicts are unsourced. "Switching soap costs you nothing" and "rivals are big too" have no source. "Nine million shops" is HUL's distribution reach (D03:19-25), not a network effect. "Lux" and "Brooke Bond" appear in no source file. "Names parents reach for" is the article's habit-brand reading. | m60/sources/india/hul-pricing-power.txt:20 (distribution, 9 million stores). grep found no Lux/Brooke Bond in m60/sources or m60/scripts. | Fold into the "our reading" label. Row 1: "Its reach into about nine million shops is real, but it is a distribution web, not a crowd effect. Partly." Rows 2, 3 and 6: label "our judgement, no filing line" and keep each to one clause. Name only Surf Excel (A09:23). |
| B15 | "kept about four twenty as profit": it is profit after tax, standalone, and the quarter lines sit above interest and tax. Spoken as a plain sum of costs, it misleads. | m60/scripts/D05:15-17 (₹804 crore PAT / ₹19,206 crore sales, standalone, our arithmetic); D05:60-67 (14.2 minus 2.1 minus 4.8 = 7.3, then depreciation, interest and tax). | "...and it still kept about four rupees twenty as profit after tax." Screen tag: "standalone, our arithmetic". |
| B01 | "In about two years, it says it signed more than fifty thousand dealers": the two-year timeframe is not tied to the 50,000 in the source. The company said 6,600 towns in 11 months, and later "has since reported" 50,000 dealers, undated. | m60/reviews/D02.md:18 (row 6: "since reported", no date); D02:28 (11 months, 6,600 towns). The ledger itself flags "dates differ" (F16). D01:15 and D01:131 use "about two years", the older wording. | "...and says it has since signed more than fifty thousand dealers." Screen tag: "50,000+ DEALERS (company claim, undated)". |
| B21 | "Hindustan Unilever has said on calls that it cut prices": the source is one call, tagged FY2024. "Cutting prices to keep rivals out... can be a sign of strength" is our article's reading, spoken as fact. | m60/scripts/A09:23 (one FY2024 call); D03:75 ("Our article's reading: pricing power being spent"); reviews/D03.md:38 (six margins 21.4 to 22.8 confirmed). | "HUL said, on a call from its 2024 financial year, that it had cut prices in some products. Our article's reading: that can be pricing power spent on purpose. The evidence is the margin line: ..." |
| B28 | "In paints, people said there was no room for anyone new" is not in any source. "The market made room for two new players" is our article's line, but "Grasim says" is spoken over both claims. | m60/scripts/D02:39-41: Grasim's disclosure is only the ~40% capacity jump in FY2024-25. "Our article says the market absorbed two new players." | "Paints looked like a market with little room. Grasim says the formal industry's capacity grew about forty percent in 2024-25, and our article says the market made room for two new players." |

## SHOULD FIX

- B08: The SEBI cuts were to KRA charges (create ₹20 to ₹5, fetch ₹35 to ₹28), which feed CDSL's KYC arm CVL. They are not fees "CDSL can charge" (m60/sources/india/wide-moat-stocks-india.txt:30). Say "KYC record fee"; add the CVL link and "our article, 9 Aug 2026". "One fee went from twenty to five" is correct (creation fee).
- B07: Add the article's caveat that in smaller products IEX's share is "lower and far less stable" (D17:45, review row 7 required it). Say "our article says rivals hold the same licence" and "in the busiest markets".
- B11: Say "in constant currency, against a year earlier". TCS shows a deal figure (TCV), and the review asked us to say "signing deals", not "new deals" (D11 review row 7). The figures were 9.4, 10.0, 9.3 and 12 billion (D11:32), which fits "9–12". The "banks and airlines" and "plane engine" lines are not in the sources; keep them as an analogy ("like...").
- B20: "In its own words... given back" paraphrases. The quote is "gradually again transferred to trade because of intensive competition" (A03:23, p.8; the ledger says pp.5, 8–10). Quote it or say "management said".
- B25: The royalty goes to Whirlpool Properties, "a company in the parent group". The rates are 1% (years 1–5), 1.25% (years 6–7) and 1.5% (after year 7), on major appliances (D12:55-56). The filing also calls the rates "at market" (D12:125). "Rented moat belongs to the landlord" is our reading, so tag it.
- B35 and B36: HUL's FY2026 margin of 21.4% was the lowest of the six (D03:95). Say "steady, the latest the lowest of six". "Narrow" comes from our engine score of 5.30 (hul-pricing-power.txt:10), so say "on our scoring". The A09 review left the debt claim unverified (A09 review:74).
- B31: "Passes comfortably" and "fails" are the article's wording. B31's "it went round it" is flagged in D01 review as our reconciling reading (D01 review:70). Keep the OUR READING tag on screen.
- Regulatory: B41 carries the disclaimer, but it comes after a HUL "Narrow" verdict and "Watch which way that goes" (B30). Add one line to B34: "This is a learning exercise, not a view on the share." The SEBI RA question is open (DECISIONS.md:13,38). Avoid "pass/fail" scoring on a named stock without B34's label.

## Definitions (plain-language check)

- Network effect: OK.
- Switching cost: OK.
- Cost advantage: OK. B16 correctly separates cheap from low cost.
- Pricing power (B18): add "without losing many customers"; "without losing customers" is too strict.
- Intangible assets (B23): a name keeps rivals out only if it is trusted. Add "a trusted name", and note that licences and patents are legal barriers.
- Efficient scale (B27): add "and prices and profits fall for both". Otherwise the "both struggle" explanation is incomplete.
- Counter-positioning (B29): OK. Say "its own customers", not "children stop walking", if the scene is cut for time.

## Verified as matching

- B07 80–85% ("we have always been maintaining 80-85% market share", analyst meet 24 Jul 2026).
- B08 ₹20 to ₹5.
- B15 2.1 and 4.8.
- B20 4–5% hike.
- B21 range 21.4–22.8 and six years.
- B24 0%, 33.3% and about 60%.
- B25 1% to 1.5%.
- B28 40%.
- B30 ₹3,500 crore, 19 Feb 2026 call, quick-commerce team.
- B32 "unattacked" (D20:110).

## Could not verify

- B09, B13, B17, B22, B26 (E1 "rooms" and tour names).
- B36 HUL "no debt worth discussing" is only the article's line.
- Primary text not held locally: TCS Q2 FY27, DMart press release, IEX analyst-meet PDF, Rupa and Voltas transcripts (only article quotes), SEBI circular, Whirlpool NSE filing, Nestle AR pages.
- B35 "nine million shops" is the article's count. B29 and B30 "ten-minute delivery apps": the quote is from a 25 Aug article (A09:204).
- B41: next-video slot "E6, 22 Dec" and whether the channel can claim "every case file ends on this card" (production claim).
- SEBI RA status: AK to decide.
