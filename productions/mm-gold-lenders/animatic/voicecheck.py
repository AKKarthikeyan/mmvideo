"""Voice check: every script word heard. Transcribes the final film's audio with mlx-whisper and aligns to GoldTiming2 SAY."""
import re, json, sys, difflib, subprocess
import mlx_whisper
mp4 = sys.argv[1]
subprocess.run(["/opt/homebrew/bin/ffmpeg", "-y", "-v", "error", "-i", mp4, "-ac", "1", "-ar", "16000", "/tmp/vc.wav"], check=True)
r = mlx_whisper.transcribe("/tmp/vc.wav", path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language="en")
ts = open("src/voxplus/GoldTiming2.ts").read()
g = lambda n: json.loads(re.search(rf"export const {n}[^=]*= (.*);\n", ts).group(1))
SAY, ORDER = g("SAY"), g("ORDER")
NUM = {"0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine"}
def norm(s):
    s = s.lower().replace("'", "").replace("%", " percent").replace("jewelry", "jewellery").replace("jeweler", "jeweller").replace("guardrails", "guard rails").replace("rule book", "rulebook")
    return s
tok = lambda s: [w for w in re.findall(r"[a-z]+|\d+(?:[.,]\d+)*", norm(s))]
ref = [w for k in ORDER for w in tok(SAY[k])]
hyp = tok(r["text"])
sm = difflib.SequenceMatcher(None, ref, hyp, autojunk=False)
matched = sum(b.size for b in sm.get_matching_blocks())
miss = []
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op in ("delete", "replace"): miss.append((" ".join(ref[i1:i2]), " ".join(hyp[j1:j2])))
SPOK = re.compile(r"^(\d|percent|muthoot|amma|iifl|manappuram|companies|thirtieth|tonnes|th|one|two|three|four|nine|seventy|thirty|forty|twenty|hundred|and|s| )+$")
real = [(a, b) for a, b in miss if not SPOK.match(a)]
print("unexplained misses:", real)
print(f"script words {len(ref)}, matched {matched} ({matched/len(ref):.1%})")
for a, b in miss: print(f"  script: {a!r}  heard: {b!r}")
