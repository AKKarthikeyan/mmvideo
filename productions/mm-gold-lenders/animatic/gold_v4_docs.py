#!/usr/bin/python3
"""Write MEDIA.md (v4 rights log, with timestamps) and DESCRIPTION.md for the v4 cut; print long sentences for DIRECTOR_LOG.
Run from MMVideo root after GoldV4.tsx, GoldTiming2.ts and media_v2/rights.json exist."""
import json, re
P = "productions/mm-gold-lenders/"
ts = open("src/voxplus/GoldTiming2.ts").read()
grab = lambda n: json.loads(re.search(rf"export const {n}[^=]*= (.*);\n", ts).group(1))
BEAT, DUR, SAY, ORDER = grab("BEAT"), grab("DUR"), grab("SAY"), grab("ORDER")
TOTAL = float(re.search(r"FILM_TOTAL_S = ([\d.]+)", ts).group(1))
src = open("src/voxplus/GoldV4.tsx").read()
def t_at(k, ph):
    if not ph: return BEAT[k]
    return BEAT[k] + DUR[k] * SAY[k].index(ph) / len(SAY[k])
mm = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
uses = {}
for k, ph, pic in re.findall(r'\["(c\d\d\w)", "([^"]*)", "([^"]+)"', src.split("const W: Word[]")[0]):
    names = ["lg_muthoot", "lg_manappuram", "lg_iifl"] if pic == "logos3" else ["notes", "bars", "lakshmi", "chain"] if pic == "rewind" else [pic.split(":")[-1]]
    for n in names: uses.setdefault(n, []).append(mm(t_at(k, ph)))
for k, ph, n in re.findall(r'\["(c\d\d\w)", "([^"]*)", "(lg_\w+)"\]', src.split("const L:")[1].split("const SRC")[0]):
    uses.setdefault(n, []).append(mm(t_at(k, ph)))
rows = json.load(open("out/productions/mm-gold-lenders/media_v2/rights.json"))
L = ["# MEDIA: mm-gold-lenders", "", "## Review cut v4 (25 Nov 2026, VIDEO_FORMAT_V2): rights log", "",
     "Every picture, logo and sound in `animatic_v4.mp4`. Sources: Wikimedia Commons / Wikipedia, Flickr via Openverse (CC), and the companies' own websites. "
     "No paid-licence images. No CC BY-SA. Downloads (data only, nothing executed): `out/productions/mm-gold-lenders/media_v2/`; web copies: `public/voxplus/goldlenders/m4/`. "
     "Fair-dealing items rely on s.52(1)(a) of the Copyright Act (criticism, review, reporting), are shown as prints or stickers under discussion, and need AK's OK like every photo (COMMON §11).", "",
     "| name | kind | source | licence or fair-dealing basis | credit | timestamps (v4) | purpose |", "|---|---|---|---|---|---|---|"]
for r in rows:
    L.append(f"| {r['name']} | {r['kind']} | {r['source']} | {r['basis']} | {r['credit']} | {', '.join(sorted(set(uses.get(r['name'], [])), key=lambda x: (len(x), x))) or 'not used'} | {r['purpose']} |")
L += ["", "Documents on screen (companies' own filings, highlighted where spoken; other figures blurred): Muthoot Finance Q2 FY27 press release table and investor presentation, IIFL Finance Q2 FY27 results release, SBI Q2 FY27 investor presentation (crops in `public/voxplus/goldlenders/docs/`).", "",
      "Textures: AK's own scans (`hyperframes/videos/il-gold-v3/assets/textures/`: stained, newsprint, gold_fade, newspaper_folded, kraft_scrap).", "",
      "Music and effects (licences verified in `public/premium/a01v3/audio/LICENSES.md` and `public/voxplus/audio/sfx_sources.json`): Curious Ambience (Reg1n0ld, CC0), Mini Fairytales Theme (Sascha Ende, **CC BY 4.0, credit required**), "
      "music_01_bed (CC0, Freesound; see LICENSES.md), Strings with Percussion (BuytheField, CC0); paper slide, stamp, coin ding, underline stroke (CC0, Freesound).", "",
      "Voice: MiniMax `English_Diligent_Man` (speech-2.6-hd), generated 25 Nov 2026 on the Mac Mini.", ""]
old = open(P + "MEDIA.md").read()
if "## Review cut v4" not in old:
    old = old.replace("# MEDIA: mm-gold-lenders (animatic v3, 24 Nov 2026)", "## Animatic v3 (24 Nov 2026, rejected by AK 25 Nov; kept for the record)")
    open(P + "MEDIA.md", "w").write("\n".join(L) + "\n" + old)
# description
S = json.load(open(P + "script.json"))
CHN = {"01": "The same chain", "02": "How a gold loan works", "03": "The number that stopped me", "04": "The sum behind the boom", "05": "Run it backwards",
       "06": "Amma gets a letter", "07": "The three stages", "08": "What about banks?", "09": "The twist: jewellers", "10": "Gold is not the moat"}
first = {}
for k in ORDER: first.setdefault(k[1:3], BEAT[k])
research = open(P + "research/SOURCES.md").read() if __import__("os").path.exists(P + "research/SOURCES.md") else ""
D = ["# DESCRIPTION: mm-gold-lenders (draft for AK, v4 cut, 25 Nov 2026)", "", "**When gold falls, who gets hurt?**", "",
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
    if r["kind"] != "logo": D.append(f"- {r['name']}: {r['credit']}, {r['basis']}, {r['source']}")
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
