#!/usr/bin/python3
"""Shot list for the mm-gas-two-moats animatic v1 (the director's plan, in code). Checks every phrase against the voiced
lines, the 90-second no-repeat rule for photos, that every company named gets its logo, and writes src/voxplus/GasShots.ts.
Run from MMVideo root after gas_voice.py (reads src/voxplus/GasTiming.ts)."""
import json, re, sys
T = open("src/voxplus/GasTiming.ts").read()
grab = lambda name: json.loads(re.search(rf"export const {name}[^=]*= (.*?);\n", T, re.S).group(1))
BEAT, DUR, SAY = grab("BEAT"), grab("DUR"), grab("SAY")
M = json.loads(open("src/voxplus/GasMedia.ts").read().split("= ", 1)[1].rstrip().rstrip(";"))

# [line, phrase ("" = line start), picture, options]. picture: a GASM photo (co: cut-outs, lg: logo stamp on the print),
# "doc:<name>", "logos:<a,b>", or a line-art board "b:<chain|lanes|bars|half|streams|gap|ships|licence|stack|pump>".
P = [
 ["s01a", "", "auto_queue", {"co": ["cng_auto"]}], ["s01a", "Every morning", "cng_station"],
 ["s01b", "", "lng_jetty", {"lg": "lg_petronet"}],
 ["s01c", "", "taxi_cng", {"lg": "lg_igl"}], ["s01c", "And yet", "coins_rupee"],
 ["s01d", "", "dahej", {"co": ["delhi_street"]}], ["s01d", "Both companies", "logos:lg_petronet,lg_igl"],
 ["s01e", "", "b:chain", {"back": True}],
 ["s02a", "", "pipeline"], ["s02a", "buys a lot", "lng_tanker_co"],
 ["s02b", "", "lng_tanker"], ["s02b", "very cold liquid", "b:chain", {"stage": 1}],
 ["s02c", "", "cng_bus"], ["s02c", "Someone has to", "b:chain", {"stage": 2, "off": "take it off", "store": "store it", "warm": "warm it"}],
 ["s02d", "", "dahej_tank", {"lg": "lg_petronet"}],
 ["s03a", "", "b:chain", {"stage": 3, "gate": "runs the gate"}], ["s03a", "On Petronet", "kochi"], ["s03a", "about half", "b:half"],
 ["s03b", "", "b:lanes", {"lane": 1, "contract": "long contracts", "match": "matching terms", "owners": "GAIL", "flow": "passes straight"}],
 ["s03c", "", "b:lanes", {"lane": 2, "toll": "charges a toll", "ships": "bring their own"}],
 ["s03c", "Its annual report", "doc:plng_ar", {"hl": [["gail", "same three"], ["ioc", "same three"], ["bpcl", "same three"], ["r1", "most of that toll"], ["r2", "most of that toll"]]}],
 ["s03d", "", "b:bars", {"gas": "handled more", "rev": "brought in"}],
 ["s03e", "", "jetty_pipes"], ["s03e", "owning the gate", "lng_tanks", {"lg": "lg_petronet"}],
 ["s04a", "", "b:chain", {"stage": 4, "pipe": "end of the pipe"}], ["s04a", "Indraprastha", "logos:lg_igl"],
 ["s04b", "", "cng_station", {"lg": "lg_igl"}], ["s04b", "private cars", "taxi_cng"], ["s04b", "then trucks", "delhi_street"],
 ["s04b", "autos like Raju", "cng_auto"], ["s04b", "kitchens", "stove_flame", {"co": ["factory"]}],
 ["s04c", "", "b:streams", {"or": "Indian gas", "bl": "The rest is imported", "cap": "government caps"}],
 ["s04d", "", "b:streams", {"pulse": True}],
 ["s04e", "", "b:gap", {"cost": "what the gas costs", "price": "sells it for", "run": "running the pipes"}],
 ["s05a", "", "hormuz"], ["s05a", "Petronet's results", "ras_laffan", {"lg": "lg_petronet"}],
 ["s05b", "", "b:ships", {"six": "just six"}],
 ["s05c", "", "lng_tanker_co"], ["s05c", "But each unit", "coins_rupee"],
 ["s06a", "", "b:lanes", {"lane": 1, "third": "fell by a third"}],
 ["s06b", "", "b:lanes", {"lane": 2, "pile": "earned far more"}], ["s06b", "Buyers who found", "lng_jetty"], ["s06b", "Dahej", "dahej"],
 ["s06c", "", "logos:lg_petronet"], ["s06c", "on its call", "doc:plng_call", {"hl": [["q", "operational and commercial"], ["n", "six hundred"]]}],
 ["s06c", "It used to say", "regas"],
 ["s06d", "", "kochi", {"lg": "lg_petronet"}], ["s06d", "Whoever", "lng_tanker"],
 ["s07a", "", "b:streams", {"cut": "imported gas was cut", "spot": "spot market"}],
 ["s07b", "", "cng_station", {"lg": "lg_igl"}], ["s07b", "But each cubic metre", "b:gap", {"rise": "cost it far more", "zero": "nothing was left"}],
 ["s07c", "", "taxi_cng"], ["s07c", "Maharashtra", "logos:lg_mngl"],
 ["s08a", "", "b:pump", {"ticks": "Five times"}],
 ["s08b", "", "petrol_pump"], ["s08b", "If CNG gets", "b:gap", {"ceil": "too close"}],
 ["s08c", "", "doc:igl_call", {"hl": [["q", "commercial director"]]}],
 ["s09a", "", "b:licence", {"lock": "short spell", "open": "It ended"}],
 ["s09b", "", "pipe_laying"], ["s09b", "costly to build twice", "b:licence", {"twice": "build twice"}],
 ["s09c", "", "petrol_pump_busy"], ["s09c", "IGL's own figures", "b:licence", {"pumps": "oil companies"}],
 ["s10a", "", "b:streams", {"pulse": True}],
 ["s10b", "", "b:streams", {"glow": "orange stream", "cap": "government caps", "shrink": "shrinks every year"}],
 ["s10c", "", "auto_queue"], ["s10c", "dearer gas", "b:streams", {"new": "newer Indian gas", "spot": "spot cargoes"}],
 ["s10d", "", "b:stack", {"seven": "over seven"}],
 ["s10e", "", "b:stack", {"fall": "one rupee"}],
 ["s10f", "", "pipeline"], ["s10f", "It never protected", "coins_rupee"], ["s10f", "The margin came", "b:streams", {"glow": "cheap"}],
 ["s10f", "The growth is bought", "lng_tanker_co"],
 ["s11a", "", "dahej_tank", {"lg": "lg_petronet"}], ["s11a", "IGL owns", "cng_station", {"lg": "lg_igl"}], ["s11a", "a price petrol", "petrol_pump"],
 ["s11b", "", "logos:lg_igl,lg_petronet"],
 ["s11c", "", "delhi_dusk", {"co": ["cng_auto"]}], ["s11c", "eighty six", "b:pump", {"price": "eighty six"}],
]
# [line, phrase, on-screen text (spoken), serif number?] - at most one at a time, only while said
W = [
 ["s01b", "best second quarter ever", "BEST SECOND QUARTER EVER"], ["s01c", "lost money", "LOST MONEY"],
 ["s01d", "Same gas", "SAME GAS"], ["s01d", "Same three months", "SAME THREE MONTHS"], ["s01d", "moats", "MOATS"],
 ["s01e", "one held", "ONE HELD"], ["s01e", "one leaked", "ONE LEAKED"],
 ["s02a", "buys a lot from abroad", "BUYS A LOT FROM ABROAD"], ["s02b", "LNG", "LNG"], ["s02c", "warm it back into gas", "WARM IT BACK INTO GAS"],
 ["s03a", "about half", "≈ ½", True], ["s03b", "matching terms", "MATCHING TERMS"], ["s03b", "passes straight through", "PASSES STRAIGHT THROUGH"],
 ["s03c", "a toll", "A TOLL"], ["s03c", "same three owners", "THE SAME THREE OWNERS"],
 ["s03d", "seven percent", "7%", True], ["s03e", "owning the gate", "OWNING THE GATE"],
 ["s04c", "two kinds", "TWO KINDS"], ["s04c", "world prices", "WORLD PRICES"], ["s04d", "two colours", "TWO COLOURS"],
 ["s04e", "The gap", "THE GAP"],
 ["s05a", "disrupted", "DISRUPTED"], ["s05b", "just six", "6", True], ["s05c", "a lot more", "A LOT MORE"],
 ["s06a", "a third", "−⅓", True], ["s06b", "far more", "FAR MORE"],
 ["s06c", "six hundred", "₹658 cr", True], ["s06c", "unaudited", "UNAUDITED"], ["s06c", "just one number", "JUST ONE NUMBER"],
 ["s06d", "Petronet got paid", "PETRONET GOT PAID"],
 ["s07a", "spot market", "SPOT MARKET"], ["s07b", "nothing was left", "NOTHING LEFT"], ["s07c", "lost money", "LOST MONEY"],
 ["s08a", "Five times", "×5", True], ["s08b", "It's petrol", "PETROL"],
 ["s09a", "monopoly", "MONOPOLY?"], ["s09a", "2012", "2012", True], ["s09b", "costly to build twice", "COSTLY TO BUILD TWICE"],
 ["s09c", "mostly not its own", "MOSTLY NOT ITS OWN"],
 ["s10a", "the turn", "THE TURN"], ["s10b", "shrinks every year", "SHRINKS EVERY YEAR"], ["s10c", "dearer gas", "DEARER GAS"],
 ["s10d", "over seven", "> ₹7", True], ["s10e", "one rupee", "₹1.47", True], ["s10f", "never protected its margin", "NOT ITS MARGIN"],
 ["s11a", "Two moats, one storm", "TWO MOATS, ONE STORM"], ["s11b", "temporary", "TEMPORARY"],
["s11c", "set by IGL", "SET BY IGL"], ["s11c", "Petrol decided", "PETROL"], ["s11c", "the world decided", "THE WORLD"],
]
NAMES = [(r"\bPetronet", "lg_petronet"), (r"\bIGL\b|Indraprastha Gas", "lg_igl"), (r"\bGAIL\b", "lg_gail"), (r"\bIOC\b", "lg_ioc"),
         (r"\bBPCL\b", "lg_bpcl"), (r"Maharashtra Natural Gas", "lg_mngl")]
SRC = {**{k: "Petronet LNG, Q2 FY27" for k in ["s01b", "s05a", "s05b", "s06a", "s06b", "s06c", "s11b"]},
       **{k: "Petronet LNG, Annual Report FY26" for k in ["s02b", "s02c", "s02d", "s03a", "s03b", "s03c", "s03d", "s03e"]},
       **{k: "IGL, Q2 FY27" for k in ["s01c", "s04c", "s04e", "s07a", "s07b", "s07c", "s08b", "s08c", "s10c", "s10d", "s10e"]},
       "s02a": "PNGRB", "s04a": "IGL, Annual Report 2026", "s04b": "IGL, Annual Report 2026", "s05c": "PPAC, LNG imports",
       "s08a": "IGL, CNG price history", "s09a": "PNGRB", "s09b": "PNGRB regulations", "s09c": "IGL, investor presentation",
       "s10b": "PPAC, MoPNG, IGL", "s10f": "PNGRB, PPAC, IGL", "s11a": "Petronet LNG, IGL", "s11c": "IGL"}
CH = {"01": "01 · Raju's pump", "02": "02 · A ship of cold gas", "03": "03 · Petronet: the gate", "04": "04 · IGL: the last mile",
      "05": "05 · The storm", "06": "06 · The gate in the storm", "07": "07 · The last mile in the storm", "08": "08 · Why not raise the price?",
      "09": "09 · The monopoly that isn't", "10": "10 · The real moat", "11": "11 · Back at the pump"}

def at(k, ph=""):
    if not ph: return BEAT[k]
    i = SAY[k].find(ph)
    if i < 0: sys.exit(f"phrase not found: {k} '{ph}'")
    return BEAT[k] + DUR[k] * i / len(SAY[k])
err = []
for k, ph, pic, *o in P:
    at(k, ph); o = o[0] if o else {}
    for v in o.values():
        if isinstance(v, str) and v not in M and not v.startswith("lg_"): at(k, v)
    for h in o.get("hl", []): at(k, h[1])
    names = [pic] + o.get("co", []) + ([o["lg"]] if "lg" in o else []) + (pic[6:].split(",") if pic.startswith("logos:") else [])
    for n in names:
        if not (n.startswith(("b:", "doc:", "logos:")) or n in M): err.append(f"no media {n}")
for w in W: at(w[0], w[1])
# 90-second rule (photos; logos and line art exempt)
last = {}
for k, ph, pic, *o in P:
    t = at(k, ph)
    for n in [pic] + (o[0].get("co", []) if o else []):
        if n.startswith(("b:", "doc:", "logos:")): continue
        if n in last and t - last[n] < 90: err.append(f"repeat <90s: {n} at {t:.0f}s (last {last[n]:.0f}s)")
        last[n] = t
# logos: one stamp per name per line, unless that logo is already the line's picture
pics_by_line = {}
for k, ph, pic, *o in P:
    pics_by_line.setdefault(k, set()).update([pic[6:]] if pic.startswith("logos:") else [])
    if pic.startswith("logos:"): pics_by_line[k].update(pic[6:].split(","))
    if o and "lg" in o[0]: pics_by_line[k].add(o[0]["lg"])
L = []
for k in BEAT:
    seen = set()
    for rx, lg in NAMES:
        for m in re.finditer(rx, SAY[k]):
            if lg in seen: break
            seen.add(lg)
            if k == "s03b" and lg in ("lg_gail", "lg_ioc", "lg_bpcl"): break   # drawn inside the lanes board on the word
            if lg in pics_by_line.get(k, set()) and m.start() < 40: break
            L.append([k, SAY[k][m.start():m.start() + 12].split(",")[0].split("'")[0], lg])
            break
if err: print("\n".join(err)); sys.exit(1)
open("src/voxplus/GasShots.ts", "w").write("// generated by productions/mm-gas-two-moats/animatic/gas_shots.py (shot list in code). Do not edit by hand.\n"
    f"export const P: [string, string, string, any?][] = {json.dumps(P, ensure_ascii=False)};\n"
    f"export const W: [string, string, string, boolean?][] = {json.dumps(W, ensure_ascii=False)};\n"
    f"export const L: [string, string, string][] = {json.dumps(L)};\n"
    f"export const SRC: Record<string, string> = {json.dumps(SRC, ensure_ascii=False)};\n"
    f"export const CH: Record<string, string> = {json.dumps(CH, ensure_ascii=False)};\n")
print(len(P), "shots,", len(W), "words,", len(L), "logo stamps; photos used:", len(last), "of", len([m for m in M if not m.startswith("lg_")]))
