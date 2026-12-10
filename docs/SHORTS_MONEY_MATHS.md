# Two money-maths Shorts for India Ledger (drafts for AK, 10 Dec 2026)

Two Reveal Loop Shorts in the **Doesn't Add Up** series (two numbers that shouldn't fit together; AK, 19 Nov 2026).
Both are pure arithmetic: no market data, no company, no price. Every setup is labelled illustrative on screen and
every number carries "our arithmetic". The formulas come from quant-trading-math (MIT), reviewed and vendored in
`darwin-research/vendor/qtmath/` (levels 4.5, 2.5 and 10.1).

| Id | Title | Length (estimated) | Gate |
| --- | --- | --- | --- |
| `il-halfhalf` | Up 50%, down 50%. Why you have ₹75 | 32.5 s, 88 words | no FAIL; S7 WARN (first line 2.8 s vs aim 2.5 s, re-measure after voicing) |
| `il-tipster` | 10 stock calls right in a row. Genius? | 33.8 s, 93 words | no FAIL, no WARN |

**Status: scripted, built and checked; not voiced, not rendered.** Timings are estimated from the text (`--no-tts`),
so the pages will re-time themselves to the real voice. Voice, render and mux happen on the **Mac Mini** (CLAUDE.md):

```sh
python3 hyperframes/tools/shorts_build.py story il-halfhalf il-tipster      # voice (MiniMax, en-IN), real timings
python3 hyperframes/tools/shorts_build.py verify il-halfhalf il-tipster     # transcription vs script
python3 hyperframes/tools/shorts_build.py check il-halfhalf il-tipster      # Shorts gate: fix any FAIL
python3 hyperframes/tools/hf.py sync il-halfhalf il-tipster
python3 hyperframes/tools/hf.py render il-halfhalf && python3 hyperframes/tools/shorts_build.py mux il-halfhalf
python3 hyperframes/tools/hf.py render il-tipster && python3 hyperframes/tools/shorts_build.py mux il-tipster
```

Voice only, no music bed (`music=False`, as for the other India Ledger Shorts).

## AK's calls

1. **Channel.** Both sit in India Ledger because "Doesn't Add Up" fits them exactly and the page look exists. `il-tipster`
   would also fit Moat & Margin's **The Catch**; moving it needs the Moat & Margin look on the page, not a new script.
2. **Timing in the schedule.** Neither depends on news, so they can fill a gap week.

## `il-halfhalf` · +50% then −50%

**Topic test.** Familiar: ₹100. Hidden: up 50% then down 50% leaves ₹75, not ₹100, in either order, and getting back
from −50% takes +100%. Send: almost everyone answers "back to ₹100"; people forward it to win the argument.

**Script** (voice: `English_Diligent_Man`)
> Your hundred rupees goes up fifty percent. · Then it falls fifty percent. Where are you now? · Up fifty, down fifty.
> Back to a hundred, right? · No. You have seventy five. · Because the fall is half of a bigger number. · Up fifty was
> fifty rupees. Down fifty was seventy five. · Flip the order? Down first, then up. Still seventy five. · And to climb
> back from a fifty percent fall, you need a hundred percent gain. · The average says zero. Your wallet says minus
> twenty five. So, one more time: → *(loops to "Your hundred rupees…")*

| On screen | Value | Source |
| --- | --- | --- |
| ₹100 → ₹150 → ₹75 | 100 × 1.5 × 0.5 = 75 | Our arithmetic (illustrative) |
| +₹50, −₹75 | 50% of 100; 50% of 150 | Our arithmetic |
| Either order | 100 × 0.5 × 1.5 = 75 | Our arithmetic |
| −50% needs +100% | 50 × 2 = 100 | Our arithmetic |
| Average 0%, wallet −25% | (+50 − 50) ÷ 2 = 0; 75 ÷ 100 − 1 = −25% | Our arithmetic; quant-trading-math level 4.5 ("+50% then −50%: you are down 25%") |

**Picture.** One money column whose height is the rupees, with a ₹ counter running beside it. A ₹100 note drops onto
the column on frame 1 and again before the loop. A ghost outline of the ₹150 peak explains "half of a bigger number".

## `il-tipster` · the perfect record

**Topic test.** Familiar: stock tips forwarded in family and WhatsApp groups. Hidden: of 1,024 people guessing at
random, about one ends ten days with a perfect record, and the chance that at least one does is 63%. Send: the reply
to every "this tipster has never been wrong" forward.

**Script** (voice: `English_Diligent_Man`)
> Ten stock calls in a row. All ten right. · Genius? Not so fast. · Take a thousand and twenty four people who know
> nothing. · Each one just guesses: up or down. Like a coin. · After day one, about half are still perfect. · Day two,
> two fifty six. Day three, one twenty eight. · Keep going for ten days, and about one is left with a perfect record. ·
> Pure luck. The odds that at least one gets there: sixty three percent. · And the other thousand and twenty three?
> Nobody screenshots those. So when someone shows you, → *(loops to "Ten stock calls in a row…")*

| On screen | Value | Source |
| --- | --- | --- |
| 1,024 guessers, 50/50 each day | setup | Illustrative thought experiment |
| 512, 256, 128 … 1 | 1,024 ÷ 2^day (expected) | Our arithmetic; the narration says "about" |
| 63% | 1 − (1 − 1/1,024)^1,024 = 0.6323 | Our arithmetic; quant-trading-math level 2.5 (chance of at least one false win) |
| 1,023 | 1,024 − 1 | Our arithmetic; survivorship, quant-trading-math level 10.1 |

Not said on purpose: any claim about real tipsters, real groups or how often scams use this trick. We have no source
for those, so the Short stays a thought experiment.

**Picture.** A tip record ticking to 10/10 on frame 1, then a 32 × 32 grid of 1,024 dots that flicker as they guess and
grey out on each spoken day, leaving one pinned dot. The 1,023 turn red under "Nobody screenshots those"; the record
card returns for the loop.

## Policy checks (SHORTS_RULES section 5)

- O1: each has its own script, picture and finding; they share the series look, not a template.
- O5: no price data, no buy/sell/target language; the source line carries "Educational research, not investment advice
  · not SEBI-registered"; computed numbers say "our arithmetic".
- O6: each hook is paid off (₹75; 63%).
