# Contact sheet for an Alkem animatic: one frame per beat, taken at 85% of the beat's voice line.
# usage: /usr/bin/python3 alk_sheet.py <video.mp4> <out_sheet.png>
import json, re, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
T = (ROOT / "src/voxplus/AlkTiming.ts").read_text()
grab = lambda name: json.loads(re.search(rf"export const {name}[^=]*=\s*(.+?);\s*\n", T, re.S).group(1))
ORDER, BEAT, DUR = grab("ORDER"), grab("BEAT"), grab("DUR")
video, out = sys.argv[1], sys.argv[2]
tmp = Path(tempfile.mkdtemp())
for i, k in enumerate(ORDER):
    t = BEAT[k] + DUR[k] * 0.85
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", video, "-frames:v", "1", "-vf",
                    "scale=384:-1",
                    str(tmp / f"{i:03d}.png")], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-pattern_type", "glob", "-i", str(tmp / "*.png"), "-vf", "tile=6x8:padding=4", "-frames:v", "1", out], check=True)
print(out, len(ORDER), "beats")
