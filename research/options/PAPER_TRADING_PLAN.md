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
| Bought strike | sold strike + 300 points | sold strike + 1,000 points |
| Typical credit | 20–35 points | 80–100 points |
| Max loss per lot | about Rs 17,500 | about Rs 27,000 |
| Entry | day after the previous expiry, after 2:30 pm | 3–4 weeks before expiry |

## Risk rules (these matter more than entries)

1. **One lot per spread** while capital is Rs 5 lakh: one trade can lose at most 3.5% (Nifty) or 5.5% (Bank Nifty).
2. **Total open max loss under 9%** (Rs 45,000): at most one Nifty and one Bank Nifty spread at a time.
3. **Stop-loss:** close the whole spread when its value reaches **3x the credit received** (on real prices 3x beat
   2x and 1.5x in almost every setting: tight stops get hit by noise), or the index closes beyond the sold strike. Never "wait for it to come back".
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
  is answered by the backtest on real NSE option prices below.

## What the backtests say (read before risking money)

**Real NSE option closing prices, Feb 2019 to Dec 2026** (`bear_call_spread_real.py`, data from NSE bhavcopies,
1 lot, after charges and slippage; daily closes only):

| Trade | Settings tested | Made money overall | Made money in BOTH 2019–22 and 2023–26 | Best result, % a year on Rs 5 lakh |
|---|---|---|---|---|
| Nifty bear call spread | 54 | 22% | **0%** | +1.2% (max fall −23%) |
| Bank Nifty bear call spread | 54 | 4% | **0%** | +0.1% |
| Nifty bull put spread | 36 | 36% | 19% | +2.0% |
| Bank Nifty bull put spread | 36 | 72% | 42% | +2.6% (max fall −9%) |
| Nifty iron condor | 36 | 36% | 0% | +3.2% |
| Bank Nifty iron condor | 36 | 36% | 19% | +1.3% |

What this means:
- **Selling calls alone (the short-bias trade) has had no edge since 2019.** Win rates of 70–85% hide average
  losses 2–6 times the average win; the index roughly doubled, and every rally runs over sold calls.
- Selling puts has done better (rich put premiums, rising market), and Bank Nifty bull put spreads were positive
  in most settings. But even the best setting earned **less than a bank fixed deposit**, with drops of 5–15%.
- Wider spreads and a 3x stop helped in almost every case; a trend filter (below 20-day or 200-day average)
  improved drawdowns but not returns.
- The model backtest from India VIX (`bear_call_spread.py`, 2010–2026) agrees: roughly break-even.

**So the paper month is a discipline test, not a green light.** Real money only after we find a rule that makes
money in both halves of the history. Next ideas to test: entries only after India VIX spikes, Bank Nifty bull put
spreads with a trend filter, and the stock momentum strategy in `../momentum/`, which did show an edge.

## Update, 5 Dec 2026: paper-trade a second strategy alongside

The deep dive (`STRATEGY_DEEP_DIVE.md`) found one style that held up on real prices: the **monthly Nifty far
strangle with a stop on each leg** (profitable in both halves of 2019–2026 in 12 of 12 settings).
Paper-trade it in parallel with the bear call spread, 1 lot:
- Day after monthly expiry: sell 1 Nifty call about 5% above spot and 1 put about 5% below (monthly expiry).
- If either sold option reaches 3x its sale price, buy it back at once; keep the other leg.
- Otherwise hold to expiry. Log it in the same journal (put the call in `short_strike`, the put in `long_strike`
  and write "strangle" in `setup`; the journal's max-loss column does not apply to it).
It is market-neutral, not a short trade, and its naked legs carry gap risk beyond the stop.
