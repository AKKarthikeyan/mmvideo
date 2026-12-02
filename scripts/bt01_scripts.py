"""structure_check module for BT01 (Buffett tribute long film, 2 Dec 2026). Beats + on-screen text pulled from
public/hand/bt01/beats.json and src/voxplus/BT01Film.tsx / BT01Style.tsx (tags t="..." s="...", Cap, Kicker).
Usage: python3 scripts/structure_check.py BT01 --module scripts/bt01_scripts.py [--timeline | --ledger-template]"""
import json, re, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
B = json.loads((R / "public/hand/bt01/beats.json").read_text())
src = (R / "src/voxplus/BT01Film.tsx").read_text() + (R / "src/voxplus/BT01Style.tsx").read_text()
def comp_text(name):
    m = re.search(r"const " + name + r": React\.FC.*?\n(?=(?:export )?const |\Z)", src, re.S)
    body = m.group(0) if m else ""
    return " · ".join(re.findall(r'\b(?:t|s|cap)=(?:\{cap \?\? )?"([^"]+)"', body))
SCN = re.search(r"const SCENE.*?\n};", src, re.S).group(0)
def beat_text(key):
    m = re.search(r"\b" + key + r": (.*?)(?=,\s*x\d|\n)", SCN)
    e = m.group(1) if m else ""
    out = re.findall(r'cap="([^"]+)"', e)
    for name in re.findall(r"<?\b(Hook|Letters|Four|Sees1|Sees2|MoatQ|Pid1|Ratio|Pass|Dex1|Dex2|Dex3|TenYears|Rival|APBars|APAdmit|Circle|TimeQ|Float|Level|MillEnd|MoatV|MarginV|KUM|Name|EndCard|SF[1-6])\b", e):
        out.append(comp_text(name))
        if name == "Ratio": out.append(comp_text("SF4"))
    return " · ".join(x for x in out if x)
VIDEOS = [dict(
    id="BT01", spine="What did Warren Buffett actually look for, and does his test still work on Indian companies?", keyword="Warren Buffett",
    gate=dict(changed="Buffett died on 1 Dec 2026 (Berkshire release)", care="His moat test is the base of how we read Indian companies",
              added="Two Indian tests on filings: Pidilite ROCE (our arithmetic) and Asian Paints margin by year vs quarter",
              invalidate="Asian Paints margin recovering to pre-Birla Opus levels; Pidilite returns falling", monitor="Berkshire next AGM; Asian Paints margin each results season"),
    next_video="Moat 60 D01: Asian Paints",
    marks=dict(hook=["x01", "x02"], rehooks=["x08", "x14", "x19"], turn="x19", counter=["x23", "x24", "x25"], plants=[("x02", "x26")],
               known="x30", unknown="x30", monitor="x30", handoff="x32", moat="x28", margin="x29"),
    beats=[dict(key=b["key"], say=b["text"], cap="", scene=dict(text=beat_text(b["key"]))) for b in B])]
