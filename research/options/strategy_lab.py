"""Option-selling strategy lab on REAL NSE option closes (bhavcopy, Feb 2019 - Dec 2026).

Tests public styles of well-known Indian option sellers, as described in interviews and posts
(our reading of them, not their exact private rules):
  sundar   : monthly Nifty short strangle, far OTM (~z sigma), held to expiry; per-leg stop optional; wings optional
  mitesh   : weekly strangle, enter only if India VIX < 15, sell 1% beyond last week's high (CE) and low (PE),
             exit a leg when the index closes beyond that week's high/low level
  straddle : ATM short straddle, per-leg stop at +X% (daily-close version of the 9:20 straddle)
All: 1 lot, daily closes only, slippage per leg per side, Indian charges. Rs 5 lakh capital for % figures;
naked versions need about Rs 2-2.5 lakh margin per lot, hedged ones much less.
"""
import functools, glob, math, os
import numpy as np, pandas as pd

HERE = os.path.dirname(os.path.abspath(__file__))
CFG = {"nifty": dict(sym="NIFTY", col="^NSEI", lot=65, slip=1.0, step=50),
       "banknifty": dict(sym="BANKNIFTY", col="^NSEBANK", lot=30, slip=3.0, step=100)}

@functools.lru_cache(None)
def data(sym):
    d = pd.concat(pd.read_pickle(f) for f in sorted(glob.glob(os.path.join(HERE, "data", "opt_*.pkl"))))
    d = d[d.sym == sym].drop_duplicates(["date", "expiry", "strike", "type"])
    px = d.set_index(["date", "expiry", "type", "strike"])["close"].sort_index()
    vol = d[d.volume > 0].groupby(["date", "expiry", "type"])["strike"].apply(lambda s: np.sort(s.values))
    return px, vol, sorted(d.date.unique()), sorted(d.expiry.unique())

@functools.lru_cache(None)
def index_data():
    return pd.read_pickle(os.path.join(HERE, "..", "momentum", "data", "idx_vix.pkl")).ffill()

def charges(sell_prem, buy_prem, orders):
    brok, exch = 20 * orders, 0.000355 * (sell_prem + buy_prem)
    return brok + 0.001 * sell_prem + exch + 0.00003 * buy_prem + 0.18 * (brok + exch)

def nearest(strikes, k):
    return strikes[np.abs(strikes - k).argmin()]

def cycles(exps, monthly):
    if monthly:
        e = pd.Series(exps); exps = list(e.groupby([e.dt.year, e.dt.month]).max())
    return list(zip(exps[:-1], exps[1:]))

def run(index, style, monthly=False, z=1.5, leg_stop=None, wings=None, vix_max=None, offset=0.01):
    c = CFG[index]; px, vol, days, exps = data(c["sym"]); idx = index_data()
    S, VIX = idx[c["col"]], idx["^INDIAVIX"]
    rv = lambda s: np.log(s).diff().rolling(60).std()
    ivr = (rv(S) / rv(idx["^NSEI"])).clip(0.8, 2).fillna(1)
    trades = []
    for e0, e1 in cycles(exps, monthly):
        after = [d for d in days if d > e0]
        if not after or after[0] >= e1: continue
        d0 = after[0]
        if d0 not in S.index or (vix_max and VIX[d0] >= vix_max): continue
        if not monthly and (e1 - e0).days > 8: continue                      # weekly style needs weekly series
        try: ce_k, pe_k = vol[(d0, e1, "CE")], vol[(d0, e1, "PE")]
        except KeyError: continue
        s0 = S[d0]; T = max(np.busday_count(d0.date(), e1.date()), 1) / 252; v = VIX[d0] / 100 * ivr[d0]
        lvl_hi = lvl_lo = None
        if style == "sundar":
            kc, kp = nearest(ce_k, s0 * math.exp(z * v * math.sqrt(T))), nearest(pe_k, s0 * math.exp(-z * v * math.sqrt(T)))
        elif style == "mitesh":
            wk = S[(S.index <= e0) & (S.index > e0 - pd.Timedelta(days=7))]
            lvl_hi, lvl_lo = wk.max(), wk.min()
            kc, kp = nearest(ce_k, max(lvl_hi, s0) * (1 + offset)), nearest(pe_k, min(lvl_lo, s0) * (1 - offset))
        else:  # straddle
            kc = kp = nearest(ce_k, s0)
            if kp not in pe_k: continue
        legs = [dict(t="CE", k=kc, q=-1), dict(t="PE", k=kp, q=-1)]
        if wings:
            wc, wp = nearest(ce_k, kc + wings * s0), nearest(pe_k, kp - wings * s0)
            legs += [dict(t="CE", k=wc, q=+1), dict(t="PE", k=wp, q=+1)]
        ok = True
        for L in legs:
            p = px.get((d0, e1, L["t"], L["k"]))
            if p is None or np.isnan(p): ok = False; break
            L["entry"] = p - c["slip"] if L["q"] < 0 else p + c["slip"]; L["open"] = True
        if not ok or sum(-L["q"] * L["entry"] for L in legs) <= 0: continue
        path = [d for d in days if d0 < d < e1]
        for d in path:
            for L in legs:
                if not L["open"] or L["q"] > 0: continue
                p = px.get((d, e1, L["t"], L["k"]))
                if p is None or np.isnan(p): continue
                hit = False
                if leg_stop and p >= L["entry"] * (1 + leg_stop): hit = True
                if style == "mitesh":
                    hit = hit or (L["t"] == "CE" and S.get(d, 0) > lvl_hi * (1 + offset)) or \
                                 (L["t"] == "PE" and S.get(d, 1e9) < lvl_lo * (1 - offset))
                if hit:
                    L["exit"], L["open"], L["why"] = p + c["slip"], False, "stop"
                    for W in legs:                                            # close that side's wing too
                        if W["q"] > 0 and W["t"] == L["t"] and W["open"]:
                            wpx = px.get((d, e1, W["t"], W["k"]), 0) or 0
                            W["exit"], W["open"] = max(wpx - c["slip"], 0), False
        s_end = S.asof(e1)
        for L in legs:
            if L["open"]:
                L["exit"] = max(s_end - L["k"], 0) if L["t"] == "CE" else max(L["k"] - s_end, 0)
                L["why"] = "expiry"
        q = c["lot"]
        pnl = sum(L["q"] * (L["exit"] - L["entry"]) for L in legs) * q
        sells = sum((L["entry"] if L["q"] < 0 else L["exit"]) for L in legs) * q
        buys = sum((L["exit"] if L["q"] < 0 else L["entry"]) for L in legs) * q
        pnl -= charges(sells, buys, 2 * len(legs))
        trades.append(dict(date=d0, spot=s0, kc=kc, kp=kp, credit=sum(-L["q"] * L["entry"] for L in legs),
                           pnl=pnl, stopped=any(L.get("why") == "stop" for L in legs)))
    return pd.DataFrame(trades).set_index("date") if trades else pd.DataFrame()

def summary(t, capital=5e5):
    w, l = t.pnl[t.pnl > 0], t.pnl[t.pnl <= 0]; eq = capital + t.pnl.cumsum()
    yrs = (t.index[-1] - t.index[0]).days / 365.25
    first, second = t[t.index < "2023-01-01"], t[t.index >= "2023-01-01"]
    y = lambda x: x.pnl.sum() / max((x.index[-1] - x.index[0]).days / 365.25, 0.5) / capital if len(x) > 3 else np.nan
    return dict(trades=len(t), win=len(w) / len(t), avg_win=w.mean(), avg_loss=l.mean() if len(l) else 0,
                worst=t.pnl.min(), pct_yr=t.pnl.sum() / yrs / capital,
                maxDD=((eq - eq.cummax().clip(lower=capital)) / capital).min(), h1=y(first), h2=y(second))
