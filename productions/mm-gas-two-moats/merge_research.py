#!/usr/bin/env python3
"""Merge the three research folders of this film into one temporary folder for research_check.py.
Read-only on the sources; writes only to the output folder (default /tmp/mm-gas-merged). Reports ID collisions.
  /usr/bin/python3 productions/mm-gas-two-moats/merge_research.py [/tmp/mm-gas-merged]
"""
import json, sys
from pathlib import Path
R = Path("/Volumes/DarwinSSD/Moat and Margin/01 Videos/Gas moat IGL Petronet/research")
PARTS = ["igl", "petronet", "policy"]
out = Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/mm-gas-merged"); out.mkdir(parents=True, exist_ok=True)
seen_c, seen_s, coll = {}, {}, []
claims, sources = [], []
for p in PARTS:
    for l in (R / p / "claims.jsonl").read_text().splitlines():
        if not l.strip(): continue
        c = json.loads(l); k = c.get("id")
        if k in seen_c: coll.append(f"claim {k}: {seen_c[k]} and {p}")
        seen_c[k] = p; claims.append(l)
    for l in (R / p / "sources.jsonl").read_text().splitlines():
        if not l.strip(): continue
        s = json.loads(l); k = s.get("src") or s.get("file")
        if k in seen_s: coll.append(f"source {k}: {seen_s[k]} and {p}")
        seen_s[k] = p; sources.append(l)
    link = out / f"sources_{p}"
    if not link.exists(): link.symlink_to(R / p / "sources")
(out / "claims.jsonl").write_text("\n".join(claims) + "\n")
(out / "sources.jsonl").write_text("\n".join(sources) + "\n")
for name in ["search_log.md", "myths.md", "dossier.md"]:
    (out / name).write_text("".join(f"\n<!-- from {p}/{name} -->\n" + (R / p / name).read_text() for p in PARTS))
print(f"merged {len(claims)} claims, {len(sources)} sources into {out}")
print("ID collisions:", "; ".join(coll) if coll else "none")
