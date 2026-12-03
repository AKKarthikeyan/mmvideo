#!/usr/bin/python3
"""Shot list for the mm-alkem-forensic animatic v1 (the director's plan in code, TREATMENT sections 4-8). Checks that every phrase cue exists in the
voiced line (reads src/voxplus/AlkTiming.ts) and writes src/voxplus/AlkShots.ts. Run from MMVideo root after alk_voice.py."""
import json, re, sys
T = open("src/voxplus/AlkTiming.ts").read()
grab = lambda n: json.loads(re.search(rf"export const {n}[^=]*= (.*?);\n", T, re.S).group(1))
BEAT, DUR, SAY = grab("BEAT"), grab("DUR"), grab("SAY")
# [beat, phrase ("" = line start), picture, options]. picture: "photo:server_room" | "doc:<name>" | "b:<board>". Option values that are strings and
# appear in the dict CUES below are spoken-phrase cues (checked); others are literal text.
P = [
 ["s01a", "", "photo:server_room", {"label": "one person", "tag": "ILLUSTRATION"}],
 ["s01b", "", "doc:pr_rank", {"hl": [["h", "sixth largest", 30]], "lg": "lg_alkem", "tag": "ALKEM SAYS"}],
 ["s01b", "Chief Information Security Officer", "b:label", {}],
 ["s01c", "", "doc:d30_subject", {"hl": [["h", "forensic audit", 14]]}],
 ["s01d", "", "b:table", {"folder": "influence", "coins": "paid money", "box": "linked to him", "tag": "ALKEM SAYS"}],
 ["s01e", "", "b:counter", {}],
 ["s01f", "", "b:scale", {"mode": "outline", "dot": "small change", "q": "why does it matter"}],
 ["s02a", "", "doc:d21_alleged", {"hl": [["h", "alleged misappropriation", 24]], "cal": "21 OCT"}],
 ["s02b", "", "b:orders", {"card": "Grant Thornton"}],
 ["s02c", "", "b:cal", {"mode": "flip", "flip": "later", "tag": "OUR ARITHMETIC"}],
 ["s02d", "", "doc:d30_scheme", {"hl": [["h", "fraudulent scheme", 14]]}],
 ["s02e", "", "b:table", {"chairs": "former security chief", "lit": "vendor selection"}],
 ["s02f", "", "doc:d30_methods", {"hl": [["h", "steering vendors", 40]]}],
 ["s02g", "", "b:table", {"env": "one bidder can see", "tag": "OUR READING", "lit0": True}],
 ["s02h", "", "doc:d30_admitted", {"hl": [["h", "admitted", 20]], "sign": "in writing"}],
 ["s03a", "", "b:money", {"stage": 1, "stack": "fifteen point eight", "box": "linked to him"}],
 ["s03b", "", "b:money", {"stage": 2, "direct": "paid directly", "indirect": "other entities"}],
 ["s03c", "", "b:money", {"stage": 3, "seven": "seven crore"}],
 ["s03d", "", "b:money", {"stage": 4, "back": "five crore"}],
 ["s03e", "", "b:scale", {"mode": "pull"}],
 ["s03f", "", "b:scale", {"mode": "sliver", "sl": "a third of one percent", "tag": "OUR ARITHMETIC"}],
 ["s03g", "", "doc:pr_cash", {"hl": [["h", "net cash", 20]], "tag": "ALKEM SAYS"}],
 ["s03g", "four thousand nine hundred", "b:scale", {"mode": "cash", "cash": "four thousand nine hundred", "tag": "ALKEM SAYS"}],
 ["s03h", "", "b:scale", {"mode": "cash", "hold": True, "tag": "OUR READING"}],
 ["s04a", "", "doc:d30_pay", {"hl": [["h", "Look at who paid whom", 80]]}],
 ["s04b", "", "b:money", {"stage": 5, "flip": "vendors paid him"}],
 ["s04c", "", "b:money", {"stage": 6, "tagcue": "Alkem lost"}],
 ["s04d", "", "b:invoice", {"swell": "the price it charged", "tag": "ILLUSTRATION"}],
 ["s04e", "", "b:money", {"stage": 7, "up": "more than fifteen crore", "down": "or less", "tag": "OUR READING"}],
 ["s04f", "", "doc:d30_quantum", {"hl": [["h", "should not necessarily", 150]]}],
 ["s05a", "", "b:cal", {"mode": "three", "b": "twelfth of November", "c": "while the audit"}],
 ["s05b", "", "b:thumbs", {"t1": "results filing", "t2": "investor presentation", "t3": "call with analysts", "zero": "don't mention it"}],
 ["s05c", "", "b:pile", {"lift": "first time", "tag": "OUR READING"}],
 ["s06a", "", "b:moat", {"line": "anyone who follows"}],
 ["s06b", "", "b:india", {"brands": "its brands", "reach": "reach across", "tag": "OUR READING"}],
 ["s06c", "", "b:icons", {"i1": "fair tenders", "i2": "conflict-of-interest", "i3": "check each other", "tag": "OUR READING"}],
 ["s06d", "", "doc:d30_controls", {"hl": [["h", "strengthening controls", 120]], "ticks": [["IT and cybersecurity buying", "IT BUYING"], ["vendor selection", "VENDOR SELECTION"], ["competitive bidding", "COMPETITIVE BIDDING"], ["conflict-of-interest checks", "CONFLICT CHECKS"]]}],
 ["s06e", "", "b:sig", {"slide": "steering vendors"}],
 ["s07a", "", "b:scales", {"tip": "other reading"}],
 ["s07b", "", "b:clip", {"c1": "money is small", "c2": "The scheme", "c3": "He admitted"}],
 ["s07c", "", "b:cal", {"mode": "blue", "b": "disclosed a summary"}],
 ["s08a", "", "b:verdict", {"rows": ["moat"], "r": "not damaged"}],
 ["s08b", "", "b:verdict", {"rows": ["moat", "gov"], "r": "steered"}],
 ["s08c", "", "doc:pr_ebitda", {"hl": [["h", "EBITDA margin", 24]], "tag": "ALKEM SAYS"}],
 ["s08c", "twenty two and a half", "b:verdict", {"rows": ["margin"], "r": "twenty two and a half", "tag": "ALKEM SAYS"}],
 ["s08d", "", "b:verdict", {"rows": ["margin", "nd"], "r": "can't be measured"}],
 ["s08e", "", "b:verdict", {"rows": ["w1", "w2"], "r": "next quarterly results", "r2": "extra seven crore"}],
 ["s09a", "", "b:endcard", {}],
 ["s09b", "", "photo:server_room", {"off": "guarding", "end": True}],
]
CUEKEYS = {"folder", "coins", "box", "dot", "q", "flip", "chairs", "lit", "env", "sign", "stack", "direct", "indirect", "seven", "back", "sl", "cash", "tagcue", "swell",
           "up", "down", "b", "c", "t1", "t2", "t3", "zero", "lift", "line", "brands", "reach", "i1", "i2", "i3", "slide", "tip", "c1", "c2", "c3", "r", "r2", "off", "label", "card", "cal"}
# yellow spoken words: [beat, phrase, text, big number?]
W = [
 ["s01b", "sixth largest", "6TH LARGEST"], ["s01c", "forensic audit", "FORENSIC AUDIT"],
 ["s01d", "influence", "INFLUENCE"], ["s01d", "paid money", "PAID MONEY"], ["s01e", "fifteen point eight", "₹15.81 CR", True],
 ["s01f", "small change", "SMALL CHANGE"], ["s01f", "why does it matter", "WHY DOES IT MATTER?"],
 ["s02c", "Forty days", "40 DAYS", True], ["s02d", "fraudulent scheme", "FRAUDULENT SCHEME"], ["s02e", "influence", "INFLUENCE"], ["s02f", "steering vendors", "VENDOR STEERING"],
 ["s02h", "in writing", "ADMITTED IN WRITING"],
 ["s03a", "fifteen point eight", "₹15.81 CR", True], ["s03b", "other entities", "INTERMEDIARY ENTITIES"], ["s03c", "seven crore", "~₹7 CR", True], ["s03d", "five crore", "₹5 CR BACK", True],
 ["s03e", "four thousand five hundred", "₹4,552 CR", True], ["s03f", "a third of one percent", "0.35%", True], ["s03g", "four thousand nine hundred", "₹4,905 CR", True],
 ["s03h", "barely registers", "BARELY REGISTERS"],
 ["s04a", "who paid whom", "WHO PAID WHOM?"], ["s04b", "vendors paid him", "VENDORS PAID HIM"], ["s04c", "does not say what", "NOT STATED"], ["s04e", "nobody can tell", "NOBODY CAN TELL"],
 ["s04f", "entire quantum", "NOT THE ENTIRE QUANTUM"],
 ["s05b", "don't mention it", "NOT MENTIONED"], ["s05c", "first time", "FIRST TIME"],
 ["s06c", "trust", "TRUST"], ["s06e", "steering vendors", "STEERING VENDORS"],
 ["s07a", "other reading", "THE OTHER READING"], ["s07c", "the checks did work", "THE CHECKS DID WORK"],
 ["s08a", "not damaged", "NOT DAMAGED"], ["s08c", "twenty two and a half", "22.5%", True],
]
SRC = {}
def src(keys, s):
    for k in keys: SRC[k] = s
R30 = "Alkem · Reg 30 · 30 Nov 2026"
src(["s01c", "s01d", "s02d", "s02e", "s02f", "s02g", "s02h", "s03a", "s03b", "s03c", "s03d", "s04a", "s04b", "s04c", "s04d", "s04e", "s04f", "s06d", "s06e", "s07b", "s08b", "s08e"], R30)
src(["s01b"], "Alkem investor presentation, 12 Nov 2026"); src(["s02a", "s02b"], "Alkem · Reg 30 · 21 Oct 2026")
src(["s02c", "s07c", "s05a"], "Alkem filings of 21 Oct, 12 Nov, 30 Nov 2026"); src(["s03e", "s03f", "s03h"], "Alkem results, Q2 FY27 (12 Nov 2026)")
src(["s03g", "s08c", "s08d"], "Alkem investor presentation, 12 Nov 2026"); src(["s05b", "s05c"], "Alkem results, presentation, call transcript (our search)")
CH = {"01": "01 · The guard", "02": "02 · What the audit found", "03": "03 · The money", "04": "04 · The turn: who paid whom", "05": "05 · What the results said",
      "06": "06 · The moat", "07": "07 · The other reading", "08": "08 · Verdict", "09": "09 · Hand-off"}
def at(k, ph=""):
    if not ph: return BEAT[k]
    i = SAY[k].find(ph)
    if i < 0: sys.exit(f"phrase not found: {k} '{ph}'")
    return BEAT[k] + DUR[k] * i / len(SAY[k])
for k, ph, pic, o in P:
    at(k, ph)
    for key, v in o.items():
        if key in CUEKEYS and isinstance(v, str) and key not in ("card", "cal"): at(k, v)
        if key == "card": at(k, v)
    for h in o.get("hl", []): at(k, h[1])
    for t in o.get("ticks", []): at(k, t[0])
for w in W: at(w[0], w[1])
# logo stamps: Alkem named in the line, not already shown, and at least 18 s since the last stamp
L, last = [], -99
for k in BEAT:
    m = re.search(r"Alkem", SAY[k])
    if not m: continue
    shot_logo = any(p[0] == k and (p[3].get("lg") or p[2] == "b:endcard") for p in P)
    t = at(k, "Alkem")
    if shot_logo: last = t; continue
    if t - last >= 18: L.append([k, "Alkem", "lg_alkem"]); last = t
missing = [k for k in BEAT if k not in {p[0] for p in P}]
if missing: sys.exit(f"beats without a shot: {missing}")
open("src/voxplus/AlkShots.ts", "w").write("// generated by productions/mm-alkem-forensic/animatic/alk_shots.py (shot list in code). Do not edit by hand.\n"
    f"export const P: [string, string, string, any][] = {json.dumps(P, ensure_ascii=False)};\n"
    f"export const W: [string, string, string, boolean?][] = {json.dumps(W, ensure_ascii=False)};\n"
    f"export const L: [string, string, string][] = {json.dumps(L)};\n"
    f"export const SRC: Record<string, string> = {json.dumps(SRC, ensure_ascii=False)};\n"
    f"export const CH: Record<string, string> = {json.dumps(CH, ensure_ascii=False)};\n")
print(len(P), "shots,", len(W), "words,", len(L), "logo stamps")
