"""Warren Buffett tribute Short (2 Dec 2026). Male voice. Loop: the last line runs back into the hook.
Facts: Berkshire 2025 shareholder letter, "Berkshire's Performance vs. the S&P 500" (per-share market value):
  CAGR 1965-2025 19.7% vs 10.5%; overall gain 1964-2025 6,099,294% vs 46,061%.
  $10,000 x (1 + 60,992.94) = $609.9M ("about six hundred and ten million"); $10,000 x (1 + 460.61) = $4.62M ("about four point six million").
Death: Berkshire release on Business Wire, 1 Dec 2026 (died peacefully 1 Dec 2026, aged 96).
Usage (login shell, MINIMAX_API_KEY in env): /usr/bin/python3 scripts/hand_buffett.py"""
import json, sys, pathlib
sys.path.insert(0, "/Volumes/DarwinSSD/MMVideo/scripts")
from build_vx import tts
from voices import MALE
OUT = pathlib.Path("/Volumes/DarwinSSD/MMVideo/public/hand/buffett"); OUT.mkdir(parents=True, exist_ok=True)
LINES = [
 ("b1", "Ten thousand dollars. Nineteen sixty-five. Two places to put it."),
 ("b2", "In the American stock market, dividends and all, it grows to about four point six million by twenty twenty-five."),
 ("b3", "In Berkshire Hathaway, the company one man ran from Omaha,"),
 ("b4", "it grows to about six hundred and ten million."),
 ("b5", "Same sixty-one years. Nineteen point seven percent a year, against ten and a half."),
 ("b6", "His method was plain. Buy good businesses with moats, at a sensible price. Then wait."),
 ("b7", "Warren Buffett died on December first, aged ninety-six. His lesson started with ten thousand dollars."),
]
old = {b["key"]: b for b in json.loads((OUT / "beats.json").read_text())} if (OUT / "beats.json").exists() else {}
beats = []
for k, t in LINES:
    p = OUT / f"{k}.mp3"
    if k in old and old[k]["text"] == t and p.exists(): sec = old[k]["sec"]
    else: sec = round(tts(t, p, MALE), 2); print(k, sec)
    beats.append({"key": k, "text": t, "sec": sec, "voice": MALE})
(OUT / "beats.json").write_text(json.dumps(beats, indent=1))
print("total", round(sum(b["sec"] for b in beats), 1), "s")
