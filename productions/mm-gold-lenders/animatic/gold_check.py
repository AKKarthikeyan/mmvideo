#!/usr/bin/python3
"""Frame checks for the Vox+ animatic: one still per beat (at 70% of the spoken line), a 0.2 s strip around the
rewind, a 10 s contact sheet, and the phone copy. Director, 24 Nov 2026."""
import json, re, subprocess, os
ROOT = "/Volumes/DarwinSSD/MMVideo"; OUT = f"{ROOT}/out/productions/mm-gold-lenders"; FF = "/opt/homebrew/bin/ffmpeg"
ts = open(f"{ROOT}/src/voxplus/GoldTiming.ts").read()
get = lambda n: json.loads(re.search(rf"export const {n}[^=]*= (.*);", ts).group(1))
BEAT, DUR, SAY, ORDER = get("BEAT"), get("DUR"), get("SAY"), get("ORDER")
os.makedirs(f"{OUT}/check", exist_ok=True)
def grab(t, name, w=640):
    subprocess.run([FF, "-y", "-v", "error", "-ss", f"{t:.2f}", "-i", f"{OUT}/animatic.mp4", "-frames:v", "1", "-vf", f"scale={w}:-1", f"{OUT}/check/{name}.png"], check=True)
for k in ORDER: grab(BEAT[k] + 0.75 * DUR[k], k)
s = SAY["c07k"]; r0 = BEAT["c07k"] + DUR["c07k"] * s.index("can take back") / len(s)
for i in range(16): grab(r0 - 0.6 + 0.2 * i, f"rw{i:02d}", 480)
tile = lambda pat, cols, out: subprocess.run([FF, "-y", "-v", "error", "-pattern_type", "glob", "-i", f"{OUT}/check/{pat}", "-vf", f"tile={cols}x{-(-len([f for f in os.listdir(OUT + '/check') if re.fullmatch(pat.replace('*', '.*'), f)]) // cols)}", out], check=True)
tile("c0*.png", 5, f"{OUT}/check_beats_a.png") if False else None
beats = sorted(f for f in os.listdir(f"{OUT}/check") if f.startswith("c"))
for j in range(0, len(beats), 20):
    lst = f"{OUT}/check/list{j}.txt"
    subprocess.run([FF, "-y", "-v", "error"] + sum([["-i", f"{OUT}/check/{b}"] for b in beats[j:j + 20]], []) +
                   ["-filter_complex", "".join(f"[{i}]" for i in range(len(beats[j:j + 20]))) + f"xstack=inputs={len(beats[j:j + 20])}:layout=" +
                    "|".join(f"{(i % 4) * 640}_{(i // 4) * 360}" for i in range(len(beats[j:j + 20]))) + ":fill=black", f"{OUT}/check_beats_{j // 20}.png"], check=True)
rws = [f"{OUT}/check/rw{i:02d}.png" for i in range(16)]
subprocess.run([FF, "-y", "-v", "error"] + sum([["-i", r] for r in rws], []) + ["-filter_complex", "".join(f"[{i}]" for i in range(16)) +
                "xstack=inputs=16:layout=" + "|".join(f"{(i % 4) * 480}_{(i // 4) * 270}" for i in range(16)), f"{OUT}/check_rewind.png"], check=True)
subprocess.run([FF, "-y", "-v", "error", "-i", f"{OUT}/animatic.mp4", "-vf", "fps=1/10,scale=384:216,tile=6x9", "-frames:v", "1", f"{OUT}/animatic_sheet.png"], check=True)
subprocess.run([FF, "-y", "-v", "error", "-i", f"{OUT}/animatic.mp4", "-vf", "scale=1280:-2", "-c:v", "libx264", "-preset", "medium", "-b:v", "280k", "-maxrate", "400k",
                "-bufsize", "800k", "-c:a", "aac", "-b:a", "64k", "-ac", "1", f"{OUT}/animatic_small.mp4"], check=True)
print("rewind starts", round(r0, 2), "s;", os.path.getsize(f"{OUT}/animatic_small.mp4") // 1e6, "MB")
