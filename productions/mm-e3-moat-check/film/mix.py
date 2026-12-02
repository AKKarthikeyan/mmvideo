#!/usr/bin/python3
"""E3 audio mix: voice beats at their start times (shots.json) + CC0 music bed ducked under the voice + CC0 sound cues -> out/e3_mix.wav at -14 LUFS."""
import json, subprocess, os
HERE = os.path.dirname(os.path.abspath(__file__)); A = "/Volumes/DarwinSSD/MMVideo/public/voxplus/audio"; FF = "/opt/homebrew/bin/ffmpeg"
E = json.load(open(f"{HERE}/shots.json")); T = E["total"]
SFX = {"whoosh": ("sfx_whoosh_deep_kinoton.wav", -21), "paper": ("sfx_paper_slide_kingofgamers.wav", -16), "marker": ("sfx_marker_circle_elliottklein.wav", -20),
       "coin": ("sfx_coin_ding_greenvwbeetle.wav", -23), "pop": ("sfx_pop_conarb13.wav", -22), "stamp": ("sfx_thump_stamp_mpuffenbarger.wav", -15)}
ins, fl, vlab, slab = [], [], [], []
for i, (b, v) in enumerate(E["beats"].items()):
    ins += ["-i", f"{HERE}/assets/voice/{b}.mp3"]
    fl.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=mono,adelay={int(v['t0']*1000)}:all=1[v{i}]"); vlab.append(f"[v{i}]")
n = len(E["beats"]); last = {}
for ev in E["sfx"]:
    if ev["s"] not in SFX or ev["t"] - last.get(ev["s"], -9) < 0.3: continue
    f, g = SFX[ev["s"]]; ins += ["-i", f"{A}/{f}"]; k = n + len(slab)
    fl.append(f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo,volume={g}dB,adelay={int(ev['t']*1000)}:all=1[s{len(slab)}]"); slab.append(f"[s{len(slab)}]"); last[ev["s"]] = ev["t"]
m = n + len(slab); ins += ["-stream_loop", "-1", "-i", f"{A}/music_06_curious_ambience_reg1n0ld.wav"]
fl.append(f"{''.join(vlab)}amix=inputs={len(vlab)}:normalize=0,aformat=channel_layouts=stereo,apad=whole_dur={T},asplit=2[vo][vk]")
fl.append(f"{''.join(slab)}amix=inputs={len(slab)}:normalize=0[sx]")
fl.append(f"[{m}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{T},volume=-17dB,afade=t=in:d=2,afade=t=out:st={T-4}:d=4[mu]")
fl.append("[mu][vk]sidechaincompress=threshold=0.03:ratio=6:attack=40:release=600[mud]")
fl.append(f"[vo][sx][mud]amix=inputs=3:normalize=0,atrim=0:{T},loudnorm=I=-14:TP=-1.5:LRA=11[out]")
os.makedirs(f"{HERE}/out", exist_ok=True)
subprocess.run([FF, "-y", "-v", "error"] + ins + ["-filter_complex", ";".join(fl), "-map", "[out]", "-ar", "48000", f"{HERE}/out/e3_mix.wav"], check=True)
print("mix ok", len(vlab), "voice", len(slab), "sfx")
