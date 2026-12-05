"""Paper/real trade journal for option credit spreads: P&L after Indian charges, and a monthly review.

Fill journal.csv (copy journal_template.csv), one row per spread. Prices are per unit (as on the option chain);
use the prices you could actually have traded at (bid when selling, ask when buying), not the last price.
Leave close_date empty while a trade is open.

Charges (approximate, NSE options, check your broker's contract note):
  brokerage Rs 20/order (4 orders per spread), STT 0.1% of premium on every sell, exchange 0.0355% of premium,
  SEBI Rs 10/crore, stamp 0.003% on buys, GST 18% on brokerage+exchange+SEBI.

Usage: python3 journal.py journal.csv --capital 500000
"""
import argparse
import pandas as pd

def charges(r):
    q = r.lots * r.lot_size
    sells = (r.short_entry + r.long_exit) * q; buys = (r.long_entry + r.short_exit) * q
    brok, exch, sebi = 80, 0.000355 * (sells + buys), 1e-6 * (sells + buys)
    return brok + 0.001 * sells + exch + sebi + 0.00003 * buys + 0.18 * (brok + exch + sebi)

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("file"); ap.add_argument("--capital", type=float, default=5e5)
    a = ap.parse_args()
    j = pd.read_csv(a.file, parse_dates=["open_date", "close_date"])
    q = j.lots * j.lot_size
    j["credit"] = j.short_entry - j.long_entry
    j["max_loss"] = ((j.long_strike - j.short_strike) - j.credit) * q
    print(f"Open risk now: Rs {j[j.close_date.isna()].max_loss.sum():,.0f} "
          f"({j[j.close_date.isna()].max_loss.sum() / a.capital:.1%} of capital; rule: max 6%)")
    c = j.dropna(subset=["close_date"]).copy()
    if c.empty: raise SystemExit("No closed trades yet.")
    c["gross"] = (c.credit - (c.short_exit - c.long_exit)) * c.lots * c.lot_size
    c["charges"] = c.apply(charges, axis=1); c["net"] = c.gross - c.charges
    c["R"] = c.net / c.max_loss                                   # result in units of risk taken
    w, l = c[c.net > 0], c[c.net <= 0]
    eq = a.capital + c.sort_values("close_date").net.cumsum()
    print(f"\nClosed trades: {len(c)} | net P&L Rs {c.net.sum():,.0f} ({c.net.sum() / a.capital:.2%}) | "
          f"charges Rs {c.charges.sum():,.0f}")
    print(f"Win rate {len(w) / len(c):.0%} | avg win Rs {w.net.mean():,.0f} | avg loss Rs {l.net.mean() if len(l) else 0:,.0f} | "
          f"expectancy {c.R.mean():+.2f}R per trade | max drawdown {((eq / eq.cummax().clip(lower=a.capital)) - 1).min():.1%}")
    for col in ["index", "setup", "exit_reason", "followed_rules", "emotion"]:
        g = c.groupby(col).agg(trades=("net", "size"), net=("net", "sum"), win=("net", lambda x: (x > 0).mean()), avgR=("R", "mean"))
        print(f"\nBy {col}\n" + g.round(2).to_string())
    broke = c[c.followed_rules.str.upper().eq("N")]
    if len(broke):
        print(f"\nRule breaks cost Rs {broke.net.sum():,.0f} over {len(broke)} trades.")
