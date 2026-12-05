# Paper-trading plan: selling options with a short bias (Nifty, Bank Nifty)

Research and practice only, not investment advice. Paper month: December 2026 to early January 2027; then Rs 5 lakh real.

## The one trade: bear call spread (defined risk)

Sell an out-of-the-money call, buy a higher call as protection. You keep the credit if the index stays below the sold
strike at expiry: you win when it falls, stays flat or rises a little. The most you can lose is fixed at entry:
`(width - credit) x lot size x lots`. **No naked option selling, ever**: one gap day can take more than the account.

| | Nifty (weekly, expires Tuesday) | Bank Nifty (monthly, last Tuesday) |
|---|---|---|
| Lot size (Dec 2026, from NSE bhavcopy) | 65 | 30 |
| Sold strike | about 0.20 delta (roughly 1.5–2% above spot) | about 0.20 delta (roughly 4–5% above spot) |
| Bought strike | sold strike + 200 points | sold strike + 600 points |
| Typical credit | 20–35 points | 80–100 points |
| Max loss per lot | about Rs 11,000 | about Rs 15,000 |
| Entry | day after the previous expiry, after 2:30 pm | 3–4 weeks before expiry |

## Risk rules (these matter more than entries)

1. **One lot per spread** while capital is Rs 5 lakh. Max loss of any one trade under 3% of capital.
2. **Total open max loss under 6%** (Rs 30,000): at most one Nifty and one Bank Nifty spread at a time.
3. **Stop-loss:** close the whole spread when its value reaches **2x the credit received**, or the index closes above
   the sold strike, whichever comes first. Never "wait for it to come back".
4. **Monthly stop:** if the month is down 6%, no new trades until next month.
5. **No new entries** the day before RBI policy, the Union Budget, election results or the US Fed decision.
6. Close both legs together; never leave the bought call alone or the sold call unhedged.
7. Close or roll on expiry day before 3 pm if the sold strike is within 0.5% of spot (physical-settlement and
   gamma risk on expiry day).

## Paper-trading rules (so the month means something)

- Trade the real option chain during market hours. Sell at the **bid**, buy at the **ask**, not the last price.
- Use the exact size you will use with real money: 1 lot, with Rs 5 lakh notional capital.
- Write every trade in `journal.csv` (copy `journal_template.csv`) the same day, including `setup`, whether you
  `followed_rules` (Y/N) and your `emotion`. Every skipped trade that met the rules goes in `notes`.
- Run `python3 journal.py journal.csv` every Friday; share the output here for review.

## What "ready for real money" means after the month

- At least 8 closed trades, every one in the journal.
- Zero rule breaks in the last two weeks.
- You exited every stop on time.
- Paper P&L is not the test: four weeks is far too short to prove an edge. Discipline is the test. The edge question
  is answered by the backtest on real NSE option prices (`bear_call_spread_real.py`, in progress).

## What the model backtest says so far (estimated premiums, Oct 2010 to Dec 2026)

`bear_call_spread.py` prices options from India VIX, so it is an estimate. Win rates are 74–83%, but an average
loss is 3–6 times an average win, and results range from about -3% to +3% a year depending on how rich real premiums
are. That is why the risk rules above are strict, and why the real-price backtest decides the final parameters.
