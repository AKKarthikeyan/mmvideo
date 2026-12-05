# Option-selling plan: target 12–15% a year on Rs 5 lakh

Research and practice only, not investment advice. Decided 5 Dec 2026.
Paper month: Wed 9 Dec 2026 to Wed 6 Jan 2027. Real money: from January 2027, only if the checks at the end pass.

## Where the 12–15% comes from

| Part | Capital | Expected | Source |
|---|---|---|---|
| Weekly Nifty far strangle, 1 lot | about Rs 2.2–2.5 lakh margin | about 10–11% on Rs 5 lakh | real NSE prices 2019–2026 (`STRATEGY_DEEP_DIVE.md`) |
| Rest in a liquid fund (pledge it as collateral if your broker allows) | about Rs 2.5–3 lakh | about 6–7% on that part = 3–4% on Rs 5 lakh | typical liquid fund yields |
| **Total** | Rs 5 lakh | **about 13–15% a year, before tax** | |

Expect bad stretches: the backtest's worst fall was **−17% (about −Rs 85,000)** and its worst week −Rs 46,600.
2019–22 earned only about 4% a year from the strangle; 2023–26 about 17%. Returns are lumpy.

## The trade: weekly Nifty far strangle with a stop on each leg

1. **When:** every Wednesday, the day after the Tuesday weekly expiry, between 3:00 and 3:20 pm.
   (If Wednesday is a holiday, Thursday.)
2. **What:** run `python3 strangle_signal.py` for the strikes. It sells, 1 lot each, the call and the put about
   0.75 standard deviations away for the days to expiry (roughly 1.5% each side when India VIX is about 15).
3. **Stop on each leg:** right after the fill, place a stop-loss **buy** order at **3x the price you sold at**,
   for each leg separately. If one leg stops out, keep the other leg to expiry.
4. **Expiry day (Tuesday):** let both legs expire, unless a sold strike is within 0.5% of spot: then close it
   before 3:15 pm.
5. **One lot only.** Never add lots after a loss to "make it back".

## Risk rules

1. Skip the week's entry if a big event falls before expiry: RBI policy, Union Budget, election results, US Fed
   decision. Sit in cash that week.
2. Skip if India VIX is above 25 (panic markets: premiums are rich but gaps are violent).
3. Monthly stop: if the month is down Rs 30,000 (6%), no new trades until next month.
4. A stop is a market order the moment it is hit. Never cancel or move a stop further away.
5. Gap risk is real: on days like March 2020 or 4 June 2024 the price can jump past your stop. That is why
   size stays at 1 lot until the account has grown.

## Paper month: how to do it

- Use the live option chain. Sell at the **bid**, buy at the **ask**, not the last price.
- Record every trade in `journal.csv` (copy `journal_template.csv`): put the call strike in `short_strike`,
  the put strike in `long_strike`, `setup` = `strangle`, and each leg's entry and exit price in the price columns
  (call in `short_*`, put in `long_*`). Add whether you followed the rules (Y/N) and how you felt.
- Every Friday, send the journal output here for review.

## Ready for real money when

- 4 weekly trades entered on time, with zero rule breaks.
- Every stop that was hit was taken at once.
- Margin checked in your broker's calculator and covered with room to spare (at least Rs 1 lakh unused).
- You have read the worst-case numbers above and can accept a Rs 45,000 losing week without breaking a rule.

## Rejected after testing (see `STRATEGY_DEEP_DIVE.md`)

- Bear call spreads (the short-bias trade): no edge in any of 54 settings since 2019.
- Strangles without stops: 91% win rate, then single months losing Rs 70,000–2,00,000 a lot.
- Aiming for 36%: needs 3–4 lots, more margin than Rs 5 lakh, and likely falls above 50%.
