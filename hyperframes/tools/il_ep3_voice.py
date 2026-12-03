"""India Ledger EP3 (delimitation and Tamil Nadu): voice all four languages and lay them on one shared timeline.

Tamil is the main audio (in the MP4). English, Hindi and Telugu are separate audio files at the film's exact length,
for AK to add in YouTube Studio as extra audio tracks (AK, 29 Nov 2026: "single audio with additional track I can add").
Text: docs/india_ledger/il-ep3-delim.json.

usage (on the Mac Mini, repo root):
  zsh -lic '<mayavenv python> hyperframes/tools/il_ep3_voice.py voice ta'     # Maya-2-Native, Siddhant, local (also hi, te)
  zsh -lic 'python3 hyperframes/tools/il_ep3_voice.py voice en'               # MiniMax English_Diligent_Man (06:45-22:10 IST)
  python3 hyperframes/tools/il_ep3_voice.py assemble                          # timeline + act.js + four tracks
Timeline: each beat lasts as long as its longest language, so every track fits its slot without speeding anyone up.
"""
import hashlib, json, os, subprocess, sys, wave
from pathlib import Path

import numpy as np

ROOT = Path("/Volumes/DarwinSSD/MMVideo")
VID = "il-ep3-delim"
TEXT = ROOT / "docs" / "india_ledger" / f"{VID}.json"
PROJ = ROOT / "hyperframes" / "videos" / VID
OUT = ROOT / "out" / "audio" / VID
SR = 24000
LEAD, GAP, SCENE_GAP, TAIL = 0.9, 0.45, 1.1, 3.5
MAYA = ("aruntemme/maya2-native-mlx-8bit", "Siddhant")
TAKES = int(os.environ.get("IL_TAKES", 2))
TAG = {"ta": "maya-siddhant", "hi": "maya-siddhant", "te": "maya-siddhant", "en": "minimax-diligent-man"}


def wav_write(p, a, sr=SR):
    a = np.clip(np.asarray(a, dtype=np.float64).reshape(-1), -1, 1)
    with wave.open(str(p), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((a * 32767).astype(np.int16).tobytes())


def wav_read(p):
    with wave.open(str(p)) as w:
        assert w.getframerate() == SR, p
        return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768


def trim(a):
    nz = np.flatnonzero(np.abs(a) > 0.01)
    return a[max(0, nz[0] - int(0.03 * SR)): nz[-1] + int(0.08 * SR)] if len(nz) else a


def load():
    T = json.loads(TEXT.read_text(encoding="utf-8"))
    order = [(sc, b) for sc, ids in T["scenes"] for b in ids]
    for lang in TAG:
        miss = [b for _, b in order if not T[lang].get(b, "").strip()]
        if miss:
            sys.exit(f"{lang}: no text for {miss}")
    return T, order


def cache_path(lang, bid, text):
    d = OUT / "cache" / lang; d.mkdir(parents=True, exist_ok=True)
    return d / f"{bid}_{hashlib.md5(f'{text}|{TAG[lang]}'.encode()).hexdigest()[:8]}.wav"


def voice_maya(lang, T, order):
    model = None
    for _, bid in order:
        text = T[lang][bid].strip(); p = cache_path(lang, bid, text)
        if p.exists():
            continue
        if model is None:
            from mlx_audio.tts.utils import load as mload
            model = mload(MAYA[0]); print("model loaded", flush=True)
        takes = [trim(np.concatenate([np.array(r.audio).reshape(-1) for r in model.generate(text, voice=MAYA[1], lang_code=lang)]))
                 for _ in range(TAKES)]
        longest = max(len(t) for t in takes)       # a much shorter take probably skipped words
        best = min((t for t in takes if len(t) >= 0.85 * longest), key=len)
        wav_write(p, best)
        print(f"  {lang} {bid:<11} takes {[round(len(t) / SR, 1) for t in takes]}", flush=True)


def voice_minimax(T, order):
    import requests
    key = os.environ["MINIMAX_API_KEY"]
    for _, bid in order:
        text = T["en"][bid].strip(); p = cache_path("en", bid, text)
        if p.exists():
            continue
        body = {"model": "speech-2.6-hd", "text": text, "stream": False, "language_boost": "English",
                "voice_setting": {"voice_id": "English_Diligent_Man", "speed": 1, "vol": 1, "pitch": 0},
                "audio_setting": {"sample_rate": SR, "bitrate": 128000, "format": "mp3", "channel": 1}}
        j = requests.post("https://api.minimax.io/v1/t2a_v2", headers={"Authorization": f"Bearer {key}"}, json=body, timeout=180).json()
        audio = (j.get("data") or {}).get("audio")
        if not audio:
            sys.exit(f"MiniMax failed on {bid}: {j.get('base_resp')}")
        mp3 = p.with_suffix(".mp3"); mp3.write_bytes(bytes.fromhex(audio))
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(mp3), "-ac", "1", "-ar", str(SR), str(p)], check=True)
        mp3.unlink(); wav_write(p, trim(wav_read(p)))
        print(f"  en {bid:<11} {len(wav_read(p)) / SR:.1f}s", flush=True)


def assemble():
    T, order = load()
    langs = os.environ.get("LANGS", "ta,en,hi,te").split(",")   # LANGS=ta,en for a preview timeline before every voice is done
    clips = {}
    for lang in langs:
        for _, bid in order:
            p = cache_path(lang, bid, T[lang][bid].strip())
            if not p.exists():
                sys.exit(f"{lang} {bid} not voiced yet: run voice {lang}")
            clips[lang, bid] = wav_read(p)
    t, beats, prev_scene = LEAD, [], order[0][0]
    for sc, bid in order:
        if sc != prev_scene:
            t += SCENE_GAP - GAP; prev_scene = sc
        lens = {l: len(clips[l, bid]) / SR for l in langs}
        dur = max(lens.values())
        beats.append({"id": bid, "scene": sc, "t0": round(t, 3), "t1": round(t + lens["ta"], 3), "slot": round(dur, 3),
                      "say": T["ta"][bid], "en": T["en"][bid], "sec": {l: round(v, 2) for l, v in lens.items()}})
        t += dur + GAP
    total = round(t - GAP + TAIL, 2)
    PROJ.mkdir(parents=True, exist_ok=True)
    (PROJ / "act.js").write_text("window.ACT = " + json.dumps({"dur": total, "beats": beats}, ensure_ascii=False, indent=1) + ";\n",
                                 encoding="utf-8")
    for lang in langs:
        buf = np.zeros(int(round(total * SR)), dtype=np.float32)
        for b in beats:
            a = clips[lang, b["id"]]; s0 = int(b["t0"] * SR); buf[s0: s0 + len(a)] += a
        draft = "" if T["reviewed_by"].get(lang) else "_DRAFT"
        name = f"{VID}_{lang}_{TAG[lang]}{draft}"
        raw = OUT / f"{name}.raw.wav"; wav_write(raw, buf)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(raw), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000",
                        "-t", f"{total:.3f}", str(OUT / f"{name}.wav")], check=True)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(OUT / f"{name}.wav"), "-c:a", "aac", "-b:a", "192k",
                        str(OUT / f"{name}.m4a")], check=True)
        raw.unlink()
        print(f"{lang}: {OUT / name}.m4a")
    print(f"film {total:.1f}s, {len(beats)} beats")
    slack = sorted(((b["slot"] - b["sec"]["ta"], b["id"]) for b in beats), reverse=True)[:6]
    print("longest Tamil pauses (another language was longer):", [(i, round(s, 1)) for s, i in slack])


def mux():
    """The YouTube upload: picture + the Tamil track only (AK: one audio in the file; EN/HI/TE are added in Studio)."""
    import glob, shutil
    ta = sorted(glob.glob(str(OUT / f"{VID}_ta_*.wav")))[0]
    v = ROOT / "out" / "hyperframes" / f"{VID}.mp4"
    dst = ROOT / "out" / "india_ledger" / f"{VID}-tamil.mp4"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(v), "-i", ta, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac",
                    "-b:a", "192k", "-ar", "48000", "-metadata:s:a:0", "language=tam", "-shortest", "-movflags", "+faststart", str(dst)], check=True)
    kit = ROOT / "out" / "india_ledger" / f"youtube-kit-{VID}"; kit.mkdir(parents=True, exist_ok=True)
    # subtitles per language, one cue per sentence, timed inside each beat's own voice length
    import re
    T, _ = load()
    a = (PROJ / "act.js").read_text(encoding="utf-8"); beats = json.loads(a[a.index("{"): a.rindex("}") + 1])["beats"]
    def ts(x):
        ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s2, ms = divmod(ms, 1000)
        return f"{h:02d}:{m:02d}:{s2:02d},{ms:03d}"
    for lang in TAG:
        cues = []
        for b in beats:
            parts = [x.strip() for x in re.split(r"(?<=[.?!।])\s+", T[lang][b["id"]]) if x.strip()]
            n = sum(len(x) for x in parts); t0 = b["t0"]; d = b["sec"][lang]
            for x in parts:
                dd = d * len(x) / n; cues.append((t0, t0 + dd, x)); t0 += dd
        draft = "" if T["reviewed_by"].get(lang) else "_DRAFT"
        (kit / f"captions_{lang}{draft}.srt").write_text("\n".join(f"{i}\n{ts(a2)} --> {ts(b2)}\n{x}\n" for i, (a2, b2, x) in enumerate(cues, 1)), encoding="utf-8")
    for f in glob.glob(str(OUT / f"{VID}_*.m4a")):
        if "_ta_" not in f:
            shutil.copy2(f, kit)
    print(dst); print("extra audio tracks in", kit)


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "voice":
        T, order = load(); lang = sys.argv[2]
        voice_minimax(T, order) if lang == "en" else voice_maya(lang, T, order)
    elif cmd == "assemble":
        assemble()
    elif cmd == "mux":
        mux()
