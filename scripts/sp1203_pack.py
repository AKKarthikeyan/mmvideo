"""Moat & Margin Shorts pack, 3 Dec 2026: 5 Buffett + 7 moat Shorts. One source of truth for narration, captions and scenes.
Script + facts: /Volumes/DarwinSSD/Moat and Margin/Docs/Shorts pack 2026-12-03/SHORTS_PACK_v1.md (+ G6_check.md).
Voices each beat (male), writes public/hand/sp1203/<id>/*.mp3 and public/hand/sp1203/pack.json (read by src/voxplus/ShortsPack.tsx).
Usage (login shell, MINIMAX_API_KEY in env): /usr/bin/python3 scripts/sp1203_pack.py [ids...]   (no ids = all; cached beats are reused)
Scene types: kin (big words), num (count to a figure), bars, tag (price tag move), castle (rise/fade/drain), stamp, quote, glyph, split."""
import json, sys, pathlib
sys.path.insert(0, "/Volumes/DarwinSSD/MMVideo/scripts")
from voices import MALE

ROOT = pathlib.Path("/Volumes/DarwinSSD/MMVideo/public/hand/sp1203")
G, S, R, T = "gold", "slate", "red", "teal"

def b(say, cap, **sc): return {"say": say, "cap": cap, "sc": sc}

PACK = [
 {"id": "b1-sees", "series": "BUFFETT'S LESSONS", "src": "SOURCE: BERKSHIRE HATHAWAY 2007 SHAREHOLDER LETTER", "beats": [
  b("Buffett called this chocolate shop a dream business. It barely grew. Why?", "A DREAM business that barely grew. Why?", t="glyph", g="candy", n=1),
  b("In nineteen seventy-two, he bought See's Candies.", "1972: he bought See's Candies", t="glyph", g="shop"),
  b("Sales grew about two percent a year.", "Sales: ~2% a year", t="line", pts=[round(16 * (31 / 16) ** (i / 10), 2) for i in range(11)], label="POUNDS OF CHOCOLATE SOLD · 1972 → 2007", color=S),
  b("But it needed almost no new money to run.", "But it needed almost no new money", t="glyph", g="candy", n=0),
  b("So the profit flowed out. One point three five billion dollars by two thousand seven.", "Profit out: $1.35 billion by 2007", t="num", to=1.35, dec=2, pre="$", suf=" billion", label="PRE-TAX PROFIT · 1972–2007", color=G),
  b("Buffett used it to buy other businesses.", "It bought other businesses", t="glyph", g="pipe"),
  b("That's a moat: earn a lot on very little, where rivals can't follow.", "MOAT: earn a lot on very little", t="castle", mode="rise"),
  b("So a shop that barely grew was his dream business.", "Barely grew. Still his DREAM business.", t="kin", words="BARELY GREW.|STILL HIS|DREAM BUSINESS."),
 ]},
 {"id": "b2-dexter", "series": "BUFFETT'S LESSONS", "src": "SOURCE: BERKSHIRE HATHAWAY 2007 SHAREHOLDER LETTER", "beats": [
  b("Buffett paid four hundred and thirty-three million dollars for a shoe company. It really cost him three and a half billion.", "Paid $433 million. Real cost: $3.5 billion", t="glyph", g="shoe"),
  b("In nineteen ninety-three he bought Dexter Shoe, and paid in Berkshire shares.", "1993: Dexter Shoe, paid in Berkshire shares", t="glyph", g="shares"),
  b("He thought it had a lasting advantage.", "He thought it had a lasting advantage", t="castle", mode="rise"),
  b("In his own words, it vanished within a few years.", "“vanished within a few years”", t="castle", mode="fade", quote="“vanished within a few years”"),
  b("And the shares he gave away kept growing in value.", "The shares he gave away kept growing", t="line", pts=[1, 1.3, 1.8, 2.2, 3, 3.6, 4.4, 5.5, 6.4, 8], label="WHAT THOSE SHARES BECAME", color=G),
  b("So the real cost wasn't four hundred million. It was three and a half billion.", "Not $400 million. $3.5 billion.", t="bars", items=[{"label": "WHAT IT LOOKED LIKE", "v": 400, "show": "$400M", "c": S}, {"label": "REAL COST", "v": 3500, "show": "$3.5B", "c": R}]),
  b("So don't just ask, is there a moat? Ask, will it still be there in ten years?", "Will the moat still be there in 10 years?", t="kin", words="NOT “IS THERE A MOAT?”|“WILL IT BE THERE|IN 10 YEARS?”"),
  b("Which moat in India looks safest for the next ten years?", "Which Indian moat is safest for 10 years?", t="kin", words="WHICH INDIAN MOAT|IS SAFEST FOR|10 YEARS?"),
 ]},
 {"id": "b3-mrmarket", "series": "BUFFETT'S LESSONS", "src": "SOURCE: BERKSHIRE HATHAWAY 1987 SHAREHOLDER LETTER", "beats": [
  b("Every day, a man shouts a price for your shop. Buffett says: ignore him.", "Every day a man shouts a price for your shop", t="glyph", g="market", mood=0),
  b("Buffett's teacher, Ben Graham, called him Mr. Market.", "Ben Graham called him MR. MARKET", t="kin", words="MR. MARKET|(BEN GRAHAM'S IDEA)"),
  b("You own half a shop. Each day, he offers to buy your half, or sell you his.", "Each day: buy your half, or sell you his", t="glyph", g="shop"),
  b("Some days he's thrilled, and shouts a silly high price.", "Thrilled → silly high price", t="tag", frm=100, to=180, label="TODAY'S PRICE", mood=1, show="SILLY HIGH"),
  b("Other days he's scared, and shouts a silly low one.", "Scared → silly low price", t="tag", frm=180, to=55, label="TODAY'S PRICE", mood=-1, show="SILLY LOW"),
  b("And he doesn't mind being ignored. He comes back tomorrow.", "He doesn't mind being ignored", t="glyph", g="market", mood=0),
  b("The price shows his mood. The shop is what you own.", "Price = his mood. The shop = what you own.", t="split", left={"g": "market", "label": "HIS MOOD"}, right={"g": "shop", "label": "WHAT YOU OWN"}),
  b("So, what's Mr. Market shouting at you today?", "What's Mr. Market shouting at you today?", t="kin", words="WHAT IS MR. MARKET|SHOUTING AT YOU|TODAY?"),
 ]},
 {"id": "b4-mill", "series": "BUFFETT'S LESSONS", "src": "SOURCE: BERKSHIRE HATHAWAY 2014 SHAREHOLDER LETTER", "beats": [
  b("Berkshire Hathaway started as a business Buffett called terrible.", "Berkshire began as a “terrible business”", t="glyph", g="mill"),
  b("In nineteen sixty-five, Buffett took control of Berkshire Hathaway, a textile mill.", "1965: control of a textile mill", t="glyph", g="mill"),
  b("A business he admitted he knew very little about.", "“a terrible business about which I knew very little”", t="quote", q="“I had invested in a terrible business about which I knew very little.”", src="Warren Buffett, 2014 letter"),
  b("He kept it running for years, and closed it in nineteen eighty-five.", "1985: the mill closed", t="glyph", g="mill", off=True),
  b("But early in nineteen sixty-seven, he had Berkshire pay eight point six million dollars for a small insurer.", "1967: $8.6 million for a small insurer", t="num", to=8.6, dec=1, pre="$", suf=" million", label="NATIONAL INDEMNITY · 1967", color=G),
  b("National Indemnity. That's where Berkshire's insurance engine began.", "Where Berkshire's insurance engine began", t="glyph", g="engine"),
  b("The mill died. The idea it paid for lived on.", "The mill died. The idea lived on.", t="split", left={"g": "mill", "label": "1985: CLOSED"}, right={"g": "engine", "label": "THE ENGINE"}),
  b("What's the biggest mistake that taught you something?", "Your biggest mistake that taught you something?", t="kin", words="YOUR BIGGEST MISTAKE|THAT TAUGHT YOU|SOMETHING?"),
 ]},
 {"id": "b5-slowed", "series": "BUFFETT'S LESSONS", "src": "SOURCE: BERKSHIRE HATHAWAY 2025 LETTER · OUR ARITHMETIC", "beats": [
  b("For twenty years, Buffett barely beat the market.", "For 20 years, Buffett barely beat the market", t="bars", items=[{"label": "BERKSHIRE", "v": 11.3, "show": "?", "c": G}, {"label": "US MARKET", "v": 11.0, "show": "?", "c": S}]),
  b("From two thousand six to twenty twenty-five, Berkshire's share price grew about eleven point three percent a year.", "2006–2025: Berkshire 11.3% a year", t="num", to=11.3, dec=1, suf="%", label="BERKSHIRE · A YEAR · 2006–2025", color=G),
  b("The American market, with dividends, grew about eleven percent.", "US market, dividends in: 11.0% a year", t="num", to=11.0, dec=1, suf="%", label="S&P 500 · A YEAR · 2006–2025", color=S),
  b("Twenty years. Almost level.", "20 years. Almost level.", t="bars", items=[{"label": "BERKSHIRE", "v": 11.3, "show": "11.3%", "c": G}, {"label": "US MARKET", "v": 11.0, "show": "11.0%", "c": S}], ruler=True),
  b("Our view: size. It's hard to find moats big enough for that much money.", "Our view: size slowed him down", t="glyph", g="giant"),
  b("His ideas still work. His numbers probably can't be copied.", "The ideas work. The numbers can't be copied.", t="split", left={"g": "bulb", "label": "IDEAS: STILL WORK"}, right={"g": "chart", "label": "NUMBERS: HARD TO COPY"}),
  b("Is size the enemy of great investing?", "Is size the enemy of great investing?", t="kin", words="IS SIZE|THE ENEMY OF|GREAT INVESTING?"),
 ]},
 {"id": "m1-maggi", "series": "MOAT IN 30 SECONDS", "src": "SOURCE: NESTLE INDIA ANNUAL REPORTS 2015, 2016 (NIELSEN)", "beats": [
  b("In twenty fifteen, Maggi's market share hit zero. A year later, it was about sixty percent.", "2015: Maggi's share hit 0%. A year later: ~60%", t="glyph", g="bowl"),
  b("In twenty fifteen, Maggi was banned for about five months.", "2015: banned for ~5 months", t="glyph", g="shelf", empty=True),
  b("When it came back in November, its share was zero.", "Back in November: 0%", t="num", to=0, suf="%", label="MARKET SHARE · 9 NOV 2015", color=R),
  b("By the end of December, thirty-three percent.", "31 Dec 2015: 33.3%", t="num", frm=0, to=33.3, dec=1, suf="%", label="MARKET SHARE · 31 DEC 2015", color=G),
  b("By the next annual report, about sixty percent.", "Next annual report: ~60%", t="bars", items=[{"label": "9 NOV 2015", "v": 0.5, "show": "0%", "c": R}, {"label": "31 DEC 2015", "v": 33.3, "show": "33.3%", "c": S}, {"label": "2016 REPORT", "v": 60, "show": "~60%", "c": G}]),
  b("Rivals had five clear months, and still couldn't keep the customers.", "Rivals had 5 clear months. Customers came back.", t="glyph", g="shelf"),
  b("That's a brand moat: people wait for the name.", "BRAND MOAT: people wait for the name", t="stamp", text="MOAT SIGNAL", tone="good", sub="Brand · on the filings"),
  b("Which brand would you wait five months for?", "Which brand would you wait 5 months for?", t="kin", words="WHICH BRAND|WOULD YOU WAIT|5 MONTHS FOR?"),
 ]},
 {"id": "m2-iex", "series": "MOAT IN 30 SECONDS", "src": "SOURCE: IEX ANALYST MEET 24 JUL 2026 · FY26 CALL", "beats": [
  b("Rivals have the same licence. Yet India's power exchange still holds most of its market.", "Same licence. One exchange still holds most of the market.", t="glyph", g="network", n=3),
  b("Indian Energy Exchange is where electricity is bought and sold.", "IEX: where electricity is bought and sold", t="glyph", g="tower"),
  b("Its management says it has always held eighty to eighty-five percent of its market.", "Management: “always held 80–85%”", t="quote", q="“IEX has always held 80–85%”", src="IEX management, analyst meet, 24 Jul 2026"),
  b("Rival exchanges hold the same licence.", "Rivals hold the same licence", t="glyph", g="network", n=3, lit=0),
  b("Sellers go where the buyers are. Buyers go where the sellers are.", "Sellers follow buyers. Buyers follow sellers.", t="glyph", g="network", n=3, lit=1),
  b("More than nine thousand participants, in one place.", "9,000+ participants in one place", t="num", to=9000, suf="+", label="PARTICIPANTS · JUL 2026", color=G),
  b("That's a network moat. But the regulator can change the rules.", "NETWORK MOAT. Watch the regulator.", t="stamp", text="MOAT SIGNAL", tone="good", sub="Network · watch the regulator"),
  b("Can a network moat ever be broken?", "Can a network moat ever be broken?", t="kin", words="CAN A NETWORK MOAT|EVER BE|BROKEN?"),
 ]},
 {"id": "m3-pricing", "series": "MOAT IN 30 SECONDS", "src": "SOURCE: VOLTAS Q1 FY27 CALL (20 AUG 2026) · RUPA CALL (18 AUG 2026)", "beats": [
  b("Two companies raised prices. One kept the money. One gave it back.", "Two price rises. One kept. One given back.", t="split", left={"g": "ac", "label": "VOLTAS"}, right={"g": "vest", "label": "RUPA"}),
  b("Voltas, the A C maker: its costs rose ten to twelve percent.", "Voltas: costs up 10–12%", t="tag", frm=100, to=111, label="VOLTAS COSTS", color=R, show="+10\u201312%"),
  b("It passed that on very close to fully, and its volumes still grew.", "Passed on “very close to” fully. Volumes grew.", t="tag", frm=100, to=111, label="VOLTAS PRICES", color=G, show="\u2248 PASSED ON"),
  b("Rupa, the innerwear maker, raised prices four to five percent.", "Rupa: prices up 4–5%", t="tag", frm=100, to=104.5, label="RUPA PRICES", color=G, show="+4\u20135%"),
  b("Then it gradually gave that back to the trade, because of intensive competition.", "Given back “because of intensive competition”", t="tag", frm=104.5, to=100, label="RUPA PRICES", color=R, show="GIVEN BACK"),
  b("Pricing power is the moat you can see on a bill.", "Pricing power = the moat on the bill", t="stamp", text="MOAT SIGNAL", tone="good", sub="Voltas · pricing power", text2="WATCH", sub2="Rupa · competition"),
  b("Which brand can raise its price without losing you?", "Which brand can raise prices without losing you?", t="kin", words="WHICH BRAND|CAN RAISE ITS PRICE|WITHOUT LOSING YOU?"),
 ]},
 {"id": "m4-whirlpool", "series": "MOAT IN 30 SECONDS", "src": "SOURCE: WHIRLPOOL OF INDIA NSE FILING 16 OCT 2025", "beats": [
  b("This Indian company pays rent to use its own name.", "It pays rent to use its own name", t="glyph", g="nameplate"),
  b("Whirlpool of India sells fridges and washing machines under a famous name.", "Whirlpool of India: fridges, washing machines", t="glyph", g="fridge"),
  b("But the name belongs to its American parent.", "The name belongs to the US parent", t="glyph", g="parent"),
  b("So it pays a royalty: one percent of big-appliance sales, rising to one and a half.", "Royalty: 1% of big-appliance sales → 1.5%", t="num", frm=1.0, to=1.5, dec=1, suf="%", label="ROYALTY ON BIG-APPLIANCE SALES", color=R),
  b("The brand pulls buyers in. Part of the reward flows out.", "Brand pulls buyers in. Part of the reward flows out.", t="glyph", g="pipe", out=True),
  b("Our view: it's a leased moat. And the landlord sets the rent.", "Our view: a LEASED moat", t="stamp", text="WATCH", tone="watch", sub="Our view: a leased moat"),
  b("Would you rather own a small moat, or rent a big one?", "Own a small moat, or rent a big one?", t="kin", words="OWN A SMALL MOAT|OR RENT|A BIG ONE?"),
 ]},
 {"id": "m5-fevicol", "series": "MOAT IN 30 SECONDS", "src": "SOURCE: CRISIL 2 SEP 2025 · PIDILITE FY26 CONSOLIDATED · OUR ARITHMETIC", "beats": [
  b("Nobody in India asks for glue. They ask for Fevicol.", "Nobody asks for glue. They ask for Fevicol.", t="glyph", g="tub"),
  b("The rating agency CRISIL says Fevicol is synonymous with the product.", "CRISIL: “synonymous with the product”", t="quote", q="“Fevicol … is synonymous with the product.”", src="CRISIL rating rationale, 2 Sep 2025"),
  b("And that name earns a lot, from very little.", "That name earns a lot from very little", t="glyph", g="candy", n=0, coins=True, tub=True),
  b("Last year, Pidilite made about thirty rupees of operating profit for every hundred rupees of capital.", "~₹30 profit per ₹100 of capital (FY26)", t="num", to=30, pre="₹", label="PER ₹100 OF CAPITAL · FY26 · OUR ARITHMETIC", color=G),
  b("That's Buffett's moat: high returns, protected by a name.", "High returns, protected by a name", t="castle", mode="rise"),
  b("What brand name do you use for the product itself?", "What brand do you use for the product itself?", t="stamp", text="MOAT SIGNAL", tone="good", sub="Brand · on the filings"),
  b("Tell me below.", "Tell me below ↓", t="kin", words="WHAT BRAND NAME|DO YOU USE FOR|THE PRODUCT?"),
 ]},
 {"id": "m6-tcs", "series": "MOAT IN 30 SECONDS", "src": "SOURCE: TCS FY26 + QUARTERLY RESULTS FILINGS", "beats": [
  b("T C S revenue fell last year. Clients kept signing anyway.", "TCS revenue fell last year. Clients kept signing.", t="glyph", g="contract"),
  b("In the year to March twenty twenty-six, its revenue fell two point four percent, in constant currency.", "FY26 revenue: \u22122.4% (constant currency)", t="num", frm=0, to=-2.4, dec=1, suf="%", label="FY26 REVENUE · CONSTANT CURRENCY", color=R),
  b("Yet clients signed about nine to twelve billion dollars of new deals, every quarter.", "$9\u201312 billion of new deals every quarter", t="bars", items=[{"label": "Q1 FY26", "v": 9.4, "show": "$9.4B", "c": G}, {"label": "Q2 FY26", "v": 10, "show": "$10B", "c": G}, {"label": "Q3 FY26", "v": 9.3, "show": "$9.3B", "c": G}, {"label": "Q4 FY26", "v": 12, "show": "$12B", "c": G}], unit="NEW DEALS SIGNED (TCV)"),
  b("Ripping out the systems that run a bank is costly, and risky.", "Switching the systems that run a bank: costly, risky", t="glyph", g="wires"),
  b("That's a switching-cost moat.", "SWITCHING-COST MOAT", t="castle", mode="rise"),
  b("But it protects today's contract, not the next one. Our view: a moat with a maturity date.", "Our view: a moat with a MATURITY DATE", t="glyph", g="contract"),
  b("Can A I make switching easy?", "Can AI make switching easy?", t="stamp", text="WATCH", tone="watch", sub="Switching costs · maturity date"),
 ]},
 {"id": "m7-cdsl", "series": "MOAT IN 30 SECONDS", "src": "SOURCE: SEBI CIRCULAR · CDSL / NSDL", "beats": [
  b("Every demat account in India sits with one of just two companies.", "Every demat account: one of just 2 companies", t="glyph", g="vaults"),
  b("C D S L, or N S D L.", "CDSL or NSDL", t="split", left={"g": "vault", "label": "CDSL"}, right={"g": "vault", "label": "NSDL"}),
  b("No third player. Sounds like the perfect moat.", "No third player. Perfect moat?", t="castle", mode="rise"),
  b("But SEBI cut what they can charge for K Y C. Creating a record: from twenty rupees to five.", "SEBI cut KYC fees: create ₹20 → ₹5", t="tag", frm=20, to=5, label="CREATE A KYC RECORD", color=R, rupee=True),
  b("Fetching one: from thirty-five rupees to twenty-eight.", "Fetch: ₹35 → ₹28", t="tag", frm=35, to=28, label="FETCH A KYC RECORD", color=R, rupee=True),
  b("When the regulator sets your price, the moat has a tap in it.", "Regulator sets the price → the moat has a tap", t="castle", mode="drain"),
  b("Who should keep a duopoly's profits: owners, or users?", "Who should keep a duopoly's profits?", t="stamp", text="WATCH", tone="watch", sub="Duopoly · regulated price"),
 ]},
]

def main():
    from build_vx import tts
    ids = [a for a in sys.argv[1:] if not a.startswith("--")]
    man = json.loads((ROOT / "pack.json").read_text()) if (ROOT / "pack.json").exists() else {}
    for P in PACK:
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
        print(P["id"], "total", round(sum(x["sec"] for x in beats) / 1.1, 1), "s at 1.1x")
    (ROOT / "pack.json").write_text(json.dumps(man, indent=1, ensure_ascii=False))

if __name__ == "__main__": main()
