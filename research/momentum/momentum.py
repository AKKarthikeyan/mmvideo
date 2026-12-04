"""Momentum strategy for Indian stocks (NSE): backtest and this month's signal.

Rules (monthly, decided on the last trading day, traded the next day: no look-ahead)
  1. Universe: current members of Nifty 50 / 200 / 500 (lists from niftyindices.com, saved alongside).
  2. Score each stock:
       classic : total return from 12 months ago to 1 month ago (skip the latest month, it tends to reverse)
       nse     : NSE-style risk-adjusted momentum = mean z-score of (6m return / vol) and (12m return / vol),
                 vol = 1-year daily volatility; the method behind the Nifty200 Momentum 30 index
  3. Buy the top N, equal weight. Only stocks with a positive 12-1 return qualify; empty slots stay in cash.
  4. Regime filter: if the Nifty 50 closes below its 200-day average, everything goes to cash.
  5. Cash earns a flat 6.5% a year (assumed average Indian T-bill yield).
  6. Costs: --cost-bps per side on turnover (default 30 bps: STT 0.1%, stamp, exchange fees, brokerage, slippage).
  7. Tax (India, from Jul 2024): short-term gains (< 12 months) taxed at 20%. Monthly rebalancing makes almost
     every gain short-term, so the post-tax line taxes each calendar year's net gain at 20%, with losses carried
     forward. Approximate: it ignores LTCG on the few positions held over a year.

Honest-comparison note: today's index members are survivors, so every backtest on them is too rosy. The
"equal-weight universe" line carries the same bias; the strategy's real edge is its margin over that line.

Usage
  python3 momentum.py                      # Nifty 200, classic, top 20
  python3 momentum.py --universe 500 --score nse --top 30
"""
import argparse, os
import numpy as np, pandas as pd, yfinance as yf

HERE = os.path.dirname(os.path.abspath(__file__))
STCG, CASH_YIELD = 0.20, 0.065

def universe(n):
    df = pd.read_csv(os.path.join(HERE, f"nifty{n}.csv"))
    return [s + ".NS" for s in df["Symbol"]], df.set_index(df["Symbol"] + ".NS")["Industry"]

def load(tickers, start, cache):
    path = os.path.join(HERE, "data", cache)
    if os.path.exists(path):
        return pd.read_pickle(path)
    px = yf.download(tickers, start=start, auto_adjust=True, progress=False, threads=True)["Close"]
    px = px.dropna(how="all"); os.makedirs(os.path.dirname(path), exist_ok=True); px.to_pickle(path)
    return px

def stats(r):
    r = r.dropna(); eq = (1 + r).cumprod(); yrs = len(r) / 252
    cagr = eq.iloc[-1] ** (1 / yrs) - 1; vol = r.std() * np.sqrt(252); dd = (eq / eq.cummax() - 1).min()
    return dict(CAGR=cagr, Vol=vol, Sharpe=(r.mean() * 252 - CASH_YIELD) / vol, MaxDD=dd, Calmar=cagr / -dd)

def scores(px, kind):
    me = px.resample("ME").last()
    have = me.notna().rolling(13).sum() == 13                    # need 13 months of prices
    r12_1 = me.shift(1) / me.shift(12) - 1
    if kind == "classic":
        s = r12_1
    else:
        vol = px.pct_change().rolling(252).std().resample("ME").last() * np.sqrt(252)
        z = lambda x: x.sub(x.mean(axis=1), axis=0).div(x.std(axis=1), axis=0)
        s = (z((me / me.shift(6) - 1) / vol) + z((me / me.shift(12) - 1) / vol)) / 2
    return s.where(have), r12_1.where(have)

def backtest(px, nifty, top, cost_bps, kind="classic", regime=True):
    rets = px.pct_change(fill_method=None)
    s, r12_1 = scores(px, kind)
    risk_on = nifty.resample("ME").last() > nifty.rolling(200).mean().resample("ME").last()
    W = pd.DataFrame(0.0, index=s.index, columns=px.columns)
    for d in s.index:
        row = s.loc[d].dropna()
        if len(row) < top * 2 or (regime and not risk_on.get(d, True)):
            continue
        picks = row[r12_1.loc[d, row.index] > 0].nlargest(top)  # absolute momentum filter
        W.loc[d, picks.index] = 1.0 / top
    start = W.index[s.notna().sum(axis=1) >= top * 2][0]
    W = W[W.index >= start]
    dw = W.reindex(rets.index, method="ffill").shift(1)
    dw = dw[dw.index > start].fillna(0)
    r = rets.loc[dw.index].fillna(0)
    gross = (dw * r).sum(axis=1) + (1 - dw.sum(axis=1)) * CASH_YIELD / 252
    turnover = W.diff().abs().sum(axis=1)
    cost = (turnover * cost_bps / 1e4).reindex(dw.index).shift(1).fillna(0)
    return gross - cost, W, turnover.iloc[1:]

def after_tax(r):
    """Tax each calendar year's net gain at STCG, with losses carried forward; tax paid at year-end."""
    out, carry = r.copy(), 0.0
    for y, g in r.groupby(r.index.year):
        gain = (1 + g).prod() - 1 + carry
        carry = min(gain, 0.0)
        if gain > 0:                                             # take the tax out on the year's last day
            last = g.index[-1]; out[last] = (1 + out[last]) * (1 - STCG * gain / (1 + (1 + g).prod() - 1)) - 1
    return out

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--universe", type=int, default=200, choices=[50, 200, 500])
    ap.add_argument("--score", default="classic", choices=["classic", "nse"])
    ap.add_argument("--top", type=int, default=20); ap.add_argument("--cost-bps", type=float, default=30)
    ap.add_argument("--start", default="2007-01-01"); ap.add_argument("--out")
    a = ap.parse_args()
    tickers, industry = universe(a.universe)
    px = load(tickers, a.start, f"nifty{a.universe}.pkl")
    idx = load(["^NSEI"], a.start, "nifty_index.pkl")
    nifty = idx.squeeze().dropna()
    px = px.reindex(nifty.index)

    res, lines = {}, {}
    for label, reg in [("momentum + regime filter", True), ("momentum, no regime filter", False)]:
        net, W, to = backtest(px, nifty, a.top, a.cost_bps, a.score, reg)
        res[label] = stats(net) | dict(Turnover=to.mean() * 12, CashMonths=(W.sum(axis=1) == 0).mean())
        lines[label] = net
        if reg: main, Wm = net, W
    res["  same, after 20% STCG"] = stats(after_tax(main))
    # Nifty 50 price index + assumed 1.3%/yr dividends (Yahoo's NIFTYBEES history has an unadjusted split)
    bees = nifty.pct_change().reindex(main.index) + 0.013 / 252
    res["Nifty 50 + 1.3% div (buy & hold)"] = stats(bees)
    res["equal-weight universe (same bias)"] = stats(px.pct_change(fill_method=None).loc[main.index].mean(axis=1))
    lines["Nifty 50"] = bees.fillna(0)

    print(f"\nNifty {a.universe} | score {a.score} | top {a.top} | {a.cost_bps:g} bps/side | "
          f"{main.index[0]:%b %Y} to {main.index[-1]:%d %b %Y}\n")
    print(pd.DataFrame(res).T.round(3).to_string())
    yr = pd.DataFrame({k: (1 + v).groupby(v.index.year).prod() - 1 for k, v in
                       [("strategy", main), ("Nifty 50", bees.fillna(0))]})
    print("\nCalendar-year returns %\n" + (yr * 100).round(1).to_string())

    s, r12_1 = scores(px, a.score)
    d = s.index[-1]; on = nifty.iloc[-1] > nifty.rolling(200).mean().iloc[-1]
    row = s.loc[d].dropna(); picks = row[r12_1.loc[d, row.index] > 0].nlargest(a.top)
    print(f"\nSignal for {d:%b %Y}: regime {'ON (Nifty above 200-day average)' if on else 'OFF -> hold cash'}")
    print(pd.DataFrame({"score": picks.round(2), "12-1 return %": (r12_1.loc[d, picks.index] * 100).round(1),
                        "industry": industry.reindex(picks.index)}).to_string())
    if a.out:
        pd.DataFrame({k: (1 + v).cumprod() for k, v in lines.items()}).to_csv(a.out)
