"""Download NSE F&O bhavcopies (daily closing prices of every contract) and keep NIFTY/BANKNIFTY options only.

Saves data/opt_YYYY.pkl with columns: date, sym, expiry, strike, type (CE/PE), close, settle, oi, volume, lot, spot.
Handles both NSE formats (old 'foDDMMMYYYYbhav' until early Jul 2024, UDiFF after). Paced politely; resumable.
Usage: python3 fetch_bhavcopy.py 2019-01-01
"""
import io, os, sys, time, zipfile
import pandas as pd, requests

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "data"); os.makedirs(OUT, exist_ok=True)
H = {"User-Agent": "Mozilla/5.0"}; SYMS = {"NIFTY", "BANKNIFTY"}
NEW = "https://nsearchives.nseindia.com/content/fo/BhavCopy_NSE_FO_0_0_0_{:%Y%m%d}_F_0000.csv.zip"
OLD = "https://nsearchives.nseindia.com/content/historical/DERIVATIVES/{0:%Y}/{1}/fo{0:%d}{1}{0:%Y}bhav.csv.zip"

def get(url):
    for k in range(4):
        try:
            r = requests.get(url, headers=H, timeout=30)
            if r.status_code == 200 and r.content[:2] == b"PK":
                z = zipfile.ZipFile(io.BytesIO(r.content)); return pd.read_csv(z.open(z.namelist()[0]))
            if r.status_code == 404: return None
        except Exception: pass
        time.sleep(2 ** k)
    return None

def parse(d):
    if d >= pd.Timestamp("2024-07-01"):
        df = get(NEW.format(d))
        if df is not None:
            df = df[df.FinInstrmTp.eq("IDO") & df.TckrSymb.isin(SYMS)]
            return pd.DataFrame({"date": d, "sym": df.TckrSymb, "expiry": pd.to_datetime(df.XpryDt),
                "strike": df.StrkPric.astype(float), "type": df.OptnTp, "close": df.ClsPric, "settle": df.SttlmPric,
                "oi": df.OpnIntrst, "volume": df.TtlTradgVol, "lot": df.NewBrdLotQty, "spot": df.UndrlygPric})
    df = get(OLD.format(d, d.strftime("%b").upper()))
    if df is None: return None
    df = df[df.INSTRUMENT.eq("OPTIDX") & df.SYMBOL.isin(SYMS)]
    return pd.DataFrame({"date": d, "sym": df.SYMBOL, "expiry": pd.to_datetime(df.EXPIRY_DT, format="%d-%b-%Y"),
        "strike": df.STRIKE_PR.astype(float), "type": df.OPTION_TYP, "close": df.CLOSE, "settle": df.SETTLE_PR,
        "oi": df.OPEN_INT, "volume": df.CONTRACTS, "lot": None, "spot": None})

if __name__ == "__main__":
    days = pd.read_pickle(os.path.join(HERE, "..", "momentum", "data", "idx_vix.pkl")).index
    days = days[days >= sys.argv[1] if len(sys.argv) > 1 else "2019-01-01"]
    for y in sorted(set(days.year)):
        path = os.path.join(OUT, f"opt_{y}.pkl")
        have = pd.read_pickle(path) if os.path.exists(path) else pd.DataFrame()
        done = set(have["date"]) if len(have) else set()
        parts, miss = [have], 0
        for d in days[days.year == y]:
            if d in done: continue
            p = parse(d); time.sleep(0.4)
            if p is None or p.empty: miss += 1; continue
            parts.append(p)
            if len(parts) % 40 == 0: pd.concat(parts).to_pickle(path)
        pd.concat(parts).to_pickle(path); print(y, "saved, missing days:", miss, flush=True)
