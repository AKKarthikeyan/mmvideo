# Map + Vox: the map-story format with Vox-doc cut-ins

First used in GR01 "The Rupees India Wouldn't Take" (Indica Atlas, 8 Dec 2026). AK chose this cut over the pure map story.

## What it is
- One engraved paper map, drawn in code, is the main stage (the map-story-collage look: a flying camera, halftone cut-outs, yellow paint, marker ink and ransom letters).
- On the few beats that rest on a **document** or a **number**, a full-frame Vox-doc cut-in slides in from the right over 8 frames, holds, then slides out to the left:
  - **Doc page:** a paper page on a desk, with the quote typeset word for word, a header naming the source, and a footer with the scan locator. A yellow highlighter sweeps the key phrase on its spoken word, a chisel nib rides the stroke, and a slow 3.5% push keeps the frame moving.
  - **Number card:** dark ink background with a big Anton number that counts on its word (for example Rs 4.76 → Rs 7.50 → -36.5%), plus a kicker and a source line.
- In GR01 that came to five cut-ins, about 45 s of the 3:14 film. Everything else stays on the map.

## How to use it
- Code: `gr01/`. `GR01_MIX=1 python render.py` renders the Map + Vox cut to `out_mix/`. Without the variable you get the pure map cut in `out/`.
- Cut-ins live in `CUTS` in `mapscene.py`. Each one has `a` and `b` (beat-start frames), a header, paragraphs, a footer, and `hl`: a list of `(phrase, cue frame)` pairs. `num=True` gives the number card (`_num_frame`).
- Pick cut-in beats where the narration quotes a source or says a number. Keep the map for places and movement.
- Quotes must be word for word from a primary source. Typeset text is used, not scans, unless the scan images are downloaded with AK's OK.

## Not in git
- `geo/` (Natural Earth), `fonts/` (Google Fonts) and `atlas_cache/`: fetch them as described in `gr01/README.md`.
- Voice (`*.mp3`), renders (`out/`, `out_mix/`) and the CC0 sound files (`sfx/*.wav`; the repo ignores .wav, and `sfx/LICENCES.txt` says where to get them).
- Python: the `~/.venvs/mflux` venv (numpy, opencv-python, Pillow). Render time is about 2 min for 3:14 on 4 workers.

## Lessons
- `cue(b, "no")` also matches "notes", because matching is by prefix. Pass `nth=` when a shorter word is the prefix of an earlier one.
- Never leave a title card empty: its first line types at once (`min(at, s + 8)`).
- Keep ransom-letter dates at x ≤ 1350 in 16:9, or they run off the right edge.
