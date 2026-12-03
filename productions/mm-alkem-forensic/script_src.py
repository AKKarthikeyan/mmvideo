# Draft 1 of the Alkem forensic-audit film (director, 1 Dec 2026). Writes script.json.
# Facts carry source tags (FA/FI/PR/R33/CT/DW + a short key) until the research chain's ALK- IDs are mapped in CLAIM_MAP.
import json, re, pathlib
HERE = pathlib.Path(__file__).parent

def B(key, scene, say, src=(), label="fact", link="THEREFORE", pause=0.4, see="", note="", num=None):
    return dict(key=key, scene=scene, say=say, src=list(src), label=label, link=link, pause=pause, see=see, note=note, spoken_number=num)

S1, S2, S3, S4, S5, S6, S7, S8, S9 = ("01 Hook: the guard (0:00-0:35)", "02 What the audit found (0:35-1:35)", "03 The money (1:35-2:25)",
    "04 The turn: who paid whom (2:25-3:15)", "05 What the results said (3:15-3:40)", "06 The moat (3:40-4:30)",
    "07 The other reading (4:30-4:55)", "08 Verdict (4:55-5:40)", "09 Hand-off (5:40-5:55)")

BEATS = [
 B("s01a", S1, "Every big company has one person whose job is to keep its computer systems safe.", label="illustration",
   see="PHOTO (CC0): a server room at night, one desk lamp. Torn-paper label: CHIEF INFORMATION SECURITY OFFICER. 'Illustration' tag.", note="PLANT: paid off at s06e."),
 B("s01b", S1, "At Alkem Laboratories, which calls itself the sixth largest company in India's medicine market, that job had a title: Chief Information Security Officer.", ["PR:rank"],
   see="Alkem logo stamp. Screen: 6TH LARGEST IN INDIA'S PHARMA MARKET (ALKEM SAYS)."),
 B("s01c", S1, "On the thirtieth of November, Alkem told the stock exchanges what a forensic audit had found about its former one.", ["FA:date"], link="THEREFORE",
   see="DOC: the 30 Nov filing's subject line, highlight on 'Forensic Audit Report'. Top band: ALKEM · REG 30 · 30 NOV 2026."),
 B("s01d", S1, "Alkem says the audit found he had influence over certain IT buying, and helped certain vendors win business. And certain vendors paid money into accounts linked to him.", ["FA:influence", "FA:payments"], link="THEREFORE",
   see="MOTION: a cream line-art tender table; one hand slides a folder to a favoured seat. Coins drop into a small account box tagged 'LINKED TO HIM'."),
 B("s01e", S1, "About fifteen point eight crore rupees, identified so far.", ["FA:15.81"], num="15.81 crore", pause=0.8,
   see="Big counter in the centre: ₹15.81 CR (yellow). Coin ding."),
 B("s01f", S1, "For a company Alkem's size, that is small change. So why does it matter? And is that even the number that counts?", label="question", link="BUT", pause=1.0,
   see="The counter shrinks to a dot next to a huge outline of Alkem's quarterly revenue. Two question marks stamp in.", note="Spine question + second loop (closed at s04c)."),

 B("s02a", S2, "It started in October. On the twenty first, Alkem's audit committee approved a forensic audit, over what it called an alleged misappropriation of funds by a former employee.", ["FI:alleged"],
   see="DOC: 21 Oct filing, highlight 'alleged misappropriation of funds by a former employee'. Calendar card 21 OCT."),
 B("s02b", S2, "Alkem says the auditor, Grant Thornton Bharat, was to look at the buying he had done.", ["FI:auditor", "FI:scope"],
   see="Name card GRANT THORNTON BHARAT LLP (text only, no logo). Line art: a stack of purchase orders."),
 B("s02c", S2, "Forty days later, the report was in.", ["FI:date", "FA:date", "DER:days"], label="our arithmetic", num="40 days",
   see="Calendar flips 21 OCT → 30 NOV; small label OUR ARITHMETIC: 40 DAYS."),
 B("s02d", S2, "It found what the filing calls a fraudulent scheme.", ["FA:scheme"], pause=0.8,
   see="DOC close: Annexure A, highlight wipes on 'fraudulent scheme'. Silence 0.8 s."),
 B("s02e", S2, "The former security chief, it says, had influence over certain IT and cybersecurity buying and vendor selection.", ["FA:influence"],
   see="Line art: the tender table again; three vendor chairs, one lit."),
 B("s02f", S2, "The methods it names: steering vendors, and sharing or replicating rival vendors' proposals.", ["FA:methods"],
   see="DOC: the exact words 'vendor steering and sharing or replication of competing vendor proposals', highlighted on the spoken words."),
 B("s02g", S2, "Sharing proposals means one bidder can see what the others offered before it names its own price. That is our reading of how it works.", label="our reading", link="THEREFORE",
   see="MOTION: two sealed envelopes; one is opened and its page slides across to the lit chair. Label OUR READING."),
 B("s02h", S2, "And the filing says he has admitted his involvement in writing.", ["FA:admitted"], link="THEREFORE", pause=0.8,
   see="DOC: highlight 'admitted in writing his involvement'. A signature line draws itself."),

 B("s03a", S3, "Now the money. Certain vendors paid about fifteen point eight crore rupees into accounts linked to him and to people related to him. That's the amount identified so far.", ["FA:payments", "FA:15.81"], num="15.81 crore",
   see="Coin stack builds to ₹15.81 CR beside a box labelled ACCOUNTS LINKED TO HIM AND RELATED PERSONS."),
 B("s03b", S3, "Some paid directly. Some paid through other entities in between.", ["FA:intermediary"],
   see="Two arrows into the box: one straight, one through a grey middle box (INTERMEDIARY ENTITIES)."),
 B("s03c", S3, "Possible further payments of another seven crore or so are still being checked.", ["FA:7"], num="7 crore", pause=0.8,
   see="A dashed second stack: ~₹7 CR · UNDER CORROBORATION."),
 B("s03d", S3, "And he has paid five crore back to Alkem.", ["FA:refund"], num="5 crore", link="BUT",
   see="A red stack of ₹5 CR slides from his box back to an Alkem box. REFUNDED TO ALKEM."),
 B("s03e", S3, "Now set that against Alkem. In just the July to September quarter, its revenue was about four thousand five hundred and fifty crore rupees.", ["R33:revenue"], num="4,552 crore",
   see="Scale reveal: camera pulls back from the ₹15.81 CR stack to a wall-sized block: Q2 FY27 REVENUE ₹4,552 CR (CONSOLIDATED)."),
 B("s03f", S3, "Fifteen point eight crore is about a third of one percent of that one quarter. That's our arithmetic. The filing doesn't say over what period the payments were made.", ["R33:revenue", "FA:15.81", "DER:pct_rev"], label="our arithmetic", num="0.35%",
   see="A thin sliver on the block lights yellow: 0.35% · OUR ARITHMETIC."),
 B("s03g", S3, "And Alkem says it had about four thousand nine hundred crore rupees of net cash at the end of September.", ["PR:netcash"], num="4,905 crore", link="BUT", pause=1.0,
   see="A second block, NET CASH ₹4,905 CR (30 SEP 2026, ALKEM SAYS). Hold."),

 B("s03h", S3, "In money terms, this barely registers. That is our reading.", label="our reading", link="BUT", pause=1.0, see="Hold on the two blocks; the ₹15.81 CR sliver is almost invisible."),

 B("s04a", S4, "But read the filing again, slowly. Look at who paid whom.", label="question", link="THEREFORE",
   see="DOC: the payments sentence, camera tracks along it word by word."),
 B("s04b", S4, "The filing says vendors paid him the fifteen point eight crore. It does not say Alkem did.", ["FA:direction"], pause=0.8,
   see="The arrow on the line art flips its label: FROM VENDORS → TO HIM. Alkem's box is not on the arrow."),
 B("s04c", S4, "So the fifteen point eight crore is not stated to be what Alkem lost. The filing does not say what Alkem lost.", ["OQ:loss"], link="THEREFORE", pause=1.0,
   see="Alkem's box: a blank price tag, '?'. Screen: ALKEM'S OWN LOSS: NOT STATED.", note="Closes the second loop from s01f."),
 B("s04d", S4, "Where would a vendor find the money to pay him? The filing doesn't say. One possibility: the price it charged Alkem. That is our reading, not the filing's.", ["OQ:loss"], label="our reading",
   see="An invoice to Alkem; its total line swells slightly, then a 'OUR READING' stamp. No number on the invoice."),
 B("s04e", S4, "If prices were padded, Alkem's real cost could be more than fifteen crore, or less. From outside, nobody can tell.", label="our reading", link="THEREFORE",
   see="Two ghost stacks either side of ₹15.81 CR, one taller, one shorter, both with '?'."),
 B("s04f", S4, "Alkem's summary of the audit itself warns that the amounts should not necessarily be regarded as representing the entire quantum associated with the former employee's conduct.", ["FA:quantum"], link="BUT",
   note="Hedge kept word for word (S10).", see="DOC: the warning sentence, highlighted in full."),

 B("s05a", S5, "And here is something else. Alkem reported its quarterly results on the twelfth of November, while the audit was running.", ["R33:date", "FI:date"],
   see="Calendar: 21 OCT (audit starts) · 12 NOV (results) · 30 NOV (report)."),
 B("s05b", S5, "The results filing, the press release, the investor presentation and the transcript of the call with analysts don't mention it. The auditors' review report was unmodified.", ["R33:unmodified", "CT:silent", "PR:silent"], link="THEREFORE",
   see="Three document thumbnails, each with an empty search box: 'forensic' · 0 RESULTS."),
 B("s05c", S5, "So the thirtieth of November filing is the first time any company document we read describes the scheme.", label="our reading", link="BUT", pause=0.8,
   see="The 30 NOV page lifts out of the pile."),

 B("s06a", S6, "So why should anyone who follows a medicine maker care about an IT buying scheme?", label="question", link="THEREFORE",
   see="Line art: a pill bottle on one side, a server rack on the other; a thin line between them."),
 B("s06b", S6, "Because of what protects Alkem's business: its brands, and its reach across India's doctors and chemists.", ["PR:rank"], label="our reading",
   see="Map of India; dots spread. Screen: ALKEM'S MOAT: BRAND + REACH (OUR READING)."),
 B("s06c", S6, "That kind of moat runs on trust. And trust rests on dull, everyday rules: fair tenders, conflict-of-interest checks, people who check each other.", label="our reading",
   see="Three small icons click in: TENDER · CONFLICT CHECK · SECOND SIGNATURE."),
 B("s06d", S6, "Alkem now says it is strengthening controls over IT and cybersecurity buying, vendor selection, competitive bidding and conflict-of-interest checks.", ["FA:controls"], link="BUT",
   see="DOC: the controls sentence; each spoken item ticks one icon."),
 B("s06e", S6, "And in this case, Alkem says the audit found that its Chief Information Security Officer, the person with security in his job title, was steering vendors.", ["FA:influence"], pause=2.0, link="THEREFORE",
   see="SIGNATURE SHOT: the server-room photo from s01a returns; the CISO label slides down onto the tender table from s01d. Music out. 2 s silence.", note="PEAK (T9, ~70%). Payoff of the s01a plant."),

 B("s07a", S7, "Now the other reading, and it's a fair one.", label="counter", link="THEREFORE",
   see="The scales line art tips the other way."),
 B("s07b", S7, "The money is small. The scheme, as described, was in IT and cybersecurity buying. He admitted it in writing, and has paid some back.", ["FA:scope", "FA:admitted", "FA:refund"], label="counter",
   see="Three ticks on a clipboard."),
 B("s07c", S7, "And Alkem ordered an outside audit, and disclosed a summary of what it found, forty days later. On that reading, the checks did work, in the end.", ["FI:date", "FA:date"], label="counter", link="BUT", pause=0.8,
   see="Calendar 21 OCT → 30 NOV again, this time drawn in calm blue."),

 B("s08a", S8, "So, the moat. On the filed numbers, Alkem's brands and reach are not damaged.", label="verdict",
   see="MOAT VERDICT card: NOT DAMAGED ON THE FILED NUMBERS."),
 B("s08b", S8, "But the rules underneath them were steered from the inside, and the filing does not say for how long, or how far it went.", ["OQ:period"], label="verdict", link="THEREFORE",
   see="Card adds: GOVERNANCE BASE DENTED, UNMEASURED."),
 B("s08c", S8, "And the margin? Alkem says its EBITDA margin last quarter, its profit before interest, tax and depreciation, was twenty two and a half percent.", ["PR:ebitda"], num="22.5%",
   see="MARGIN card: Q2 FY27 EBITDA MARGIN 22.5% (ALKEM SAYS)."),
 B("s08d", S8, "Fifteen crore would barely dent that. But Alkem's real cost isn't known, so the margin effect can't be measured yet.", label="verdict", link="THEREFORE",
   see="Card adds: MARGIN EFFECT: NOT DETERMINABLE."),
 B("s08e", S8, "What to watch: the next quarterly results, for any provision, and whether that extra seven crore is confirmed.", ["FA:7", "OQ:provision"], label="monitor",
   see="Two checkbox lines: Q3 FY27 RESULTS · ANY PROVISION / ~₹7 CR CONFIRMED?"),

 B("s09a", S9, "If you want to know why a brand can be a moat at all, start with our video, what is a moat in business.", label="hand-off", link="end",
   see="End screen with the A01 video card."),
 B("s09b", S9, "A moat is only as strong as the people guarding it.", label="ending", link="end", pause=1.5,
   see="Back to the server-room photo, lamp switches off.", note="S7: callback to the plant, not admin."),
]

CLAIM_MAP = {'FA:date': ['ALK-001'], 'FA:influence': ['ALK-007'], 'FA:payments': ['ALK-009'], 'FA:15.81': ['ALK-010'], 'FA:scheme': ['ALK-006'], 'FA:methods': ['ALK-008'], 'FA:admitted': ['ALK-015'], 'FA:intermediary': ['ALK-009'], 'FA:7': ['ALK-012'], 'FA:refund': ['ALK-014'], 'FA:direction': ['ALK-009', 'ALK-010'], 'FA:quantum': ['ALK-013'], 'FA:controls': ['ALK-016'], 'FA:scope': ['ALK-005', 'ALK-007'], 'FI:date': ['ALK-020'], 'FI:alleged': ['ALK-020', 'ALK-005'], 'FI:auditor': ['ALK-022'], 'FI:scope': ['ALK-023'], 'R33:revenue': ['ALK-025'], 'DER:pct_rev': ['ALK-032'], 'PR:netcash': ['ALK-028'], 'PR:rank': ['ALK-042'], 'PR:ebitda': ['ALK-029'], 'R33:date': ['ALK-030'], 'R33:unmodified': ['ALK-030'], 'CT:silent': ['ALK-060'], 'PR:silent': ['ALK-060'], 'DER:days': ['ALK-041'], 'OQ:loss': ['ALK-076'], 'OQ:period': ['ALK-076'], 'OQ:provision': ['ALK-076']}  # tag -> research/claims.jsonl IDs; OQ: = open_questions.md (NOT STATED)

def build():
    out = []
    for b in BEATS:
        ids = []
        for t in b["src"]:
            ids += CLAIM_MAP.get(t, [t])
        b2 = dict(b); b2["claims"] = ids; b2["no_fact"] = not ids and b["label"] in ("illustration", "question", "our reading", "counter", "verdict", "monitor", "hand-off", "ending")
        out.append(b2)
    words = sum(len(re.findall(r"[\w']+", b["say"])) for b in BEATS)
    d = dict(id="mm-alkem-forensic", product="MOAT & MARGIN", title="Alkem's ₹15.8 Crore Audit: Small Money, Big Question",
             status="DRAFT 1, 1 Dec 2026, director. Narration NOT locked until AK approves the animatic. Not voiced.",
             version=f"long film, {len(BEATS)} beats, {words} spoken words",
             format="F10 The Paradox (tiny money, real question), with a midpoint turn on the direction of the money",
             research="productions/mm-alkem-forensic/research/ (chain format)",
             claim_ids_note="Source tags mapped to ALK- claim IDs via CLAIM_MAP in script_src.py; OQ: tags point at open_questions.md (NOT STATED items).",
             disclaimer="Information, not investment advice · AI voice disclosed", beats=out)
    (HERE / "script.json").write_text(json.dumps(d, ensure_ascii=False, indent=1))
    print(len(BEATS), "beats,", words, "words, ~%.1f min at 150 wpm" % (words / 150))

if __name__ == "__main__":
    build()
