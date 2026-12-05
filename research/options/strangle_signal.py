"""Weekly Nifty far strangle: this week's order ticket.

Strategy (tested in strategy_lab.py on real NSE prices 2019-2026: +10.7%/yr at 1 lot, worst fall -17%):
  - Enter the day after the weekly expiry (Wednesday, as Nifty weeklies expire on Tuesday), around 3:00-3:20 pm.
  - Sell 1 lot of the call and 1 lot of the put about 0.75 standard deviations from spot for the days to expiry,
    from India VIX (roughly 1.5-2% away).
  - Stop on each leg: if a sold option trades at 3x its sale price, buy it back at once. Keep the other leg.
  - Otherwise let both expire (or close before 3:15 pm on expiry day if a strike is within 0.5% of spot).
Prices: last close of Nifty and India VIX (Yahoo, delayed), and option closes from NSE's latest bhavcopy.
On Wednesday afternoon use the live option chain: sell at the bid, and set stops at 3x your actual fill.
Usage: python3 strangle_signal.py [--z 0.75] [--stop 3]
"""
import argparse, io, math, zipfile
import numpy as np, pandas as pd, requests, yfinance as yf

ap = argparse.ArgumentParser(); ap.add_argument("--z", type=float, default=0.75)
ap.add_argument("--stop", type=float, default=3.0); a = ap.parse_args()

px = yf.download(["^NSEI", "^INDIAVIX", "^NSEBANK"], period="6mo", auto_adjust=True, progress=False)["Close"].ffill()
S, vix, day = px["^NSEI"].iloc[-1], px["^INDIAVIX"].iloc[-1] / 100, px.index[-1]

chain = None
for back in range(0, 6):                         # latest available bhavcopy
    d = day - pd.Timedelta(days=back)
    r = requests.get(f"https://nsearchives.nseindia.com/content/fo/BhavCopy_NSE_FO_0_0_0_{d:%Y%m%d}_F_0000.csv.zip",
                     headers={"User-Agent": "Mozilla/5.0"}, timeout=30)
    if r.status_code == 200 and r.content[:2] == b"PK":
        z = zipfile.ZipFile(io.BytesIO(r.content)); b = pd.read_csv(z.open(z.namelist()[0]))
        chain = b[(b.TckrSymb == "NIFTY") & (b.FinInstrmTp == "IDO")].copy(); chain["XpryDt"] = pd.to_datetime(chain.XpryDt)
        break
exps = sorted(chain.XpryDt[chain.XpryDt > day].unique())
entry_day = day.weekday() == 2 or (day - pd.Timedelta(days=1)).weekday() == 1 and day.weekday() == 3  # Wed (Thu if Wed holiday)
if entry_day:
    exp, start, mode = exps[0], day, "ENTRY TODAY"
else:                                            # preview: next Wednesday's trade on the following expiry
    start = day + pd.Timedelta(days=(2 - day.weekday()) % 7 or 7); exp = exps[1] if exps[0] < start else exps[0]
    mode = f"PREVIEW for entry on {start:%a %d %b} (no new entry today; strikes will move with the market)"
T = max(np.busday_count(start.date(), exp.date()), 1) / 252
lot = int(chain.NewBrdLotQty.iloc[0])
move = a.z * vix * math.sqrt(T)
kc = math.ceil(S * math.exp(move) / 50) * 50; kp = math.floor(S * math.exp(-move) / 50) * 50
c = chain[chain.XpryDt == exp].set_index(["OptnTp", "StrkPric"])["ClsPric"]
ce, pe = c.get(("CE", float(kc)), np.nan), c.get(("PE", float(kp)), np.nan)

print(mode)
print(f"Data: Nifty {S:,.1f}, India VIX {vix*100:.2f} (close {day:%a %d %b %Y}); next weekly expiry {exp:%a %d %b %Y}")
print(f"Lot size {lot}. Distance: {move*100:.2f}% each side ({a.z} standard deviations for {round(T*252)} trading days)\n")
print(f"  SELL 1 lot NIFTY {exp:%d %b} {kc:.0f} CE   last close {ce:6.2f}   stop: buy back at {a.stop*ce:6.2f}")
print(f"  SELL 1 lot NIFTY {exp:%d %b} {kp:.0f} PE   last close {pe:6.2f}   stop: buy back at {a.stop*pe:6.2f}")
print(f"\n  Credit about Rs {(ce + pe) * lot:,.0f}. If one leg stops out, that leg loses about Rs {2 * max(ce, pe) * lot:,.0f}.")
print("  Check margin in your broker's calculator before entering (about Rs 2-2.5 lakh for a naked Nifty strangle).")
print("  Recompute on entry day with live prices; these are last-close figures.")
