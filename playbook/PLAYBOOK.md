# Mali Milan video playbook

What has worked, what has not, and the settings we use. The animator agent reads this at the start of every job.
After each finished video, run `/mali-milan-creator:save-learnings` to add what you learned (it appends a dated entry
under "Log" and updates the rules above it only when the team agrees a rule has changed).

Rules near the top beat rules further down; newer log entries beat older ones.

## House settings (defaults for every video)
- 9:16, **1080×1920, 24 fps**, rendered straight at 1080p: `node render.mjs video page.html out.mp4 --scale 1 --fps 24 --gpu`.
- Motion-blur sub-frames = 2 (page default `SUB = 2`). **No 4K**: 4K with 8 sub-frames took ~8.5 min per render and
  was too slow.
- Safe zone for Reels/WhatsApp status: keep text inside x 120–888, y 288–1248. Check with `safezone.py`.
- Frame 0 is the thumbnail: never start on black.
- Deliver: `<name> - 1080p.mp4` (final), `<name> - 1080p (silent).mp4`, and for music videos `(SFX only)`.
- Final encode must play on all phones: yuv420p, color_range tv, bt709, H.264 high@4.1, AAC 48 kHz, +faststart.

## Style
- Nothing glitchy. If an effect looks glitchy, fix it or remove it.
- Every shot turns into the next (a shape grows, floods, morphs). No cross-dissolves.
- Text appears word by word (blur to sharp plus a small rise), never letter by letter, no bounces.
- One continuous camera move per section; direction never reverses.
- Slow down: first drafts are always too fast, especially for elders. One action per scene.
- No source or citation lines on screen ("sources: …"). Keep facts and their sources in the video's NOTES.
- Illustrative UI is marked as illustrative.

## Sound
- Few, soft effects: pops, ticks, soft hits, airy whooshes only on real movement.
- **No continuous air beds, no risers, no typing sounds, no dings.**
- Launch/brand films: music + SFX, no voiceover unless asked.
- How-to videos: Hindi voiceover, music ducked ~8 dB under the voice, a few SFX.
- Meme reels: deliver SFX-only and silent versions; the trending sound is added inside Instagram.
- Mix: voice stem ≈ −16 LUFS, SFX-only stem −20 to −25 LUFS (peaks ≤ −2 dBFS), final ≈ −14 LUFS, true peak ≤ −1.2 dBTP.

## Voice
- Hindi VO (join video): warm mid-low native Hindi voice, 40–55, "a trusted person from the Samaj", not an announcer.
  2.0–2.2 words/sec. Starting settings: stability 0.55 (0.45 as the alternate), similarity 0.80, style 0.10, speed 0.95.
- English explainers used the ElevenLabs stock voice "Chris".
- One file per line. Test the hook in two variants before generating the rest. Respell hard words in the TTS text only
  (e.g. SMS → एस एम एस, कार्यकारिणी → कार्य-कारिणी).

## Process lessons
- Do the voiceover before the build: the word timings set the scene timings.
- Walk the real app (or its screenshots) before writing a how-to script. The join video's draft missed the SMS code
  step and the compulsory photo, which are exactly where elders get stuck.
- Keep every timing in one `B = {…}` block at the top of the page, so retiming is a one-line change.
- Contact sheets must be at the true 9:16 aspect (`sheet916.py`), sampled at 3–4 points through every transition.

## Log
<!-- newest first. Format:
### YYYY-MM-DD · <video name> · <who>
- Worked: …
- Didn't: …
- Change for next time: …
-->

### 2026-12-16 · Mali Milan - aise juden · (first how-to)
- Worked: Hindi VO one file per line, level-matched to −16 LUFS, placed at each line's `at` time; extra silence added
  inside existing pauses where the picture needed more time (no time-stretching).
- Worked: demo data (रमेश, RMM1001, धानसा Samaj) reused from the launch film, so the two films feel like one series.
- Change for next time: clear a licensed music track before the build; the YouTube folk compilation has no licence on record.

### 2026-12-03 · Rajasthani Mali Milan - launch · (launch film)
- Worked: key hits placed on the music's beats (~172 bpm, beat 0.348 s), all in the `B` block.
- Didn't: 4K renders were too slow. Switched to 1080p straight, 2 sub-frames.
