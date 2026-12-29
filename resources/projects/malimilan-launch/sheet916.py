# 9:16 contact sheet: py sheet916.py <dir> <out.jpg> [cols] [tile_w]
import sys, glob, os
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 8; tw = int(sys.argv[4]) if len(sys.argv) > 4 else 270
fs = sorted(glob.glob(os.path.join(d, '*.jpg')), key=lambda p: float(os.path.basename(p)[:-4])); th = tw * 16 // 9
rows = (len(fs) + cols - 1) // cols; sheet = Image.new('RGB', (cols * tw, rows * (th + 22)), (30, 30, 30)); dr = ImageDraw.Draw(sheet)
for i, f in enumerate(fs):
    im = Image.open(f).convert('RGB').resize((tw, th), Image.LANCZOS); x, y = (i % cols) * tw, (i // cols) * (th + 22)
    sheet.paste(im, (x, y + 22)); dr.text((x + 4, y + 5), os.path.basename(f)[:-4] + 's', fill=(255, 255, 255))
sheet.save(out, quality=88); print(out, len(fs))
