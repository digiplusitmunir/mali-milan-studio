---
name: setup-check
description: Check that this computer has everything the Mali Milan video kit needs (Node, Chrome, FFmpeg, Python packages, Whisper, HyperFrames plugin, Playwright and ElevenLabs MCP servers) and run a test render. Use after installing, or when a render or voiceover step fails with a missing tool.
disable-model-invocation: true
---

# Setup check

Run each check, then report a table: item | found (version/path) | OK or what to do. Do not install anything without
asking; give the exact install command from the studio README instead.

1. `node --version` (22 or newer), `ffmpeg -version`, `ffprobe -version`, `git --version`.
2. Chrome: `C:/Program Files/Google/Chrome/Application/chrome.exe` or `/Applications/Google Chrome.app`, or `$CHROME`.
3. Python (`py` on Windows, `python3` elsewhere): `-c "import numpy, scipy, PIL, cv2; print('ok')"`.
4. Whisper: `$WHISPER_PY`, else `~/.claude/tools/whisper-venv` (Scripts/python.exe or bin/python) with
   `-c "import whisper"`.
5. `uvx --version` (needed for the ElevenLabs and yt-dlp servers).
6. MCP: is a Playwright browser tool available? Is an ElevenLabs tool available (a name containing `elevenlabs`)? Is a
   yt-dlp tool available (a name containing `yt-dlp`, e.g. get_video_info)? The first start downloads it from GitHub. If the
   ElevenLabs one fails, the API key is probably empty: `/plugin` → mali-milan-creator → configure.
7. HyperFrames: is the `hyperframes` skill available? If not: `claude plugin marketplace add heygen-com/hyperframes`
   then `claude plugin install hyperframes@hyperframes`.
8. Studio folder: does `${CLAUDE_PROJECT_DIR}` contain `resources/CONTEXT.md` and `playbook/PLAYBOOK.md`?
9. Test render: copy `${CLAUDE_PLUGIN_ROOT}/kit/starter` to a scratch folder and run
   `node render.mjs video starter.html out/silent.mp4 --scale 1 --fps 24 --gpu`; then ffprobe it (expect 1080×1920,
   24 fps, about 8 s). Delete the scratch folder afterwards.
