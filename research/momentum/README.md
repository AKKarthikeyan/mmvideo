# India momentum strategy (NSE stocks)

Research only, not investment advice. Run: `pip install yfinance pandas` then `python3 momentum.py --universe 500 --score nse --top 30`.
Prices come from Yahoo Finance and are cached in `data/` (git-ignored); constituent lists are NSE's (`nifty50/200/500.csv`, Dec 2026).

## The strategy

1. **Monthly**, on the last trading day, score every stock in the universe:
   - `classic`: return from 12 months ago to 1 month ago (the latest month is skipped because it tends to reverse);
   - `nse`: NSE-style risk-adjusted score, the mean z-score of 6-month and 12-month return divided by 1-year volatility.
2. **Buy the top N, equal weight.** A stock qualifies only if its 12-1 return is positive; empty slots sit in cash.
3. **Regime filter:** if the Nifty 50 is below its 200-day average, hold 100% cash (6.5% a year assumed).
4. Trade the next day. Costs are 30 bps a side; post-tax figures apply 20% STCG with losses carried forward.

## Backtest, Oct 2008 to 4 Dec 2026 (after costs)

| Setup | CAGR | After 20% STCG | Worst fall | Sharpe |
|---|---|---|---|---|
| Nifty 500, `nse` score, top 30 | 36.8% | 30.0% | −22% | 1.59 |
| Nifty 500, `classic`, top 30 | 36.7% | 30.0% | −29% | 1.48 |
| Nifty 200, `nse`, top 30 | 29.1% | 23.6% | −16% | 1.34 |
| Nifty 200, `classic`, top 20 | 31.9% | 25.9% | −23% | 1.34 |
| Nifty 50, `classic`, top 10 | 23.6% | 19.1% | −23% | 1.01 |
| *Equal-weight Nifty 500 (same bias)* | 26.6% | – | −46% | 0.99 |
| *Equal-weight Nifty 200 (same bias)* | 24.6% | – | −38% | 0.93 |
| *Equal-weight Nifty 50 (same bias)* | 23.5% | – | −39% | 0.90 |
| *Nifty 50 buy & hold (+1.3% assumed dividends)* | 12.7% | – | −38% | 0.38 |

## Read this before trusting the numbers

- **Survivorship bias inflates every line.** The universe is *today's* index members: stocks that crashed out since
  2008 (Jet Airways, DHFL, Yes Bank's fall, etc.) are missing. Compare the strategy only with the equal-weight line of
  the same universe, which carries the same bias. Against that line, momentum adds about **+10 points a year on the
  Nifty 500, about +7 on the Nifty 200 and nothing on the Nifty 50**: with 50 large caps there is too little to choose from.
- **Most of the crash protection comes from the regime filter.** It roughly halves the worst fall (−43% → −23% on the
  Nifty 200) at a cost of 2 to 4 points of CAGR, and it held cash in 29% of months.
- **Turnover is about 6× a year**, so gains are almost all short-term: tax takes about 6 points a year. In a long-term
  account the gap would be smaller but still large.
- Not modelled: impact cost in Nifty 500 small caps, circuit-limit days when you cannot trade, and newly listed stocks
  (they need 13 months of prices before they can be picked).
- An honest live benchmark is the real **Nifty200 Momentum 30 index**, which has no survivorship bias; ETFs and index funds
  track it. Check its NSE factsheet before deciding whether running this yourself beats buying that fund.
