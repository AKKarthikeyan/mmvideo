#!/usr/bin/env python3
"""E3 shot builder (2 Dec 2026). Locked script + voice timing + shot list S -> one timeline, film/shots.json, read by:
  - film/stage.html (Hyperframes + Three.js world: stall, moat, camera)  -> film/out/stage_pN.mp4
  - remotion/src (Remotion master: Moat Check card, 2D overlays)         -> film/out/e3_video.mp4
  - film/mix.py (ffmpeg: voice + music + sound cues, -14 LUFS)           -> film/out/e3_mix.wav
Also writes film/captions.srt. Pages: stage_p1..3.html (parts, the internal disk is small)."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = "/Volumes/DarwinSSD/Moat and Margin/Docs/Moat 60 v2/E3 Moat Check/E3_script_v2.md"
if not os.path.exists(SCRIPT): SCRIPT = os.path.join(HERE, "../../moat60-v2-docs/Docs/E3 Moat Check/E3_script_v2.md")
tim = json.load(open(f"{HERE}/assets/voice/timing.json"))
say, cur = {}, None
for line in open(SCRIPT, encoding="utf-8"):
    m = re.match(r"### (B\d\d) ", line)
    if m: cur = m.group(1)
    if cur and line.startswith("SAY:"): say[cur] = line[4:].strip()
BEATS = sorted(say); dur = {b: tim[b]["dur"] for b in BEATS}

OR, OJ = "OUR READING", "OUR JUDGEMENT"
TESTS = ["The crowd", "The hassle", "Cheapest kitchen", "The price test", "Name & paper", "Room for one", "Copy that hurts"]
CH = [("B01", "READ IT LIKE AN ANALYST · <b>E3</b> · THE MOAT CHECK"), ("B03", "MEENA'S STALL · <b>MADE-UP EXAMPLE</b>"),
      ("B06", "TEST <b>1</b> · THE CROWD"), ("B10", "TEST <b>2</b> · THE HASSLE"), ("B14", "TEST <b>3</b> · THE CHEAPEST KITCHEN"),
      ("B18", "TEST <b>4</b> · THE PRICE TEST"), ("B23", "TEST <b>5</b> · THE NAME AND THE PAPER"), ("B27", "TESTS <b>6</b> AND <b>7</b>"),
      ("B31", "THE TWO BIG QUESTIONS"), ("B34", "ONE FULL CARD · <b>HINDUSTAN UNILEVER</b> · OUR JUDGEMENT"), ("B38", "WHAT THE CARD CAN'T TELL YOU"), ("B40", "RECAP")]
HUL = ["h", "f", "h", "p", "p", "f", "w"]           # partly / fail / partly / pass / pass / fail / watch
LV = {"p": 1, "h": 0.5, "f": 0, "w": 0.25}
# item = (type, frac_in, payload...) ; optional frac_out via dict
S = {
 "B01": dict(cam="open", items=[("nums", 0.18, [("Money to spend", "₹10,000", "cr", "company claim"), ("Dealers signed", "50,000+", "", "company claim")]),
             ("card", 0.72, "So did the money win?")], ev=[("coins", 0.05)]),
 "B02": dict(cam="moat", card="intro", items=[("title", 0.06, ["7 tests.", "<y>1 card.</y>"])]),
 "B03": dict(cam=[("open", 0), ("hero", 0.62)], card="hide", items=[("q", 0.62, "Why would the children keep buying from Meena?", "The only question that matters")],
             ev=[("rival", 0.28), ("kids", 0.4)], tags=[("meena", 0.05), ("rival", 0.32)]),
 "B04": dict(cam="moat", card="hide", items=[("card", 0.35, "Moat = why the rich rival can't simply take your customers")], ev=[("moat", 0.1)]),
 "B05": dict(cam="top", card=("lit", 0), items=[("label", 0.08, "7 tests · each one a question")], tags=[("segnum", 0.2)]),
 "B06": dict(cam="seg:1", card=("lit", 1), fill=[(1, 1, 0.55)], items=[("test", 0.04, 1, "Does it get better when more people use it?", "network effect")]),
 "B07": dict(cam="hero", card=("lit", 1), items=[("quote", 0.18, "IEX · India's main power exchange", "“has always held 80-85%”", "Management's words · IEX analyst meet, 24 Jul 2026, p.7", "MANAGEMENT'S WORDS")]),
 "B08": dict(cam="segc:1", card=("lit", 1), fill=[(1, 0.35, 0.6)], items=[("arrow", 0.3, "A KYC fee, cut by SEBI", "₹20", "₹5", "CDSL's customer-records arm · our article, 9 Aug 2026"),
             ("card", 0.8, "A crowd doesn't stop the referee")]),
 "B09": dict(cam="moat", card=("lit", 1), fill=[(1, 1, 0.1)], items=[("look", 0.1, "Boss's office", "users, buyers, sellers, members · growing year after year")]),
 "B10": dict(cam="seg:2", card=("lit", 2), fill=[(2, 1, 0.55)], items=[("test", 0.04, 2, "Would it hurt to leave?", "switching cost")]),
 "B11": dict(cam="hero", card=("lit", 2), items=[("nums", 0.3, [("TCS sales", "4 qtrs", "falling", ""), ("New deals, every quarter", "US$9–12", "bn", "")]),
             ("src", 0.3, "TCS Q2 FY27 results, 8 Oct 2026 · constant currency · via our article")]),
 "B12": dict(cam="segc:2", card=("lit", 2), fill=[(2, 0.35, 0.3)], items=[("stamp", 0.25, "Expiry date"), ("card", 0.55, "Protects today's work, not the next contract"), ("pill", 0.6, OR)]),
 "B13": dict(cam="moat", card=("lit", 2), fill=[(2, 1, 0.1)], items=[("look", 0.1, "Shop window + boss's office", "repeat customers · multi-year contracts")]),
 "B14": dict(cam="seg:3", card=("lit", 3), fill=[(3, 1, 0.55)], items=[("test", 0.04, 3, "Can it make the same thing cheaper than anyone?", "cost advantage")]),
 "B15": dict(cam="hero", card=("lit", 3), items=[("slice", 0.15, "DMart · every ₹100 of sales, Sep 2026 quarter", [("Staff", 2.1, "₹2.1"), ("Other running costs", 4.8, "₹4.8"), ("Profit after tax", 4.2, "₹4.2")],
             "Main company · results 10 Oct 2026, via our article 11 Oct")]),
 "B16": dict(cam="segc:3", card=("lit", 3), fill=[(3, 0.4, 0.3)], items=[("pair", 0.2, ("Cheap, losing money", "a sale, not a moat"), ("Cheap, still profitable", "a cost moat")),
             ("card", 0.7, "Cheap ≠ low cost")]),
 "B17": dict(cam="moat", card=("lit", 3), fill=[(3, 1, 0.1)], items=[("look", 0.1, "Money map", "costs for every ₹100 of sales, against rivals")]),
 "B18": dict(cam="seg:4", card=("lit", 4), fill=[(4, 1, 0.55)], items=[("test", 0.04, 4, "Can it raise prices without losing many customers?", "pricing power")]),
 "B19": dict(cam="hero", card=("lit", 4), items=[("nums", 0.12, [("Voltas costs, this year", "+10–12", "%", ""), ("Passed on", "+9–12", "%", ""), ("Room ACs sold", "+45", "%", "part bounce-back")]),
             ("quote", 0.55, "Voltas · June 2026 quarter call", "“very close to that number, maybe a point or two lesser”", "Voltas Q1 FY27 call transcript, filed 20 Aug 2026, pp.3, 9", "")]),
 "B20": dict(cam="segc:4", card=("lit", 4), fill=[(4, 0.25, 0.55)], items=[("quote", 0.15, "Rupa · innerwear · a 4–5% price rise", "“gradually again transferred to trade because of intensive competition”",
             "Rupa call transcript, filed 18 Aug 2026", ""), ("stamp", 0.72, "Test fails")]),
 "B21": dict(cam="seg:4", card=("lit", 4), fill=[(4, 1, 0.75)], items=[("band", 0.22, "HUL · ₹ of profit before tax per ₹100 of sales", [("FY21", 22.55), ("FY22", 22.64), ("FY23", 22.03), ("FY24", 22.50), ("FY25", 22.84), ("FY26", 21.42)],
             "HUL annual reports FY2021–FY2026 · profit before tax ÷ revenue · our arithmetic"), ("pill", 0.7, OR + ": cutting prices, margin steady")]),
 "B22": dict(cam="moat", card=("lit", 4), items=[("look", 0.1, "Money map", "profit per ₹100 over 5+ years · through a cost storm")]),
 "B23": dict(cam="seg:5", card=("lit", 5), fill=[(5, 1, 0.55)], items=[("test", 0.04, 5, "Does it own something nobody can copy?", "intangible assets")]),
 "B24": dict(cam="hero", card=("lit", 5), items=[("line", 0.18, "Maggi · market share after the 2015 ban", [("9 Nov 2015", 0, "0%"), ("31 Dec 2015", 33.3, "33.3%"), ("2016 report", 60, "~60%")],
             "Nestle India annual reports 2015, 2016 · Nielsen data, as quoted"), ("pill", 0.82, OR)]),
 "B25": dict(cam="segc:5", card=("lit", 5), fill=[(5, 0.35, 0.3)], items=[("nums", 0.15, [("Whirlpool of India's royalty to its parent", "1% → 1.5%", "", "of big-appliance sales")]),
             ("src", 0.15, "NSE filing, 16 Oct 2025"), ("card", 0.75, "A rented moat belongs to the landlord")]),
 "B26": dict(cam="moat", card=("lit", 5), fill=[(5, 1, 0.1)], items=[("look", 0.1, "Family table + the notes", "royalty or brand fees to a parent · licences and when they end")]),
 "B27": dict(cam="seg:6", card=("lit", 6), fill=[(6, 1, 0.5)], items=[("test", 0.04, 6, "Is the market only big enough for one or two?", "efficient scale"), ("dots", 0.35)]),
 "B28": dict(cam="segc:6", card=("lit", 6), fill=[(6, 0.3, 0.35)], items=[("nums", 0.12, [("Paint capacity, one year", "+~40", "%", "Grasim says · FY2024-25")]), ("card", 0.55, "Rare. Easy to claim. Needs proof."),
             ("pill", 0.72, "No proven Indian example in our files")]),
 "B29": dict(cam="seg:7", card=("lit", 7), fill=[(7, 1, 0.55)], items=[("test", 0.04, 7, "Can the big rival copy it without hurting itself?", "counter-positioning")]),
 "B30": dict(cam="hero", card=("lit", 7), items=[("notes", 0.25, ["Quick-commerce team · call, 19 Feb 2026", "~₹3,500 cr on add-on buys · FY26"]), ("pill", 0.08, OR + ": going all in could upset the shops")],
             ev=[("scooter", 0.12)]),
 "B31": dict(cam="side", card=("gates", 1), items=[("pair", 0.3, ("Copy it?", "Asian Paints: passes, comfortably"), ("Go round it?", "Birla Opus went round, with money and speed")),
             ("card", 0.85, "One way round is enough"), ("pill", 0.3, OR)], ev=[("bridge", 0.55), ("rkids", 0.62)], tags=[("swim", 0.3), ("round", 0.6)]),
 "B32": dict(cam="top", card=("gates", 2), wave=True, items=[("label", 0.1, "Wider or narrower? Check again next year"), ("card", 0.72, "Unattacked is not unattackable")]),
 "B33": dict(cam="moat", card=("gates", 3), items=[("pair", 0.15, ("Moat verdict", "wide · narrow · none"), ("Margin verdict", "steady · rising · squeezed")), ("card", 0.68, "A moat that doesn't show up in the margin is a story")]),
 "B34": dict(cam="top", card="hul", clear=0.2, items=[("label", 0.1, "Worked example · <y>Hindustan Unilever</y>"), ("pill", 0.35, "Our judgement · a learning exercise, not a view on the share")]),
 "B35": dict(cam="top", card="hulrows", items=[("notes", 0.04, ["Crowd · ~9 million shops: reach, not a crowd", "Hassle · switching soap costs almost nothing", "Kitchen · big, no proof it's the cheapest",
             "Price · the margin held through the cost storm", "Name · Surf Excel and its family", "Room for one · no", "Copy that hurts · quick apps aimed at HUL"])]),
 "B36": dict(cam="side2", card="hulgates", items=[("nums", 0.6, [("Cash conversion, FY2026", "above 95", "%", "HUL annual report FY2026")])]),
 "B37": dict(cam="moat", card="blank", clear=0.05, items=[("steps", 0.08, ["Open the annual report. Read only the 7 rooms (E1).", "For each test: pass, partly or fail, and the page. No page, no tick.",
             "Ask the two big questions. Write two verdicts, one line each."])]),
 "B38": dict(cam="open", card="hide", dim=True, items=[("doors", 0.1, ["Is the price too high?", "Are the managers honest?", "What happens next?"])]),
 "B39": dict(cam="hero", card="hide", items=[("pair", 0.1, ("Market share", "the scoreboard"), ("Moat", "the reason")), ("card", 0.6, "Trust the tables, not the adjectives")]),
 "B40": dict(cam="top", card="recap", recap=True, items=[]),
 "B41": dict(cam="end", card="hide", items=[("end", 0.06, "Next: the cash flow statement")]),
}

# ---------- time layout ----------
LEAD, GAP, CGAP, TAIL = 0.8, 0.45, 1.1, 3.0
chs = {b for b, _ in CH}; T0 = {}; t = LEAD
for b in BEATS:
    if b in chs and b != "B01": t += CGAP - GAP
    T0[b] = round(t, 3); t += dur[b] + GAP
TOTAL = round(t + TAIL, 2)
span = {b: (T0[b], T0[BEATS[i + 1]] if i + 1 < len(BEATS) else TOTAL) for i, b in enumerate(BEATS)}
R3 = lambda x: round(x, 3)

# ---------- stage keyframes ----------
cam, segk, focus, ev, tags, sfx = [], [], [], {}, [], []
lev = [0.0] * 7; segk.append({"t": 0, "lv": lev[:]})
for b in BEATS:
    s, (a, z) = S[b], span[b]; d = z - a; T = lambda f: R3(a + f * d)
    cs = s["cam"] if isinstance(s["cam"], list) else [(s["cam"], 0)]
    for c, f in cs: cam.append({"t": T(f), "p": c})
    sfx.append({"t": T(0), "s": "whoosh"}) if b in chs or len(cs) > 1 else None
    for e, f in s.get("ev", []): ev[e] = T(f)
    for g, f in s.get("tags", []): tags.append({"id": g, "t0": T(f), "t1": R3(z - 0.3)})
    m = re.match(r"seg[c]?:(\d)", cs[0][0]); focus.append({"t": T(0), "n": int(m.group(1)) if m else 0})
    for n, lvl, f in s.get("fill", []):
        lev[n - 1] = lvl; segk.append({"t": T(f), "lv": lev[:]}); sfx.append({"t": T(f), "s": "water" if lvl >= 1 else "drain"})
    if "clear" in s: lev = [0.0] * 7; segk.append({"t": T(s["clear"]), "lv": lev[:]})
    if s.get("card") == "hulrows":
        for i in range(7): lev[i] = LV[HUL[i]]; segk.append({"t": T(0.04 + i * 0.13), "lv": lev[:]}); focus.append({"t": T(0.04 + i * 0.13), "n": i + 1})
        focus.append({"t": T(0.97), "n": 0})
    if s.get("wave"):
        keep = lev[:]; w1 = keep[:]; w1[1] = 0.45; w1[4] = 0.55; w1[2] = 1; segk += [{"t": T(0.2), "lv": w1}, {"t": T(0.62), "lv": keep}]
    if s.get("recap"):
        for i in range(7): lev[i] = 1; segk.append({"t": T(0.05 + i * 0.07), "lv": lev[:]}); focus.append({"t": T(0.05 + i * 0.07), "n": i + 1})
        focus.append({"t": T(0.6), "n": 0})
    if s.get("dim"): ev["dim"] = [a, z]

# ---------- card states ----------
card = []
for b in BEATS:
    s, (a, z) = S[b], span[b]; d = z - a; T = lambda f: R3(a + f * d); c = s.get("card")
    if c is None: continue
    if c == "hide": card.append({"t": T(0), "show": False})
    elif c == "intro": card.append({"t": T(0.35), "show": True, "who": "ANY COMPANY", "lit": 0, "focus": 0, "st": [""] * 7, "gates": 0, "g": ["", "", ""], "v": ["", ""]})
    elif c[0] == "lit": card.append({"t": T(0), "show": True, "who": "ANY COMPANY", "lit": c[1], "focus": c[1], "st": [""] * 7, "gates": 0, "g": ["", "", ""], "v": ["", ""]})
    elif c[0] == "gates": card.append({"t": T(0), "show": True, "who": "ANY COMPANY", "lit": 7, "focus": 0, "st": [""] * 7, "gates": c[1], "g": ["", "", ""], "v": ["", ""]})
    elif c == "hul": card.append({"t": T(0.15), "show": True, "who": "HUL · " + OJ, "lit": 7, "focus": 0, "st": [""] * 7, "gates": 3, "g": ["", "", ""], "v": ["", ""]})
    elif c == "hulrows":
        for i in range(7):
            card.append({"t": T(0.04 + i * 0.13), "show": True, "who": "HUL · " + OJ, "lit": 7, "focus": i + 1, "st": HUL[:i + 1] + [""] * (6 - i), "gates": 3, "g": ["", "", ""], "v": ["", ""]})
            sfx.append({"t": T(0.04 + i * 0.13) + 0.1, "s": "stamp" if HUL[i] in "pf" else "pop"})
    elif c == "hulgates":
        base = {"show": True, "who": "HUL · " + OJ, "lit": 7, "focus": 0, "st": HUL[:], "gates": 3}
        for f, g, v in [(0.02, ["p", "", ""], ["", ""]), (0.16, ["p", "w", ""], ["", ""]), (0.3, ["p", "w", "→?"], ["", ""]), (0.42, ["p", "w", "→?"], ["NARROW", ""]), (0.6, ["p", "w", "→?"], ["NARROW", "STEADY"])]:
            card.append({"t": T(f), **base, "g": g, "v": v}); sfx.append({"t": T(f) + 0.1, "s": "stamp"})
    elif c == "blank": card.append({"t": T(0), "show": True, "who": "YOUR COMPANY", "lit": 7, "focus": 0, "st": [""] * 7, "gates": 3, "g": ["", "", ""], "v": ["", ""]})
    elif c == "recap":
        for i in range(7): card.append({"t": T(0.05 + i * 0.07), "show": True, "who": "THE MOAT CHECK", "lit": 7, "focus": i + 1, "st": [""] * 7, "gates": 3, "g": ["", "", ""], "v": ["", ""]})
        card.append({"t": T(0.6), "show": True, "who": "THE MOAT CHECK", "lit": 7, "focus": 0, "st": [""] * 7, "gates": 3, "g": ["", "", ""], "v": ["", ""], "gl": True})

# ---------- overlays ----------
items = []
for ci, (cb, kt) in enumerate(CH):
    a = T0[cb]; z = T0[CH[ci + 1][0]] - 0.1 if ci + 1 < len(CH) else T0["B41"] - 0.1
    items.append({"type": "kicker", "t0": R3(a + 0.2), "t1": R3(z), "text": kt})
SND = {"card": "pop", "stamp": "stamp", "nums": "coin", "quote": "paper", "arrow": "coin", "slice": "coin", "band": "marker", "line": "marker", "test": "pop", "pair": "pop"}
for b in BEATS:
    s, (a, z) = S[b], span[b]; d = z - a
    for it in s["items"]:
        k, f = it[0], it[1]; t0 = R3(a + f * d); o = {"type": k, "t0": t0, "t1": R3(z - 0.05), "beat": b}
        p = it[2:]
        if k in ("title",): o["lines"] = p[0]
        elif k in ("card", "label", "pill", "stamp", "src", "end"): o["text"] = p[0]
        elif k == "q": o.update(text=p[0], sub=p[1])
        elif k == "test": o.update(n=p[0], text=p[1], word=p[2])
        elif k == "quote": o.update(who=p[0], text=p[1], src=p[2], pill=p[3])
        elif k == "nums": o["nums"] = [{"l": l, "v": v, "u": u, "g": g} for l, v, u, g in p[0]]
        elif k == "arrow": o.update(text=p[0], a=p[1], b=p[2], src=p[3])
        elif k == "look": o.update(room=p[0], text=p[1])
        elif k == "slice": o.update(title=p[0], parts=[{"l": l, "v": v, "s": sv} for l, v, sv in p[1]], src=p[2])
        elif k == "band": o.update(title=p[0], bars=[{"l": l, "v": v} for l, v in p[1]], src=p[2])
        elif k == "line": o.update(title=p[0], pts=[{"l": l, "v": v, "s": sv} for l, v, sv in p[1]], src=p[2])
        elif k == "pair": o.update(a=list(p[0]), b=list(p[1]))
        elif k in ("notes", "steps", "doors"): o["rows"] = p[0]
        items.append(o)
        if k in SND: sfx.append({"t": t0, "s": SND[k]})
sfx = sorted(sfx, key=lambda e: e["t"])

out = {"total": TOTAL, "fps": 30, "beats": {b: {"t0": T0[b], "dur": dur[b]} for b in BEATS}, "tests": TESTS,
       "stage": {"cam": cam, "seg": segk, "focus": sorted(focus, key=lambda x: x["t"]), "ev": ev, "tags": tags},
       "card": card, "items": items, "sfx": sfx}
json.dump(out, open(f"{HERE}/shots.json", "w"), indent=0, ensure_ascii=False)
os.makedirs(f"{HERE}/../remotion/public", exist_ok=True)
json.dump(out, open(f"{HERE}/../remotion/src/shots.json", "w"), ensure_ascii=False)

# ---------- stage pages (Hyperframes) ----------
tpl = open(f"{HERE}/stage_tpl.html").read()
PARTS = [(0, 280), (280, 280), (560, TOTAL - 560)]
stage_js = json.dumps(out["stage"])
for i, (o, l) in enumerate(PARTS):
    open(f"{HERE}/stage_p{i+1}.html", "w").write(tpl.replace("__LEN__", str(round(l, 3))).replace("__OFF__", str(o)).replace("__STAGE__", stage_js))

# ---------- captions ----------
def ts(x): h, r = divmod(x, 3600); m, s = divmod(r, 60); return f"{int(h):02d}:{int(m):02d}:{s:06.3f}".replace(".", ",")
srt, k = [], 1
for b in BEATS:
    parts = [p for p in re.split(r"(?<=[.?!])\s+", say[b]) if p]; tot = sum(len(p) for p in parts); c = T0[b]
    for p in parts:
        chunks, cur2 = [], ""
        for w in p.split():
            if len(cur2) + len(w) + 1 > 78 and cur2: chunks.append(cur2); cur2 = w
            else: cur2 = (cur2 + " " + w).strip()
        chunks.append(cur2)
        for ch in chunks:
            dd = dur[b] * len(ch) / max(1, tot); srt.append(f"{k}\n{ts(c)} --> {ts(c + dd)}\n{ch}\n"); c += dd; k += 1
open(f"{HERE}/captions.srt", "w").write("\n".join(srt))
print(f"built {len(BEATS)} beats · {TOTAL:.1f}s ({TOTAL/60:.1f} min) · {len(items)} overlays · {len(card)} card states · {len(sfx)} sfx · {len(cam)} cams")
