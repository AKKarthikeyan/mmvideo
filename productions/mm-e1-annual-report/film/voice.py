#!/usr/bin/python3
"""E1 voice: MiniMax English_Diligent_Man, one call per beat, cached by text hash. Reads SAY lines from the locked script
in the Moat and Margin folder. Writes assets/voice/<beat>.mp3 + assets/voice/timing.json. Key from env, never printed.
  voice.py [--only B34,B35]"""
import hashlib, json, os, re, subprocess, sys, time, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = "/Volumes/DarwinSSD/Moat and Margin/Docs/Moat 60 v2/E1 Annual Report/E1_script_v2.md"
VOICE, MODEL, SR = "English_Diligent_Man", "speech-2.6-hd", 44100
VO = f"{HERE}/assets/voice"; RAW = f"{VO}/raw"; IDX = f"{VO}/timing.json"
os.makedirs(RAW, exist_ok=True)
FF, FP = "/opt/homebrew/bin/ffmpeg", "/opt/homebrew/bin/ffprobe"
say, cur = {}, None
for line in open(SCRIPT, encoding="utf-8"):
    m = re.match(r"### (B\d\d) ", line)
    if m: cur = m.group(1)
    if cur and line.startswith("SAY:"): say[cur] = line[4:].strip()
only = set(sys.argv[sys.argv.index("--only") + 1].split(",")) if "--only" in sys.argv else set()
KEY = os.environ.get("MINIMAX_API_KEY")
idx = json.load(open(IDX)) if os.path.exists(IDX) else {}
SPD = 0.96  # ELI5: a touch slower than default
calls = 0
def tts(k, text):
    global calls
    body = {"model": MODEL, "text": text, "stream": False, "language_boost": "English",
            "voice_setting": {"voice_id": VOICE, "speed": SPD, "vol": 1, "pitch": 0, "emotion": "calm"},
            "audio_setting": {"sample_rate": SR, "bitrate": 128000, "format": "mp3", "channel": 1}}
    msg = ""
    for i in range(3):
        req = urllib.request.Request("https://api.minimax.io/v1/t2a_v2", data=json.dumps(body).encode(), headers={"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"})
        try: j = json.loads(urllib.request.urlopen(req, timeout=180).read())
        except Exception as e:
            if getattr(e, "code", 0) in (402, 429): sys.exit(f"STOP: MiniMax HTTP {e.code} on {k}. Calls this run: {calls}")
            j = {"base_resp": {"status_msg": str(e)}}
        calls += 1; br = j.get("base_resp") or {}; d = j.get("data") or {}
        if d.get("audio"): return bytes.fromhex(d["audio"])
        msg = str(br.get("status_msg")); print("retry", k, br.get("status_code"), msg, flush=True)
        if re.search(r"quota|limit|balance|insufficient|usage", msg, re.I): sys.exit(f"STOP: quota on {k}: {msg}")
        time.sleep(5 + 5 * i)
    sys.exit(f"STOP: failed on {k}: {msg}")
for k in sorted(say):
    text = re.sub(r"\? (?=\S)", "? <#0.5#>", say[k])
    text = re.sub(r"(?<=[a-z]): (?=[A-Za-z])", ": <#0.25#>", text)
    h = hashlib.sha1(f"{VOICE}|{SPD}|{text}".encode()).hexdigest()[:10]; out = f"{VO}/{k}.mp3"
    if k in only or idx.get(k, {}).get("h") != h or not os.path.exists(out):
        if not KEY: sys.exit("MINIMAX_API_KEY not set (run in a login shell)")
        raw = f"{RAW}/{k}-{h}.mp3"; open(raw, "wb").write(tts(k, text))
        subprocess.run([FF, "-y", "-v", "error", "-i", raw, "-af", "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse",
                        "-ar", str(SR), "-ac", "1", "-b:a", "160k", out], check=True)
        d = float(subprocess.check_output([FP, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out]).decode())
        idx[k] = {"h": h, "dur": round(d, 3)}; json.dump(idx, open(IDX, "w"), indent=1); print(k, f"{d:6.2f}s", flush=True)
print("done · calls", calls, "· total", round(sum(v["dur"] for v in idx.values()), 1), "s")
