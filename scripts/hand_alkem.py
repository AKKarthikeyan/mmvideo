"""Alkem forensic-audit Shorts (1 Dec 2026): ONE script voiced once, used by both Short A (Vox night stage, src/voxplus/AlkShorts.tsx)
and Short B (napkin twin, same lines, same order; AK 8 Oct rule). Male voice. Facts: Alkem Reg 30 filing of 30 Nov 2026 (claims ALK-*),
Q2 FY27 revenue ₹4,552 cr from the 12 Nov deck; "a third of one percent" is our arithmetic (15.81 / 4552 = 0.35%).
Storyline: hook → CLUE 1 → CLUE 2 → THE TWIST → size → VERDICT (on the filing, not the stock) → loop back to the hook.
Usage (login shell, MINIMAX_API_KEY in env): /usr/bin/python3 scripts/hand_alkem.py"""
import json, sys, pathlib
sys.path.insert(0, "/Volumes/DarwinSSD/MMVideo/scripts")
from build_vx import tts
from voices import MALE
OUT = pathlib.Path("/Volumes/DarwinSSD/MMVideo/public/hand/alkfa"); OUT.mkdir(parents=True, exist_ok=True)
LINES = [
 ("f1", "Alkem's forensic audit found fifteen point eight crore. Now read who paid whom."),
 ("f2", "Clue one. Its former security chief steered certain IT buying. He admitted his involvement in writing."),
 ("f3", "Clue two. Vendors paid the money into accounts linked to him."),
 ("f4", "The twist. The money went from vendors to him. The filing doesn't say what Alkem itself lost."),
 ("f5", "For Alkem, fifteen point eight crore is about a third of one percent of one quarter's revenue."),
 ("f6", "Verdict on the filing: watch. The man guarding its systems was steering vendors."),
 ("f7", "So before you read the number, read the arrow. Who paid whom?"),
]
old = {b["key"]: b for b in json.loads((OUT / "beats.json").read_text())} if (OUT / "beats.json").exists() else {}
beats = []
for k, t in LINES:
    p = OUT / f"{k}.mp3"
    if k in old and old[k]["text"] == t and p.exists(): sec = old[k]["sec"]
    else: sec = round(tts(t, p, MALE), 2); print(k, sec)
    beats.append({"key": k, "text": t, "sec": sec, "voice": MALE})
(OUT / "beats.json").write_text(json.dumps(beats, indent=1))
print("total", round(sum(b["sec"] for b in beats), 1), "s")
