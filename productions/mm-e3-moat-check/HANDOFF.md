# E3 Moat Check · handoff (2 Dec 2026, Mini → Air)

Branch `moat60-e1-e3` (from origin/main). Holds E1 (finished, approved) and E3 (in build) code, plus a copy of the docs.

## Where things are
- **Canonical docs and deliverables** live on the Mini's SSD: `/Volumes/DarwinSSD/Moat and Margin/` (Docs/Moat 60 v2, 01 Videos, 04 YouTube Kit). Rule (AK, 1 Dec): every Moat & Margin file goes there.
- **Copy for the Air:** `productions/moat60-v2-docs/` (plan, E1 + E3 scripts, facts, G6 reviews, style-frame notes and sheets, E1 YouTube kit). Text only, no videos. Copy any change back to the Moat and Margin folder.
- E1 code: `productions/mm-e1-annual-report/` (crop_docs.py, film/build.py + house.js + film.css + voice.py + mix.py). Final video is on the Mini only.
- E3 code: `productions/mm-e3-moat-check/`
  - `hf_style/index.html`: the style frames (stall, 7-segment moat, Moat Check card, HUL margin band, copy-it/go-round-it bridge). Three.js 0.170 + GSAP in Hyperframes.
  - `film/voice.py`: MiniMax voicing of E3_script_v2.md (cached by text hash). Voicing is **done**: all beats are in film/assets/voice (mp3 + timing.json), voiced on the Mini 2 Dec. Do not re-voice unless the script changes (the cache skips unchanged beats). On the Air, set `SCRIPT` to the copy in `productions/moat60-v2-docs/Docs/E3 Moat Check/E3_script_v2.md` and run in a login shell (key from `MINIMAX_API_KEY`).

## State
- E3 script v2: **approved by AK 2 Dec**. G6 PASS WITH FIXES, all 9 MUST FIX applied.
- E3 style frames v1: rendered. AK's reply: build with **Remotion, Hyperframes, Three.js, Remotion skills, ffmpeg, whatever makes it premium**.

## BUILT 3 Dec 2026 on the Mini (DRAFT for AK review)
Final: Moat and Margin/01 Videos/Moat 60 E3 Moat Check/E3-7-test-moat-check.mp4 (13:11, -14.3 LUFS) + _small. Kit: 04 YouTube Kit/Moat 60 E3 Moat Check (youtube.txt, srt, thumb).
Pipeline: `film/build.py` -> shots.json + stage_p1..3.html; `film/render_stage.sh` (Hyperframes, ~1.5 h) -> out/stage.mp4; re-encode stage CRF 15 -g 30 (seekable); `film/mix.py` -> out/e3_mix.wav; `film/render_final.sh` (Remotion over stage via http :8797, timeout 600 s) -> out/e3_final.mp4.
To change only graphics/card: edit remotion/src, run build.py, then render_final.sh (needs out/stage.mp4, kept on the Mini SSD).

## Build plan (as designed)
1. **Three.js world in Hyperframes (stage):** Meena's stall, rival stall, school gate, 7-segment moat, children, coins (B01), bridge (B31), scooter (B30). Camera presets: open, hero, moat, seg:n (orbit to segment n, subject kept left of the card), side, top, end. Keyframes from a generated `shots.json`: cam, segment water levels (test intro fills its segment; trap beats drain it to ~0.4, then refill; B34–B36 HUL levels 0.5/0/0.5/1/1/0/0.25; B37 empty; B40 fill in sequence), focus glow, stage tags. Render in 3 parts (internal disk is small) to `film/out/stage_p1..3.mp4`, then ffmpeg concat.
2. **Remotion as master** (own entry `productions/mm-e3-moat-check/remotion/index.ts`, run from the MMVideo root with `--public-dir`; set TMPDIR to the SSD). Read the Remotion skills first (`.claude/skills/remotion-best-practices`, markup rules: interpolate + Easing, no CSS animations).
   - `<OffthreadVideo>` stage as background.
   - **MoatCard component** (reusable by every D case file): 7 rows (crowd, hassle, cheapest kitchen, price test, name & paper, room for one, copy that hurts) + gates (copy it? go round it? trend) + verdicts (moat, margin). States per beat from shots.json.
   - Overlay set, left zone x 96–1340 (card sits at x ≥ 1424): kicker, title, test header (number + question + small grown-up word), quote card (exact words + source line), nums, arrow (₹20 → ₹5), ₹100 slice (DMart), margin band (HUL 22.6/22.6/22.0/22.5/22.8/21.4), Maggi line (0 → 33.3 → ~60), dots (efficient scale), notes, stamp, pair, steps, doors, recap list, end card + disclaimer.
   - Audio in Remotion: voice per beat, CC0 music bed (music_06_curious_ambience_reg1n0ld.wav) ducked under voice, CC0 SFX (public/voxplus/audio).
3. **ffmpeg:** loudnorm −14 LUFS, final x264 CRF 23, small copy, captions SRT (sentence-level, estimated), thumbnail.
4. File the final in `Moat and Margin/01 Videos/Moat 60 E3 Moat Check/` and the kit in `04 YouTube Kit/Moat 60 E3 Moat Check/`. Release Tue 15 Dec 2026, 18:30 IST; AK uploads by hand.

## Timing rules (from E1)
LEAD 0.8 s, GAP 0.45 s between beats, CGAP 1.1 s at chapter starts, TAIL 2.5 s. Chapters start at B01, B03, B06, B10, B14, B18, B23, B27, B31, B34, B38, B40.

## Facts guard
Only figures in `E3_facts.md` / `E3_script_v2.md`. Company claims and "our reading" stay labelled on screen. No share prices, scores or buy/sell views.
