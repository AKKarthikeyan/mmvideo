#!/usr/bin/python3
"""Fix-round check (26 Nov 2026): replays GasFinal.tsx's timeline rules on GasShotsFinal.ts + GasTiming.ts and reports
photo repeats inside 90 s, every logo sticker that sits on a photo, and centre words that cross a cut. Also writes
company_image_times.json (first/last on-screen time of each company image) for DESCRIPTION.md."""
import json, re
T = open("src/voxplus/GasTiming.ts").read()
g = lambda n: json.loads(re.search(n + r"[^=]*= (\{.*?\}|\[.*?\]);", T, re.S).group(1))
SAY, BEAT, DUR, ORDER = g("SAY"), g("BEAT"), g("DUR"), g("ORDER")
TOTAL = float(re.search(r"FILM_TOTAL_S[^=]*= ([\d.]+)", T).group(1))
S = open("src/voxplus/GasShotsFinal.ts").read()
gx = lambda n: json.loads(re.search(r"export const " + n + r"[^=]*= (.*?);\n", S, re.S).group(1))
P, W, L = gx("P"), gx("W"), gx("L")
fr = lambda x: round(x * 24); N = int(-(-TOTAL * 24 // 1))
def at(k, ph=""):
    if not ph: return fr(BEAT[k])
    i = SAY[k].find(ph); assert i >= 0, (k, ph); return fr(BEAT[k] + DUR[k] * i / len(SAY[k]))
def sentEnd(k, ph=""):
    s = SAY[k]; i = max(0, s.find(ph)); m = re.search(r"[.?!:;]( |$)", s[i + len(ph):])
    j = len(s) if not m else i + len(ph) + m.start() + 1; return fr(BEAT[k] + DUR[k] * j / len(s)) + 6
lineEnd = lambda k: fr(BEAT[k] + DUR[k]) + 6
pics = [{"a": 0 if i == 0 else at(r[0], r[1]), "pic": r[2], "k": r[0], "o": r[3] if len(r) > 3 else {}} for i, r in enumerate(P)]
for i, p in enumerate(pics): p["z"] = pics[i + 1]["a"] if i + 1 < len(pics) else N
picAt = lambda f: next((p for p in pics if p["a"] <= f < p["z"]), None)
ts = lambda f: f"{int(f / 24 // 60)}:{f / 24 % 60:04.1f}"
photo = lambda n: not (n.startswith("b:") or n.startswith("logos:") or n.startswith("doc:"))
print("== photo repeats < 90 s")
last = {}
for p in pics:
    for n in ([p["pic"]] + p["o"].get("co", [])) if photo(p["pic"]) else []:
        if n in last and p["a"] - last[n] < 90 * 24: print("  REPEAT", n, ts(last[n]), ts(p["a"]))
        last[n] = p["z"]
print("== logo stickers over photos (sticker, photo, from-to)")
times = {}
built = {"b:streams": "lg_igl", "b:licence": "lg_igl", "b:stack": "lg_igl", "b:half": "lg_petronet"}
for k, ph, n in L:
    a = at(k, ph); s = picAt(a)
    if s and (s["o"].get("lg") == n or n in s["pic"] or built.get(s["pic"]) == n): continue
    z = max(a + 12, min(lineEnd(k), s["z"] if s else lineEnd(k))); times.setdefault(n, []).append(ts(a).split(".")[0])
    for q in pics:
        if q["a"] < z and q["z"] > a and photo(q["pic"]): print(f"  {n:12s} on {q['pic']:16s} {ts(max(a, q['a']))}-{ts(min(z, q['z']))}  ({k} '{ph}')")
for p in pics:
    if photo(p["pic"]) and p["o"].get("lg"): print(f"  {p['o']['lg']:12s} on {p['pic']:16s} {ts(p['a'])}-{ts(p['z'])}  (shot's own logo)")
print("== centre words crossing a cut")
words = [{"a": at(k, ph), "k": k, "p": ph, "t": t} for k, ph, t, *_ in W]
for i, w in enumerate(words):
    nxt = words[i + 1]["a"] if i + 1 < len(words) else N
    z = min(nxt, max(sentEnd(w["k"], w["p"]), w["a"] + 29)); s = picAt(w["a"])
    nx = picAt(s["z"]) if s else None
    if s and nx and photo(nx["pic"]) and s["z"] - w["a"] >= 12: z = min(z, s["z"])
    if s and z > s["z"] and photo(picAt(s["z"])["pic"]): print(f"  {w['t']:24s} {ts(w['a'])}-{ts(z)} crosses cut at {ts(s['z'])} into {picAt(s['z'])['pic']}")
    if z - w["a"] < 24: print(f"  short word {w['t']} {ts(w['a'])} {(z - w['a']) / 24:.1f} s")
CO = {"lng_jetty", "dahej", "dahej_tank", "kochi", "lng_tanks", "regas", "jetty_pipes", "lng_tanker_co", "cng_station", "car_cng", "mngl_plant"}
for p in pics:
    for n in [p["pic"]] + p["o"].get("co", []) + ([p["o"]["lg"]] if p["o"].get("lg") else []) + (p["pic"][6:].split(",") if p["pic"].startswith("logos:") else []):
        if n in CO or n.startswith("lg_"): times.setdefault(n, []).append(ts(p["a"]).split(".")[0])
json.dump(times, open("out/productions/mm-gas-two-moats/company_image_times.json", "w"), indent=0)
print("== shot list"); print("  " + " | ".join(f"{ts(p['a'])} {p['pic']}" for p in pics))
