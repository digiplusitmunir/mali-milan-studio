# py review.py <video> <out.jpg>  : labelled 9:16 sheet (1 frame each 0.75 s) and a list of one-frame jumps (glitch candidates)
import cv2, sys, numpy as np
v, out = sys.argv[1], sys.argv[2]; step = float(sys.argv[3]) if len(sys.argv) > 3 else 0.75; t0 = float(sys.argv[4]) if len(sys.argv) > 4 else 0; t1 = float(sys.argv[5]) if len(sys.argv) > 5 else 1e9
c = cv2.VideoCapture(v); fps = c.get(5); n = int(c.get(7)); tiles = []; small = []; nxt = t0
for i in range(n):
    ok, f = c.read()
    if not ok: break
    t = i / fps; small.append(cv2.resize(f, (90, 160), interpolation=cv2.INTER_AREA).astype(np.int16))
    if t0 <= t <= t1 and t + 1e-6 >= nxt: im = cv2.resize(f, (216, 384), interpolation=cv2.INTER_AREA); im = cv2.copyMakeBorder(im, 20, 0, 0, 4, cv2.BORDER_CONSTANT, value=(25, 25, 25)); cv2.putText(im, f'{t:.2f}', (4, 15), 0, 0.5, (255, 255, 255), 1); tiles.append(im); nxt += step
cols = 12; rows = (len(tiles) + cols - 1) // cols; S = np.zeros((rows * 404, cols * 220, 3), np.uint8)
for k, im in enumerate(tiles): y, x = k // cols * 404, k % cols * 220; S[y:y + 404, x:x + 220] = im
cv2.imwrite(out, S, [1, 88]); d = np.array([np.abs(small[i + 1] - small[i]).mean() for i in range(len(small) - 1)])
for i in range(2, len(d) - 2):
    m = np.median([d[i - 2], d[i - 1], d[i + 1], d[i + 2]])
    if d[i] > 5 and d[i] > 2.2 * m + 2: print(f'jump at {(i + 1) / fps:.3f}s  diff {d[i]:.1f} (around {m:.1f})')
print('identical neighbours (frozen frames):', int((d < 0.005).sum()))
