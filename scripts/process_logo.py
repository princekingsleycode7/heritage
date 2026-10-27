#!/usr/bin/env python3
"""Process the Imperial Treasures logo:
1. logo-mark.png — circular crop of the medallion (father & son crafting the crown),
   transparent outside the circle, for the nav / footer / menu sheet.
2. logo-full.png — full logo with near-black background made transparent (for the
   House/legacy section on the cosmic background).
"""
from PIL import Image, ImageDraw, ImageFilter

SRC = "/home/z/my-project/public/brand/logo-raw.jpg"
OUT_MARK = "/home/z/my-project/public/brand/logo-mark.png"
OUT_FULL = "/home/z/my-project/public/brand/logo-full.png"

img = Image.open(SRC).convert("RGBA")
w, h = img.size  # 640x640
print("source:", img.size)

# ── 1. Circular medallion mark ─────────────────────────────
# Tight crop around the father & son crafting the crown (inner composition),
# avoiding the wordmark band below (y >= ~370).
SS = 4
SIZE = 340
cx, cy, r = 320, 192, 168  # centre + radius in source coords
left, top = cx - r, cy - r
crop = img.crop((left, top, cx + r, cy + r)).resize((SIZE, SIZE), Image.LANCZOS)

mask = Image.new("L", (SIZE * SS, SIZE * SS), 0)
d = ImageDraw.Draw(mask)
d.ellipse((4 * SS, 4 * SS, SIZE * SS - 4 * SS, SIZE * SS - 4 * SS), fill=255)
mask = mask.resize((SIZE, SIZE), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.8))

mark = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
mark.paste(crop, (0, 0), mask)
mark.save(OUT_MARK)
print("mark saved:", OUT_MARK, mark.size)

# ── 2. Full logo, black background -> transparent ──────────
full = img.copy()
px = full.load()
# threshold: near-black pixels become transparent; keep gold detail
for y in range(h):
    for x in range(w):
        r, g, b, a = px[x, y]
        lum = 0.299 * r + 0.587 * g + 0.114 * b
        if lum < 34:
            px[x, y] = (r, g, b, 0)
        elif lum < 60:
            # soften the transition ring
            alpha = int((lum - 34) / 26 * 255)
            px[x, y] = (r, g, b, alpha)
full.save(OUT_FULL)
print("full saved:", OUT_FULL, full.size)
