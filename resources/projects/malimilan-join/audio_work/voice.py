# Voice stem: each recording placed at its `at` time from the VO block in scenes.js (word times are measured from the file start).
# Gentle 70 Hz high-pass, end trimmed, level-matched to -16 LUFS per line. No compression, no time-stretching.
# Lines 8 and 9: extra silence added inside an existing pause, so the picture has time to show the notices / fill the form.
import json, re, subprocess, sys, numpy as np
SR = 48000
src = open('scenes.js', encoding='utf8').read(); AT = [float(x) for x in re.findall(r'\{ at: ([\d.]+), dur', src)]; DUR = [float(x) for x in re.findall(r'at: [\d.]+, dur: ([\d.]+)', src)]; END = float(re.search(r'const END = ([\d.]+)', src)[1])
GAP = {8: (4.38, 0.6), 9: (5.45, 0.4)}   # line: (cut point inside the pause, silence added)
def dec(p, ch=1, af='anull'): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', af, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
def wav(p, x):
    x = np.repeat(x[:, None], 2, 1) if x.ndim == 1 else x
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', p], input=x.astype(np.float32).tobytes(), check=True)
def meas(p):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True, encoding='utf8').stderr
    j = json.loads(re.findall(r'\{[^{}]*"input_i"[^{}]*\}', e)[-1]); return float(j['input_i']), float(j['input_tp'])
def ramp(x, a=0.004, b=0.05):
    n, m = int(a * SR), int(b * SR); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x
if __name__ == '__main__':
    out = np.zeros(int(END * SR)); info = []
    for i in range(1, 11):
        x = dec(f'audio/{i:02d}.mp3', 1, 'highpass=f=70')
        if i in GAP: c, g = GAP[i]; k = int(c * SR); x = np.concatenate([ramp(x[:k], 0.001, 0.03), np.zeros(int(g * SR)), ramp(x[k:], 0.03, 0.001)])
        x = x[:int((DUR[i - 1] + 0.12) * SR)]; x = ramp(x); wav('audio_work/_t.wav', x); l, tp = meas('audio_work/_t.wav'); g = -16 - l; x = x * 10 ** (g / 20)
        e = np.convolve(np.abs(x), np.ones(240) / 240, 'same'); on = int(np.argmax(e > e.max() * 0.06)) / SR; a = int(AT[i - 1] * SR); out[a:a + len(x)] += x
        info.append({'line': i, 'at': AT[i - 1], 'onset': round(AT[i - 1] + on, 3), 'end': round(AT[i - 1] + DUR[i - 1], 2), 'lufs_in': l, 'gain': round(g, 1), 'peak_after': round(tp + g, 1)}); print(info[-1])
    wav('audio_work/stem_voice.wav', out); json.dump(info, open('audio_work/voice_lines.json', 'w')); print('voice stem', meas('audio_work/stem_voice.wav'))
