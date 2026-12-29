# Mix a 30 s music section under the SFX stem, normalise to about -14 LUFS (true peak <= -1.2 dBTP), mux onto the silent master.
# Usage: py music_mix.py <music file> <start s> <out.mp4> [music_lufs=-18]
import subprocess, json, re, sys, os
OUT = 'out'; SFX = os.path.join(OUT, 'Postcard Travel Club - SFX.wav'); VID = os.path.join(OUT, 'Postcard Travel Club - launch 4K (silent).mp4')
def run(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
def meas(path):
    err = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(re.findall(r'\{[^{}]*"input_i"[^{}]*\}', err)[-1]); return float(j['input_i']), float(j['input_tp'])
music, start, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]; target_music = float(sys.argv[4]) if len(sys.argv) > 4 else -18
base = os.path.splitext(out)[0]; bed, mix, fin = base + '_bed.wav', base + '_mix.wav', base + '_final.wav'
run('-ss', str(start), '-t', '30', '-i', music, '-af', 'afade=t=in:d=0.8,afade=t=out:st=27.3:d=2.7', '-ar', '48000', '-ac', '2', bed)
i, tp = meas(bed); g = target_music - i
run('-i', bed, '-i', SFX, '-filter_complex', f'[0:a]volume={g:.2f}dB[m];[1:a]aresample=48000[s];[m][s]amix=inputs=2:normalize=0:duration=first[x]', '-map', '[x]', '-ar', '48000', mix)
i2, tp2 = meas(mix); g2 = min(-14 - i2, -1.2 - tp2)
run('-i', mix, '-af', f'volume={g2:.2f}dB', fin); i3, tp3 = meas(fin)
run('-i', VID, '-i', fin, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-shortest', out)
for f in (bed, mix): os.remove(f)
print(f'{os.path.basename(out)}: music gain {g:+.1f} dB, final {i3:.1f} LUFS, true peak {tp3:.1f} dBTP')
