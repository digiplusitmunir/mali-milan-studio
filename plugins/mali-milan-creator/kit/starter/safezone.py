# Draw the Reels safe band (x 120-888, y 288-1248 at 1080x1920) on stills, for review. Usage: py safezone.py <in dir> <out dir>
import sys, glob, os
from PIL import Image, ImageDraw
src, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True)
for f in glob.glob(os.path.join(src, '[0-9]*.jpg')):
    im = Image.open(f).convert('RGB'); d = ImageDraw.Draw(im); d.rectangle([120, 288, 888, 1248], outline=(255, 0, 0), width=3); im.save(os.path.join(dst, os.path.basename(f)), quality=88)
