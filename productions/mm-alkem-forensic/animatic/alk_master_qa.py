#!/usr/bin/python3
"""Master + QA for mm-alkem-forensic (copied from gas_master_qa.py, 1 Dec 2026). Run from MMVideo root with the stt venv python:
  1. two-pass loudnorm to -14 LUFS, true peak <= -1 dBTP (target -1.5), video stream copied (h264 high checked)
  2. small copy < 25 MB, contact sheet 1 frame / 2 s
  3. QA: loudness re-measured, silences >= 1.2 s, speech-to-text (mlx-whisper large-v3-turbo) against script.json
Writes out/productions/mm-alkem-forensic/qa_final.json."""
import difflib, json, os, re, subprocess
FF, FP = "/opt/homebrew/bin/ffmpeg", "/opt/homebrew/bin/ffprobe"
O = "out/productions/mm-alkem-forensic/"; RAW, FIN = O + "final_raw.mp4", O + "mm-alkem-forensic-final.mp4"
run = lambda a: subprocess.run(a, capture_output=True, text=True)
qa = {}
prof = run([FP, "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=codec_name,profile,r_frame_rate,width,height", "-of", "json", RAW]).stdout
v = json.loads(prof)["streams"][0]; qa["raw_video"] = v
# 1. loudnorm, two passes
def measure(pre):
    m = run([FF, "-hide_banner", "-i", RAW, "-af", pre + "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"]).stderr
    return json.loads(m[m.rindex("{"):m.rindex("}") + 1])
j = measure(""); qa["raw_measure"] = j
# linear loudnorm needs the raw peaks low enough that the +gain keeps true peak under -1.5 dBTP; if not, a transparent
# brick-wall limiter (no auto-level) trims the few voice peaks first, then both passes run on that, and pass 2 stays linear
gain = -14 - float(j["input_i"]); pre = ""
if float(j["input_tp"]) + gain > -1.6:
    pre = f"alimiter=limit={10 ** ((-2.3 - gain) / 20):.4f}:attack=5:release=60:level=0,"
    j = measure(pre)
qa["prelimit"] = pre or None; qa["pass1"] = j
af = pre + (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:"
      f"measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true:print_format=json")
vc = ["-c:v", "copy"] if v["codec_name"] == "h264" and v["profile"] == "High" else ["-c:v", "libx264", "-profile:v", "high", "-crf", "16", "-preset", "slow", "-pix_fmt", "yuv420p"]
r = run([FF, "-y", "-hide_banner", "-i", RAW, "-map", "0:v", "-map", "0:a", *vc, "-af", af, "-ar", "48000", "-c:a", "aac", "-b:a", "320k", "-movflags", "+faststart", FIN]).stderr
qa["pass2"] = json.loads(r[r.rindex("{"):r.rindex("}") + 1]); qa["loudnorm_mode"] = qa["pass2"]["normalization_type"]
# 2. small copy and sheet
run([FF, "-y", "-v", "error", "-i", FIN, "-vf", "scale=1280:720", "-c:v", "libx264", "-preset", "medium", "-b:v", "380k", "-maxrate", "600k", "-bufsize", "1200k",
     "-c:a", "aac", "-b:a", "80k", O + "mm-alkem-forensic-final_small.mp4"])
run([FF, "-y", "-v", "error", "-i", FIN, "-vf", "fps=1/2,scale=320:180,tile=12x16", "-frames:v", "1", O + "mm-alkem-forensic-final_sheet.png"])
qa["sizes_MB"] = {f: round(os.path.getsize(O + f) / 1e6, 1) for f in ["mm-alkem-forensic-final.mp4", "mm-alkem-forensic-final_small.mp4"]}
# 3a. loudness of the master
e = run([FF, "-hide_banner", "-i", FIN, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr
qa["master_I_LUFS"] = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1]); qa["master_TP_dBFS"] = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)[-1])
# 3b. silences
sd = run([FF, "-hide_banner", "-i", FIN, "-af", "silencedetect=noise=-45dB:d=1.2", "-f", "null", "-"]).stderr
qa["silences_ge_1.2s"] = [(round(float(a), 2), round(float(b), 2)) for a, b in re.findall(r"silence_end: ([\d.]+) \| silence_duration: ([\d.]+)", sd)]
# 3c. speech to text against the script
import mlx_whisper
run([FF, "-y", "-v", "error", "-i", FIN, "-ac", "1", "-ar", "16000", "/tmp/alk_final16.wav"])
t = mlx_whisper.transcribe("/tmp/alk_final16.wav", path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language="en")
heard = t["text"]; open(O + "final_transcript.txt", "w").write(heard)
norm = lambda s: re.sub(r"[^a-z0-9 ]", " ", s.lower().replace("%", " percent").replace("₹", "")).split()
script = " ".join(b.get("say") or "" for b in json.load(open("productions/mm-alkem-forensic/script.json"))["beats"])
A, B = norm(script), norm(heard)
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
miss = [" ".join(A[i1:i2]) + " -> " + " ".join(B[j1:j2]) for op, i1, i2, j1, j2 in sm.get_opcodes() if op != "equal"]
qa["stt"] = {"script_words": len(A), "heard_words": len(B), "matched_words": sum(b.size for b in sm.get_matching_blocks()),
             "match_ratio": round(sum(b.size for b in sm.get_matching_blocks()) / len(A), 4), "differences": miss}
json.dump(qa, open(O + "qa_final.json", "w"), indent=1, ensure_ascii=False)
print(json.dumps({k: qa[k] for k in ["raw_video", "prelimit", "loudnorm_mode", "sizes_MB", "master_I_LUFS", "master_TP_dBFS", "silences_ge_1.2s"]}))
print("STT", qa["stt"]["match_ratio"], len(miss), "diffs"); print("\n".join(miss))
