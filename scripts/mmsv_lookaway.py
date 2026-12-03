#!/usr/bin/env python3
"""Look-away check for an M&M Vox Short (3 Dec 2026, Vox upgrade 6).

Vox frames are deliberately unbalanced: one big element, tiny supporting ones, lots of empty space.
This renders one still per beat (at 70% through the beat) and makes a contact sheet with two rows:
  top    = the frame as it is
  bottom = the same frame heavily blurred ("squint test").
In the blurred row, each frame should show ONE obvious blob where the eye lands. If two or three
blobs compete, or the frame is evenly grey, shrink things or add empty space.

Usage:  python3 scripts/mmsv_lookaway.py b4-mill [--comp mmsv-b4-mill]
Output: out/lookaway/<id>.png
"""
import json, subprocess, sys, tempfile, argparse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FPS, PAD, TAIL = 30, 0.28, 0.5

ap = argparse.ArgumentParser()
ap.add_argument("id")
ap.add_argument("--comp", default=None)
a = ap.parse_args()

pack = json.load(open(ROOT / "public/hand/mmsv/pack.json"))
test = ROOT / "public/hand/mmsv/test_v2.json"
if test.exists():
    pack.update(json.load(open(test)))
s = pack[a.id]
comp = a.comp or f"mmsv-{a.id}"

frames, t = [], 0
for i, b in enumerate(s["beats"]):
    n = round((b["sec"] + (TAIL if i == len(s["beats"]) - 1 else PAD)) * FPS)
    frames.append(t + int(n * 0.7))
    t += n

out = ROOT / "out/lookaway"
out.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory() as td:
    shots = []
    for fr in frames:
        p = Path(td) / f"f{fr:05d}.png"
        subprocess.run(["npx", "remotion", "still", "src/voxplus/MMSVIndex.ts", comp, str(p), f"--frame={fr}", "--log=error"],
                       cwd=ROOT, check=True)
        shots.append(p)
    n = len(shots)
    inputs = sum([["-i", str(p)] for p in shots], [])
    # each still: scale to 270 wide; blurred copy below; then stack all columns side by side
    parts = []
    for i in range(n):
        parts.append(f"[{i}:v]scale=270:-2,split[a{i}][b{i}];[b{i}]gblur=sigma=14[c{i}];[a{i}][c{i}]vstack[col{i}]")
    graph = ";".join(parts) + ";" + "".join(f"[col{i}]" for i in range(n)) + f"hstack=inputs={n}"
    dest = out / f"{a.id}.png"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *inputs, "-filter_complex", graph, str(dest)], check=True)
print("look-away sheet:", dest, "frames:", frames)
