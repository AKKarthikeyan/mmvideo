#!/usr/bin/python3
"""Record AK's final approval of mm-gas-two-moats (27 Nov 2026) in REVIEW.md, DIRECTOR_LOG.md and STATUS.md."""
B = "productions/mm-gas-two-moats/"
CTX = ("He approved after being told the reviewer's open questions: three \"our reading\" lines said as fact (s06d, s11a, s11c); "
       "four filed figures said without \"<company> says\" (s01c, s06a, s07c, s08a); 86.98 shown with no unit; the hook's question "
       "at 0:24; the reveal at 84% of the runtime; the drawn pump; the reused music; and the thumbnail not yet picked.")
p = B + "REVIEW.md"; s = open(p).read()
if "## AK final review" not in s:
    s += f"\n## AK final review (27 Nov 2026)\n\nAK approved the film as final. His words: \"Approved, final\". {CTX} Those questions are closed by his approval; the\nthumbnail is still his pick (thumb_proposal.png is one option).\n"
    open(p, "w").write(s)
p = B + "DIRECTOR_LOG.md"; s = open(p).read(); head = "# DIRECTOR_LOG: mm-gas-two-moats (newest first)\n"
if "AK final review (step 7)" not in s:
    s = head + f"""
## 27 Nov 2026: AK final review (step 7)

- AK approved the final film. His words: "Approved, final".
- {CTX}
- Next: regional audio (Hindi, Tamil, Telugu) and the YouTube kit, per AK's standing rule. No upload.
""" + s[len(head):]
    open(p, "w").write(s)
p = B + "STATUS.md"; s = open(p).read()
row = [l for l in s.split("\n") if l.startswith("| 7 |")]
new = "| 7 | AK final review | done: AK \"Approved, final\" (told of the reviewer's open questions; thumbnail still to pick) | REVIEW.md, DIRECTOR_LOG.md | 27 Nov 2026 |"
s = s.replace(row[0], new) if row else s.replace([l for l in s.split("\n") if l.startswith("| 6 |")][0], [l for l in s.split("\n") if l.startswith("| 6 |")][0] + "\n" + new)
open(p, "w").write(s); print("ok", row[:1])
