#!/usr/bin/python3
B = "productions/mm-gas-two-moats/"
p = B + "DIRECTOR_LOG.md"; s = open(p).read()
head = "# DIRECTOR_LOG: mm-gas-two-moats (newest first)\n"
entry = """
## 26 Nov 2026: AK approved animatic v1; narration locked; build started

- **AK's words (relayed by the coordinator, 26 Nov 2026):** "Approved".
- Narration is locked as voiced (MiniMax English_Diligent_Man, `GasTiming.ts`, `public/voxplus/gastwomoats/vo/`).
- The v1 picture batch (30 photos, 7 logos, 3 filing crops; MEDIA.md) is approved by AK through that approval.
- Flame blue #4F93E0 stays as the film accent. Orange stays as the Indian-gas stream only. Both are kept as proposed.
- The eight flagged lines stay as voiced: AK approved without changes.
- Builder polish allowed (coordinator, 26 Nov): shorter-feeling board holds through motion and progressive reveals
  (no voice cut), bigger cap and "shrinks" moves, clean upscale of the IGL/MNGL logos and the factory photo, -14 LUFS
  master (two-pass loudnorm, true peak <= -1 dBTP), the yellow highlighter on every document, top band and disclaimer at
  least 64 px inside the edges, and at least two silences of 1.2 s or more at the planned moments.
"""
assert s.startswith(head)
s = head + entry + s[len(head):]
open(p, "w").write(s)
p = B + "STATUS.md"; s = open(p).read()
a = "| 5 | AK animatic / board review | waiting for AK | DIRECTOR_LOG.md 'Open for AK' | |"
assert a in s
s = s.replace(a, "| 5 | AK animatic / board review | handed over, narration locked (AK: \"Approved\"; v1 pictures, flame-blue accent, orange stream and voiced lines all kept) | DIRECTOR_LOG.md | 26 Nov 2026 |")
open(p, "w").write(s)
print("ok")
