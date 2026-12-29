---
name: save-learnings
description: After a Mali Milan video is finished (or a review round taught something), save what worked - settings, style, dos and don'ts - to the team's shared playbook, so the next video is faster and more consistent for everyone.
disable-model-invocation: true
argument-hint: optional notes on what worked or didn't
---

# Save what worked

The shared memory is `STUDIO/playbook/PLAYBOOK.md` (STUDIO is normally `${CLAUDE_PROJECT_DIR}`). Every teammate's
animator agent reads it at the start of each job. It lives in the shared studio folder, not in the plugin, so updates to
the plugin never wipe it and everyone sees the same lessons.

Notes from the user: $ARGUMENTS

1. Collect the learnings: the animator's end-of-job "learnings" list, the user's notes, and what changed between versions
   in this conversation (notes the user gave, settings that were changed, things they rejected).
2. Keep only what will change a future video. Drop one-off details. Each item names the concrete setting, value or rule
   ("text holds at least 1.8 s for elders", "dhol tracks above 120 bpm felt rushed"), and why if it isn't obvious.
3. Show the user the entry you'd add, and which existing rule (if any) it would change. Wait for their OK.
4. Add it under `## Log` as the newest entry:
   ```
   ### YYYY-MM-DD · <video name> · <who>
   - Worked: …
   - Didn't: …
   - Change for next time: …
   ```
   If the user agrees a standing rule has changed, also edit that rule in the sections above the log (don't leave two
   rules that contradict each other).
5. If the lesson is a fact about Mali Milan itself (app flow, words, brand), update `STUDIO/resources/CONTEXT.md`
   instead, and say so.
6. Remind the user to sync the studio folder (git commit and push, or let the shared drive sync) so the others get it.
