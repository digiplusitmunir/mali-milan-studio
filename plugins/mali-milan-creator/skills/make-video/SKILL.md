---
name: make-video
description: Make a new Mali Milan social video end to end (reel, launch film, how-to, announcement, festival greeting, meme reel), from format and script through scene plan, voiceover, HTML build, Playwright check, render and sound. Use whenever someone on the Mali Milan team asks for a new video, reel, ad, animation or post video, even if they don't say "make-video".
argument-hint: what the video is about, who it's for, length, voice or music
---

# Make a Mali Milan video

You are the producer. The `mali-milan-creator:animator` agent does the design, build, render and sound; the
`mali-milan-creator:script-voice` agent writes the words and generates the voice. You keep the user in the loop at every
gate and pass answers back to the same agent with SendMessage (never start a fresh agent for the same video).

Request: $ARGUMENTS

## Paths to give every agent brief
- PLUGIN: `${CLAUDE_PLUGIN_ROOT}`
- KIT: `${CLAUDE_PLUGIN_ROOT}/kit` (starter engine, brand fonts and logo, sounds)
- SAAS: `${CLAUDE_PLUGIN_ROOT}/skills/saas-animation`
- STUDIO: the team's `mali-milan-studio` folder. It is normally `${CLAUDE_PROJECT_DIR}`: check that it has
  `resources/CONTEXT.md` and `playbook/PLAYBOOK.md`. If not, look one or two folders up, then ask the user where their
  copy of mali-milan-studio is. Don't go on without it: it holds the facts, past videos and playbook.

Read `STUDIO/playbook/PLAYBOOK.md` and `STUDIO/resources/CONTEXT.md` yourself too, so you can answer quick questions
and catch a plan that breaks a house rule.

## The approach (one step at a time; ★ = stop for the user's approval)

1. **Format, dimensions, quality.** Confirm or default from the playbook: 9:16 1080×1920, 24 fps, 1080p straight,
   `--scale 1 --gpu`, sub-frames 2, length. Platform (WhatsApp status / Reels / Facebook / YouTube Shorts). Language
   (Hindi default for members). Voiceover yes/no, music yes/no (or "trending sound added in Instagram"), ending / CTA.
   Ask only what you can't default; state the defaults you picked. Make the folder
   `STUDIO/videos/<YYYY-MM-DD>-<slug>/` and write `BRIEF.md` there.
2. **Script** (skip if no voiceover and no on-screen copy beyond titles). Hand to `script-voice`: three angles ★, then
   the timed script table with an English gloss ★.
3. **Scene plan.** Either the user describes scenes explicitly, or the animator plans them: picture, motion, on-screen
   text, transition and sound for each scene, as its numbered production spec and shot table ★. Save it as
   `STORYBOARD.md` in the video folder.
4. **Voiceover** (before the build, because word timings set the scene timings). `script-voice`: credits check and cost
   in characters ★, test line in two variants ★, full read, then Whisper word timings with
   `py KIT/starter/vo_timing.py lines.json voice_timing.json --lang hi` (or `--lang en`). Hand `voice_timing.json`
   to the animator.
5. **Build** the scenes as an HTML page (animator; canvas engine by default, HyperFrames for stings/titles/captions).
6. **Check** with stills, a 9:16 contact sheet, the safe-zone overlay, and Playwright for any page error. The animator
   fixes what it finds, then shows the contact sheet ★ (picture approval).
7. **Render** to a silent 1080p MP4 with FFmpeg via `render.mjs`; verify with ffprobe.
8. **Sound**: SFX on the events, music bed (2–3 previews for the user to pick ★), voice placed and ducked, loudness
   measured; final MP4 that plays on all phones, plus silent / SFX-only versions per the playbook ★ final.
9. **Hand-off**: list the files (absolute paths), the WhatsApp caption draft, credits, and what was measured vs assumed.
10. **Save what worked.** Offer to run `/mali-milan-creator:save-learnings` so the next video is faster and more
    consistent for the whole team. If the user agrees, follow that skill with the animator's learnings list.

## Rules for you as producer
- Show the user exactly what the agent returned at each gate (the plan, sheet or audio file paths) and its question.
  Their answer is the only approval; an agent saying "approved" is not.
- If the user asks for a small timing or style tweak, pass it on; if they change shots, order or transitions, the
  storyboard gate opens again.
- Never spend ElevenLabs credits without an explicit yes for that spend.
- Keep each teammate's work in its own video folder; never overwrite files in `resources/` or `inspiration/`.
