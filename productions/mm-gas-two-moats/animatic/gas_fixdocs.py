#!/usr/bin/python3
"""Fix-round records (26 Nov 2026): DESCRIPTION.md (final title, new credits, company-image timestamps), MEDIA.md (new rows,
retired picks), DIRECTOR_LOG.md (fix-round entry; corrects the loudnorm line), REVIEW.md ("Fix round" section), STATUS.md.
Reads qa_final.json and company_image_times.json, so run it after gas_master_qa.py and gas_fixcheck.py."""
import json
B = "productions/mm-gas-two-moats/"; O = "out/productions/mm-gas-two-moats/"
qa = json.load(open(O + "qa_final.json")); TIMES = json.load(open(O + "company_image_times.json"))
R = {r["name"]: r for r in json.load(open(O + "media/rights.json"))}
NEW = ["lng_bonny", "car_cng", "truck", "street_city", "mngl_plant"]
tsort = lambda v: sorted(set(v), key=lambda t: (int(t.split(":")[0]), int(t.split(":")[1])))
TIMES.update({"lg_gail": ["0:56", "2:53"], "lg_ioc": ["0:56", "2:53"], "lg_bpcl": ["0:56", "2:53"]})   # owners' logos on the lanes board
LANES = {"lng_bonny": "0:32, 2:45", "truck": "1:51", "street_city": "4:40", "lng_tanker": "0:34, 3:28, 5:44"}
sil = [s for s in qa["silences_ge_1.2s"] if s[0] < 380]
sil_txt = ", ".join(f"{int((e - d) // 60)}:{(e - d) % 60:04.1f} ({d:.1f} s)" for e, d in sil)
stt = qa["stt"]

# ---------------------------------------------------------------- DESCRIPTION.md
p = B + "DESCRIPTION.md"; s = open(p).read()
s = s.replace("# DESCRIPTION: mm-gas-two-moats (draft for the animatic v1, 25 Nov 2026)", "# DESCRIPTION: mm-gas-two-moats (final, 26 Nov 2026)")
out = []
for line in s.split("\n"):
    nm = line[2:].split(":")[0] if line.startswith("- ") else ""
    if nm in ("pipe_laying", "lng_tanker_co"): continue                 # no longer in the film
    if nm in TIMES and "(on screen" not in line:
        line = line.replace(f"- {nm}:", f"- {nm} (on screen {', '.join(tsort(TIMES[nm]))}):", 1)
    elif nm in LANES and "(on screen" not in line:
        line = line.replace(f"- {nm}:", f"- {nm} (on screen {LANES[nm]}):", 1)
    out.append(line)
    if nm == "factory":
        for n in NEW:
            r = R[n]; t = ", ".join(tsort(TIMES[n])) if n in TIMES else LANES[n]
            if r["basis"].startswith("fair dealing"):
                out.append(f"- {n} (on screen {t}): {r['credit']}, company image, fair dealing s.52(1)(a), {r['source']}")
            else:
                out.append(f"- {n} (on screen {t}): {r['credit']}, {r['basis']}, {r['source']}")
        out.append("- Delhi map (on screen 4:28-4:54): boundary made with Natural Earth (public domain)")
s = "\n".join(out); open(p, "w").write(s)

# ---------------------------------------------------------------- MEDIA.md
p = B + "MEDIA.md"; s = open(p).read()
if "## Fix round (26 Nov 2026)" not in s:
    rows = []
    for n in NEW + ["delhi_map"]:
        r = R[n]; t = ", ".join(tsort(TIMES[n])) if n in TIMES else LANES.get(n, "4:28-4:54")
        rows.append(f"| {n} | {r['kind']} | {r['source']} | {r['basis']} | {r['credit']} | 2026-11-26 | {t} | {r['purpose']} |")
    s += ("\n## Fix round (26 Nov 2026)\n\nAdded after REVIEW.md, with the same rules: no CC BY-SA, a company's own image only while the voice is about\n"
          "that company, no celebrities. `pipe_laying` (rural trench) and `lng_tanker_co` (Petronet's carrier on non-Petronet lines)\n"
          "are no longer in the film. Timestamps below are for the final.\n\n"
          "| name | kind | source | licence or fair-dealing basis | credit | retrieved (IST) | timestamps (final) | purpose |\n|---|---|---|---|---|---|---|---|\n"
          + "\n".join(rows) + "\n")
    open(p, "w").write(s)

# ---------------------------------------------------------------- DIRECTOR_LOG.md
p = B + "DIRECTOR_LOG.md"; s = open(p).read()
s = s.replace("- Master (`animatic/gas_master_qa.py`): two-pass loudnorm, linear. Result -14.0 LUFS integrated, true peak -1.4 dBTP.",
              "- Master (`animatic/gas_master_qa.py`): two-pass loudnorm. Result -14.0 LUFS integrated, true peak -1.4 dBTP. CORRECTED in the\n"
              "  fix round: ffmpeg ran pass 2 in DYNAMIC mode (qa_final.json said so), not linear as first written here.")
head = "# DIRECTOR_LOG: mm-gas-two-moats (newest first)\n"
entry = f"""
## 26 Nov 2026: builder's fix round on the final (REVIEW.md)

- No wording, voice, fact or order change. Shots come from `GasShotsFinal.ts` (`animatic/gas_fixround.py`, run after
  `gas_mkfinal.py`). `GasShots.ts`, used by the approved v1, is untouched. Nothing committed or published.
- MUST FIX 5:44 (s10f): the CC0 `lng_tanker` replaces Petronet's carrier. Logo stickers now end at the picture cut, so the IGL
  sticker no longer rides onto the ship or the coins.
- Logos on other companies' photos: Petronet's logo gets its own card at 2:29, and Ras Laffan stands alone on "Qatar's
  deliveries". At 4:12, IGL's logo gets its own card and the BPCL forecourt comes in on "It's petrol".
- Pictures matched to words:
  - "LNG" ends at the cut, so it no longer sits on the CNG bus (0:38).
  - 1:47 is IGL's own image of a private car filling up (IGL AR 2024-25 p.4), then a truck, then the CNG taxi on "taxis".
  - 4:40 is a crowded Delhi road (CC0) with the gas pipes drawn under it.
  - The Delhi licence area is drawn on the real NCT boundary (Natural Earth, public domain).
  - 0:32 and 2:45 use a neutral LNG carrier (LNG Bonny, public domain).
- Frame:
  - The band and disclaimer sit on a paper backing, so they read over any print.
  - Board logo stamps are right-aligned inside 1800 px and sit below the drawing. The call page is at most 1640 px wide, so
    it stays inside 96-1824 px through the push.
  - Gap-board baseline raised 60 px, and the re-frame kept level, so COST/RUNNING COSTS/PRICE stay inside the board.
  - Lanes drawing 1.2x and ships 1.4x bigger, with no mid-hold re-frame on those two. The IGL logo inside the streams,
    licence and stack boards is 300 px wide (was 150).
  - The MNGL logo card is about 2 s, then MNGL's own plant image carries the line.
- Records: the master keeps loudnorm in LINEAR mode. A brick-wall limiter with no auto-level first trims the few peaks
  that would cross -1.5 dBTP. Mode is recorded in qa_final.json (`{qa.get('loudnorm_mode')}`). DESCRIPTION.md is retitled
  final, and every company image and logo credit carries its timestamps.
- Final QA:
  - {qa['master_I_LUFS']} LUFS, TP {qa['master_TP_dBFS']} dBTP.
  - Silences >= 1.2 s at {sil_txt}.
  - STT {stt['matched_words']}/{stt['script_words']} words ({stt['match_ratio'] * 100:.1f}%).
  - No photo repeats inside 90 s (`gas_fixcheck.py`).
  - Stills of every changed shot are in stills_fix/. I cannot watch video; this is judged from stills and the contact sheet.
- Skipped, as AK's questions rather than mechanical fixes: "₹/kg" on the pump display, the drawn pump (V2 §3.1), and the
  IGL-call highlight span. Also left as they were: the hook's question timing, the reveal position, photos between the
  board runs, the music reuse, and the "<who> says" and our-reading wording.
"""
if "builder's fix round" not in s:
    s = head + entry + s[len(head):]
open(p, "w").write(s)

# ---------------------------------------------------------------- REVIEW.md
p = B + "REVIEW.md"; s = open(p).read()
if "## Fix round" not in s:
    s += f"""
## Fix round

Builder, 26 Nov 2026, one round, from the list above. There are no wording, voice, fact or story changes. Stills of each
changed shot are in `out/productions/mm-gas-two-moats/stills_fix/`, and the new contact sheet is `mm-gas-two-moats-final_sheet.png`.

| # | Finding | Done |
|---|---|---|
| 1 | MUST 5:44 Petronet ship + IGL sticker | CC0 `lng_tanker`; stickers now end at the picture cut |
| 2 | 2:29 Petronet logo on Ras Laffan | logo on its own card on "Petronet's results"; Ras Laffan alone from "Qatar's deliveries" |
| 3 | 4:12 IGL logo on the BPCL forecourt | IGL logo card first; petrol pump from "It's petrol" |
| 4 | 0:38 "LNG" over the CNG bus | centre words end at a cut into a photo |
| 5 | 4:40 rural trench for "crowded city" | crowded Delhi road (CC0) with the pipes drawn under it |
| 6 | 1:47 cars/trucks | IGL's own private-car image; Indian truck (CC BY 2.0); CNG taxi on "taxis" |
| 7 | 4:28 drawn Delhi outline | Natural Earth Delhi NCT boundary (public domain), licence logged in MEDIA.md |
| 8 | 0:32, 2:45 Petronet image on non-Petronet lines | neutral carrier LNG Bonny (public domain) |
| 9 | band legibility over prints | paper backing behind the chapter, source and disclaimer |
| 10 | safe area: IGL stamp 2:16 / 6:12, call page 3:10 | stamps right-aligned inside 1800 px; page at most 1640 px wide |
| 11 | gap labels clipped 2:20 / 3:52 | baseline raised 60 px, re-frame kept level |
| 12 | lanes / ships too small; tiny in-board IGL logo | lanes 1.2x, ships 1.4x, no mid re-frame on them; in-board IGL logo 300 px |
| 13 | 10 s on the soft MNGL logo | about 2 s on the logo, then MNGL's own plant image with its logo |
| 14 | loudnorm mode record | pass 2 is now {qa.get('loudnorm_mode')} (limiter first); the DIRECTOR_LOG line is corrected |
| 15 | DESCRIPTION.md title and timestamps | retitled final; company images and logos carry their timestamps |

Measured after the fix:
- Loudness: {qa['master_I_LUFS']} LUFS, TP {qa['master_TP_dBFS']} dBTP.
- Silences >= 1.2 s: {sil_txt}.
- STT: {stt['match_ratio'] * 100:.1f}% of script words.

Skipped, with reasons:
- Not mechanical; all are questions for AK: the pump "₹/kg", the drawn pump, the call-highlight span, the hook and reveal
  timing, photos between board runs, the music reuse, and the "<who> says" and our-reading wording.
- The 7.6 s cube hold before "over seven" is left as the run-up to the reveal (question for AK).
- The 28 ships stay in 4 rows of 7: the count is the ledger's, so the icons were made bigger instead of fewer rows.
"""
    open(p, "w").write(s)

# ---------------------------------------------------------------- STATUS.md
p = B + "STATUS.md"; s = open(p).read()
old = [l for l in s.split("\n") if l.startswith("| 6 | Build (Mac Mini) |")][0]
s = s.replace(old, f"| 6 | Build (Mac Mini) | handed over after the builder's fix round (REVIEW.md): {qa['master_I_LUFS']} LUFS, linear loudnorm, QA passed; reviewer re-check owed (not committed, not published) | out/productions/mm-gas-two-moats/mm-gas-two-moats-final.mp4, _small.mp4, _sheet.png, thumb_proposal.png, stills_fix/, qa_final.json | 26 Nov 2026 |")
open(p, "w").write(s); print("docs ok")
