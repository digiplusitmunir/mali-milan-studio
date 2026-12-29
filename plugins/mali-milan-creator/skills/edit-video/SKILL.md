---
name: edit-video
description: Edit an existing video for Mali Milan - trim or re-cut, resize to 9:16 / 1:1 / 16:9, add Hindi or English captions, a logo bug, an end card or a lower third, swap or remix the audio, make a shorter cut-down, or re-export so it plays on all phones. Use when someone gives a video file and wants it changed rather than a new animation.
argument-hint: the video file and what to change
---

# Edit a video

Request: $ARGUMENTS

1. **Look before changing.** `ffprobe` the file (codec, size, fps, duration, audio). Make a key-frame sheet
   (`ffmpeg -i in.mp4 -vf "fps=1,scale=216:-1,tile=8x8" -frames:v 1 sheet.jpg`) and look at it. If speech matters,
   transcribe it with Whisper (`py ${CLAUDE_PLUGIN_ROOT}/kit/starter/vo_timing.py` needs a script; for a plain transcript
   run the whisper venv's `whisper <file> --language hi --word_timestamps True --output_format json`).
2. **Plan the edit** as a short numbered list (cuts with timecodes, what graphics go where, audio changes, outputs) and
   get the user's OK before rendering anything long.
3. **Work on copies** in `STUDIO/videos/<YYYY-MM-DD>-<slug>/` (STUDIO is normally `${CLAUDE_PROJECT_DIR}`). Never
   overwrite the source.
4. **Graphics** (captions, logo, end card, lower third): for anything more than plain text, delegate to the
   `mali-milan-creator:animator` agent to build an overlay (canvas page rendered with `render.mjs video … --alpha`, or
   HyperFrames), then composite with FFmpeg `overlay`. Brand fonts and logo are in `${CLAUDE_PLUGIN_ROOT}/kit/brand/`.
   Captions in Hindi use Anek Devanagari; check shaping in a full-size still.
5. **Reframe to 9:16** without black bars: blurred-fill background
   (`split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=20[bg];[b]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2`)
   or a subject-centred crop. Keep text inside the safe zone (x 120–888, y 288–1248).
6. **Audio**: only licensed music (see the playbook). Normalise the final to about −14 LUFS, true peak ≤ −1.2 dBTP.
7. **Export** with the all-devices settings from the playbook (yuv420p, tv range, bt709, H.264 high@4.1, AAC 48 kHz,
   +faststart), verify with ffprobe, and look at one decoded frame. Report paths and what was checked.
