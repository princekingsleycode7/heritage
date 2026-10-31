"""Contact sheet of every candidate book-cover image for the archive shelf."""
from PIL import Image, ImageDraw, ImageFont
import os

CANDIDATES = [
    "/hero/diaspora-royalty.jpg",
    "/community/set-01.jpg", "/community/set-02.jpg",
    "/community/set-03.jpg", "/community/set-04.jpg",
    "/lookbook/lb-woman.jpg", "/lookbook/lb-kente-man.png", "/lookbook/story-craft.jpg",
    "/products/bolar-1.jpg", "/products/bolar-2.jpg", "/products/bolar-3.jpg",
    "/products/ade-sovereign.jpg", "/products/ade-ancestor.jpg", "/products/ade-coral.jpg",
    "/products/ade-crimson.jpg", "/products/ade-jade.jpg", "/products/ade-royal.jpg",
    "/products/sankofa-crown.jpg", "/products/oba-emblem.jpg", "/products/zuri-velvet.jpg",
    "/products/iyawo-ivory.jpg", "/products/osun-bronze.jpg", "/products/nefertiti-kufi.jpg",
    "/products/accessories/sc-cufflinks.png", "/products/accessories/sc-studs.png",
    "/products/accessories/sc-tiebar.png", "/products/accessories/sc-giftset.png",
    "/products/gallery/sovereign-angle.png", "/products/gallery/sovereign-detail.png",
    "/products/gallery/ancestor-angle.png", "/products/gallery/ancestor-detail.png",
    "/products/gallery/coral-angle.png", "/products/gallery/coral-detail.png",
    "/products/gallery/crimson-angle.png", "/products/gallery/crimson-detail.png",
    "/products/gallery/jade-angle.png", "/products/gallery/jade-detail.png",
]

ROOT = "/home/z/my-project/public"
COLS, TH = 7, 220
PAD, LABEL_H = 6, 26
rows = (len(CANDIDATES) + COLS - 1) // COLS
cell_w = TH + PAD * 2

sheet = Image.new("RGB", (COLS * cell_w, rows * (TH + LABEL_H + PAD)), (10, 10, 12))
draw = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 13)
except Exception:
    font = ImageFont.load_default()

print(f"{len(CANDIDATES)} candidates:")
for i, rel in enumerate(CANDIDATES):
    path = os.path.join(ROOT, rel.lstrip("/"))
    x = (i % COLS) * cell_w + PAD
    y = (i // COLS) * (TH + LABEL_H + PAD) + PAD
    if not os.path.exists(path):
        print(f"  MISSING  {rel}")
        continue
    im = Image.open(path).convert("RGB")
    w, h = im.size
    im.thumbnail((TH, TH))
    sheet.paste(im, (x + (TH - im.width) // 2, y + (TH - im.height) // 2))
    name = os.path.basename(rel)
    short = rel.replace("/products/gallery/", "gal:").replace("/products/accessories/", "acc:")
    short = short.replace("/products/", "").replace("/lookbook/", "lb:").replace("/community/", "com:")
    draw.text((x, y + TH + 4), f"{i:02d} {short[:26]}", fill=(212, 177, 106), font=font)
    print(f"  {i:02d} {rel}  {w}x{h}  {os.path.getsize(path)//1024}KB")

out = "/home/z/my-project/scripts/shelf-contact.jpg"
sheet.save(out, quality=82)
print("saved", out, sheet.size)
