"""Bear call spread backtest on REAL NSE option closing prices (bhavcopy, via fetch_bhavcopy.py).

Rule-for-rule the same as PAPER_TRADING_PLAN.md:
  - Enter at the close of the first trading day after an expiry; trade the next expiry
    (Nifty: nearest weekly; Bank Nifty: monthly, the last expiry of each month).
  - Sold strike: VIX-based ~--delta strike (as in bear_call_spread.py), nudged to the nearest strike that traded that day;
    bought strike = sold + width.
  - Prices: daily close of each option; slippage --slip points per leg per side on top (closes are not bid/ask).
  - Stop: spread value at a daily close >= --stop x credit -> exit at that close. Else held to expiry and settled
    at intrinsic value on the index close.
  - 1 lot; Indian charges as in journal.py. Filters: always / below 20-day average / below 200-day average.
Limits: daily closes only (an intraday stop would trigger earlier or later); expiry-day settlement uses the index
close, not NSE's exact settlement price; years before 2019 not covered.
"""
import argparse, glob, math, os
import numpy as np, pandas as pd
from statistics import NormalDist

HERE = os.path.dirname(os.path.abspath(__file__)); N = NormalDist()
CFG = {"nifty": dict(sym="NIFTY", col="^NSEI", width=200, lot=65, slip=1.0, monthly=False),
       "banknifty": dict(sym="BANKNIFTY", col="^NSEBANK", width=600, lot=30, slip=3.0, monthly=True)}

def charges(se, le, sx, lx, q):
    sells, buys = (se + lx) * q, (le + sx) * q
    brok, exch, sebi = 80, 0.000355 * (sells + buys), 1e-6 * (sells + buys)
    return brok + 0.001 * sells + exch + sebi + 0.00003 * buys + 0.18 * (brok + exch + sebi)

import functools
@functools.lru_cache(None)
def load(sym, typ="CE"):
    d = pd.concat(pd.read_pickle(f) for f in sorted(glob.glob(os.path.join(HERE, "data", "opt_*.pkl"))))
    d = d[(d.sym == sym) & (d.type == typ)]
    return d[["date", "expiry", "strike", "close", "volume"]].drop_duplicates(["date", "expiry", "strike"])

def run(c, delta, stop, filt, side="call"):
    """side='call': bear call spread; side='put': bull put spread (sell put ~delta below spot, buy width lower)."""
    idx = pd.read_pickle(os.path.join(HERE, "..", "momentum", "data", "idx_vix.pkl")).ffill()
    S, vix = idx[c["col"]], idx["^INDIAVIX"] / 100
    ma20, ma200 = S.rolling(20).mean(), S.rolling(200).mean()
    rv = lambda s: np.log(s).diff().rolling(60).std()
    ivr = (rv(S) / rv(idx["^NSEI"])).clip(0.8, 2).fillna(1)
    opt = load(c["sym"], "CE" if side == "call" else "PE"); px = opt.set_index(["date", "expiry", "strike"])["close"].sort_index()
    days = sorted(opt.date.unique()); exps = sorted(opt.expiry.unique())
    if c["monthly"]:
        e = pd.Series(exps); exps = list(e.groupby([e.dt.year, e.dt.month]).max())
    trades = []
    for k in range(len(exps) - 1):
        e0, e1 = exps[k], exps[k + 1]
        after = [d for d in days if d > e0]
        if not after or after[0] >= e1: continue
        d0 = after[0]
        if d0 not in S.index: continue
        ok = dict(always=True, down20=S[d0] < ma20[d0], below200=S[d0] < ma200[d0],
                  up20=S[d0] > ma20[d0], above200=S[d0] > ma200[d0])[filt]
        if not ok: continue
        T = max(np.busday_count(d0.date(), e1.date()), 1) / 252; v = vix[d0] * 0.9 * ivr[d0]
        dd = delta if side == "call" else 1 - delta          # put delta -x  <=>  call delta 1-x
        target = S[d0] * math.exp((0.065 + v * v / 2) * T - N.inv_cdf(dd) * v * math.sqrt(T))
        today = opt[(opt.date == d0) & (opt.expiry == e1) & (opt.volume > 0)].set_index("strike")["close"]
        if today.empty: continue
        K1 = today.index[np.abs(today.index - target).argmin()]
        sgn = 1 if side == "call" else -1
        K2 = K1 + sgn * c["width"]
        if K2 not in today.index:
            beyond = today.index[sgn * today.index >= sgn * K2]
            if beyond.empty: continue
            K2 = beyond.min() if side == "call" else beyond.max()
        slip = c["slip"]
        se, le = today[K1] - slip, today[K2] + slip; credit = se - le
        if credit <= 0: continue
        path = [d for d in days if d0 < d <= e1]
        sx = lx = None; why = "expiry"
        for d in path:
            if d == path[-1] or d == e1: break
            try: a, b = px[(d, e1, K1)], px[(d, e1, K2)]
            except KeyError: continue
            if a - b >= stop * credit:
                sx, lx, why = a + slip, max(b - slip, 0), "stop"; break
        if sx is None:
            s_end = S.asof(e1); sx, lx = max(sgn * (s_end - K1), 0), max(sgn * (s_end - K2), 0)
        q = c["lot"]
        pnl = (credit - (sx - lx)) * q - charges(se, le, sx, lx, q)
        trades.append(dict(date=d0, expiry=e1, spot=S[d0], K1=K1, K2=K2, credit=credit, exit=sx - lx, why=why,
                           pnl=pnl, maxloss=(abs(K2 - K1) - credit) * q))
    return pd.DataFrame(trades).set_index("date")

def summary(t, capital=5e5):
    w, l = t.pnl[t.pnl > 0], t.pnl[t.pnl <= 0]; eq = capital + t.pnl.cumsum()
    yrs = max((t.index[-1] - t.index[0]).days / 365.25, 0.1)
    return dict(trades=len(t), win=len(w) / len(t), avg_win=w.mean(), avg_loss=l.mean() if len(l) else 0,
                worst=t.pnl.min(), total=t.pnl.sum(), per_year=t.pnl.sum() / yrs,
                pct_yr=t.pnl.sum() / yrs / capital, maxDD=((eq - eq.cummax().clip(lower=capital)) / capital).min(),
                expectR=(t.pnl / t.maxloss).mean(), stops=(t.why == "stop").mean())

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--index", default="nifty", choices=CFG)
    ap.add_argument("--delta", type=float, default=0.20); ap.add_argument("--stop", type=float, default=2.0)
    a = ap.parse_args(); c = CFG[a.index]; rows = {}
    for filt in ["always", "down20", "below200"]:
        for stop in [a.stop, 99]:
            t = run(c, a.delta, stop, filt)
            if len(t): rows[f"{filt:8s} stop {'%gx' % stop if stop < 99 else 'none'}"] = summary(t)
            if filt == "always" and stop == a.stop: keep = t
    out = pd.DataFrame(rows).T
    print(f"\n{a.index}: REAL option closes, 1 lot, ~{a.delta:.2f} delta, width {c['width']}, "
          f"{keep.index[0]:%b %Y} to {keep.index[-1]:%b %Y}, Rs 5 lakh capital\n")
    f = out.copy()
    for k in ["win", "pct_yr", "maxDD", "stops"]: f[k] = (out[k] * 100).round(1).astype(str) + "%"
    for k in ["avg_win", "avg_loss", "worst", "total", "per_year"]: f[k] = out[k].round(0).astype(int)
    f["expectR"] = out.expectR.round(3)
    print(f.to_string())
    yr = keep.groupby(keep.index.year).pnl.agg(["size", "sum"]).round(0)
    print("\nBy year (always, stop):\n" + yr.to_string())
