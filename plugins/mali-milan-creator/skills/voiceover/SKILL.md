---
name: voiceover
description: Write or rewrite a Mali Milan script, caption, tagline or on-screen lines (Hindi or English), or generate a voiceover with ElevenLabs and measure its word timings with Whisper. Use when someone asks only for words or a voice, not a whole video.
argument-hint: what to write or voice
---

Delegate to the `mali-milan-creator:script-voice` agent with the Agent tool. Pass it the request verbatim, any file paths
and earlier decisions from this conversation, and these paths:
- KIT: `${CLAUDE_PLUGIN_ROOT}/kit` (Whisper timing script: `kit/starter/vo_timing.py`)
- STUDIO: the mali-milan-studio folder (normally `${CLAUDE_PROJECT_DIR}`; it has `resources/CONTEXT.md`)

Request: $ARGUMENTS

When the agent returns at a gate (angle choice, script approval, credits, test line), show the user what it returned and
its question, then wait. Continue the same agent with SendMessage when the user answers. Credits are spent only after an
explicit yes from the user.
