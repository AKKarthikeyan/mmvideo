#!/usr/bin/python3
p = "productions/mm-gas-two-moats/STATUS.md"; s = open(p).read()
R = [("| 5 | Director: treatment | not started | TREATMENT.md, DIRECTOR_LOG.md | |",
      "| 5 | Director: treatment | handed over | TREATMENT.md, DIRECTOR_LOG.md, MEDIA.md, DESCRIPTION.md | 25 Nov 2026 |"),
     ("| 5 | Director: animatic, or key-frame board for a Short (Mac Mini) | not started | out/productions/<id>/animatic.mp4 or keyframes/ | |",
      "| 5 | Director: animatic, or key-frame board for a Short (Mac Mini) | handed over (v1, MiniMax voice) | out/productions/mm-gas-two-moats/animatic_v1.mp4 (+ _small.mp4, _sheet.png); composition MM-gas-two-moats-v1 (src/voxplus/GasV1.tsx) | 25 Nov 2026 |"),
     ("| 5 | AK animatic / board review | not started | | |",
      "| 5 | AK animatic / board review | waiting for AK | DIRECTOR_LOG.md 'Open for AK' | |"),
     ("## Handover notes\n(newest first: date, role, one line on what was handed over and anything the next role must know)\n",
      "## Handover notes\n(newest first: date, role, one line on what was handed over and anything the next role must know)\n"
      "- 25 Nov 2026, director (role 5, Mac Mini over ssh): animatic v1 handed to AK for review: 6:23, MiniMax English_Diligent_Man "
      "(one call per line, 156 wpm over the runtime), gold v5 grammar, 25 photos + 7 logos + 3 filing crops + 10 line-art boards; "
      "TREATMENT.md, DIRECTOR_LOG.md (8 lines flagged for the script writer, film colour proposal, take-or-pay not in the script), "
      "MEDIA.md (rights log with timestamps), DESCRIPTION.md. QA section 8 passed on the composition and the contact sheet; nobody has "
      "watched or listened yet. Narration NOT locked. Photos still need AK's OK (brief line blank). POL-114/115 not shown. Not committed.\n")]
for a, b in R:
    assert a in s, a[:60]
    s = s.replace(a, b)
s = s.replace("- Pictures: the brief line \"Pictures beyond public filings and judgments cleared\" is blank; every photo in SCRIPT.md's \"Visuals found\" table needs AK's OK (COMMON.md section 11), and none is downloaded.",
              "- Pictures (director, 25 Nov): the brief line \"Pictures beyond public filings and judgments cleared\" is still blank. 30 photos and 7 logos are now downloaded and logged in MEDIA.md (CC0 / PD / CC BY, plus company images and logos under fair dealing s.52(1)(a)); AK to OK them before the build (COMMON.md section 11).")
open(p, "w").write(s)
print("ok")
