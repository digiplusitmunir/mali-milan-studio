# Music bed, ducking and masters.  py audio_work/master.py <silent video>
import json, subprocess, sys, numpy as np
from voice import dec, wav, meas, SR, END
M = 'audio/Rajasthani Folk Music Taking You Back to Joyful Times Festive Music (1).mp3'
STARTS = {'main': 151.60, 'alt1': 127.60, 'alt2': 180.40}   # 20 ms before a downbeat; strong beats come every 4.8 s (about 100 BPM)
LV = json.load(open('audio_work/voice_lines.json')); N = int(END * SR); t = np.arange(N) / SR
voice = dec('audio_work/stem_voice.wav', 2).reshape(-1, 2)[:N]; sfx = dec('audio_work/stem_effects.wav', 2).reshape(-1, 2)[:N]
def smooth(a, b, x): k = np.clip((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k)
# 35% amplitude = -9.1 dB against the voice loudness; a further 5.5 dB down while a line is spoken. Gaps under 0.9 s stay down, so it never pumps.
seg = []
for l in LV:
    if seg and l['onset'] - seg[-1][1] < 0.9: seg[-1][1] = l['end']
    else: seg.append([l['onset'], l['end']])
duck = np.zeros(N)
for a, b in seg: duck = np.maximum(duck, smooth(a - 0.35, a, t) * (1 - smooth(b + 0.05, b + 0.7, t)))
gain = 10 ** (-5.5 * duck / 20); fade = smooth(-0.01, 0.35, t) * (1 - smooth(END - 2.5, END - 0.05, t)); print('ducked', [[round(a, 2), round(b, 2)] for a, b in seg])
vl = meas('audio_work/stem_voice.wav')[0]
def bed(s):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(s), '-t', str(END), '-i', M, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).astype(float)
    wav('audio_work/_m.wav', x); l = meas('audio_work/_m.wav')[0]; y = np.zeros((N, 2)); y[:len(x)] = x[:N]; print(f'music {s}: {l} LUFS as recorded'); return y * 10 ** ((vl - l) / 20) * 0.35 * (gain * fade)[:, None]
def master(x, out):
    wav('audio_work/_x.wav', x); g = -14 - meas('audio_work/_x.wav')[0]; lim = 0.80
    for _ in range(8):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio_work/_x.wav', '-af', f'volume={g:.2f}dB,aresample=192000,alimiter=limit={lim:.4f}:attack=3:release=80:level=disabled,aresample=48000', '-c:a', 'pcm_s24le', out], check=True)
        l, tp = meas(out)
        if tp > -1.5: lim *= 10 ** ((-1.6 - tp) / 20); continue
        if abs(l + 14) > 0.15: g += -14 - l; continue
        break
    print(out, 'LUFS', l, 'TP', tp, 'gain', round(g, 2))
b = {k: bed(s) for k, s in STARTS.items()}; wav('audio_work/stem_music.wav', b['main'])
def rms(x, m): return 10 * np.log10((x[m] ** 2).mean() + 1e-12)
sp = np.zeros(N, bool)
for l in LV: sp |= (t > l['onset']) & (t < l['end'])
gp = (duck < 0.02) & (t > 0.4) & (t < END - 2.6); print('during speech: voice rms', round(rms(voice, sp), 1), 'music', round(rms(b['main'], sp), 1), 'effects', round(rms(sfx, sp), 1), '| gaps: music', round(rms(b['main'], gp), 1), f'({gp.sum() / SR:.1f} s of gap)')
master(voice + b['main'] + sfx, 'audio_work/mix_main.wav'); master(voice + b['main'], 'audio_work/mix_voice_music.wav'); master(voice, 'audio_work/mix_voice.wav')
for k in ('alt1', 'alt2'): master(voice + b[k], f'audio_work/mix_{k}.wav')
