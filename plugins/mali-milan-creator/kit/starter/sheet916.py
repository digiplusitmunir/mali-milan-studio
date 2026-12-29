# Tile stills (<t>.jpg) at the true 9:16 aspect into one labelled contact sheet. Usage: py sheet916.py <dir> <out.jpg> [cols] [tileW]
import sys, glob, os
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 6; tw = int(sys.argv[4]) if len(sys.argv) > 4 else 270; th = tw * 16 // 9
fs = sorted(glob.glob(os.path.join(d, '[0-9]*.jpg')), key=lambda f: float(os.path.basename(f)[:-4]))
im = Image.new('RGB', (tw * cols, th * ((len(fs) + cols - 1) // cols)), 'white')
for i, f in enumerate(fs):
    t = Image.open(f).resize((tw, th), Image.LANCZOS); dr = ImageDraw.Draw(t); dr.rectangle([0, 0, 64, 18], fill='black'); dr.text((4, 3), os.path.basename(f)[:-4] + 's', fill='white')
    im.paste(t, ((i % cols) * tw, (i // cols) * th))
im.save(out, quality=88); print(out, len(fs), 'frames')
