# Deep dive: how India's well-known option sellers trade, tested on real NSE prices

Research only, not investment advice. Backtest: real NSE option closing prices (bhavcopy), Feb 2019 to 4 Dec 2026,
1 lot, after Indian charges and slippage, daily closes only. Code: `strategy_lab.py`; full grid: `data/lab_grid.csv`
(regenerate with `fetch_bhavcopy.py`). "% a year" is on Rs 5 lakh capital.

## What they say they do (public sources, our reading)

**P R Sundar** (Chennai; YouTube and courses; option seller with very large capital)
- Option selling run "as a business", with large capital; not suited to small investors, in his own words.
- Positional, mostly monthly, selling out-of-the-money options and managing the trade.
- Dec 2023: said he would focus more on option *buying* after the elections.
- May 2023: settled a SEBI case over paid investment advice without registration, without admitting or denying:
  about Rs 6.07 crore disgorgement plus Rs 46.8 lakh in settlement, and a one-year bar from the securities market.

**Mitesh Patel** (@Mitesh_Engr; posts and interviews, mostly 2019–2021)
- Mostly weekly Bank Nifty; sells strangles only when India VIX is below 15 and the market is sideways.
- Sells about 1% beyond last week's high (calls) and low (puts); exits when those levels break.
- Rolls the winning side towards the market ("the strangle becomes a straddle"); mostly unhedged, directional.
- Puts about 25–30% of capital into this trade.

**The "9:20 straddle" crowd** (algo platforms and courses)
- Sell an at-the-money straddle at 9:20 am, with a 20–25% stop on each leg, close by 3:15 pm. This needs intraday
  data; the test below is a daily-close weekly version, so it is only indicative.

**Rule changes that matter since:** Bank Nifty weekly options ended in Nov 2024 (only Nifty has weeklies);
lot sizes rose (Nifty 65, Bank Nifty 30 in Dec 2026); SEBI's FY25 study found 91% of individual F&O traders lost
money, a total of Rs 1.06 lakh crore.

## What the real prices say

Each style was tested over several settings. "Both halves" means profitable in 2019–22 **and** 2023–26.

| Style | Settings | Best % a year | Typical worst fall | Profitable in both halves |
|---|---|---|---|---|
| **Sundar-style monthly strangle, stop on each leg** | 12 | +5.5% (Nifty) | −3% to −15% | **12 of 12** |
| Sundar-style monthly strangle, **no stop** | 6 | +0.6% | −15% to −75% | 1 of 6 |
| Sundar-style with protective wings (2% further out) | 18 | +1.0% | −3% to −19% | 2 of 18 |
| Mitesh-style weekly strangle | 16 | +2.1% | −8% to −57% | 1 of 16 |
| Weekly ATM straddle, per-leg stop (daily-close version) | 12 | +9.4% | −19% to −50% | 3 of 12 |
| Our earlier bear call spread (short bias) | 54 | +1.2% | −5% to −23% | 0 of 54 |

### The one style that held up: monthly far strangle with a stop on each leg

Rules (best robust setting, Nifty):
1. The day after monthly expiry, sell one Nifty call about **5% above** spot and one put about **5% below**
   (about one standard deviation, from India VIX). The typical credit was about 120 points (Rs 7,700 a lot).
2. **Stop on each leg:** if a sold option's price reaches **3× what you sold it for**, buy it back. Keep the other leg.
3. Otherwise hold to expiry. No adjustments, no wings.

Result, 1 lot: **+5.5% a year (about Rs 27,000), profitable in 7 of 8 years, worst fall −8.6%**.

| Year | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
|---|---|---|---|---|---|---|---|---|
| Rs, 1 lot | +11,300 | +20,600 | +29,000 | +48,500 | +22,400 | +60,500 | −5,200 | +26,300 |

**The stop is everything.** The same strangle without stops won 91% of months, then lost Rs 97,000 in March 2020
and Rs 68,000 in Oct 2026 on one lot. Without stops, Bank Nifty strangles lost up to Rs 2.1 lakh in one month.

## Honest caveats

- **This is not short selling.** The strangle is market-neutral: it profits when the index stays in a range. The
  pure short-bias trade (selling calls) lost money in every setting since 2019.
- **Naked legs carry gap risk.** The stop is tested on daily closes. On a gap day (March 2020; 4 June 2024 election
  result day) the real loss can be much larger than the stop. The worst stopped month was −Rs 34,000 (−7%).
- **Margin:** a naked Nifty strangle needs about Rs 2–2.5 lakh per lot, so Rs 5 lakh supports 1 lot comfortably
  and 2 at most. At 2 lots, expect about 11% a year and falls near 17%.
- **Returns are modest.** About 5.5% a year on Rs 5 lakh at 1 lot is below a fixed deposit; leverage raises both
  return and risk. Buying a Nifty index fund returned about 12–13% a year over the same period.
- **Fitting risk:** 66 settings were tested. The best number is optimistic; trust the family result (12 of 12
  positive in both halves), not the single best setting.
- The styles are our reading of public posts and interviews, not the traders' full or current rules. Their own
  results are not public and are not verified here.

## Sources

- SEBI settlement order, 25 May 2023 (Mansun Consultancy, P R Sundar, Mangayarkarasi Sundar):
  https://www.sebi.gov.in/sebi_data/attachdocs/may-2023/1685095933750.pdf
- Zee Business on the SEBI action: https://zeebiz.com/market-news/news-in-a-first-sebi-bans-finfluencer-pr-sundar-for-violating-investment-adviser-norms-mansun-fine-settlement-237403
- Business Today, Dec 2023, Sundar on moving to option buying: https://www.businesstoday.in/markets/market-perspective/story/will-focus-on-option-buying-in-2024-says-finfluencer-pr-sundar-stick-to-long-term-investments-advise-netizens-409776-2023-12-17
- Mitesh Patel on strangle selling (X, 2019): https://x.com/Mitesh_Engr/status/1094442507595788288
- Summary of Mitesh Patel's positional method (Thread Reader): https://threadreaderapp.com/thread/1411611006535487490
- 9:20 straddle with 20% per-leg stop: https://unofficed.com/courses/the-straddle-bot/lessons/quantitative-approach-to-banknifty-options/
- SEBI FY25 F&O study coverage (91% lost money): https://www.business-standard.com/markets/news/net-losses-of-traders-in-fo-widens-in-fy25-sebi-study-125070701221_1.html

## Can option selling make 36% a year on Rs 5 lakh? (tested 5 Dec 2026)

Two ways to earn more from the same margin, real prices, 1 lot:
- **Nifty weekly far strangle with a stop on each leg:** all 9 settings profitable in both halves. Best:
  short strikes about 0.75 standard deviations out (roughly 1.5–2% each side), stop at 3x the sale price:
  **+10.7% a year, worst fall −17%, worst week −Rs 46,600** (2019–22: +4.4% a year; 2023–26: +17.1%).
- **Nifty + Bank Nifty monthly strangles together, 1 lot each:** +10.9% a year, worst fall −22%; the two move
  together (monthly P&L correlation 0.59), so combining adds little safety.

Scaling the best weekly setting (returns and falls grow with lots; margin about Rs 2–2.5 lakh a lot):

| Lots | % a year | Worst fall | Worst week | Margin needed |
|---|---|---|---|---|
| 1 | ~11% | ~−17% | −Rs 47k | ~Rs 2.2 lakh |
| 2 | ~21% | ~−35% | −Rs 93k | ~Rs 4.4 lakh (all of the Rs 5 lakh) |
| 3–4 (needed for 36%) | ~32–43% | ~−52% to −70% | −Rs 1.4–1.9 lakh | Rs 6.6–8.8 lakh: **not possible** |

**Conclusion: 36% a year is not supported by any rule tested on 2019–2026 prices.** It needs 3–4 lots, more margin
than Rs 5 lakh provides, and a likely fall of more than half the account along the way.
