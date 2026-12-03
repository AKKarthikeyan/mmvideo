#!/usr/bin/python3
"""Write MEDIA.md (v5 rights log, with timestamps) and DESCRIPTION.md for the v5 cut; print long sentences for DIRECTOR_LOG.
Run from MMVideo root after GoldV5.tsx, GoldTiming2.ts, media_v2/rights.json and rights5.json exist."""
import json, re
P = "productions/mm-gold-lenders/"
ts = open("src/voxplus/GoldTiming2.ts").read()
grab = lambda n: json.loads(re.search(rf"export const {n}[^=]*= (.*);\n", ts).group(1))
BEAT, DUR, SAY, ORDER = grab("BEAT"), grab("DUR"), grab("SAY"), grab("ORDER")
TOTAL = float(re.search(r"FILM_TOTAL_S = ([\d.]+)", ts).group(1))
src = open("src/voxplus/GoldV5.tsx").read()
def t_at(k, ph):
    if not ph: return BEAT[k]
    return BEAT[k] + DUR[k] * SAY[k].index(ph) / len(SAY[k])
mm = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
uses = {}
ALIAS = {"amma_walk": "amma2", "amma_door": "amma3", "amma_c": "amma"}
def use(n, k, ph): uses.setdefault(ALIAS.get(n, n), []).append(mm(t_at(k, ph)))
for chunk in src.split("const P: Pic[] = [")[1].split("const W: Word[]")[0].split('["c')[1:]:
    m = re.match(r'(\d\d\w)", "([^"]*)", "([^"]+)"', chunk)
    if not m: continue
    k, ph, pic = "c" + m.group(1), m.group(2), m.group(3)
    names = ["lg_muthoot", "lg_manappuram", "lg_iifl"] if pic == "logos3" else ["mu_weigh", "gold_scale", "hands_bangles", "chains4", "chain_box", "heart", "bars"] if pic == "rewind" \
        else ["amma_c"] if pic == "ltv" else [] if pic == "stairs" or pic.startswith("chart") else [pic.split(":")[-1]]
    co = re.search(r"co: \[([^\]]*)\]", chunk); lg = re.search(r'lg: "(\w+)"', chunk)
    names += re.findall(r'"(\w+)"', co.group(1)) if co else []
    names += [lg.group(1)] if lg else []
    for n in names: use(n, k, ph)
for k, ph, n in re.findall(r'\["(c\d\d\w)", "([^"]*)", "(lg_\w+)"\]', src.split("const L:")[1].split("const SRC")[0]):
    use(n, k, ph)
rows = json.load(open("out/productions/mm-gold-lenders/media_v2/rights.json")) + json.load(open("out/productions/mm-gold-lenders/media_v2/rights5.json"))
L = ["# MEDIA: mm-gold-lenders", "", "## Final film (25 Nov 2026, from v5 approved by AK): rights log", "",
     "Every picture, logo and sound in `mm-gold-lenders-final.mp4` (rows marked not used were in v4/v5 only). Sources: Wikimedia Commons / Wikipedia, Flickr via Openverse (CC), and the companies' own websites. "
     "No paid-licence images. No CC BY-SA. Downloads (data only, nothing executed): `out/productions/mm-gold-lenders/media_v2/`; web copies: `public/voxplus/goldlenders/m4/` and `m5/`. "
     "Fair-dealing items rely on s.52(1)(a) of the Copyright Act (criticism, review, reporting), are shown as prints or stickers under discussion, and need AK's OK like every photo (COMMON §11).", "",
     "| name | kind | source | licence or fair-dealing basis | credit | timestamps (final) | purpose |", "|---|---|---|---|---|---|---|"]
for r in rows:
    L.append(f"| {r['name']} | {r['kind']} | {r['source']} | {r['basis']} | {r['credit']} | {', '.join(sorted(set(uses.get(r['name'], [])), key=lambda x: (len(x), x))) or 'not used'} | {r['purpose']} |")
L += ["", "Documents on screen (companies' own filings, highlighted where spoken; other figures blurred): Muthoot Finance Q2 FY27 press release table and investor presentation, IIFL Finance Q2 FY27 results release, SBI Q2 FY27 investor presentation (crops in `public/voxplus/goldlenders/docs/`).", "",
      "Textures: AK's own scans (`hyperframes/videos/il-gold-v3/assets/textures/`: one sheet per chapter from gold_light, newsprint, newspaper_folded, gold_fade, stained; gold_dark under the line-art board; kraft_scrap as tape).", "",
      "Music and effects (licences verified in `public/premium/a01v3/audio/LICENSES.md` and `public/voxplus/audio/sfx_sources.json`): Curious Ambience (Reg1n0ld, CC0), Mini Fairytales Theme (Sascha Ende, **CC BY 4.0, credit required**), "
      "music_01_bed (CC0, Freesound; see LICENSES.md), Strings with Percussion (BuytheField, CC0); paper slide, stamp, coin ding, underline stroke (CC0, Freesound).", "",
      "Voice: MiniMax `English_Diligent_Man` (speech-2.6-hd), generated 25 Nov 2026 on the Mac Mini.", ""]
old = open(P + "MEDIA.md").read()
if "## Final film" not in old:
    old = old.replace("# MEDIA: mm-gold-lenders\n\n## Review cut v4", "## Review cut v4")
    open(P + "MEDIA.md", "w").write("\n".join(L) + "\n" + old)
# description
S = json.load(open(P + "script.json"))
CHN = {"01": "The same chain", "02": "How a gold loan works", "03": "The number that stopped me", "04": "The sum behind the boom", "05": "Run it backwards",
       "06": "Amma gets a letter", "07": "The three stages", "08": "What about banks?", "09": "The twist: jewellers", "10": "Gold is not the moat"}
first = {}
for k in ORDER: first.setdefault(k[1:3], BEAT[k])
research = open(P + "research/SOURCES.md").read() if __import__("os").path.exists(P + "research/SOURCES.md") else ""
D = ["# DESCRIPTION: mm-gold-lenders (final, 25 Nov 2026, 25 Nov 2026)", "", "**When gold falls, who gets hurt?**", "",
     "Gold has fallen about 14.5% since 19 October 2026. Gold-loan companies grew fast while it was rising. We read their own filings to see what a falling price does to the lenders, the banks and the jewellers.", "",
     "## Chapters", ""] + [f"{mm(first[c])} {CHN[c]}" for c in sorted(first)] + ["", "## Sources (with where they appear)", ""]
SRCS = json.loads("[" + ",".join(open(P + "research/sources.jsonl").read().split("\n")).rstrip(",") + "]")
WHERE = [("Muthoot Finance Limited, press", "c03a"), ("Muthoot Finance Limited, Investor", "c04d"), ("Manappuram Finance Limited, press", "c04h"), ("Manappuram Finance Limited, Investor", "c04h"),
         ("IIFL", "c07f"), ("State Bank", "c08b"), ("(Lending Against Gold and Silver Collateral) Directions, 2025", "c02c"), ("(Amendment)", "c08a"),
         ("Sectoral Deployment of Bank Credit", "c07c"), ("Sectoral Deployment of Credit by NBFC", "c07c"), ("World Gold Council", "c09b"), ("Titan", "c09d"), ("Kalyan", "c09d"), ("IBJA", "c01c")]
for x in SRCS:
    t = x.get("title") or x.get("name") or ""
    k = next((k for key, k in WHERE if key in t), None)
    D.append(f"- {mm(BEAT[k]) + ' ' if k else ''}{t}: {x.get('url', '')}")
D += ["", "\"Our calculation\" in the voice marks our own arithmetic on the companies' figures (method in the claims ledger, `research/claims.jsonl`). The 70% / 30% example is an illustration, not a forecast.", "",
      "## Picture and music credits", ""]
for r in rows:
    if r["kind"] != "logo" and r["name"] in uses: D.append(f"- {r['name']}: {r['credit']}, {r['basis']}, {r['source']}")
D += ["- Logos of Muthoot Finance, Manappuram Finance, IIFL Finance, SBI, Titan, Kalyan Jewellers, the World Gold Council and the RBI seal belong to their owners and are shown only to identify them.",
      "- Music: \"Mini Fairytales Theme\" by Sascha Ende, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), via Wikimedia Commons. Other music and sound effects: CC0 via Freesound (Reg1n0ld, BuytheField and others).", "",
      "## Disclaimer", "", S["disclaimer"] + ". This video is for education only. It is not investment advice and not a recommendation to buy, sell or hold any security. "
      "Figures are the companies' own, as of 30 September 2026 unless stated; \"our calculation\" marks our arithmetic on them. Do your own research or consult a SEBI-registered adviser."]
open(P + "DESCRIPTION.md", "w").write("\n".join(D) + "\n")
# long sentences (for AK; wording unchanged)
for k in ORDER:
    for sent in re.split(r"(?<=[.?!])\s+", SAY[k]):
        n = len(sent.split())
        if n > 24: print(f"{k} ({n} words): {sent}")
print("runtime", mm(TOTAL), "words", sum(len(SAY[k].split()) for k in ORDER), "wpm", round(sum(len(SAY[k].split()) for k in ORDER) / TOTAL * 60))
