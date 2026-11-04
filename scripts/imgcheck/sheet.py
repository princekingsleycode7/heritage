"""Build labeled contact sheets from the downloaded reference images."""
from PIL import Image, ImageDraw, ImageFont
import os

SRC = "/home/z/my-project/scripts/imgcheck"
GROUPS = [
    ("sheet1.jpg", ["p01.jpg", "p02.jpg", "p03.jpg", "p04.jpg", "p05.jpg", "p06.jpg", "p07.jpg", "p08.jpg", "p09.jpg", "logo.jpg"]),
    ("sheet2.jpg", ["n01.jpg", "n02.jpg", "n03.jpg", "n04.jpg", "n05.jpg", "n06.jpg"]),
]

THUMB = 460
PAD = 10
LABEL_H = 34

try:
    font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 22)
except Exception:
    font = ImageFont.load_default()

for out, files in GROUPS:
    cols = 3
    rows = (len(files) + cols - 1) // cols
    W = cols * (THUMB + PAD) + PAD
    H = rows * (THUMB + LABEL_H + PAD) + PAD
    sheet = Image.new("RGB", (W, H), (18, 18, 24))
    draw = ImageDraw.Draw(sheet)
    for i, name in enumerate(files):
        path = os.path.join(SRC, name)
        try:
            im = Image.open(path).convert("RGB")
            w, h = im.size
            scale = min(THUMB / w, THUMB / h)
            im = im.resize((max(1, int(w * scale)), max(1, int(h * scale))))
        except Exception as e:
            print("ERR", name, e)
            continue
        cx = PAD + (i % cols) * (THUMB + PAD)
        cy = PAD + (i // cols) * (THUMB + LABEL_H + PAD)
        sheet.paste(im, (cx + (THUMB - im.width) // 2, cy + (THUMB - im.height) // 2))
        orig = Image.open(path)
        label = f"{name}  {orig.width}x{orig.height}"
        draw.text((cx + 4, cy + THUMB + 6), label, fill=(240, 220, 160), font=font)
    sheet.save(os.path.join(SRC, out), quality=72)
    print("saved", out, sheet.size)
