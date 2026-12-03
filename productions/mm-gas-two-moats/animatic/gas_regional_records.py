#!/usr/bin/python3
"""Record the regional tracks + YouTube kit (27 Nov 2026) in DIRECTOR_LOG.md and STATUS.md. Run once from productions/mm-gas-two-moats."""
p = "DIRECTOR_LOG.md"; s = open(p).read()
e = """## 27 Nov 2026: regional tracks and YouTube kit

- Made the same way as the gold film (scripts copied to scripts/voxplus/gas_regional.py, gas_regional_maya.py, gas_regional_mix.py; gold files untouched). Music + SFX stem rendered from GasFinal with voice=false.
- Translations (spoken, simple, full sentences; every number equal to the ledger; every "<company> says" kept): animatic/gas_translations.py -> public/voxplus/gastwomoats/regional/gas.{hi,ta,te}.json, then gas_translations_fit.py (pass 1, before voicing: 21 Tamil, 14 Telugu beats shortened) and gas_translations_fit2.py (pass 2, after voicing: 9 Tamil, 4 Telugu beats). Every change and its facts check is in out/productions/mm-gas-two-moats/final/regional/shorten_log.{ta,te}.md.
- Tamil and Telugu: Maya-2-Native (aruntemme/maya2-native-mlx-8bit), voice Siddhant, run locally. Fitted to the English timing at atempo <= 1.12 (max used 1.12), no overruns, no collisions; mixed over the stem at -16.0 LUFS, true peak -2.0 (ta) / -2.2 (te) dBFS, 6:22.57 (= English 382.56 s). Files: final/regional/mm-gas-two-moats.{ta,te}.m4a; previews in final/regional/work/.
- Hindi: one Gemini gemini-3.8-flash-tts (Charon) request (animatic/gas_hi_try.py) returned 402, prepayment credits depleted. Hindi AUDIO is PENDING; the Hindi translation is ready in gas.hi.json. To voice it later: `zsh -lic` + `/usr/bin/python3 scripts/voxplus/gas_regional.py all hi`, then `/usr/bin/python3 scripts/voxplus/gas_regional_mix.py hi`. No other provider used.
- Independent back-translation checks (three rounds, a separate agent each time): the full tracks (fixes: hi s02d, s05b, s07b; ta s04c; te s10f), the YouTube texts (fixes: hi "other income" wording and the logo line; ta "conference call", two added "only"s removed; te two added "only"s removed, "unaudited" wording), and the pass-2 beats (fixes: ta s09a "narrower" restored; ta s10c and te s10c now make "far above" stronger than "well above").
- YouTube kit: final/regional/youtube_en.txt (3 title options, description with chapters, sources, notes, credits, disclaimer, AI-voice line, tags) and mm-gas-two-moats.youtube.hi-ta-te.txt (localized title and description per language, same chapters), made by animatic/gas_youtube.py from DESCRIPTION.md. Both descriptions are over YouTube's 5,000-character cap (the gold kit's were too); AK will need to trim before pasting. Thumbnail still not picked.
- Delivered to /Volumes/DarwinSSD/Moat and Margin/01 Videos/ (see DELIVERED.txt there). No commit, no publish, no upload.

"""
assert "regional tracks and YouTube kit" not in s
i = s.index("## 27 Nov 2026: AK final review"); s = s[:i] + e + s[i:]; open(p, "w").write(s)
p = "STATUS.md"; s = open(p).read()
a = "| 8 | Analytics | not started |"
row = "| 7b | Regional tracks + YouTube kit | done: Tamil + Telugu tracks (Maya, -16 LUFS), Hindi translated, Hindi AUDIO pending (Gemini 402); kit delivered | out/productions/mm-gas-two-moats/final/regional, DIRECTOR_LOG.md | 27 Nov 2026 |\n"
assert s.count(a) == 1 and "| 7b |" not in s; s = s.replace(a, row + a); open(p, "w").write(s)
print("ok")
