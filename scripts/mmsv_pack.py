"""M&M Buffett Shorts in the Vox-documentary look, 3 Dec 2026 (AK approved the B4 style test with changes).
Scripts: /Volumes/DarwinSSD/Moat and Margin/Docs/Shorts pack 2026-12-03/BUFFETT_SHORTS_v2.md (checked by shorts-script/script_check.py).
Voices each beat (male, speed 1) into public/hand/mmsv/<id>/sNN.mp3 and writes public/hand/mmsv/pack.json (read by src/voxplus/MMSV.tsx).
Usage (login shell): /usr/bin/python3 scripts/mmsv_pack.py [ids...]   (no ids = all; unchanged beats reuse their audio)
Scene types (v.t): photo, doc, num, bars, card, word, circle, and (v2, 3 Dec) screen {img, url, box}, map {pins:[{lon,lat,label}], bbox}; num also takes roll=["FY24","FY25",...]. Beats with the same v.s share one continuous scene."""
import json, sys, pathlib, subprocess
sys.path.insert(0, "/Volumes/DarwinSSD/MMVideo/scripts")
from voices import MALE

ROOT = pathlib.Path("/Volumes/DarwinSSD/MMVideo/public/hand/mmsv")
PUB = pathlib.Path("/Volumes/DarwinSSD/MMVideo/public/voxplus")

def ph(name, label=None):
    p = PUB / name
    if not p.exists():
        print("WARN missing photo, using a stand-in:", name); name = "media/loom_draper_1987.jpg"; p = PUB / name
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(p)], capture_output=True, text=True).stdout
    w = int(out.split("pixelWidth:")[1].split()[0]); h = int(out.split("pixelHeight:")[1].split()[0])
    d = {"src": name, "ar": round(w / h, 4)}
    if label: d["label"] = label
    return d

def b(say, cap, ch=None, **v):
    return {"say": say, "cap": cap, "hl": ch, "v": v}

M = "media/mmsv/"
L07, L14, L17, L89, L87, L96, L25 = ("SOURCE: BERKSHIRE HATHAWAY 2007 LETTER", "SOURCE: BERKSHIRE HATHAWAY 2014 LETTER",
    "SOURCE: BERKSHIRE 2017 LETTER · HISTORY, NOT ADVICE", "SOURCE: BERKSHIRE HATHAWAY 1989 LETTER", "SOURCE: BERKSHIRE HATHAWAY 1987 LETTER",
    "SOURCE: BERKSHIRE HATHAWAY 1996 LETTER", "SOURCE: BERKSHIRE 2025 LETTER · OUR ARITHMETIC")
NOV = "SOURCE: BERKSHIRE HATHAWAY NEWS RELEASE · 16 NOV 2026"

def build():
    shoeX, shoeW, cert = ph(M + "shoe_factory_lynn_exterior.jpg", "A SHOE FACTORY"), ph(M + "shoe_factory_lynn_women.jpg", "SHOEMAKERS"), ph(M + "stock_certificate_spondulix.jpg", "PAID IN STOCK")
    loom, looms2, mill = ph("media/loom_draper_1987.jpg", "1965 · A TEXTILE MILL"), ph("media/looms_radcliffe_1912.jpg"), ph(M + "new_bedford_mule_room.jpg", "NEW BEDFORD MILL")
    shop, shop2 = ph(M + "general_store_whitley.jpg", "YOUR SHOP"), ph(M + "general_store_baloney.jpg")
    wall, floor, ticker = ph(M + "wall_street_broad.jpg", "WALL STREET"), ph(M + PHOTO["floor"], "THE MARKET"), ph(M + PHOTO["ticker"])
    lock, omaha, omaha2 = ph(M + "ancon_gatun_locks.jpg", "TOO BIG TO FIT"), ph(M + "omaha_cars_parked.jpg", "OMAHA"), ph(M + "omaha_cars_parked.jpg")
    feast, klass = ph(M + PHOTO["thanksgiving"], "THANKSGIVING"), ph(M + PHOTO["classroom"], "COLUMBIA · WHERE GRAHAM TAUGHT")
    rail, bank = ph(M + PHOTO["rail"]), ph(M + PHOTO["bank"])
    grocer = ph(M + "grocery_meat_counter.jpg")
    return [
 {"id": "b2-dexter", "series": "BUFFETT'S LESSONS", "src": L07, "beats": [
  b("Buffett once paid four hundred million dollars for a shoe company. It cost him three and a half billion. How?",
    "Paid $400 million. It cost him $3.5 billion. How?", "$3.5 billion", t="photo", s="a", ph=shoeW, word="$3.5 BILLION?", mark="BILLION", wsize=120),
  b("In 1993 he bought Dexter Shoe.", "1993: he bought Dexter Shoe", "Dexter Shoe", t="photo", s="a", extra=[shoeX]),
  b("He thought it had a lasting edge.", "He thought it had a lasting edge", "lasting edge", t="doc", s="d", doc="mmsv_b2_dexter", collage=[shoeW, cert, shoeX], pageY=860),
  b("In his words, it \"vanished within a few years.\"", "", None, t="doc", s="d", hl="advantage vanished within a few years", quote="vanished within|a few years."),
  b("But he hadn't paid in cash. He paid in Berkshire shares.", "Not cash. Berkshire shares.", "Berkshire shares.", t="card", ph=cert, title="PAID IN|BERKSHIRE SHARES", sub="NOT CASH", color="red", tsize=52),
  b("Those shares kept growing, for someone else.", "Those shares kept growing, for someone else", "for someone else", t="word", lines=["THE SHARES", "KEPT GROWING."], mark="GROWING", collage=[cert, wall], size=120),
  b("So that shoe company cost him three and a half billion.", "", None, t="doc", s="d2", doc="mmsv_b2_dexter", collage=[shoeX, cert], pageY=860,
    hl="rather $3.5 billion", quote="not $400 million,|but rather $3.5 billion.", circle=True),
 ]},
 {"id": "b3-mrmarket", "series": "BUFFETT'S LESSONS", "src": L87, "beats": [
  b("Every day, a man shouts a price for your shop. Do you listen?", "A man shouts a price for your shop. Do you listen?", "Do you listen?", t="photo", s="a", ph=shop, word="DO YOU LISTEN?", mark="LISTEN", wsize=110),
  b("Ben Graham, Buffett's teacher, called him Mr. Market.", "", None, t="doc", s="d", doc="mmsv_b3_market", collage=[floor, shop2, wall], pageW=900, pageY=880,
    hl="accommodating fellow named Mr. Market", quote="accommodating fellow|named Mr. Market"),
  b("Each day he offers to buy you out, or sell to you.", "Each day: buy you out, or sell to you", "buy you out, or sell to you", t="doc", s="d"),
  b("Some days he's thrilled: a silly high price.", "", None, t="doc", s="d", hl="he names a very high buy-sell price", quote="he names a very high|buy-sell price"),
  b("Other days he's scared: a silly low one.", "", None, t="doc", s="d", hl="will name a very low price", quote="will name|a very low price"),
  b("You don't have to deal. He'll be back tomorrow.", "", None, t="doc", s="d", hl="He doesn't mind being ignored", quote="He doesn't mind|being ignored.", circle=True),
  b("His price shows his mood. Your shop is what you own.", "His price shows his mood. Your shop is what you own.", "what you own.", t="word", lines=["PRICE: HIS MOOD.", "SHOP: YOURS."], mark="YOURS", collage=[floor, shop], size=112),
  b("So when he shouts today, watch the shop, not the man.", "Watch the shop, not the man.", "the shop,", t="photo", ph=shop, word="WATCH THE SHOP.", mark="SHOP", wsize=110),
 ]},
 {"id": "b4-mill", "series": "BUFFETT'S LESSONS", "src": L89, "beats": [
  b("Buffett's empire began with a business he called terrible. So why buy it?", "His empire began with a business he called terrible. Why buy it?", "terrible.", t="photo", s="a", ph=loom, word="“TERRIBLE.”", mark="TERRIBLE", wsize=150),
  b("In 1965, he took control of Berkshire Hathaway, a textile mill.", "1965: Berkshire Hathaway, a textile mill", "a textile mill", t="photo", s="a", extra=[mill]),
  b("It looked cheap. He later called it his first mistake.", "", None, t="doc", s="d", doc="bh1989_cigar", collage=[looms2, mill, loom], pageY=880,
    hl="My first mistake, of course, was in buying control of Berkshire", quote="My first mistake…|was in buying control|of Berkshire."),
  b("He called buys like that cigar butts: one last puff.", "", None, t="doc", s="d", hl="\"cigar butt\" approach to investing", quote="the cigar butt|approach to investing", circle=True),
  b("But in 1967, Berkshire paid eight point six million dollars for a small insurer.", "But in 1967, Berkshire bought a small insurer.", "small insurer.", t="num",
    to=8.6, dec=1, pre="$", suf="M", kicker="1967 · BERKSHIRE BUYS AN INSURER", sub="NATIONAL INDEMNITY", src=L14),
  b("That insurer became Berkshire's engine. The mill closed in 1985.", "That insurer became the engine. The mill closed.", "the engine.", t="card", ph=loom, dark=True,
    label="THE MILL CLOSED · 1985", title="National|Indemnity", sub="1967 · INSURANCE", src=L14),
  b("So the terrible business wasn't the prize. It paid for the prize.", "The mill wasn't the prize. It paid for the prize.", "paid for the prize.", t="word",
    lines=["IT PAID", "FOR THE PRIZE."], mark="PRIZE", collage=[loom], size=140, src=L14),
 ]},
 {"id": "b5-slowed", "series": "BUFFETT'S LESSONS", "src": L25, "beats": [
  b("For twenty years, Buffett barely beat the market. What slowed him down?", "For 20 years, he barely beat the market. Why?", "barely", t="photo", ph=omaha, word="WHAT SLOWED HIM?", mark="SLOWED", wsize=110),
  b("From 2006 to 2025, Berkshire's share price grew about eleven point three percent a year.", "Berkshire, 2006–2025: ~11.3% a year", "~11.3% a year", t="bars", s="b",
    kicker="2006–2025 · AVERAGE GAIN A YEAR", max=12.5, bars=[{"label": "Berkshire share price", "value": 11.3, "text": "11.3%", "key": True},
                                                          {"label": "US market, with dividends", "value": 11.0, "text": "11.0%"}]),
  b("The US market, with dividends, grew about eleven percent.", "The US market: ~11% a year", "~11% a year", t="bars", s="b"),
  b("Twenty years, almost level.", "Twenty years. Almost level.", "Almost level.", t="bars", s="b", ruler=True),
  b("Our view: size. When you have that much money, few moats are big enough to buy.", "Our view: size. Few moats are big enough.", "size.", t="photo", s="c", ph=lock, word="OUR VIEW: SIZE.", mark="SIZE", wsize=120, src="OUR VIEW"),
  b("His ideas still work. His speed can't be copied.", "His ideas still work. His speed can't be copied.", "ideas still work.", t="word", lines=["IDEAS: STILL WORK.", "SPEED: CAN'T COPY."], mark="WORK", collage=[omaha2, lock], size=100, src="OUR VIEW"),
  b("So the thing that slowed Buffett down was his own success.", "What slowed him down: his own success.", "his own success.", t="word", lines=["HIS OWN", "SUCCESS."], mark="SUCCESS", collage=[omaha], size=150, src="OUR VIEW"),
 ]},
 {"id": "b6-bet", "series": "BUFFETT'S LESSONS", "src": L17, "beats": [
  b("Buffett bet Wall Street's experts they couldn't beat one boring fund. Who won?", "Wall Street's experts vs one boring fund. Who won?", "Who won?", t="photo", s="a", ph=wall, word="WHO WON?", mark="WON", wsize=150),
  b("In 2007, a firm called Protégé picked five funds that invest in hedge funds.", "2007: Protégé picked five funds of hedge funds", "five funds", t="photo", s="a", extra=[ph(M + PHOTO["floor"], "THE EXPERTS")]),
  b("Buffett picked one plain, low-cost fund that just tracks the S&P 500.", "Buffett: one plain, low-cost index fund", "one plain, low-cost", t="card", title="ONE PLAIN|INDEX FUND", sub="LOW COST · TRACKS THE S&P 500", color="ink", tsize=58, collage=[floor, ticker]),
  b("Ten years later, his plain fund was up about a hundred and twenty-six percent.", "10 years later: index fund up ~126%", "~126%", t="bars", s="b",
    kicker="2008–2017 · TOTAL GAIN", max=135, bars=[{"label": "Buffett's index fund", "value": 125.8, "text": "126%", "key": True}, {"label": "Experts' best pick", "value": 87.7, "text": "88%"}]),
  b("The experts' best pick: about eighty-eight percent.", "Experts' best pick: ~88%", "~88%", t="bars", s="b"),
  b("Buffett's reason: fees. \"Performance comes, performance goes. Fees never falter.\"", "", None, t="doc", s="d", doc="mmsv_b6_fees", collage=[ticker, wall, floor], pageY=900,
    hl="Performance comes, performance goes. Fees never falter.", quote="Performance comes,|performance goes.|Fees never falter."),
  b("So the boring fund beat Wall Street's experts.", "The boring fund beat Wall Street's experts.", "beat Wall Street's experts.", t="doc", s="d2", doc="mmsv_b6_score", collage=[wall], pageY=900, hl="125.8%", circle=True),
 ]},
 {"id": "b7-circle", "series": "BUFFETT'S LESSONS", "src": L96, "beats": [
  b("Buffett said you don't need to understand every company. You need to know one thing. What?", "Not every company. Just one thing. What?", "one thing.", t="word", lines=["ONE THING?"], mark="THING", collage=[shop, rail, bank], size=150),
  b("He called it your circle of competence.", "", None, t="doc", doc="mmsv_b7_circle", collage=[shop2, bank], pageY=880, hl="within your circle of competence", quote="your circle|of competence"),
  b("Inside it: businesses you can really judge.", "Inside: businesses you can really judge", "really judge", t="circle", s="c", inside=[shop, bank, grocer], outside=[floor, lock, shoeX, rail, mill],
    insideBeat=0, outsideBeat=1, inLabel="YOU CAN JUDGE THESE", outLabel="EVERYTHING ELSE"),
  b("Outside it: everything else.", "Outside: everything else", "everything else", t="circle", s="c"),
  b("He wrote: \"The size of that circle is not very important.\"", "", None, t="circle", s="c", quote="The size of that circle|is not very important."),
  b("\"Knowing its boundaries, however, is vital.\"", "", None, t="circle", s="c", boundary=True, quote="Knowing its boundaries,|however, is vital."),
  b("So you don't need to know every company. You need to know where your circle ends.", "Know where your circle ends.", "your circle ends.", t="word", lines=["KNOW WHERE", "YOUR CIRCLE", "ENDS."], mark="ENDS", size=130),
 ]},
 {"id": "b8-kindness", "series": "BUFFETT'S LESSONS", "src": NOV, "beats": [
  b("In his final Thanksgiving message, Buffett named one thing that compounds better than any stock. What?", "One thing that compounds better than any stock. What?", "better than any stock.", t="photo", ph=feast, word="WHAT?", mark="WHAT", wsize=150),
  b("A year earlier, he'd called kindness costless, but priceless.", "", None, t="doc", s="d", doc="mmsv_b8_kind", collage=[feast, klass], pageY=880,
    hl="kindness is costless but also priceless", quote="kindness is costless|but also priceless"),
  b("Now he added: it compounds.", "", None, t="doc", s="d", hl="it compounds, and at a better rate than anything Charlie and I ever bought", quote="it compounds"),
  b("\"At a better rate than anything Charlie and I ever bought.\"", "", None, t="doc", s="d", quote="at a better rate than|anything Charlie and I|ever bought.", circle=False),
  b("He thanked teachers who were kind to him: Ben Graham, Joe Rosenfield, Tom Murphy.", "His teachers: Ben Graham, Joe Rosenfield, Tom Murphy", "Ben Graham, Joe Rosenfield, Tom Murphy", t="photo", ph=klass),
  b("His ask: thank a selfless person in your life. Better yet, be one.", "Thank a selfless person. Better yet, be one.", "be one.", t="word", lines=["THANK ONE.", "BETTER YET,", "BE ONE."], mark="ONE", collage=[feast], size=120),
  b("Because kindness compounds better than any stock he ever bought.", "Kindness compounds better than any stock.", "Kindness compounds", t="word", lines=["KINDNESS", "COMPOUNDS."], mark="COMPOUNDS", size=140),
 ]},
]

PHOTO = {"floor": "nyse_trading_floor.jpg", "ticker": "edison_stock_ticker.jpg", "thanksgiving": "thanksgiving_grace_1942.jpg",
         "classroom": "columbia_university_1907.jpg", "rail": "railroad_yard_union_station.jpg", "bank": "bank_interior_liberty.jpg"}   # from the photo manifest

def main():
    from build_vx import tts
    ids = [a for a in sys.argv[1:] if not a.startswith("--")]
    man = json.loads((ROOT / "pack.json").read_text()) if (ROOT / "pack.json").exists() else {}
    for P in build():
        if ids and P["id"] not in ids: continue
        out = ROOT / P["id"]; out.mkdir(parents=True, exist_ok=True)
        old = {x["key"]: x for x in man.get(P["id"], {}).get("beats", [])}
        beats = []
        for i, x in enumerate(P["beats"]):
            k = f"s{i+1:02d}"; p = out / f"{k}.mp3"
            if k in old and old[k]["say"] == x["say"] and p.exists(): sec = old[k]["sec"]
            else: sec = round(tts(x["say"], p, MALE), 2); print(P["id"], k, sec)
            beats.append({"key": k, **x, "sec": sec})
        man[P["id"]] = {**{k: v for k, v in P.items() if k != "beats"}, "beats": beats}
        print(P["id"], "voice total", round(sum(x["sec"] for x in beats), 1), "s")
    (ROOT / "pack.json").write_text(json.dumps(man, indent=1, ensure_ascii=False))

if __name__ == "__main__": main()
