# माली मिलन से ऐसे जुड़ें: production spec and storyboard (v4, locked to the voice)

62.0 s, 9:16. Look unchanged from v3 (no picture notes were given), retimed to the ten recordings in audio/. Word times were measured locally; see `VO` in scenes.js.

## 1. GLOBAL

```
Format      1080x1920, 24 fps, 62.0 s (1488 frames), 1080p only, --gpu, 2 sub-frames. Delivery copy yuv420p, level 4.1, faststart.
Engine      saas-animation page contract, forked from ../malimilan-launch (original untouched).
Files       core.js helpers, people, hand | worlds.js ten backgrounds | ui.js phone and screens | scenes.js timing, camera, scenes
Layout      y 274 label "स्क्रीन केवल उदाहरण हैं।" 32 px (scene 1: y 236) | y 296-374 step pill | y 450-496 headline | y 552 small line | y 600 down phone
Phone       One constant, SHh in ui.js: screen 520 x 1120 units, body 552 x 1152, ratio 1:2.09. Body radius 74, screen radius 58.
            Wide shots x1.00-1.10: whole phone, bottom edge included. Close-ups x1.32-1.64: runs well off the bottom.
            The phone never slides behind a garland; garlands and bunting are part of the background.
Camera      Real zoom in and zoom out, one eased curve per move, each move with a reason (reach a control, reveal a result).
Focus       Saffron ring on the live control. Low controls (create, add father) lift off the screen at x1.2, so they stay large
            while the whole phone is in view. Tabs get a large callout.
Keypad      A number keypad fills the lower screen while the number and code are typed.
Tap         Hand in 0.45-0.6 s, press 0.24 s, ripple 0.5 s. `HAND = false` in scenes.js leaves only ring and ripple.
Text        By whole word: blur 10 -> 0, rise 22 px, 0.5 s, stagger 0.08 s. Typing by Hindi grapheme. Hindi is never split.
Type        Anek Devanagari + Anek Latin (same files as the launch film). Hook 132 px, headline 96 px, small line 52 px.
Palette     maroonD #4A0D12 | maroon #861A20 | saffron #F2A20C | gold #C98200 | ink #1D1D1F | grey #6E6E73 | ground #F2F2F4
            teal #0F5A5A | night #191C47 | done green #17602D. Chat only: header #0A7D62, wallpaper #EFE7DC, sent #D9FDD3, link #0B6BCB
Banned      messaging-app logo, any partner claim, Shri Likhmidasji's picture as a person's photo, "डेमो" bar, RMM1095, Borivali,
            on-screen source lines, real people's likeness
```

## 2. Scenes as built

Each scene has its own world. Link between scenes: a shape in this scene grows until it is the next one.

| # | World | Subject and action | Camera | Into the next |
|---|---|---|---|---|
| 1 | Bandhani cloth, marigold strings | Family group chat (परिवार ग्रुप): older messages, "अच्छा! लिंक भेजिए" is sent, typing dots, the invite with picture, title and blue link. Number card crosses over the older messages. Finger taps the link, the bubble darkens. | wide, then push in until the chat fills the frame | dive through the preview picture |
| 2 | Village, समाज भवन | Page loads in the browser, then the Samaj page. Large EN/हिंदी switch, letter tiles. Login tap. | wide, zoom in to the button | button floods |
| 3 | Marigold field | Number typed on the keypad, "कोड भेजें" tap | zoom in | button becomes the night |
| 4 | Night rooftops, phone tower | SMS envelope flies in, code typed, green tick beside the digits | zoom in | tick circle grows |
| 5 | Block print | Three large cards: name, gotra, map of Rajasthan to धानसा. Then the whole form scrolls past, filled, to the photo. | sideways, then zoom out to the phone | photo circle grows |
| 6 | Photo studio arch | Ramesh is framed and photographed; the picture lands in the form. "मेरी प्रोफ़ाइल बनाएं" tap. | push in, then pull out | button floods |
| 7 | Community hall | Welcome and ID, "जुड़ें" tap, "अनुरोध भेज दिया गया". The request card flies to the committee. | zoom in, then pull out | two doors close |
| 8a | Haveli courtyard | Plaque turns from "अनुरोध भेजा गया" to "सदस्य", doors open, notice and members cards. भक्ति tap. | through the doors, phone rises | tab circle grows |
| 8b | Lamps and mandala | दैनिक भजन and त्योहार tiles | slow zoom in | festival icon grows |
| 9 | Home courtyard, neem | परिवार tap, पिता जोड़ें, form filled, mobile field left empty, add. Father and mother cards join Ramesh. | zoom in, zoom out, pull away to the family | joint of the tree grows |
| 10 | Maroon end card | Emblem (the logo file), name, address typed, call to action | settles, no drift | end |

## 3. Shot table (locked)

| # | Time | On-screen line | Action on the spoken word |
|---|---|---|---|
| 1 | 0.0-6.5 | माली मिलन से / ऐसे जुड़ें | number card 3.2 |
| 2 | 6.5-10.1 | समाज का लिंक खोलें | link tap 6.4, हिंदी 8.2, login 10.0 |
| 3 | 10.1-13.6 | कदम 1 · मोबाइल नंबर डालें | typing 11.0, send 13.3 |
| 4 | 13.6-19.1 | कदम 2 · SMS वाला कोड भरें / पासवर्ड नहीं चाहिए | SMS lands 16.5, code typed 17.5 |
| 5 | 19.1-25.4 | कदम 3 · अपना विवरण भरें / लगभग 2 मिनट | name 20.0, gotra 21.4, village 23.1 |
| 6 | 25.4-29.3 | साफ़ फ़ोटो लगाएं | photo 27.3, create 29.2 |
| 7 | 29.3-36.5 | कदम 4 · “जुड़ें” दबाएं, then अनुरोध भेज दिया गया / कार्यकारिणी इसे देखेगी | join 30.9, committee 34.5 |
| 8a | 36.5-41.3 | मंज़ूरी के बाद: / सूचनाएं और सदस्य | notice 38.6, members 39.5, भक्ति tap 41.2 |
| 8b | 41.3-43.9 | भक्ति सबके लिए खुली | bhajan 42.0, festival 42.5 |
| 9 | 43.9-56.2 | घर के बड़ों को जोड़ें, then फ़ोन न हो, तो भी / इसी तरह माता को भी | परिवार 46.8, पिता 47.9, empty field 50.9, add 52.6 |
| 10 | 56.2-62.0 | माली मिलन / mali-milan.in / अपने समाज से जुड़िए | call to action 58.1 |

## 4. Changing the timing

`VO` in scenes.js holds each line's start, length and word times; `B` derives every beat. After a change: render the events and the video,
then run audio_work/voice.py, cues.py, mix.py, master.py and deliver.sh. Lines 8 and 9 have 0.6 s and 0.4 s of silence added inside a pause.

## 5. Sound

Voice about -16 LUFS per line. Music at 35% amplitude of the voice level in the gaps, 5.5 dB lower under speech. 34 soft synth effects,
one frame after the picture. Master -14 LUFS. No captions of the voiceover.

## 6. Where the picture differs from the script or the app

- The invite is assumed to be a Samaj's own page link. Change `DATA.url` and the titles in ui.js if it is something else.
- The parent form also needs जन्म वर्ष; 1958 is filled in. Optional form fields are left out, and the app's type is enlarged.
- Mother is not filled in step by step: her पिता का गोत्र is her own father's. "इसी तरह माता को भी" covers her.
- Lines added beyond SCRIPT.md: "कार्यकारिणी इसे देखेगी", "इसी तरह माता को भी", "खाली छोड़ सकते हैं", and the chat messages.
- Number is masked (98XXX XXXXX). The code has 6 digits, the app's default; the live SMS service may differ.

## 7. Licences

Anek fonts: the launch film's files. Rajasthan outline: Natural Earth, public domain. Emblem: the existing logo file.
Everything else is drawn in code for this film. No credit line is needed.
