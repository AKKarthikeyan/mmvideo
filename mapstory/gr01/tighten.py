"""Cap pauses in a voice take: any run quieter than -35 dB longer than CAP s is cut down to CAP s (taken from its middle)."""
import sys, subprocess, numpy as np
src, dst, CAP = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 0.45
SR = 44100
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout, np.float32)
win = int(0.01 * SR); n = len(x) // win
db = 20 * np.log10(np.sqrt((x[:n * win].reshape(n, win) ** 2).mean(1)) + 1e-9)
quiet = db < -35
keep = np.ones(len(x), bool); i = 0
while i < n:
    if quiet[i]:
        j = i
        while j < n and quiet[j]: j += 1
        a, b = i * win, j * win
        if (b - a) / SR > CAP and a > 0 and j < n:
            m = (a + b) // 2; h = int(CAP * SR / 2)
            keep[a:m - h] = False; keep[m + h:b] = False
        i = j
    else: i += 1
y = x[keep]
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "192k", dst], input=y.tobytes(), check=True)
print(f"{len(x)/SR:.2f}s -> {len(y)/SR:.2f}s")
