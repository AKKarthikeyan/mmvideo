#!/usr/bin/env python3
"""E1 film builder (2 Dec 2026). Script (Moat and Margin folder) + voice timing + SHOTS -> film/index.html (Hyperframes)
and film/events.json (sound cues) + film/captions.srt.
  python3 build.py            uses film/assets/voice/timing.json if present, else estimates 155 wpm (dry run)"""
import json, os, re, html, math
HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = "/Volumes/DarwinSSD/Moat and Margin/Docs/Moat 60 v2/E1 Annual Report/E1_script_v2.md"
if not os.path.exists(SCRIPT): SCRIPT = SCRIPT.replace("_v2", "_v1")
DOCS = json.load(open(f"{HERE}/assets/docs/docs.json"))
TIMING = f"{HERE}/assets/voice/timing.json"

# ---------- script: SAY per beat ----------
say, chap_of, cur = {}, {}, None
for line in open(SCRIPT, encoding="utf-8"):
    m = re.match(r"### (B\d\d) ", line)
    if m: cur = m.group(1)
    elif line.startswith("## Ch"): pass
    if cur and line.startswith("SAY:"): say[cur] = line[4:].strip()
BEATS = sorted(say)
tim = json.load(open(TIMING)) if os.path.exists(TIMING) else {}
dur = {b: (tim.get(b, {}).get("dur") or len(say[b].split()) / 155 * 60) for b in BEATS}

# ---------- shots ----------
R = lambda n: f"room:{n}"
OA = "OUR ARITHMETIC"
CH = [  # chapter starts: beat, kicker
    ("B01", "READ IT LIKE AN ANALYST · <b>E1</b> · THE ANNUAL REPORT"),
    ("B04", "THE HOUSE AND THE TORCH"),
    ("B06", "THE TIDY HOUSE · <b>PIDILITE</b>, FY26"),
    ("B23", "THE BIG HOUSE · <b>VEDANTA</b>, FY26"),
    ("B36", "YOUR <b>7-ROOM</b> CHECKLIST"),
    ("B38", "WHAT THE ROOMS CAN'T TELL YOU"),
    ("B39", "NEXT"),
]
ROOMNAME = {1: ("Shop window", "Business overview"), 2: ("Boss's office", "Management Discussion & Analysis"), 3: ("Money map", "Segment information"),
            4: ("Cash drawer", "Cash flow statement"), 5: ("Family table", "Related party transactions"), 6: ("Letterbox", "Contingent liabilities"),
            7: ("Referee's note", "Independent auditor's report")}
S = {
 "B01": dict(cam="establish", house="A", lights="dark", items=[("title", ["One book a year.", "Free. Most people never open it."], 0.08)]),
 "B02": dict(cam="wide", house="A", lights="sequence", tags="roomsA", items=[("title", ["Hundreds of pages.", "<y>Read 7 rooms.</y>"], 0.05), ("card", "Which 7 rooms?", 0.72)]),
 "B03": dict(cam=[("wide", 0), ("bwide", 0.52, True)], house="A", lights="allA", items=[("label", "The tidy house · <y>Pidilite</y>", 0.12, 0.5), ("label", "The big house · <y>Vedanta</y>", 0.56)]),
 "B04": dict(cam="wide", lights="dimA", items=[("q", "The front hall", "Glossy pages, written to impress. Walk past.", 0.1)]),
 "B05": dict(cam="wide", lights="dimA", items=[("check", 0, 0.2)]),
 "B06": dict(cam=R(1), room=1, items=[("q", "What do they sell, and to whom?", "Business overview · segments", 0.08), ("doc", "p_seg_def", 0.3)]),
 "B07": dict(cam=R(1), room=1, items=[("doc", "p_customers", 0.05), ("nums", [("Group sales, FY26", "₹14,601", "cr", ""), ("Homes & shops", "81.6%", "", "of the main company's sales")], 0.55)]),
 "B08": dict(cam="roomc:1", room=1, items=[("q", "No single brand list", "Brand names are scattered through stories and award pages", 0.1), ("card", "Room 3 lists kinds of products, not brands", 0.62)]),
 "B09": dict(cam=R(2), room=2, items=[("q", "What does the boss say went well, and badly?", "Management Discussion & Analysis", 0.06), ("doc", "p_mda", 0.35)]),
 "B10": dict(cam=R(2), room=2, items=[("doc", "p_warn", 0.12), ("card", "A warning, not a result", 0.55)]),
 "B11": dict(cam=R(3), room=3, items=[("q", "Which part brings in the most money?", "Segment information · Note 46", 0.05), ("doc", "p_segtab", 0.22, 0.5),
         ("bars", [("Homes & shops", 78.8, 87.2), ("Factories", 20.8, 13.0)], 0.52)]),
 "B12": dict(cam="roomc:3", room=3, items=[("bars", [("Homes & shops", 78.8, 87.2), ("Factories", 20.8, 13.0)], 0.05)]),
 "B13": dict(cam=R(3), room=3, items=[("doc", "p_cust10", 0.45), ("split", [("India", "90%"), ("Outside India", "10%")], 0.1), ("card", "No customer is even 10% of sales", 0.75)]),
 "B14": dict(cam=R(4), room=4, items=[("q", "Did real cash come in?", "Cash flow statement", 0.25), ("pair", ("Profit", "what the accounts say you earned"), ("Cash", "what actually landed in the drawer"), 0.55)]),
 "B15": dict(cam=R(4), room=4, drawer=0.2, items=[("doc", "p_cash", 0.05), ("nums", [("Profit", "₹2,471", "cr", ""), ("Cash in", "₹2,828", "cr", "gold")], 0.3), ("ratio", "1.14×", "cash for every<br>₹1 of profit", 0.72)]),
 "B16": dict(cam="roomc:4", room=4, drawer=0, items=[("flow", [("out", "Machines & buildings", "₹593 cr", ""), ("out", "Dividends to shareholders", "₹1,526 cr", "final + interim, our arithmetic"), ("out", "Tax, paid before the drawer", "₹862 cr", "")], 0.12)]),
 "B17": dict(cam=R(5), room=5, items=[("q", "Who else at the table is doing business with the company?", "Related party transactions · Note 45", 0.1),
         ("flow", [("", "The founding family", "", ""), ("", "Companies it partly owns", "", ""), ("", "Key managers", "", "")], 0.45)]),
 "B18": dict(cam=R(5), room=5, items=[("doc", "p_rpt", 0.05, 0.55), ("nums", [("Bought from Vinyl Chemicals", "₹561", "cr", "")], 0.15), ("pill", "3.8% of group sales · " + OA, 0.32), ("doc", "p_arm", 0.58)]),
 "B19": dict(cam=R(6), room=6, items=[("q", "What bills might arrive one day?", "Contingent liabilities · Note 42", 0.25)]),
 "B20": dict(cam=R(6), room=6, items=[("doc", "p_cont", 0.04), ("flow", [("env", "Income-tax demand", "₹208 cr", ""), ("env", "Sales tax & GST", "₹169 cr", ""), ("env", "Excise & service tax", "₹32 cr", ""), ("env", "Other", "₹26 cr", "")], 0.2),
         ("nums2", [("Disputed claims, added up", "₹435 cr", "", OA)], 0.62)]),
 "B21": dict(cam=R(7), room=7, items=[("q", "Did the referee sign off cleanly?", "Independent auditor's report", 0.06), ("doc", "p_audit", 0.2), ("stamp", "Clean opinion", 0.42),
         ("notes", ["Most important 1 · discounts and schemes given to shops", "Most important 2 · value of stakes in smaller companies"], 0.62)]),
 "B22": dict(cam="wide", lights="allA", items=[("check", 7, 0.05), ("card", "Tidy house: done", 0.6)]),
 "B23": dict(cam="bwide", lights="allB", tags="wings", items=[("card", "A busy house isn't a bad house", 0.62)]),
 "B24": dict(cam="broom:1", room=("B", 1), items=[("q", "Which wings are staying, and which are leaving?", "Business overview", 0.55), ("nums", [("Group sales, FY26", "₹1,74,075", "cr", "")], 0.08), ("pill", "About 12× Pidilite · " + OA, 0.25), ("doc", "v_demerger", 0.4)]),
 "B25": dict(cam="broom:2", room=("B", 2), items=[("nums", [("Earnings from operations", "₹55,976", "cr", "")], 0.06), ("pill", "+29% · they call it EBITDA", 0.14), ("doc", "v_bridge", 0.3),
         ("flow", [("in", "Weather: market & regulatory", "+₹10,984 cr", "big"), ("in", "Effort: volume", "+₹434 cr", ""), ("in", "Effort: cost saving & marketing", "+₹983 cr", "")], 0.62)]),
 "B26": dict(cam="broomc:2", room=("B", 2), items=[("card", "This year's jump came mostly from prices", 0.15), ("label", "Prices can turn", 0.55)]),
 "B27": dict(cam="broom:3", room=("B", 3), items=[("doc", "v_segtab", 0.04), ("flow", [("stay", "Zinc India (staying)", "₹22,056 cr", "of ₹23,419 cr"), ("leave", "Aluminium (leaving)", "₹25,502 cr", ""), ("stay", "Copper (staying)", "−₹48 cr", "on ₹30,896 cr of sales")], 0.3)]),
 "B28": dict(cam="bwide", lights="allB", tags="wings", wings=0.05, items=[("split", [("Staying · sales", "₹76,249 cr"), ("Leaving · sales", "₹97,826 cr")], 0.35), ("legend", None, 0.2)]),
 "B29": dict(cam="broom:4", room=("B", 4), drawerB=0.3, items=[("doc", "v_cash", 0.08), ("nums", [("Profit, all wings", "₹25,096", "cr", ""), ("Cash in", "₹39,499", "cr", "gold")], 0.22), ("ratio", "1.57×", "cash for every<br>₹1 of profit", 0.4), ("flow", [("", "Wear and tear counted as a cost", "₹9,807 cr", ""), ("", "Interest added back here", "₹8,199 cr", "")], 0.6)]),
 "B30": dict(cam="broomc:4", room=("B", 4), drawerB=0, items=[("flow", [("out", "New plants & mines", "₹20,876 cr", ""), ("out", "Interest on loans", "₹9,124 cr", ""), ("out", "Dividends", "₹13,279 cr", ""), ("in", "Hindustan Zinc stake sale", "+₹6,292 cr", "not from operations")], 0.1)]),
 "B31": dict(cam="broom:5", room=("B", 5), items=[("nums", [("Held via a chain of holding companies", "56.38%", "", ""), ("Management & brand fees", "₹3,789", "cr", "")], 0.1), ("doc", "v_fees", 0.42, 0.75), ("doc", "v_feerate", 0.78)]),
 "B32": dict(cam="bclose", lights="pulse57", items=[("doc", "v_kam", 0.3), ("card", "The auditor called this most important", 0.7)]),
 "B33": dict(cam="broom:6", room=("B", 6), items=[("label", "Open the biggest envelopes first", 0.06, 0.4), ("label", "Don't add guarantees and disputes together", 0.86), ("doc", "v_guar", 0.25),
         ("flow", [("env", "Guarantees backing its own promises", "₹15,200 cr", "printed total · ₹13,310 cr leaving"), ("env", "Other tax & other claims", "₹4,363 cr", "₹3,455 cr leaving"), ("env", "Electricity duty dispute", "₹1,651 cr", "incl. ₹1,237 cr interest")], 0.42)]),
 "B34": dict(cam="broom:7", room=("B", 7), items=[("doc", "v_eom", 0.05), ("stamp", "Clean opinion", 0.18), ("notes", ["Please read · oil block contract extension, awaiting approval", "Please read · short-seller reports: company says baseless; regulators asked for information"], 0.38)]),
 "B35": dict(cam="bclose", lights="pulse536", items=[("notes", ["Accounting for the split itself", "Fees to the parent group → room 5", "Value of the leaving wings → room 3", "Tax and legal claims → room 6"], 0.12), ("card", "The referee's note is a map back to the rooms", 0.72)]),
 "B36": dict(cam="wide", lights="allA", items=[("qs7", "words", 0.05)]),
 "B37": dict(cam="wide", lights="allA", items=[("qs7", "questions", 0.02)]),
 "B38": dict(cam="wide", lights="allA", items=[("doors", ["Last year, already over", "Is the price fair?", "Is it a good business?"], 0.1)]),
 "B39": dict(cam="final", lights="allA", moat=0.35, items=[("end", "The 7-test Moat Check", 0.62)]),
}

# ---------- time layout ----------
LEAD, GAP, CGAP, TAIL = 0.8, 0.45, 1.1, 2.5
chap_start = {b for b, _ in CH}
T0 = {}; t = LEAD
for b in BEATS:
    if b in chap_start and b != "B01": t += CGAP - GAP
    T0[b] = t; t += dur[b] + GAP
TOTAL = round(t + TAIL, 2)
span = {b: (T0[b], (T0[BEATS[i + 1]] if i + 1 < len(BEATS) else TOTAL)) for i, b in enumerate(BEATS)}

# ---------- 3D keyframes ----------
cam, light, drawer, drawerB, wings, moat, tags, events = [], [], [[0, 0]], [[0, 0]], [[0, 0]], [[0, 0]], [], []
visitedA, visitedB = set(), set()
def L(h, lv): return {h: {r: lv(r) for r in range(1, 8)}}
for b in BEATS:
    s, (a, z) = S[b], span[b]; d = z - a
    cs = s["cam"] if isinstance(s["cam"], list) else [(s["cam"], 0)]
    for c in cs: cam.append({"t": round(a + c[1] * d, 3), "p": c[0], "cut": bool(len(c) > 2 and c[2])})
    lg = s.get("lights"); room = s.get("room")
    if lg == "dark": light.append({"t": a, "A": {}, "B": {}})
    elif lg == "sequence":
        for i in range(1, 8):
            st = {"A": {r: (0.9 if r <= i else 0) for r in range(1, 8)}, "B": {}}; light.append({"t": round(a + d * (0.12 + 0.1 * (i - 1)), 3), **st})
    elif lg == "allA": light.append({"t": a, "A": {r: 0.75 for r in range(1, 8)}, "B": {r: 0.6 for r in range(1, 8)}})
    elif lg == "dimA": light.append({"t": a, "A": {r: 0.32 for r in range(1, 8)}, "B": {}})
    elif lg == "allB": light.append({"t": a, "A": {}, "B": {r: 0.6 for r in range(1, 8)}})
    elif lg and lg.startswith("pulse"):
        hot = {int(c) for c in lg[5:]}; light.append({"t": a, "A": {}, "B": {r: (1.25 if r in hot else 0.3) for r in range(1, 8)}})
    elif room:
        h, rn = room if isinstance(room, tuple) else ("A", room)
        vis = visitedA if h == "A" else visitedB
        st = {r: (1.0 if r == rn else 0.45 if r in vis else 0.1) for r in range(1, 8)}
        light.append({"t": a, "A": st if h == "A" else {}, "B": st if h == "B" else {}}); vis.add(rn)
    if "drawer" in s: drawer.append([round(a + s["drawer"] * d, 3), 1 if s["drawer"] else 0]);
    if b == "B17": drawer.append([a, 0])
    if "drawerB" in s: drawerB.append([round(a + s["drawerB"] * d, 3), 1 if s["drawerB"] else 0])
    if "wings" in s: wings.append([round(a + s["wings"] * d, 3), 1])
    if "moat" in s: moat.append([round(a + s["moat"] * d, 3), 1])
    if s.get("tags") == "roomsA":
        for i in range(1, 8): tags.append({"id": f"tg_{b}_{i}", "house": "A", "room": i, "t0": round(a + d * (0.12 + 0.1 * (i - 1)) + 0.2, 3), "t1": z - 0.2, "label": i})
    if s.get("tags") == "wings":
        for i in range(5): tags.append({"id": f"tg_{b}_w{i}", "wing": i, "t0": round(a + 0.3 + i * 0.25, 3), "t1": z - 0.2, "label": i})
    if len(cs) > 1 or b in chap_start: events.append({"t": a, "sfx": "whoosh"})

# ---------- overlays ----------
H = html.escape
def yspan(t): return t.replace("<y>", '<span class="yy">').replace("</y>", "</span>")
els, tw = [], []
def add(eid, body, a0, a1, enter="up"):
    els.append(f'<div id="{eid}" class="ov">{body}</div>')
    fr = {"up": "{opacity:0,y:26}", "left": "{opacity:0,x:-30}", "paper": "{opacity:0,y:70,rotation:2.4}", "pop": "{opacity:0,scale:0.6}", "fade": "{opacity:0}"}[enter]
    to = {"paper": "{opacity:1,y:0,rotation:-1.1,duration:0.8,ease:'power3.out'}", "pop": "{opacity:1,scale:1,duration:0.45,ease:'back.out(2)'}"}.get(enter, "{opacity:1,x:0,y:0,duration:0.6,ease:'power2.out'}")
    tw.append(f"tl.fromTo('#{eid}',{fr},{to},{a0:.3f});")
    tw.append(f"tl.to('#{eid}',{{opacity:0,duration:0.35,ease:'power2.inOut'}},{max(a0 + 0.8, a1 - 0.4):.3f});")
for ci, (cb, kt) in enumerate(CH):
    a = T0[cb]; z = T0[CH[ci + 1][0]] - 0.1 if ci + 1 < len(CH) else TOTAL
    add(f"kick{ci}", f'<div class="kicker">{kt}</div>', a + 0.2, z, "fade")
for b in BEATS:
    s, (a, z) = S[b], span[b]; d = z - a; n = 0
    T = lambda f: a + f * d
    for it in s["items"]:
        kind = it[0]; n += 1; eid = f"{b}_{n}"
        if kind == "title":
            add(eid, '<div class="title">' + "".join(f"<span>{yspan(x)}</span>" for x in it[1]) + "</div>", T(it[2]), z)
        elif kind == "card":
            add(eid, f'<div class="card"><div class="tagb y">{H(it[1])}</div></div>', T(it[2]), z, "pop"); events.append({"t": T(it[2]), "sfx": "pop"})
        elif kind == "label":
            end = T(it[3]) if len(it) > 3 else z
            add(eid, f'<div class="label"><div class="tagb">{yspan(it[1])}</div></div>', T(it[2]), end)
        elif kind == "q":
            add(eid, f'<div class="q"><div class="tagb warm">{H(it[1])}<small>{H(it[2])}</small></div></div>', T(it[3]), z, "left")
        elif kind == "doc":
            dd = DOCS[it[1]]; end = T(it[3]) if len(it) > 3 else z
            w = min(860, int(470 * dd["w"] / dd["h"])); sc = w / dd["w"]; h = int(dd["h"] * sc)
            hl = "".join(f'<div class="hl" style="left:{x*sc:.0f}px;top:{y*sc:.0f}px;width:{ww*sc:.0f}px;height:{hh*sc:.0f}px"></div>' for x, y, ww, hh in dd["hl"])
            top = 250 + max(0, (470 - h) // 2)
            add(eid, f'<div class="paper" style="left:{1880-w}px;top:{top}px;width:{w}px"><img src="assets/docs/{it[1]}.png" style="width:{w}px"/>{hl}</div>'
                     f'<div class="src" style="left:{1880-w}px;top:{top+h+16}px">{H(dd["src"])}</div>', T(it[2]), end, "paper")
            tw.append(f"tl.fromTo('#{eid} .hl',{{scaleX:0}},{{scaleX:1,duration:0.7,ease:'power1.inOut',stagger:0.25}},{T(it[2])+0.9:.3f});")
            events += [{"t": T(it[2]), "sfx": "paper"}, {"t": T(it[2]) + 0.9, "sfx": "marker"}]
        elif kind in ("nums", "nums2"):
            top = 760 if kind == "nums" else 720
            body = "".join(f'<div class="num {g if g in ("gold",) else ""}" style="left:{120+i*430}px;top:{top}px">{H(lbl)}<span class="v">{val.replace("₹","<i>₹</i>")}{f"<u>{u}</u>" if u else ""}</span>'
                           + (f'<span class="pill">{H(g)}</span>' if g and g != "gold" else "") + "</div>" for i, (lbl, val, u, g) in enumerate(it[1]))
            add(eid, body, T(it[2]), z); tw.append(f"tl.fromTo('#{eid} .num',{{opacity:0,y:24}},{{opacity:1,y:0,duration:0.5,stagger:0.6}},{T(it[2]):.3f});")
            events.append({"t": T(it[2]), "sfx": "coin"})
        elif kind == "pill":
            add(eid, f'<div class="pillwrap"><span class="pill">{H(it[1])}</span></div>', T(it[2]), z, "fade")
        elif kind == "ratio":
            add(eid, f'<div class="ratio"><span class="v">{it[1]}</span><span><span class="lbl">{it[2]}</span><br/><span class="pill">{OA}</span></span></div>', T(it[3]), z, "left")
            events.append({"t": T(it[3]), "sfx": "pop"})
        elif kind == "bars":
            rows = "".join(f'<div class="brow"><div class="bl">{H(lab)}</div><div class="bt"><div class="bb sales" style="width:{sa*7:.0f}px"></div><span>{sa:.1f}% of sales</span></div>'
                           f'<div class="bt"><div class="bb prof" style="width:{pr*7:.0f}px"></div><span>{pr:.1f}% of what the parts earn</span></div></div>' for lab, sa, pr in it[1])
            add(eid, f'<div class="bars">{rows}<span class="pill">{OA} · Note 46 · earnings before shared costs and tax</span></div>', T(it[2]), z, "left")
            tw.append(f"tl.fromTo('#{eid} .bb',{{scaleX:0}},{{scaleX:1,duration:0.8,ease:'power2.out',stagger:0.3}},{T(it[2])+0.3:.3f});")
        elif kind == "split":
            body = "".join(f'<div class="sp"><div class="lbl">{H(l)}</div><div class="v">{H(v)}</div></div>' for l, v in it[1])
            add(eid, f'<div class="split">{body}</div>', T(it[2]), z, "left")
        elif kind == "pair":
            add(eid, f'<div class="pair"><div class="tagb">{H(it[1][0])}<small>{H(it[1][1])}</small></div><div class="tagb warm">{H(it[2][0])}<small>{H(it[2][1])}</small></div></div>', T(it[3]), z, "left")
        elif kind == "flow":
            ic = {"out": "↗", "in": "↘", "env": "✉", "stay": "●", "leave": "○", "": "•"}
            rows = "".join(f'<div class="frow {k}"><span class="ic">{ic[k]}</span><span class="fl">{H(l)}</span><span class="fv">{H(v)}</span>{f"<span class=fn>{H(x)}</span>" if x and x!="big" else ""}</div>' for k, l, v, x in it[1])
            add(eid, f'<div class="flow">{rows}</div>', T(it[2]), z, "left")
            tw.append(f"tl.fromTo('#{eid} .frow',{{opacity:0,x:-24}},{{opacity:1,x:0,duration:0.45,stagger:{min(0.9, d*0.12):.2f}}},{T(it[2]):.3f});")
        elif kind == "stamp":
            add(eid, f'<div class="stamp">{H(it[1])}</div>', T(it[2]), z, "pop"); events.append({"t": T(it[2]), "sfx": "stamp"})
        elif kind == "notes":
            rows = "".join(f'<div class="note">{H(x)}</div>' for x in it[1])
            add(eid, f'<div class="notes">{rows}</div>', T(it[2]), z, "fade")
            tw.append(f"tl.fromTo('#{eid} .note',{{opacity:0,y:20,rotation:-3}},{{opacity:1,y:0,rotation:-1,duration:0.45,stagger:{min(1.2, d*0.14):.2f}}},{T(it[2]):.3f});")
        elif kind == "check":
            k = it[1]; rows = "".join(f'<div class="row"><div class="box">{"<div class=tick></div>" if i < k else ""}</div><span>{ROOMNAME[i+1][0]}</span></div>' for i in range(7))
            add(eid, f'<div class="check"><h4>YOUR 7-ROOM CHECK</h4>{rows}</div>', T(it[2]), z, "left")
            if k: tw.append(f"tl.fromTo('#{eid} .tick',{{scale:0}},{{scale:1,duration:0.25,ease:'back.out(2)',stagger:0.18}},{T(it[2])+0.5:.3f});")
        elif kind == "qs7":
            WORDS = ["segment", "discussion and analysis", "segment information", "cash flow", "related party", "contingent", "key audit matter"]
            QS = ["What do they sell?", "What does the boss say? Where's the warning?", "Which part pays?", "Did real cash come in?", "Who's at the family table?", "What bills might arrive?", "Clean sign-off? What did it look at most?"]
            col = WORDS if it[1] == "words" else QS; head = "Search for" if it[1] == "words" else "Ask"
            rows = "".join(f'<div class="qrow"><b>{i+1}</b><span class="qn">{ROOMNAME[i+1][0]}</span><span class="qv">{("“"+H(c)+"”") if it[1]=="words" else H(c)}</span></div>' for i, c in enumerate(col))
            add(eid, f'<div class="qs7"><div class="qh"><span>Room</span><span>{head}</span></div>{rows}</div>', T(it[2]), z, "fade")
            tw.append(f"tl.fromTo('#{eid} .qrow',{{opacity:0,x:-20}},{{opacity:1,x:0,duration:0.4,stagger:{min(1.0, d*0.11):.2f}}},{T(it[2])+0.2:.3f});")
        elif kind == "doors":
            rows = "".join(f'<div class="door"><div class="knob"></div><span>{H(x)}</span></div>' for x in it[1])
            add(eid, f'<div class="doors">{rows}</div>', T(it[2]), z, "fade")
            tw.append(f"tl.fromTo('#{eid} .door',{{opacity:0,y:30}},{{opacity:1,y:0,duration:0.5,stagger:{min(1.6, d*0.22):.2f}}},{T(it[2]):.3f});")
        elif kind == "legend":
            add(eid, '<div class="legend"><div class="tagb warm">Staying<small>continuing businesses</small></div><div class="tagb cool">Leaving<small>being split off</small></div></div>', T(it[2]), z, "up")
        elif kind == "end":
            add(eid, f'<div class="end"><div class="lbl">Next in this series</div><div class="ev">{H(it[1])}</div><div class="brand">Moat &amp; Margin</div></div>', T(it[2]), TOTAL + 1, "up")

tag_html = []
WN = ["Zinc<small>staying</small>", "Copper<small>staying</small>", "Aluminium<small>leaving</small>", "Oil &amp; gas<small>leaving</small>", "Iron &amp; steel<small>leaving</small>"]
for g in tags:
    if "room" in g: tag_html.append(f'<div class="anchor" id="{g["id"]}"><div class="tag"><b>{g["room"]}</b>{ROOMNAME[g["room"]][0]}</div></div>')
    else: tag_html.append(f'<div class="anchor" id="{g["id"]}"><div class="tag {"warm" if g["wing"]<2 else "cool"}">{WN[g["wing"]]}</div></div>')
tagsJS = [{k: v for k, v in g.items() if k != "label"} for g in tags]
E1 = {"cam": cam, "light": sorted(light, key=lambda x: x["t"]), "drawer": drawer, "drawerB": drawerB, "wings": wings, "moat": moat, "tags": tagsJS}

css = open(f"{HERE}/film.css").read()
def make_page(OFF, LEN):
  return f"""<!doctype html>
<html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1920, height=1080"/>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<script type="importmap">{{"imports":{{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}}}</script>
<!-- E1 'How to Read the Annual Report: the 7 rooms' · generated by build.py from {os.path.basename(SCRIPT)} · do not hand-edit -->
<style>{css}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{LEN}" data-width="1920" data-height="1080" data-layout-allow-overflow data-layout-allow-overlap>
<canvas id="gl" class="clip" data-start="0" data-duration="{LEN}" data-track-index="0" width="1920" height="1080"></canvas>
<div id="tags" class="layer clip" data-start="0" data-duration="{LEN}" data-track-index="1">{''.join(tag_html)}</div>
<div id="ovl" class="layer clip" data-start="0" data-duration="{LEN}" data-track-index="2">{''.join(els)}</div>
<div class="layer" style="z-index:50"><div class="vig"></div></div>
</div>
<script>window.E1={json.dumps(E1)};
window.__hf=window.__hf||{{}};window.__hf.buildReady=window.__hf.buildReady||{{}};let __res;const __ready=new Promise(r=>__res=r);
window.__hf.buildReady.e1three=__ready;window.__e1ready=__res;window.__e1t=0;
window.addEventListener("hf-seek",e=>{{window.__e1t=e.detail.time+{OFF};if(window.__e1render)window.__e1render(window.__e1t);else e.detail.waitUntil(__ready.then(()=>window.__e1render(window.__e1t)));}});
const tl=gsap.timeline({{paused:true}});
{chr(10).join(tw)}
const master=gsap.timeline({{paused:true}});master.add(tl.tweenFromTo({OFF},{OFF}+{LEN},{{ease:"none"}}),0);
window.__timelines=window.__timelines||{{}};window.__timelines["main"]=master;</script>
<script type="module" src="house.js"></script>
</body></html>"""
open(f"{HERE}/index.html", "w").write(make_page(0, TOTAL))
PARTS = [(0, 292), (292, 292), (584, TOTAL - 584)]
for i, (o, l) in enumerate(PARTS):
    open(f"{HERE}/index_p{i+1}.html", "w").write(make_page(o, round(l, 3)))

# sound cues + captions
json.dump({"total": TOTAL, "beats": {b: {"t0": round(T0[b], 3), "dur": round(dur[b], 3)} for b in BEATS}, "sfx": sorted(events, key=lambda e: e["t"])}, open(f"{HERE}/events.json", "w"), indent=1)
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
            dd = dur[b] * len(ch) / max(1, tot); srt.append(f"{k}\n{ts(c)} --> {ts(c+dd)}\n{ch}\n"); c += dd; k += 1
open(f"{HERE}/captions.srt", "w").write("\n".join(srt))
print(f"built {len(BEATS)} beats · total {TOTAL:.1f}s ({TOTAL/60:.1f} min) · {len(els)} overlays · {len(tags)} tags · {len(events)} sfx · timing={'voice' if tim else 'ESTIMATE'}")
