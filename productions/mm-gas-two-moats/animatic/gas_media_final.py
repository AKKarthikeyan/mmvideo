#!/usr/bin/python3
"""Gas film (IGL vs Petronet LNG) final media: normalise picks into out/productions/mm-gas-two-moats/media/<key>.jpg|png,
write rights.json and a labelled sheet.jpg. Candidates come from gas_media_search.py (Commons), gas_openverse.py,
gas_ar_images.py (company annual reports) and company web pages. Normalising follows mm-gold-lenders gold_v5_media.py.
Downloads are data, nothing executed. Run from MMVideo root: python3 -E productions/mm-gas-two-moats/animatic/gas_media_final.py"""
import json, os, re, subprocess, time, datetime
from PIL import Image, ImageFilter, ImageDraw, ImageFont
M = "out/productions/mm-gas-two-moats/media"; C = f"{M}/cand"
UA = "MMVideo-research/1.0 (educational video research)"
NOW = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=5, minutes=30))).isoformat(timespec="seconds")
FD = "fair dealing s.52(1)(a) Copyright Act (review/reporting); company's own published image"
FDL = "fair dealing s.52(1)(a): trademark shown when the company is named, unaltered"
CREAM = (244, 239, 228)
cm = json.load(open(f"{C}/commons/cand.json")); ck = list(cm)
ov = json.load(open(f"{C}/openverse/cand.json"))
lg = json.load(open(f"{C}/logos/logos.json"))

# --- Commons picks: key -> (index in commons/cand.json order, purpose)
COM = {
 "cng_auto": (0, "a green-and-yellow CNG auto rickshaw in New Delhi"),
 "auto_queue": (83, "Delhi autos lined up (stand-in: parked for the evening, not at a CNG station)"),
 "cng_bus": (9, "a DTC low-floor CNG bus on a Delhi road"),
 "delhi_street": (3, "busy Delhi road: CNG buses, autos and the Metro (Azadpur)"),
 "delhi_dusk": (89, "Delhi traffic at night (ending)"),
 "taxi_cng": (2, "a CNG radio taxi outside a CNG station, R.K. Puram, Delhi"),
 "stove_flame": (15, "blue flame of a kitchen gas burner"),
 "pipe_laying": (18, "a gas pipe being laid in a trench"),
 "pipeline": (112, "steel gas pipeline sections beside the trench"),
 "lng_tanker": (27, "an LNG carrier (membrane type) at sea"),
 "ras_laffan": (28, "Ras Laffan LNG terminal, Qatar, with flares and an LNG ship"),
 "ras_laffan_sat": (29, "Ras Laffan from orbit (NASA)"),
 "hormuz": (48, "the Strait of Hormuz from the ISS"),
 "hormuz_alt": (53, "the Strait of Hormuz, MODIS satellite view"),
 "petrol_pump": (61, "an Indian (Bharat Petroleum) petrol pump forecourt"),
 "petrol_pump_busy": (60, "a busy petrol pump in Nagpur"),
 "coins_rupee": (69, "Indian rupee coins: margin per cubic metre"),
 "cargo_sea": (70, "a tanker on the open sea: the shipping lane"),
 "kochi_alt": (77, "Kochi LNG terminal tanks seen across the water from Fort Kochi"),
}
# --- Openverse picks
OVP = {"factory": ("ov_6bbd974f", "an industrial furnace flame (glass furnace)"),
       "gas_flame_industrial": ("ov_263f5c53", "a fired furnace in use (glass furnace, Myanmar)")}
# --- Company picks: key -> (file, owner, page/doc, file_url, purpose)
PLW = "https://www.petronetlng.in"
ARP = "Petronet LNG Ltd Annual Report"; ARI = "Indraprastha Gas Ltd Annual Report"
CO = {
 "cng_station": (f"{C}/ar/igl26_p013_x67.png", "Indraprastha Gas Ltd", f"{ARI} 2025-26 (Notice and Annual Report 2026), p.13", "productions/mm-gas-two-moats/research/sources/IGL1_02092026185625_Notice_and_Annual_Report_2026.pdf", "an IGL CNG station at night (IGL's own photo)"),
 "lng_jetty": (f"{C}/ar/plng25_p006_x262.png", "Petronet LNG Ltd", f"{ARP} 2024-25, p.6", "productions/mm-gas-two-moats/research/sources/AR_FY2024-25.pdf", "an LNG carrier berthed at Petronet's jetty (aerial)"),
 "dahej": (f"{C}/web/w102.img", "Petronet LNG Ltd", f"{PLW}/dahej-terminal", f"{PLW}/documents/699827/0/8+tank+image+%281%29.jpeg/74f487fa-14fd-41ba-1b52-fa1e6aae19f2", "Petronet's Dahej LNG terminal, aerial (eight tanks)"),
 "dahej_tank": (f"{C}/web/w101.img", "Petronet LNG Ltd", f"{PLW}/dahej-terminal", f"{PLW}/documents/699827/0/051A5881_2_11zon.jpg/fe02cec7-8e47-2f63-c25c-3bd13045bc0c", "a Dahej LNG storage tank, close"),
 "kochi": (f"{C}/web/w104.img", "Petronet LNG Ltd", f"{PLW}/kochi-terminal", f"{PLW}/documents/699827/0/DJI_0007_3_11zon.jpg/efb91682-0529-8d5a-a870-82df13252e4d", "Petronet's Kochi LNG terminal, aerial"),
 "lng_tanks": (f"{C}/web/w1-978c94e5-8274-f67a-8f08-c78f5a27d121", "Petronet LNG Ltd", f"{PLW}/", f"{PLW}/documents/699827/0/051A5386_4_11zon.jpg/978c94e5-8274-f67a-8f08-c78f5a27d121", "a big LNG storage tank at a Petronet terminal"),
 "regas": (f"{C}/ar_old/plng22_p035_x348.png", "Petronet LNG Ltd", f"{ARP} 2021-22, p.35", "productions/mm-gas-two-moats/research/sources/AR_FY2021-22.pdf", "terminal process / regasification pipework"),
 "jetty_pipes": (f"{C}/web/w103.img", "Petronet LNG Ltd", f"{PLW}/kochi-terminal", f"{PLW}/documents/699827/0/051A7046_3_11zon+%281%29.jpg/78757def-321e-2575-273b-636e3a530195", "unloading arms and pipelines on the Kochi jetty trestle"),
 "lng_tanker_co": (f"{C}/ar_old/plng23_p037_x148.png", "Petronet LNG Ltd", f"{ARP} 2022-23, p.37", "productions/mm-gas-two-moats/research/sources/AR_FY2022-23.pdf", "an LNG carrier at sea, aerial (company image)"),
}
# --- Logos: key -> (file, basis, credit, source page, file_url)
LG = {
 "lg_gail": (f"{C}/logos/lg_gail.png", lg["lg_gail"]["licence"], "GAIL (India) Ltd (trademark)", lg["lg_gail"]["page"], lg["lg_gail"]["file_url"]),
 "lg_ioc": (f"{C}/logos/lg_ioc.png", lg["lg_ioc"]["licence"], "Indian Oil Corporation Ltd (trademark)", lg["lg_ioc"]["page"], lg["lg_ioc"]["file_url"]),
 "lg_bpcl": (f"{C}/logos/lg_bpcl.png", lg["lg_bpcl"]["licence"], "Bharat Petroleum Corporation Ltd (trademark)", lg["lg_bpcl"]["page"], lg["lg_bpcl"]["file_url"]),
 "lg_petronet": (f"{C}/logos/web/petronet.png", FDL, "Petronet LNG Ltd", f"{PLW}/", f"{PLW}/documents/699827/0/petronet-logo.png/7af6b59b-8521-05c0-8a52-70536cef807f"),
 "lg_ongc": (f"{C}/logos/web/ongc.png", FDL, "Oil and Natural Gas Corporation Ltd", "https://ongcindia.com/web/eng/media/ongc-logo", "https://ongcindia.com/documents/77751/1767704/2203_logopng.png/9c8ae834-3067-b310-e32f-6dd0703b8720"),
 "lg_mngl": (f"{C}/logos/web/mngl.png", FDL, "Maharashtra Natural Gas Ltd", "https://www.mngl.in/", "https://mngl.in/assets/frontend/images/logo.png"),
 "lg_igl": (f"{C}/logos/igl_ar/a26_p11_x55.png", FDL, "Indraprastha Gas Ltd", f"{ARI} 2025-26, p.11", "productions/mm-gas-two-moats/research/sources/IGL1_02092026185625_Notice_and_Annual_Report_2026.pdf"),
}

def flatten(im):
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA"); bg = Image.new("RGB", im.size, CREAM); bg.paste(im, mask=im.split()[3]); im = bg
    return im.convert("RGB")

def save_photo(key, im, company):
    im = flatten(im)
    if company and max(im.size) < 1500:
        f = 1500 / max(im.size); im = im.resize((round(im.size[0] * f), round(im.size[1] * f)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.6, percent=70, threshold=2))
    im.thumbnail((2200, 2200), Image.LANCZOS); im.save(f"{M}/{key}.jpg", quality=90)
    return im.size

def fetch(url, dest):
    for t in range(3):
        r = subprocess.run(["/usr/bin/curl", "-sL", "-m", "90", "-A", UA, "-o", dest, url])
        try:
            Image.open(dest).verify(); return True
        except Exception:
            time.sleep(5 + 5 * t)
    return False

rows = []
os.makedirs(f"{C}/full", exist_ok=True)
for key, (i, purpose) in COM.items():
    v = cm[ck[i]]; src = f"{C}/commons/{ck[i]}.jpg"
    m = re.match(r"https://upload.wikimedia.org/wikipedia/commons/(\w)/(\w\w)/(.+)$", v["file_url"])
    if m and (v["w"] or 0) > 1920 and not v["file_url"].lower().endswith((".tif", ".tiff")):   # standard 1920 thumb step
        dest = f"{C}/full/{key}.jpg"
        if os.path.exists(dest):
            try: Image.open(dest).verify()
            except Exception: os.remove(dest)
        if os.path.exists(dest) or fetch(f"https://upload.wikimedia.org/wikipedia/commons/thumb/{m[1]}/{m[2]}/{m[3]}/1920px-{m[3]}", dest): src = dest
        time.sleep(2)
    w, h = save_photo(key, Image.open(src), False)
    rows.append({"name": key, "kind": "photo", "file": f"{key}.jpg", "source": v["page"], "file_url": v["file_url"], "basis": v["licence"],
                 "credit": v["artist"] or "unknown", "purpose": purpose, "retrieved": NOW, "_wh": f"{w}x{h}"})
    print(key, w, h, v["licence"], v["artist"][:30])
for key, (ok, purpose) in OVP.items():
    v = ov[ok]; dest = f"{C}/full/{key}.jpg"
    src = dest if (os.path.exists(dest) or fetch(v["file_url"], dest)) else f"{C}/openverse/{ok}.jpg"
    w, h = save_photo(key, Image.open(src), False)
    lic = {"by": "CC BY", "cc0": "CC0", "pdm": "Public Domain Mark"}[v["licence"].split()[0]] + " " + " ".join(v["licence"].split()[1:])
    rows.append({"name": key, "kind": "photo", "file": f"{key}.jpg", "source": v["page"], "file_url": v["file_url"], "basis": lic.strip(),
                 "credit": v["creator"] or "unknown", "purpose": purpose, "retrieved": NOW, "_wh": f"{w}x{h}"})
    print(key, w, h, lic, v["creator"])
for key, (f, owner, page, furl, purpose) in CO.items():
    w, h = save_photo(key, Image.open(f), True)
    rows.append({"name": key, "kind": "photo", "file": f"{key}.jpg", "source": page, "file_url": furl, "basis": FD,
                 "credit": owner, "purpose": purpose, "retrieved": NOW, "_wh": f"{w}x{h}"})
    print(key, w, h, owner)
for key, (f, basis, credit, page, furl) in LG.items():
    im = Image.open(f).convert("RGBA"); bb = im.getbbox()
    if bb: im = im.crop(bb)
    f2 = 1200 / max(im.size)
    if abs(f2 - 1) > 0.02: im = im.resize((round(im.size[0] * f2), round(im.size[1] * f2)), Image.LANCZOS)
    im.save(f"{M}/{key}.png")
    rows.append({"name": key, "kind": "logo", "file": f"{key}.png", "source": page, "file_url": furl, "basis": basis, "credit": credit,
                 "purpose": "logo shown when the company is named", "retrieved": NOW, "_wh": f"{im.size[0]}x{im.size[1]}"})
    print(key, im.size, basis)

# contact sheet
F = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 18)
cols, tw, th = 5, 400, 300; n = len(rows); sheet = Image.new("RGB", (cols * tw, ((n + cols - 1) // cols) * th), "white"); d = ImageDraw.Draw(sheet)
for i, r in enumerate(rows):
    im = Image.open(f"{M}/{r['file']}")
    im = flatten(im) if r["kind"] == "logo" else im.convert("RGB")
    im.thumbnail((tw - 8, th - 56)); x, y = (i % cols) * tw, (i // cols) * th
    sheet.paste(im, (x + 4 + (tw - 8 - im.size[0]) // 2, y + 4))
    b = r["basis"]; b = "fair dealing (company)" if b.startswith("fair dealing") else b
    d.text((x + 6, y + th - 50), f"{r['name']}  {r['_wh']}", font=F, fill="black")
    d.text((x + 6, y + th - 28), f"{b} | {r['credit'][:22]}", font=F, fill=(90, 90, 90))
sheet.save(f"{M}/sheet.jpg", quality=85)
for r in rows: r.pop("_wh")
json.dump(rows, open(f"{M}/rights.json", "w"), indent=1, ensure_ascii=False)
print(len(rows), "items; sheet + rights.json written")
