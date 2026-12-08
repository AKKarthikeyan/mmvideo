"""Split each line's span at its real internal pauses (where the line has punctuation), so cue words land on time."""
import json, os, re, subprocess
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 44100
J = json.load(open(os.path.join(HERE, "spans.json")))
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(HERE, "vo.mp3"), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                                 capture_output=True, check=True).stdout, np.float32)
win = int(0.01 * SR)
def pauses(a, b, db=-38, mind=0.14):
    seg = x[int(a * SR):int(b * SR)]; n = len(seg) // win
    q = 20 * np.log10(np.sqrt((seg[:n * win].reshape(n, win) ** 2).mean(1)) + 1e-9) < db
    out, i = [], 0
    while i < n:
        if q[i]:
            j = i
            while j < n and q[j]: j += 1
            if (j - i) * 0.01 >= mind: out.append((a + i * 0.01, a + j * 0.01))
            i = j
        else: i += 1
    return out
new, beats = [], []
for a, b, text in J["spans"]:
    parts = [p.strip() for p in re.split(r"(?<=[,?.])\s+", text) if p.strip()]
    ps = sorted(pauses(a, b), key=lambda p: p[0] - p[1])[:len(parts) - 1]; ps.sort()
    beats.append(len(new))
    if len(parts) > 1 and len(ps) == len(parts) - 1:
        t = a
        for k, part in enumerate(parts):
            e = ps[k][0] if k < len(ps) else b
            new.append([round(t, 3), round(e, 3), part]); t = ps[k][1] if k < len(ps) else b
    else:
        new.append([a, b, text])
    print(f"{text[:40]:42s} parts={len(parts)} pauses={len(ps)} -> {'split' if len(parts) > 1 and len(ps) == len(parts) - 1 else 'one'}")
J["spans"], J["beats"] = new, beats
json.dump(J, open(os.path.join(HERE, "spans.json"), "w"), indent=1)
