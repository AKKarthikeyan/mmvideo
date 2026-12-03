#!/usr/bin/python3
"""Animatic v4 media: copy picked photos, logos and textures into public/voxplus/goldlenders/m4/, write
src/voxplus/GoldMedia4.ts (pixel sizes) and out/.../media_v2/rights.json (rights log rows for MEDIA.md). Run from MMVideo root."""
import json, os, shutil, subprocess
from PIL import Image
O = "out/productions/mm-gold-lenders"; V2 = f"{O}/media_v2"; PUB = "public/voxplus/goldlenders/m4"; FT = "hyperframes/media_src/footage"
TEX = "hyperframes/videos/il-gold-v3/assets/textures"
os.makedirs(PUB, exist_ok=True)
FD = "fair dealing, s.52(1)(a) Copyright Act (criticism/review/reporting); company's own image, shown as a print under discussion"
# name: (source file, kind, licence/basis, credit, source url, purpose)
M = {
 "amma": (f"{V2}/amma/paatiamma.jpg", "photo", "CC BY 2.0", "Ajith_chatie (Flickr)", "https://www.flickr.com/photos/36008503@N03/3874688849", "Amma: a real Indian woman in a saree"),
 "amma2": (f"{V2}/amma/wearing_sari.jpg", "photo", "CC BY 2.0", "Scott 97006 (Flickr)", "https://www.flickr.com/photos/29487672@N07/14644092432", "Amma, seen from the side (borrower beats)"),
 "amma3": (f"{V2}/amma/temple_woman.jpg", "photo", "CC BY 2.0", "Saad.Akhtar (Flickr)", "https://www.flickr.com/photos/17155762@N00/19654727", "Amma at home: the letter arrives"),
 "chain": (f"{V2}/cand/Necklace_chain_MET_SF2213969_jpg.jpg", "photo", "CC0", "The Metropolitan Museum of Art", "https://commons.wikimedia.org/wiki/File:Necklace,_chain_MET_SF2213969.jpg", "Amma's gold chain"),
 "bars": (f"{O}/media/bars.jpg", "photo", "CC0", "Stevebidmead", "https://commons.wikimedia.org/wiki/File:Gold_bullion_bars.jpg", "the gold price"),
 "notes": (f"{FT}/notes/Indian_100_and_2000_rupee_notes_32190943222_.jpg", "photo", "CC BY 2.0", "Monito - Money Transfer Comparison", "https://commons.wikimedia.org/wiki/File:Indian_100_and_2000_rupee_notes_%2832190943222%29.jpg", "the loan (money lent)"),
 "rbi_bldg": (f"{FT}/rbi/Mumbai_reserve_bank_of_india_02.jpg", "photo", "CC BY 3.0", "Sailko", "https://commons.wikimedia.org/wiki/File:Mumbai%2C_reserve_bank_of_india_02.jpg", "the Reserve Bank (Mint Road building, Mumbai)"),
 "rbi_plaque": (f"{V2}/cand/Plaque_Reserve_Bank_of_India_8_Council_House_Street_Kolkata_.jpg", "photo", "CC BY 3.0", "Biswarup Ganguly", "https://commons.wikimedia.org/wiki/File:Plaque_-_Reserve_Bank_of_India_-_8_Council_House_Street_-_Kolkata_2014-09-29_7500.JPG", "the Reserve Bank's rules"),
 "street": (f"{O}/media/street_delhi.jpg", "photo", "CC BY 4.0", "Pinakpani", "https://commons.wikimedia.org/wiki/File:Street_Jewellery_shops_in_New_Delhi_Janpath_market_in_India_04.jpg", "gold counters across India / customers"),
 "shop": (f"{O}/media/shop_jaipur.jpg", "photo", "CC BY 2.0", "Ninara", "https://commons.wikimedia.org/wiki/File:Jewellery_shop_in_Jaipur1.jpg", "jewellers"),
 "lakshmi": (f"{O}/media/lakshmi.jpg", "photo", "CC0", "Daderot", "https://commons.wikimedia.org/wiki/File:Lakshmi_necklace,_India,_20th_century,_gold_-_Fernbank_Museum_of_Natural_History_-_DSC00085.JPG", "pledged jewellery / more gold"),
 "kalitiru": (f"{O}/media/kalitiru.jpg", "photo", "CC0", "Hiart", "https://commons.wikimedia.org/wiki/File:Kali_tiru_(marriage_necklace),_Tamil_Nadu,_India,_19th-early_20th_century,_gold_and_turmeric_covered_cord,_Honolulu_Academy_of_Arts.JPG", "India's gold buying"),
 "bangles": (f"{FT}/bangle/916_Bangles.jpg", "photo", "CC0", "Sri Veerabadra Jewellers", "https://commons.wikimedia.org/wiki/File:916_Bangles.jpg", "gold sold at auction / counted in grams"),
 "bank_hall": (f"{O}/media/sbh1955.jpg", "photo", "Public domain", "Riaz Ahmed", "https://commons.wikimedia.org/wiki/File:SBH_1955_Interiors.jpg", "banks lend against gold too"),
 "mana_ad": (f"{V2}/company/mana_goldloan_a.webp", "photo", FD, "Manappuram Finance Ltd", "https://www.manappuram.com/gold-loan", "gold lending booming: a lender's own gold-loan advert"),
 "iifl_ad": (f"{V2}/company/iifl_how-to-avail.webp", "photo", FD, "IIFL Finance Ltd", "https://www.iifl.com/gold-loan", "IIFL's own gold-loan page image"),
 "pour": (f"{O}/media/pour.mp4", "video", "CC BY 2.0", "François Nguyen", "https://commons.wikimedia.org/wiki/File:Lost_wax_cast_rose_gold.webm", "jewellers make jewellery"),
 "lg_muthoot": (f"{V2}/logos/muthoot.png", "logo", "logo, nominative/fair use (en.wikipedia non-free file)", "Muthoot Finance Ltd", "https://en.wikipedia.org/wiki/File:Muthoot_Finance_Logo.svg", "named company"),
 "lg_manappuram": (f"{V2}/logos/manappuram_site.png", "logo", "logo from the company's own site, nominative/fair use", "Manappuram Finance Ltd", "https://www.manappuram.com/", "named company"),
 "lg_iifl": (f"{V2}/logos/iifl_site.svg", "logo", "logo from the company's own site, nominative/fair use", "IIFL Finance Ltd", "https://www.iifl.com/", "named company"),
 "lg_sbi": (f"{V2}/logos/sbi.png", "logo", "Public domain (simple logo)", "State Bank of India", "https://commons.wikimedia.org/wiki/File:SBI-logo.svg", "named company"),
 "lg_titan": (f"{V2}/logos/titan_site.png", "logo", "logo from the company's own site, nominative/fair use", "Titan Company Ltd", "https://www.titancompany.in/", "named company"),
 "lg_kalyan": (f"{V2}/logos/kalyan.png", "logo", "Public domain (simple logo)", "Kalyan Jewellers", "https://commons.wikimedia.org/wiki/File:Kalyan_Jewellers_logo.svg", "named company"),
 "lg_wgc": (f"{V2}/logos/wgc.png", "logo", "Public domain (simple logo)", "World Gold Council", "https://commons.wikimedia.org/wiki/File:World_Gold_Council_logo.svg", "named source"),
 "lg_rbi": (f"{V2}/logos/rbi_seal.png", "logo", "Public domain (Government of India emblem)", "Reserve Bank of India", "https://commons.wikimedia.org/wiki/File:Seal_of_the_Reserve_Bank_of_India.svg", "the regulator, when named"),
}
sizes, rows = {}, []
for n, (src, kind, lic, credit, url, purpose) in M.items():
    ext = os.path.splitext(src)[1].lower()
    if kind == "video":
        shutil.copy(src, f"{PUB}/{n}.mp4"); out = f"{n}.mp4"
        w, h = map(int, subprocess.check_output(["/opt/homebrew/bin/ffprobe", "-v", "0", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", src]).decode().split(","))
    elif ext == ".svg":
        shutil.copy(src, f"{PUB}/{n}.svg"); out = f"{n}.svg"
        txt = open(src).read(); import re
        vb = re.search(r'viewBox="([\d.\s-]+)"', txt); w, h = (float(vb.group(1).split()[2]), float(vb.group(1).split()[3])) if vb else (300, 100)
    else:
        if ext == ".webp":
            subprocess.run(["/opt/homebrew/bin/ffmpeg", "-y", "-v", "error", "-i", src, "/tmp/_v4.png"], check=True); src = "/tmp/_v4.png"
        im = Image.open(src); im = im.convert("RGBA" if kind == "logo" else "RGB"); im.thumbnail((1600, 1600))
        out = f"{n}.png" if kind == "logo" else f"{n}.jpg"
        im.save(f"{PUB}/{out}", **({} if kind == "logo" else {"quality": 88})); w, h = im.size
    sizes[n] = {"w": round(w), "h": round(h), "f": out}
    rows.append({"name": n, "kind": kind, "file": out, "source": url, "basis": lic, "credit": credit, "purpose": purpose})
for t in ["gold_dark.jpg", "gold_fade.jpg", "gold_light.jpg", "newsprint.jpg", "stained.jpg", "newspaper_folded.jpg", "kraft_scrap.png"]:
    shutil.copy(f"{TEX}/{t}", f"{PUB}/tex_{t}")
open("src/voxplus/GoldMedia4.ts", "w").write("// generated by productions/mm-gold-lenders/animatic/gold_v4_media.py; rights log: productions/mm-gold-lenders/MEDIA.md\n"
    f"export const GM4: Record<string, {{w: number; h: number; f: string}}> = {json.dumps(sizes)};\n")
json.dump(rows, open(f"{V2}/rights.json", "w"), indent=1, ensure_ascii=False)
print(len(rows), "items")
