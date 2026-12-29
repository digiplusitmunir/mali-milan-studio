import json, glob, numpy as np
from scipy.signal import fftconvolve
from voice import dec, meas, SR
L = json.load(open('audio_work/voice_lines.json')); v = dec('audio_work/stem_voice.wav')
for f in sorted(glob.glob('out/*(final).mp4') + glob.glob('out/*voice*.mp4')):
    m = dec(f); out = []
    for l in L:
        a, b = int(l['at'] * SR), int(l['end'] * SR); s = v[a:b]; pad = int(0.3 * SR); w = m[a - pad:b + pad]; c = fftconvolve(w, s[::-1], 'valid'); out.append(round((int(np.argmax(np.abs(c))) - pad) / SR * 1000, 1))
    print(f, 'line offsets ms', out, 'LUFS/TP', meas(f))
