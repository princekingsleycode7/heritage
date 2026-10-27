"""Inspect downloaded brand images: dimensions + contact sheets for visual review."""
from PIL import Image
import os

PUB = "/home/z/my-project/public"
files = ["raw-21.jpg", "raw-08.jpg", "raw-07.jpg", "raw-13.jpg", "raw-06.jpg",
         "raw-26.jpg", "raw-22.jpg", "raw-20.jpg", "raw-18.jpg"]

infos = []
for f in files:
    p = os.path.join(PUB, f)
    im = Image.open(p)
    infos.append((f, im.size, im.mode))
    print(f"{f}: {im.size[0]}x{im.size[1]} {im.mode}")

# Contact sheet 1: products (first 5), Contact sheet 2: community (last 4)
def contact_sheet(names, out, cols=3, cell=420):
    rows = (len(names) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * cell, rows * cell), (24, 24, 24))
    from PIL import ImageDraw
    d = ImageDraw.Draw(sheet)
    for i, n in enumerate(names):
        im = Image.open(os.path.join(PUB, n)).convert("RGB")
        im.thumbnail((cell - 12, cell - 40))
        x = (i % cols) * cell + (cell - im.width) // 2
        y = (i // cols) * cell + 4
        sheet.paste(im, (x, y))
        d.text(((i % cols) * cell + 10, (i // cols) * cell + cell - 28),
               f"{i}: {n} {Image.open(os.path.join(PUB, n)).size}", fill=(255, 210, 120))
    sheet.save(out, quality=88)
    print("saved", out, sheet.size)

contact_sheet(files[:5], os.path.join(PUB, "sheet-products.jpg"))
contact_sheet(files[5:], os.path.join(PUB, "sheet-community.jpg"), cols=2)
