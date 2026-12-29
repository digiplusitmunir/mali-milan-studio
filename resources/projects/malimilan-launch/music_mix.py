# Music bed (Chaudhary instrumental, 4.0-34.0 s of the file) under the SFX stem, normalised toward -14 LUFS (true peak <= -1.2 dBTP).
# Usage: py music_mix.py <silent video> <sfx.wav> <out final.wav> [music_lufs=-16] [start=4.0]
import subprocess, json, re, sys, os, glob
def run(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
def meas(path):
    err = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(re.findall(r'\{[^{}]*"input_i"[^{}]*\}', err)[-1]); return float(j['input_i']), float(j['input_tp'])
vid, sfx, fin = sys.argv[1], sys.argv[2], sys.argv[3]
target = float(sys.argv[4]) if len(sys.argv) > 4 else -16; start = float(sys.argv[5]) if len(sys.argv) > 5 else 4.0
music = [f for f in glob.glob('sounds/*.mp3') if 'Chaudhary' in f][0]
base = os.path.splitext(fin)[0]; bed, mix = base + '_bed.wav', base + '_mix.wav'
run('-ss', str(start), '-t', '30', '-i', music, '-af', 'afade=t=in:d=0.3,afade=t=out:st=28.8:d=1.2', '-ar', '48000', '-ac', '2', bed)
i, tp = meas(bed); g = target - i
run('-i', bed, '-i', sfx, '-filter_complex', f'[0:a]volume={g:.2f}dB[m];[1:a]aresample=48000[s];[m][s]amix=inputs=2:normalize=0:duration=first[x]', '-map', '[x]', '-ar', '48000', mix)
i2, tp2 = meas(mix); g2 = -14 - i2; lim = 0.79   # gentle look-ahead limiter (-2 dBFS ceiling) so loudness can reach -14 without clipping
for _ in range(4):
    run('-i', mix, '-af', f'volume={g2:.2f}dB,aresample=192000,alimiter=limit={lim}:attack=2:release=60:level=disabled,aresample=48000', '-c:a', 'pcm_s24le', fin); i3, tp3 = meas(fin)
    if tp3 <= -1.2: break
    lim *= 10 ** ((-1.3 - tp3) / 20)
os.replace(bed, base + '_music_only.wav'); os.remove(mix)
print(f'music in {i:.1f} LUFS -> gain {g:+.1f} dB; final {i3:.1f} LUFS, true peak {tp3:.1f} dBTP')
