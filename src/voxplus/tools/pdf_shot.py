# PDF twin of letter_shot.py (3 Dec 2026): crop a short excerpt of an official PDF (Berkshire letters 2004+, news
# releases) around an anchor phrase, render it at 3x, and record where chosen phrases sit for DocPage highlights.
#   pdf_shot.py PDF OUT.png ANCHOR LINES_BEFORE LINES_AFTER PHRASE [PHRASE ...]
# Writes OUT.png and OUT.json: {w, h, lineH, source, page, rects: {phrase: [[x, y, w, h], ...]}} in image pixels.
# Run: uv run -q -p 3.13 --with pymupdf python pdf_shot.py ...
import sys, json
import pymupdf

pdf, out, anchor, nb, na = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5])
phrases = sys.argv[6:]
SCALE = 3
doc = pymupdf.open(pdf)
for pno, page in enumerate(doc):
    hits = page.search_for(anchor)
    if hits:
        break
else:
    sys.exit("anchor not found: " + anchor)
a = hits[0]
lh = a.height * 1.18  # line pitch of body text (pdf leading is ~1.2 x glyph box)
# text column: union of text blocks on the page
blocks = [pymupdf.Rect(b[:4]) for b in page.get_text("blocks") if b[6] == 0]
x0 = min(b.x0 for b in blocks) - 6
x1 = max(b.x1 for b in blocks) + 6
y0 = a.y0 - nb * lh - 3
y1 = a.y1 + na * lh + 3
clip = pymupdf.Rect(x0, y0, x1, y1)
pix = page.get_pixmap(matrix=pymupdf.Matrix(SCALE, SCALE), clip=clip)
pix.save(out)
rects = {}
for ph in phrases:
    rs = page.search_for(ph, clip=clip)
    if not rs:
        print("WARN phrase not found:", ph, file=sys.stderr)
    # merge rects on the same line
    lines = []
    for r in rs:
        if lines and abs(lines[-1].y0 - r.y0) < 2:
            lines[-1] |= r
        else:
            lines.append(pymupdf.Rect(r))
    rects[ph] = [[(r.x0 - x0) * SCALE, (r.y0 - y0) * SCALE, r.width * SCALE, r.height * SCALE] for r in lines]
meta = {"w": pix.width, "h": pix.height, "lineH": lh * SCALE, "source": pdf.split("/")[-1], "page": pno + 1, "rects": rects}
json.dump(meta, open(out.rsplit(".", 1)[0] + ".json", "w"), indent=1)
print(json.dumps({k: len(v) for k, v in rects.items()}), meta["w"], meta["h"], "page", pno + 1)
