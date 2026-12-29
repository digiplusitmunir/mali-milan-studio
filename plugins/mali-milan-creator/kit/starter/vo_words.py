# Script-correct word timings: aligns each VO line's approved text (line['text']) to the ASR words (line['words'])
# with difflib; mismatched spans (ASR mishears like "get" for "git") are re-timed evenly across the ASR span.
# words(line) -> [{'w': script word with punctuation, 's', 'e'}]
import re, difflib
NUM = {'1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five'}
def norm(w): w = w.lower().replace('\u2019', "'"); w = re.sub(r"[^a-z0-9']", '', w); return NUM.get(w, w)
# measured from the VO waveform (20 ms RMS) where the ASR timing was off by more than a frame
OVERRIDE = {('verify', 'screenshots.'): (39.92, 40.65), ('verify', 'Wrong?'): (41.10, 41.50), ('verify', 'It'): (42.02, 42.12)}
def words(line):
    out = _words(line)
    for w in out:
        o = OVERRIDE.get((line['id'], w['w']))
        if o: w['s'], w['e'] = o
    return out
def _words(line):
    asr = line['words']; scr = line['text'].split()
    a = [norm(w['w']) for w in asr]; b = [norm(w) for w in scr]
    out = [None] * len(scr)
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == 'equal':
            for k in range(j2 - j1): out[j1 + k] = {'w': scr[j1 + k], 's': asr[i1 + k]['s'], 'e': asr[i1 + k]['e']}
        elif op in ('replace', 'insert'):
            s0 = asr[i1]['s'] if i1 < len(asr) else asr[-1]['e']; e0 = asr[i2 - 1]['e'] if i2 > i1 else s0
            if i2 == i1:   # pure insert: squeeze between neighbours
                s0 = asr[i1 - 1]['e'] if i1 > 0 else line['start']; e0 = asr[i1]['s'] if i1 < len(asr) else line['end']
            n = j2 - j1; d = (e0 - s0) / n
            for k in range(n): out[j1 + k] = {'w': scr[j1 + k], 's': round(s0 + k * d, 3), 'e': round(s0 + (k + 1) * d, 3)}
    return out
if __name__ == '__main__':
    import json, os
    VO = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio', 'vo', 'vo_timing.json'), encoding='utf-8'))
    for ln in VO['lines']: print(ln['id'], ' '.join(f"{w['w']}@{w['s']:.2f}" for w in words(ln)))
