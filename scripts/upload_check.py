#!/usr/bin/env python3
"""Gate for YouTube upload text (titles, description, pinned comment), all channels. Run it on the text you are about to
paste into Studio, or on a whole upload kit (<prefix>.youtube.txt from package_story.py and the other packagers).

    python3 scripts/upload_check.py <file> [<file> ...] [--channel mm|ia|il|ma|id] [--short]
    pbpaste | python3 scripts/upload_check.py - --channel mm          (Mac Mini: check what is on the clipboard)

Why (docs/ANTISLOP_PLAN.md, 10 Dec 2026): live Moat & Margin descriptions carried "[ Holdings disclosure: AK to fill]"
(the Alkem audit, as the 10 Dec report quotes it) and an internal file path ("Moat and Margin/Docs/Shorts pack 2026-12-03
(BUFFETT_SHORTS_v2.md, sources/hft)", seen live on the Buffett Short). Either one tells a viewer, and a YPP reviewer,
that a script pushed the upload out.

FAIL (fix before upload):
  F1 an unfilled placeholder: [AK to fill], [TO FILL], TODO, TBD, VERIFY, XXX, {name}, lorem
  F2 an internal path or working file: *.md *.py *.json *.jsonl *.tsx *.csv *.parquet, Docs/, sources/, out/, scripts/,
     hyperframes/, /Users/, /Volumes/, ~/, "Shorts pack"
  F3 a title over YouTube's 100-character limit
  F4 Moat & Margin (--channel mm): no disclaimer ("not investment advice" and "SEBI" must both appear)
  F5 Moat & Margin: buy / sell / target-price language (SHORTS_RULES O5)
WARN (fix, or keep with a reason):
  W1 a title over our limit: 70 characters for a long video, 50 for a Short (--short)
  W2 Moat & Margin: a market price on screen or in text ("trading at", "closed at", "CMP", "share price of ₹"):
     confirm it is older than our window (O5; SEBI's legal minimum is 30 days since 1 Jul 2026)
  W3 the AI-voice note mentions a stock voice; fine to keep, but say who wrote and checked the script

In a kit, header and hand-off lines (LONG VIDEO / SHORT ... · file.mp4, Thumbnails:, NEXT VIDEO) are skipped, and the
holdings line is checked on its value: it ends up in the description. Exit code 1 if any FAIL.
"""
import re
import sys

PLACEHOLDER = re.compile(r"\[\s*[^\]]*\b(?:to fill|ak to fill|tbd|todo|placeholder|verify)\b[^\]]*\]|\{[a-z_]+\}|lorem ipsum", re.I)
SHOUTED = re.compile(r"\bTO FILL\b|\bTODO\b|\bTBD\b|\bVERIFY\b|\bXXX+\b")  # capitals only: "you can verify it" is prose
PATH = re.compile(r"[\w./-]+\.(?:md|py|jsonl?|tsx?|csv|parquet|txt|srt)\b|(?:^|[\s(/])(?:Docs|docs|sources|out|scripts|hyperframes)/"
                  r"|/Users/|/Volumes/|~/|\bShorts pack\b", re.I)
URL = re.compile(r"https?://\S+")
BUYSELL = re.compile(r"\b(?:buy|sell|accumulate|book profits?)\s+(?:call|rating|now|this stock|the stock)\b|\b(?:price target|target price)\b"
                     r"|\bstrong buy\b|\bmultibagger\b", re.I)
PRICE = re.compile(r"\b(?:trading at|closed at|CMP|current market price|share price of|stock price of)\b", re.I)
SKIP = re.compile(r"^\s*(?:LONG VIDEO|SHORT\b|Thumbnails?:|NEXT VIDEO)", re.I)
TITLE = re.compile(r"^\s*(?:[A-H]\.\s+|TITLE:\s*)(.+)$")


def check(text, channel, short):
    fails, warns = [], []
    in_titles = False
    for n, raw in enumerate(text.splitlines(), 1):
        line = raw.rstrip()
        if SKIP.match(line):
            continue
        if line.lower().startswith("holdings disclosure line:"):
            line = line.split(":", 1)[1]
        if line.lower().startswith("title options"):
            in_titles = True
            continue
        bare = URL.sub(" ", line)  # a path inside a public link is fine
        for m in list(PLACEHOLDER.finditer(bare)) + [m for m in SHOUTED.finditer(bare)
                                                     if not any(p.start() <= m.start() < p.end() for p in PLACEHOLDER.finditer(bare))]:
            fails.append((n, "F1 placeholder", m.group(0)))
        for m in PATH.finditer(bare):
            fails.append((n, "F2 internal path", m.group(0).strip()))
        t = TITLE.match(line) if (in_titles or line.lstrip().upper().startswith("TITLE:")) else None
        if t:
            title = t.group(1).strip()
            lim = 50 if short else 70
            if len(title) > 100:
                fails.append((n, "F3 title over 100 characters", f"{len(title)}: {title}"))
            elif len(title) > lim:
                warns.append((n, f"W1 title over {lim} characters", f"{len(title)}: {title}"))
        elif in_titles and line.strip() and not line.startswith(" "):
            in_titles = False
        if channel == "mm":
            for m in BUYSELL.finditer(bare):
                fails.append((n, "F5 buy/sell/target language", m.group(0)))
            for m in PRICE.finditer(bare):
                warns.append((n, "W2 market price: check its date", m.group(0)))
        if re.search(r"\bAI voice\b|\btext-to-speech\b|\bTTS\b", line, re.I) and not re.search(r"script|written|checked", line, re.I):
            warns.append((n, "W3 AI-voice note without authorship", line.strip()[:80]))
    if channel == "mm":
        low = text.lower()
        if "not investment advice" not in low or "sebi" not in low:
            fails.append((0, "F4 disclaimer missing", "needs 'not investment advice' and 'SEBI'"))
    return fails, warns


def main():
    args = sys.argv[1:]
    if not args or "-h" in args or "--help" in args:
        sys.exit(__doc__)
    channel = args[args.index("--channel") + 1] if "--channel" in args else ""
    short = "--short" in args
    files = [a for i, a in enumerate(args) if not a.startswith("--") and not (i and args[i - 1] == "--channel")]
    bad = 0
    for f in files:
        text = sys.stdin.read() if f == "-" else open(f, encoding="utf-8").read()
        fails, warns = check(text, channel, short)
        print(f"{'FAIL' if fails else 'PASS'}  {f}  ({len(fails)} fail, {len(warns)} warn)")
        for n, rule, what in fails + warns:
            print(f"   line {n:>3}  {rule}: {what}")
        bad += bool(fails)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
