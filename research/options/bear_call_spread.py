"""Bear call spread backtest on Nifty (weekly) and Bank Nifty (monthly), from India VIX: an ESTIMATE.

No free source has historical Indian option prices, so premiums are modelled:
  - Black-Scholes, implied vol = India VIX x IV_HAIRCUT (OTM index calls trade below ATM IV: skew).
    Bank Nifty IV = that x (Bank Nifty / Nifty 60-day realised-vol ratio).
  - Risk-free 6.5%. Strikes rounded to the exchange step.
Trade (one cycle at a time, entered at the close the day after the previous expiry):
  - SELL call at about --delta (default 0.20), BUY call --width points higher. Max loss = width - credit.
  - Exit: at expiry, OR stop-loss when the spread's value reaches --stop x the credit (checked on daily closes,
    so real fills on gap days are worse; the max-loss cap still holds).
  - Filters: 'always', 'below200' (index below its 200-day average), 'down20' (index below its 20-day average).
Costs per lot per round trip: Rs 20 x 4 orders brokerage, STT 0.1% on sold premium, exchange+SEBI+stamp ~0.04%
  of premium, 18% GST on brokerage+exchange, plus --slip points slippage per leg per side.
Sizing: lots = floor(capital x --risk / max loss per lot), at least 1; P&L is compounded on Rs 5 lakh.

Usage: python3 bear_call_spread.py --index nifty    |   python3 bear_call_spread.py --index banknifty
"""
import argparse, math, os
import numpy as np, pandas as pd
from statistics import NormalDist

N = NormalDist()
HERE = os.path.dirname(os.path.abspath(__file__))
IV_HAIRCUT, RF = float(os.environ.get("IV_HAIRCUT", 0.90)), 0.065
CFG = {  # lot sizes change: check NSE before trading
    "nifty":     dict(col="^NSEI",    days=5,  step=50,  width=200, lot=65, slip=1.0),
    "banknifty": dict(col="^NSEBANK", days=21, step=100, width=600, lot=30, slip=3.0),
}

def call(S, K, T, v):
    if T <= 0: return max(S - K, 0.0)
    d1 = (math.log(S / K) + (RF + v * v / 2) * T) / (v * math.sqrt(T)); d2 = d1 - v * math.sqrt(T)
    return S * N.cdf(d1) - K * math.exp(-RF * T) * N.cdf(d2)

def strike_for_delta(S, T, v, delta, step):
    d1 = N.inv_cdf(delta)                               # call delta = N(d1)
    K = S * math.exp((RF + v * v / 2) * T - d1 * v * math.sqrt(T))
    return math.ceil(K / step) * step

def costs(credit_pts, exit_pts, lot, slip):
    prem = (credit_pts + exit_pts) * lot
    brokerage, exch = 80, 0.0004 * prem
    return brokerage + exch + 0.18 * (brokerage + exch) + 0.001 * credit_pts * lot + 4 * slip * lot

def run(df, c, delta, stop, filt, risk, capital=5e5):
    S, iv = df["S"], df["iv"]; ma200, ma20 = S.rolling(200).mean(), S.rolling(20).mean()
    trades, i, cap = [], 200, capital
    while i + c["days"] < len(df):
        ok = dict(always=True, below200=S.iloc[i] < ma200.iloc[i], down20=S.iloc[i] < ma20.iloc[i])[filt]
        if not ok: i += 1; continue
        T0 = c["days"] / 252; v = iv.iloc[i]
        K1 = strike_for_delta(S.iloc[i], T0, v, delta, c["step"]); K2 = K1 + c["width"]
        credit = call(S.iloc[i], K1, T0, v) - call(S.iloc[i], K2, T0, v)
        if credit < 2 * c["slip"]: i += 1; continue
        maxloss = (c["width"] - credit) * c["lot"]
        lots = max(1, int(cap * risk // maxloss))
        exit_val, why = None, "expiry"
        for j in range(1, c["days"] + 1):
            T = (c["days"] - j) / 252; s = S.iloc[i + j]; vj = iv.iloc[i + j]
            val = call(s, K1, T, vj) - call(s, K2, T, vj)
            if j < c["days"] and val >= stop * credit:
                exit_val, why = val, "stop"; break
            exit_val = val
        pnl = ((credit - exit_val) * c["lot"] - costs(credit, exit_val, c["lot"], c["slip"])) * lots
        cap += pnl
        trades.append(dict(date=df.index[i], spot=S.iloc[i], K1=K1, credit=credit, exit=exit_val, why=why,
                           lots=lots, pnl=pnl, capital=cap))
        i += j + 1
    return pd.DataFrame(trades).set_index("date")

def summary(t, capital=5e5):
    yrs = (t.index[-1] - t.index[0]).days / 365.25
    eq = t["capital"]; dd = (eq / eq.cummax().clip(lower=capital) - 1).min()
    w, l = t.pnl[t.pnl > 0], t.pnl[t.pnl <= 0]
    streak = (t.pnl <= 0).astype(int).groupby((t.pnl > 0).cumsum()).sum().max()
    return dict(trades=len(t), win_rate=len(w) / len(t), avg_win=w.mean(), avg_loss=l.mean(),
                worst_trade=t.pnl.min(), CAGR=(eq.iloc[-1] / capital) ** (1 / yrs) - 1, MaxDD=dd,
                max_losing_streak=streak, stops=(t.why == "stop").mean())

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--index", default="nifty", choices=CFG)
    ap.add_argument("--delta", type=float, default=0.20); ap.add_argument("--stop", type=float, default=2.0)
    ap.add_argument("--risk", type=float, default=0.02); ap.add_argument("--start", default="2010-01-01")
    a = ap.parse_args(); c = CFG[a.index]
    raw = pd.read_pickle(os.path.join(HERE, "..", "momentum", "data", "idx_vix.pkl")).ffill().dropna()
    df = pd.DataFrame({"S": raw[c["col"]], "vix": raw["^INDIAVIX"] / 100})
    rv = lambda s: np.log(s).diff().rolling(60).std()
    ratio = (rv(raw[c["col"]]) / rv(raw["^NSEI"])).clip(0.8, 2.0).fillna(1)
    df["iv"] = df["vix"] * IV_HAIRCUT * ratio
    df = df[df.index >= a.start]
    rows = {}
    for filt in ["always", "below200", "down20"]:
        for stop in [a.stop, 99]:
            t = run(df, c, a.delta, stop, filt, a.risk)
            rows[f"{filt:9s} stop {'%gx' % stop if stop < 99 else 'none'}"] = summary(t)
            if filt == "always" and stop == a.stop: keep = t
    out = pd.DataFrame(rows).T
    print(f"\n{a.index}: bear call spread, short call ~{a.delta:.2f} delta, width {c['width']}, lot {c['lot']}, "
          f"risk {a.risk:.0%}/trade, Rs 5 lakh start, {df.index[200]:%b %Y} to {df.index[-1]:%b %Y}  [MODELLED PREMIUMS]\n")
    fmt = out.copy()
    for k in ["win_rate", "CAGR", "MaxDD", "stops"]: fmt[k] = (out[k] * 100).round(1).astype(str) + "%"
    for k in ["avg_win", "avg_loss", "worst_trade"]: fmt[k] = out[k].round(0).astype(int)
    print(fmt.to_string())
    print("\nWorst 5 trades (always, with stop):\n", keep.nsmallest(5, "pnl")[["spot", "K1", "credit", "exit", "why", "lots", "pnl"]].round(1).to_string())
