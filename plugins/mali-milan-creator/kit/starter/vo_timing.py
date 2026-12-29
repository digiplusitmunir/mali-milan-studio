# Word timings for a voiceover, measured with Whisper and aligned to the APPROVED script words.
#
#   py vo_timing.py lines.json voice_timing.json [--lang hi] [--model small] [--prompt]
#   --prompt  give Whisper the script as a hint (better spelling of names, but it can hide a missing word; off by default)
#
# lines.json: [{"id": "01", "text": "approved line", "file": "audio/01.mp3", "start_s": 0.35, "shot": 1}, ...]
#   (file paths are relative to lines.json; start_s = where the line starts in the video, default 0)
# Output: [{id, shot, text, file, start_s, duration_s, words: [{text, start, end}]}] with word times in VIDEO seconds,
# plus "heard" (what Whisper transcribed) and "mismatch" (script words Whisper heard differently: check these by ear).
#
# Whisper runs in its own venv so it doesn't clash with other Python packages. This script re-launches itself there:
# set WHISPER_PY to that python, or it uses ~/.claude/tools/whisper-venv (Scripts/python.exe or bin/python).
import json, os, re, subprocess, sys, difflib, unicodedata

def whisper_python():
    p = os.environ.get('WHISPER_PY')
    if p: return p
    base = os.path.join(os.path.expanduser('~'), '.claude', 'tools', 'whisper-venv')
    for c in (os.path.join(base, 'Scripts', 'python.exe'), os.path.join(base, 'bin', 'python')):
        if os.path.exists(c): return c
    return None

try:
    import whisper  # noqa: F401
except ImportError:
    py = whisper_python()
    if not py or os.path.abspath(py) == os.path.abspath(sys.executable):
        sys.exit('Whisper not found. Install it (see README: whisper-venv) or set WHISPER_PY.')
    sys.exit(subprocess.call([py, os.path.abspath(__file__), *sys.argv[1:]]))
import whisper

def norm(w):
    w = unicodedata.normalize('NFC', w.lower().replace('\u2019', "'"))
    return re.sub(r"[^\w']", '', w)   # keeps Devanagari letters and matras, drops punctuation like । , ? ‘ ’

def duration(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                         capture_output=True, text=True).stdout.strip()
    return float(out or 0)

def align(script_words, asr, t0, t1):
    a = [norm(w['text']) for w in asr]; b = [norm(w) for w in script_words]
    out, bad = [None] * len(script_words), []
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == 'equal':
            for k in range(j2 - j1): out[j1 + k] = (asr[i1 + k]['start'], asr[i1 + k]['end'])
            continue
        if op == 'delete': continue
        bad += script_words[j1:j2]
        if i2 > i1: s0, e0 = asr[i1]['start'], asr[i2 - 1]['end']
        else: s0 = asr[i1 - 1]['end'] if i1 > 0 else t0; e0 = asr[i1]['start'] if i1 < len(asr) else t1
        d = max(e0 - s0, 0.01) / (j2 - j1)
        for k in range(j2 - j1): out[j1 + k] = (s0 + k * d, s0 + (k + 1) * d)
    return out, bad

def main():
    args = sys.argv[1:]
    def opt(name, default):
        if name in args: i = args.index(name); v = args[i + 1]; del args[i:i + 2]; return v
        return default
    lang, model_name = opt('--lang', None), opt('--model', 'small')
    hint = '--prompt' in args
    if hint: args.remove('--prompt')
    if len(args) < 2: sys.exit(__doc__ or 'usage: vo_timing.py lines.json voice_timing.json [--lang hi] [--model small]')
    src, dst = args
    lines = json.load(open(src, encoding='utf-8')); root = os.path.dirname(os.path.abspath(src))
    model = whisper.load_model(model_name); result = []
    for ln in lines:
        f = os.path.join(root, ln['file']); st = float(ln.get('start_s', 0)); dur = duration(f)
        r = model.transcribe(f, language=lang, word_timestamps=True, fp16=False, initial_prompt=ln['text'] if hint else None)
        asr = [{'text': w['word'].strip(), 'start': w['start'], 'end': w['end']} for s in r['segments'] for w in s.get('words', [])]
        sw = ln['text'].split(); times, bad = align(sw, asr, 0.0, dur)
        words = [{'text': w, 'start': round(st + s, 3), 'end': round(st + e, 3)} for w, (s, e) in zip(sw, times)]
        result.append({'id': ln['id'], 'shot': ln.get('shot'), 'text': ln['text'], 'file': ln['file'], 'start_s': st,
                       'duration_s': round(dur, 3), 'words': words, 'heard': r['text'].strip(), 'mismatch': bad})
        print(f"{ln['id']}: {dur:.2f}s, {len(words)} words" + (f", CHECK: {' '.join(bad)}" if bad else ''))
    json.dump(result, open(dst, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('wrote', dst)

if __name__ == '__main__':
    main()
