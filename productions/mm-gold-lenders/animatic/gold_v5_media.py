#!/usr/bin/python3
"""Animatic v5 media: new premium/context photos into public/voxplus/goldlenders/m5/; v4 items stay in m4/.
Writes src/voxplus/GoldMedia5.ts (name -> size + folder/file) and media_v2/rights5.json (new rows for MEDIA.md). Run from MMVideo root."""
import json, os, subprocess
from PIL import Image, ImageFilter
O = "out/productions/mm-gold-lenders"; V2 = f"{O}/media_v2"; PUB = "public/voxplus/goldlenders/m5"; P5 = f"{V2}/prem5"; C5 = f"{V2}/company5"
os.makedirs(PUB, exist_ok=True)
FD = "fair dealing, s.52(1)(a) Copyright Act (review/reporting); company's own published image, shown as a print under discussion"
CW = "https://commons.wikimedia.org/w/index.php?curid="
N = {  # name: (source, licence/basis, credit, url, purpose)
 "heart": (f"{P5}/9c75f874.jpg", "CC BY 3.0", "Terabass", CW + "11847904", "Amma's gold chain (warm-lit gold necklace)"),
 "chains4": (f"{P5}/ba170d72.jpg", "CC BY 4.0", "W.carter", CW + "161754362", "gold chains: the collateral"),
 "chain_box": (f"{P5}/e6c14a33.jpg", "CC BY 4.0", "W.carter", CW + "161754372", "a gold chain, worth less on paper"),
 "hands_bangles": (f"{P5}/9ce1dc72.jpg", "CC BY 3.0", "Biswarup Ganguly", CW + "31998669", "gold bangles on a woman's hands"),
 "bride_hands": (f"{P5}/e07a3624.jpg", "CC0", "rawpixel", "https://www.rawpixel.com/image/6029712", "gold jewellery on a woman"),
 "bride_namaste": (f"{P5}/d288a183.jpg", "CC0", "rawpixel", "https://www.rawpixel.com/image/5919721", "gold jewellery on a woman"),
 "bride_nose": (f"{P5}/e49cd612.jpg", "CC BY 2.0", "Prakhar Amba", CW + "11135460", "jewellery worn: count the grams"),
 "woman_saree": (f"{P5}/c86f6df9.jpg", "CC BY 2.0", "Naveen Kadam", CW + "146332986", "a borrower's family jewellery"),
 "rbi_hq": (f"{P5}/2d64dc94.jpg", "CC BY 4.0", "DesiBoy101", CW + "167999324", "the Reserve Bank, Mumbai HQ"),
 "jshop_stall": (f"{P5}/879a3bba.jpg", "CC0", "Vis M", CW + "131469977", "a jewellery stall"),
 "bangle_display": (f"{P5}/8e035983.jpg", "CC0", "Manjil Aryal", "https://wordpress.org/photos/photo/26769bd760/", "gold on display"),
 "diwali_sale": (f"{P5}/2a4e71d6.jpg", "CC BY 2.0", "Caitlin Regan", CW + "29559067", "customers walk back in"),
 "wedding": (f"{P5}/fbce52ed.jpg", "CC0", "shraddhaphotostories", CW + "36220223", "trust: families and their jewellery"),
 "village": (f"{P5}/e42d0abe.jpg", "CC BY 2.0", "McKay Savage", CW + "23467488", "branches close to home"),
 "pohar": (f"{V2}/fix7/dl/PoharwithLakshmiPend.jpg", "CC0", "Sri Veerabadra Jewellers", "https://commons.wikimedia.org/wiki/File:Pohar_with_Lakshmi_Pendol.jpg", "Amma's gold chain (an Indian gold chain)"),
 "jstore": (f"{V2}/fix7/dl/Jewelerystore5105277.jpg", "CC BY 2.0", "krebsmaus07", "https://commons.wikimedia.org/wiki/File:Jewelery_store_(5105277564).jpg", "a gold jewellery store counter"),
 "kalyan_store": (f"{V2}/fix7/dl/KalyanJewellersinThr.jpg", "Public domain", "Jpullokaran", "https://commons.wikimedia.org/wiki/File:Kalyan_Jewellers_in_Thrissur_city.jpg", "Kalyan Jewellers store, Thrissur (on the Kalyan line only)"),
 "sbi_hq": (f"{V2}/fix7/dl/SBIHQinMumbaijpg.jpg", "CC0", "Digamber", "https://commons.wikimedia.org/wiki/File:SBI_HQ_in_Mumbai.jpg", "SBI headquarters, Mumbai (SBI lines)"),
 "sbi_branch": (f"{V2}/fix7/dl/StateBankofIndiaKoth.jpg", "CC BY 4.0", "Saiphani02", "https://commons.wikimedia.org/wiki/File:State_Bank_of_India,_Kothavalasa_branch.jpg", "a bank branch (banks lend against gold too)"),
 "gold_scale": (f"{C5}/mp_pergram.webp", FD, "Manappuram Finance Ltd", "https://www.manappuram.com/", "the gold-loan counter: gold weighed and valued"),
 "gold_test": (f"{C5}/mp_purity.webp", FD, "Manappuram Finance Ltd", "https://www.manappuram.com/", "the lender tests the gold"),
 "mana_bangles": (f"{C5}/mp_blog.webp", FD, "Manappuram Finance Ltd", "https://www.manappuram.com/", "gold jewellery, lender's own image"),
 "mu_heritage": (f"{V2}/company6/About-Us_0.jpg", FD, "Muthoot Finance Ltd", "https://www.muthootfinance.com/about-us", "Muthoot's own heritage branch photo (no celebrity)"),
 "mu_branch2": (f"{V2}/company6/Branch-Locator2028129.jpg", FD, "Muthoot Finance Ltd", "https://www.muthootfinance.com/branch-locator", "a Muthoot branch building (own image)"),
 "mu_weigh": (f"{V2}/company6/gold-loan-eligibility-by-gold-purity20-20Copy.png", FD, "Muthoot Finance Ltd", "https://www.muthootfinance.com/gold-loan", "gold weighed at a Muthoot counter (own image)"),
 "mu_crowd": (f"{C5}/mu_crowd.webp", FD, "Muthoot Finance Ltd", "https://www.muthootfinance.com/", "Muthoot's customers (own image)"),
 "mu_branch": (f"{C5}/mu_branch.jpg", FD, "Muthoot Finance Ltd", "https://www.muthootfinance.com/branch-locator", "a Muthoot branch (own image)"),
 "ti_bridal": (f"{C5}/ti_bridal.jpeg", FD, "Titan Company Ltd (Tanishq)", "https://www.titancompany.in/", "Tanishq bridal campaign image"),
 "ti_durga": (f"{C5}/ti_durga.jpeg", FD, "Titan Company Ltd (Tanishq)", "https://www.titancompany.in/", "Tanishq festive campaign image"),
 "ti_imprint": (f"{C5}/ti_imprint.jpeg", FD, "Titan Company Ltd", "https://www.titancompany.in/", "Titan jewellery campaign image"),
 "kj_neck": (f"{C5}/kj_neck.jpg", FD, "Kalyan Jewellers (Candere)", "https://www.kalyanjewellers.net/", "Kalyan's own product image"),
 "kj_mangal": (f"{C5}/kj_mangal.jpg", FD, "Kalyan Jewellers (Candere)", "https://www.kalyanjewellers.net/", "Kalyan's own product image"),
}
CROP = {"mu_branch": (1000, 0, 1500, 475), "mu_crowd": (0, 0, 401, 291), "mu_branch2": (330, 0, 752, 460)}
sizes = {k: {**v, "f": "m4/" + v["f"]} for k, v in json.loads(open("src/voxplus/GoldMedia4.ts").read().split("= ", 1)[1].rstrip().rstrip(";")).items()}
rows = []
for n, (src, lic, credit, url, purpose) in N.items():
    if src.endswith(".webp"):
        subprocess.run(["/opt/homebrew/bin/ffmpeg", "-y", "-v", "error", "-i", src, "/tmp/_v5.png"], check=True); src = "/tmp/_v5.png"
    im = Image.open(src)
    if im.mode in ("RGBA", "LA", "P"):   # cut-out with transparency: lay it on cream card stock, not black
        im = im.convert("RGBA"); bg = Image.new("RGB", im.size, (244, 239, 228)); bg.paste(im, mask=im.split()[3]); im = bg
    im = im.convert("RGB")
    if n in CROP: im = im.crop(CROP[n])
    if lic == FD and max(im.size) < 1500:   # company's own small web image: clean Lanczos upscale + light sharpening
        f = 1500 / max(im.size); im = im.resize((round(im.size[0] * f), round(im.size[1] * f)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.6, percent=70, threshold=2))
    im.thumbnail((2200, 2200)); im.save(f"{PUB}/{n}.jpg", quality=88)
    sizes[n] = {"w": im.size[0], "h": im.size[1], "f": f"m5/{n}.jpg"}
    rows.append({"name": n, "kind": "photo", "file": f"m5/{n}.jpg", "source": url, "basis": lic, "credit": credit, "purpose": purpose})
subprocess.run(["/opt/homebrew/bin/ffmpeg", "-y", "-v", "error", "-i", "public/voxplus/goldlenders/m4/pour.mp4", "-vf", "eq=gamma=1.55:brightness=0.05:contrast=1.05:saturation=1.12", "-c:v", "libx264", "-crf", "16", "-an", f"{PUB}/pour.mp4"], check=True)
sizes["pour"] = {**sizes["pour"], "f": "m5/pour.mp4"}   # graded: the v4 clip was too dark
rows.append({"name": "pour", "kind": "video", "file": "m5/pour.mp4", "source": "https://commons.wikimedia.org/wiki/File:Lost_wax_cast_rose_gold.webm", "basis": "CC BY 2.0", "credit": "François Nguyen", "purpose": "jewellers make jewellery (lifted grade for the final)"})
sizes["amma_walk"] = sizes["amma2"]; sizes["amma_door"] = sizes["amma3"]
im = Image.open("public/voxplus/goldlenders/m4/amma.jpg").crop((230, 30, 730, 530)); im.save(f"{PUB}/amma_c.jpg", quality=90)
sizes["amma_c"] = {"w": 500, "h": 500, "f": "m5/amma_c.jpg"}
open("src/voxplus/GoldMedia5.ts", "w").write("// generated by productions/mm-gold-lenders/animatic/gold_v5_media.py; rights log: productions/mm-gold-lenders/MEDIA.md\n"
    f"export const GM5: Record<string, {{w: number; h: number; f: string}}> = {json.dumps(sizes)};\n")
json.dump(rows, open(f"{V2}/rights5.json", "w"), indent=1, ensure_ascii=False)
print(len(rows), "new items;", len(sizes), "total")
