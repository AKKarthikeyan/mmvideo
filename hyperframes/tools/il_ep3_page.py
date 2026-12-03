"""India Ledger EP3: write videos/il-ep3-delim/index.html from videos/_src/il-ep3-delim.html (film length from act.js).
usage: python3 hyperframes/tools/il_ep3_page.py   (re-run after il_ep3_voice.py assemble)"""
import json, re
from pathlib import Path
H = Path("/Volumes/DarwinSSD/MMVideo/hyperframes")
P = H / "videos" / "il-ep3-delim"
s = (P / "act.js").read_text(encoding="utf-8")
dur = json.loads(s[s.index("{"): s.rindex("}") + 1])["dur"]
src = (H / "videos" / "_src" / "il-ep3-delim.html").read_text(encoding="utf-8")
(P / "index.html").write_text(src.replace("__DUR__", f"{dur}"), encoding="utf-8")
print(f"index.html written, {dur:.1f} s")
