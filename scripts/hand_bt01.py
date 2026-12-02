"""BT01 Buffett tribute long film (2 Dec 2026). Male voice. Lines = BT01_script_v2.md (Moat and Margin/Docs/Buffett tribute film), numbers spelt out for TTS.
Usage (login shell, MINIMAX_API_KEY in env): /usr/bin/python3 scripts/hand_bt01.py"""
import json, sys, pathlib
sys.path.insert(0, "/Volumes/DarwinSSD/MMVideo/scripts")
from build_vx import tts
from voices import MALE
OUT = pathlib.Path("/Volumes/DarwinSSD/MMVideo/public/hand/bt01"); OUT.mkdir(parents=True, exist_ok=True)
LINES = [
 ("x01", "Warren Buffett died on December first, aged ninety-six. How did ten thousand dollars in his company, in nineteen sixty-five, become about six hundred and ten million by twenty twenty-five?"),
 ("x02", "Yet it began as a business he called terrible. So what did he actually see? And does his test still work in India?"),
 ("x03", "For decades, Buffett explained his thinking in a yearly letter to his shareholders. His last one was signed in February twenty twenty-five. Berkshire keeps them free on its website."),
 ("x04", "We read the ones that matter. Strip them down, and most of what he taught fits into four ideas. We'll test each one on an Indian company, using the company's own filings."),
 ("x05", "The first idea came from Buffett's teacher, Ben Graham. Imagine you own half a shop. Your partner is a man called Mr. Market. Every day he shouts a price at which he'll buy your half, or sell you his."),
 ("x06", "Some days Mr. Market is thrilled, and shouts a silly high price. Other days he's scared, and shouts a silly low one. And he doesn't mind being ignored. He'll be back tomorrow."),
 ("x07", "So the price tells you his mood. The shop is what you actually own. That leaves one real question: how good is the shop? But how do you tell a great shop from an ordinary one?"),
 ("x08", "Buffett's clearest answer is a box of chocolates. In nineteen seventy-two, his group bought See's Candies for twenty-five million dollars. It made less than five million a year before tax, and it needed only eight million dollars of capital to run."),
 ("x09", "The candy business barely grows. See's sold sixteen million pounds of chocolate in nineteen seventy-two, and thirty-one million in two thousand seven. That's about two percent a year."),
 ("x10", "Yet by two thousand seven, See's had earned one point three five billion dollars before tax, and sent nearly all of it up to Berkshire. And it had needed only thirty-two million dollars of extra capital to do it. Buffett used the rest to buy other businesses."),
 ("x11", "He had a word for what protected See's. A great business, he wrote, must have an enduring moat that protects excellent returns."),
 ("x12", "So a moat isn't size, and it isn't fame. It's high returns on little money, protected so that rivals can't take them away. Therefore, the test for India: which company looks like See's?"),
 ("x13", "One strong candidate is Pidilite, the maker of Fevicol. Fevicol has been around since nineteen fifty-nine. The rating agency CRISIL calls Pidilite the largest player in consumer adhesives, and says Fevicol is synonymous with the product. People don't ask for glue. They ask for Fevicol."),
 ("x13a", "And it earns See's-like returns. In twenty twenty-five to twenty-six, Pidilite made about thirty rupees of profit before interest, tax and one-off items for every hundred rupees of capital it used. Its factories and equipment brought in nearly six rupees of sales for every rupee they cost."),
 ("x13b", "So on the filings, Pidilite passes Buffett's first test: high returns, protected by a name people ask for."),
 ("x14", "But Buffett's most useful lesson may be his worst deal. In nineteen ninety-three he bought a shoe company, Dexter, for four hundred and thirty-three million dollars, paid in Berkshire shares."),
 ("x15", "He thought Dexter had a durable advantage. In his own words, it vanished within a few years."),
 ("x16", "And because he paid in Berkshire shares, he worked out that the real cost to his shareholders was not four hundred million dollars, but three and a half billion. He called Dexter the worst deal he had ever made."),
 ("x17", "So the question is never only, is there a moat? It's, will the moat still be there in ten years?"),
 ("x18", "That is exactly the question India is asking about Asian Paints. In February twenty twenty-four, the Aditya Birla group's Grasim launched a paint brand, Birla Opus, with about ten thousand crore rupees of upfront investment. By twenty twenty-five to twenty-six, Grasim says, it was already India's third-largest decorative paint brand."),
 ("x18a", "Now look at Asian Paints' own numbers, for the whole group. In twenty twenty-three to twenty-four, the year Birla Opus launched, it kept about twenty-one rupees of operating profit before depreciation from every hundred rupees of sales. The next year, that fell below eighteen. Last year it recovered a little, to about nineteen. And in the latest quarter, it was below sixteen."),
 ("x18b", "Asian Paints itself admits the pressure. At its twenty twenty-six annual meeting, its chairman said: in an extremely competitive market, trust remains our strongest differentiator. Its sales are growing again: up seventeen percent in the latest quarter. But the margin hasn't come back. So far, on the filings, the moat is under attack, not yet breached."),
 ("x19", "So that's how the six hundred and ten million was built: find the moats, and avoid the Dexters. But that can't be the whole answer. Millions of people have read about moats, and almost none of them matched Buffett. So the real question is: what did he do that others didn't?"),
 ("x20", "His answer is almost boring. First, stay inside what you understand. The size of that circle is not very important, he wrote. Knowing its boundaries, however, is vital."),
 ("x21", "Second, wait. In nineteen eighty-nine he put it in one line: Time is the friend of the wonderful business, the enemy of the mediocre."),
 ("x22", "Waiting sounds easy. It isn't. It means holding a See's for decades while Mr. Market shouts a new price at you every single day."),
 ("x23", "Now the strongest case against all of this. Buffett had tools most investors never get. Berkshire's insurance companies collected premiums long before they paid claims, and he invested that money in the meantime. Float, he called it, money we hold but don't own. And later, he could buy whole companies on terms no small investor is offered."),
 ("x24", "And his lead shrank. From two thousand six to twenty twenty-five, Berkshire's share price grew about eleven point three percent a year. The American market, with dividends, grew about eleven percent. Twenty years, almost level."),
 ("x25", "So the fair reading is this: his ideas still work, but his numbers probably can't be copied. Size slowed even him down."),
 ("x26", "Remember the business he called terrible? In nineteen sixty-five, Buffett took control of Berkshire Hathaway, a New England textile mill. He fought to save it for nearly twenty years, and closed it in nineteen eighty-five."),
 ("x27", "It was everything he later warned against: no moat, and outside his circle. But early in nineteen sixty-seven, he had Berkshire pay eight point six million dollars for a small insurer, National Indemnity. That's where Berkshire's insurance engine began: not in the mill, but in that purchase."),
 ("x28", "Our moat verdict, on the filings. Pidilite: wide, and holding. At the root, people ask for Fevicol by name, and the business needs little capital to earn a lot. Asian Paints: still the largest paint maker in India, but under attack. At the root, a rival with ten thousand crore behind it became number three in under two years."),
 ("x29", "Margin verdict. Pidilite: steady to rising. Its profit before tax went from about twenty-one and a half percent of revenue to almost twenty-three. Asian Paints: narrower, from twenty-one percent in the year Birla Opus launched to under sixteen in the latest quarter. The company points to a more competitive market, but its filings don't say how much of the fall that competition alone explains."),
 ("x30", "What's known: Buffett's record and his method, in his own letters. What's unknown: whether Berkshire keeps its edge without him, and whether Asian Paints' moat survives this attack. What to watch: Berkshire's next annual meeting, where it says it will honour his life; and Asian Paints' margin, every results season."),
 ("x31", "Ten thousand dollars, sixty-one years, and four ideas you can check for yourself. Thank you, Mr. Buffett."),
 ("x32", "If you want to run his moat test on a real Indian company, start with our Asian Paints case file. Does India's largest paint maker still have its moat? It's on screen now."),
]
old = {b["key"]: b for b in json.loads((OUT / "beats.json").read_text())} if (OUT / "beats.json").exists() else {}
beats = []
for k, t in LINES:
    p = OUT / f"{k}.mp3"
    if k in old and old[k]["text"] == t and p.exists(): sec = old[k]["sec"]
    else: sec = round(tts(t, p, MALE), 2); print(k, sec, flush=True)
    beats.append({"key": k, "text": t, "sec": sec, "voice": MALE})
    (OUT / "beats.json").write_text(json.dumps(beats, indent=1))
print("total", round(sum(b["sec"] for b in beats), 1), "s")
