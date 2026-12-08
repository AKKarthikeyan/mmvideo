"""Word timings from pause detection: each speech span gets its words, spread by syllable weight."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
import json, re

FPS = 30
# speech spans (seconds) from ffmpeg silencedetect, paired with the words spoken in each
# speech spans: one per script line, from voice_brian.py (spans.json)
_SJ = json.load(open(os.path.join(HERE, "spans.json")))
SPANS = [tuple(x) for x in _SJ["spans"]]
BEATS = _SJ.get("beats", list(range(len(SPANS))))
SYL = {"1959": 5, "1950s": 4, "1961": 5, "1965": 5, "1966": 5, "1970": 4, "11th": 3, "21st": 3, "1st": 1, "6th": 1, "76": 3, "4": 1,
       "india": 3, "indias": 3, "rupee": 2, "rupees": 2, "kuwait": 2, "bahrain": 2, "qatar": 2, "trucial": 2, "muscat": 2, "reserve": 2,
       "parliament": 3, "payable": 3, "bombay": 2, "dinar": 2, "riyal": 2, "dubai": 2, "circulation": 4, "circulated": 4, "currency": 3,
       "smuggled": 2, "smuggling": 3, "everyday": 3, "ordinary": 4, "pilgrims": 2, "saudi": 2, "arabia": 4, "museum": 3, "national": 3,
       "external": 3, "british": 2, "dollars": 2, "eleven": 3, "colour": 2, "different": 3, "quietly": 3, "reserves": 2}


def syl(w):
    w = re.sub(r"[^a-z0-9\-]", "", w.lower())
    if w in SYL: return SYL[w]
    return max(1, len(re.findall(r"[aeiouy]+", w)) - (1 if w.endswith("e") and len(w) > 3 else 0))


words = []
for i, (a, b, text) in enumerate(SPANS):
    ws = text.split(); wt = [syl(w) for w in ws]; tot = sum(wt); t = a
    for w, k in zip(ws, wt):
        words.append({"w": re.sub(r"[^a-z0-9]", "", w.lower()), "raw": w, "t": round(t, 3), "f": round(t * FPS), "span": i})
        t += (b - a) * k / tot

json.dump({"words": words, "beats": BEATS, "spans": SPANS, "duration": _SJ["duration"]}, open(os.path.join(HERE, "timing.json"), "w"), indent=1)
if __name__ == "__main__":
    for w in words: print(f'{w["f"]:4d} {w["raw"]}')
