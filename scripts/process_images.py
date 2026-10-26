"""Process brand images:
- Products: center/focal crops to consistent 4:5 for shop/rack cards
- Community: auto-detect & crop the actual photo out of phone screenshots
Outputs to public/products + public/community + verification sheets.
"""
from PIL import Image
import os

PUB = "/home/z/my-project/public"
PROD = os.path.join(PUB, "products")
COMM = os.path.join(PUB, "community")
os.makedirs(PROD, exist_ok=True)
os.makedirs(COMM, exist_ok=True)


def crop_to_ratio(im, ratio_wh, y_bias=0.5, x_bias=0.5):
    """Crop to given w/h ratio around a focal bias (0=top/left, 1=bottom/right)."""
    w, h = im.size
    target = ratio_wh
    cur = w / h
    if cur > target:  # too wide -> trim width
        nw = int(h * target)
        x0 = int((w - nw) * x_bias)
        box = (x0, 0, x0 + nw, h)
    else:  # too tall -> trim height
        nh = int(w / target)
        y0 = int((h - nh) * y_bias)
        box = (0, y0, w, y0 + nh)
    return im.crop(box)


def save(im, path, q=86):
    im.convert("RGB").save(path, quality=q, optimize=True, progressive=True)
    print(f"  saved {os.path.basename(path)} {im.size}")


# ── Products → 4:5 ──────────────────────────────────────────────
print("Products:")
jobs = [
    # (src, out, y_bias, x_bias)
    ("raw-21.jpg", "ade-sovereign.jpg", 0.30, 0.5),  # keep finial + lamp, drop some pillow
    ("raw-08.jpg", "ade-ancestor.jpg", 0.45, 0.5),   # staff head bottom-left, near 4:5 already
    ("raw-07.jpg", "ade-coral.jpg", 0.55, 0.5),      # keep fur brim, trim sky
    ("raw-13.jpg", "ade-crimson.jpg", 0.45, 0.5),
    ("raw-06.jpg", "ade-jade.jpg", 0.30, 0.5),       # keep finial top
]
for src, out, yb, xb in jobs:
    im = Image.open(os.path.join(PUB, src))
    save(crop_to_ratio(im, 4 / 5, yb, xb), os.path.join(PROD, out))


# ── Community ───────────────────────────────────────────────────
print("Community:")


def detect_photo(im, thresh=238, min_run=80):
    """Find the largest contiguous block of non-white rows (photo inside a screenshot)."""
    g = im.convert("L")
    w, h = g.size
    px = g.load()
    row_mean = [sum(px[x, y] for x in range(0, w, 4)) / len(range(0, w, 4)) for y in range(h)]
    runs, start = [], None
    for y, m in enumerate(row_mean + [255]):
        if m < thresh and start is None:
            start = y
        elif m >= thresh and start is not None:
            if y - start >= min_run:
                runs.append((start, y))
            start = None
    return max(runs, key=lambda r: r[1] - r[0]) if runs else (0, h)


# raw-26 + raw-20 are phone screenshots -> extract the photo region
for src, out in [("raw-26.jpg", "set-01.jpg"), ("raw-20.jpg", "set-03.jpg")]:
    im = Image.open(os.path.join(PUB, src))
    y0, y1 = detect_photo(im)
    pad = 2
    y0 = max(0, y0 + pad)
    y1 = min(im.height, y1 - pad)
    save(im.crop((0, y0, im.width, y1)), os.path.join(COMM, out))
    print(f"    detected rows {y0}..{y1} in {src}")

# raw-22 (landscape event) + raw-18 (throne portrait) — crop mildly
im22 = Image.open(os.path.join(PUB, "raw-22.jpg"))
save(crop_to_ratio(im22, 3 / 2, 0.35, 0.42), os.path.join(COMM, "set-02.jpg"))  # keep the oba left-of-center
im18 = Image.open(os.path.join(PUB, "raw-18.jpg"))
save(crop_to_ratio(im18, 3 / 4, 0.35, 0.5), os.path.join(COMM, "set-04.jpg"))


# ── Verification sheets ─────────────────────────────────────────
from PIL import ImageDraw

def sheet(paths, out, cols, cell=380):
    rows = (len(paths) + cols - 1) // cols
    s = Image.new("RGB", (cols * cell, rows * cell), (20, 20, 20))
    d = ImageDraw.Draw(s)
    for i, p in enumerate(paths):
        im = Image.open(p)
        im.thumbnail((cell - 12, cell - 34))
        x = (i % cols) * cell + (cell - im.width) // 2
        y = (i // cols) * cell + 4
        s.paste(im, (x, y))
        d.text(((i % cols) * cell + 8, (i // cols) * cell + cell - 24),
               os.path.basename(p), fill=(255, 210, 120))
    s.save(out, quality=88)
    print("sheet:", out)

sheet([os.path.join(PROD, j[1]) for j in jobs], os.path.join(PUB, "sheet-proc-products.jpg"), 3)
sheet([os.path.join(COMM, f) for f in ["set-01.jpg", "set-02.jpg", "set-03.jpg", "set-04.jpg"]],
      os.path.join(PUB, "sheet-proc-community.jpg"), 2)
