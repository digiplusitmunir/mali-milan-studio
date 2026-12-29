# Mali Milan: context for every video

Read this before writing a script or planning scenes. Keep it up to date: when the app or the facts change, edit this file
(and say so in the playbook), so all four of us work from the same facts.

## What Mali Milan is
- **Rajasthani Mali Milan** is a community app for the Rajasthani Mali samaj. People find their Samaj, join it, and stay
  connected: notices on the Samaj wall, events and a calendar, birthdays, the committee (कार्यकारिणी), a family tree
  (वंश वृक्ष), and a Bhakti section.
- Public address: **mali-milan.in** (shown on end cards; spoken as "माली मिलन डॉट इन" if ever spoken).
- The app opens in **Hindi by default**. Videos for members are in Hindi; launch-style brand films may use English
  headlines with a Hindi line on the end card.

## Who watches
- Elders of the samaj, and their grown children who often register for them.
- Seen first on **WhatsApp** (forwards and status), then Instagram Reels / Facebook.
- Many watch **muted, on small phones**: big text, one action per scene, slow pace, nothing glitchy.

## Verified app flow (walked on a demo copy, 16 Dec 2026; screenshots in `projects/malimilan-join/reference/`)
1. A Samaj's link opens that Samaj's page in Hindi. Button: "जुड़ने के लिए लॉगिन करें".
2. "अपने मोबाइल नंबर से आगे बढ़ें": field "मोबाइल नंबर", +91, button "कोड भेजें".
3. Code by SMS; it confirms by itself when complete ("कोड की पुष्टि करें"). **No password.**
4. "आप यहां नए हैं / अपने बारे में बताएं। इसमें लगभग दो मिनट लगते हैं।"
   Required: पहला नाम, पिता का नाम, पिता का गोत्र (a list), सरनेम, लिंग, जन्म तिथि, वर्तमान निवास (शहर),
   मूल निवास (गांव या कस्बा), आपकी फ़ोटो (clear face, checked by the app), consent tick.
   Optional: कुंठ नाम, वेरा नाम. Button "मेरी प्रोफ़ाइल बनाएं".
5. "स्वागत है, <name>", "आपकी सदस्यता आईडी RMM…", then the card "अब: अपने समाज से जुड़ें" with "जुड़ें".
   This card appears only when the person came from a Samaj's link (or close family is already a member).
6. Toast: "अनुरोध भेज दिया गया। समाज की कार्यकारिणी इसे देखेगी।" The committee can accept or send it back.
7. After approval: badge "सदस्य"; tabs सदस्य | समाज वॉल | जन्मदिन | अभियान | कार्यकारिणी | परिचय.
   Wall posts (सूचना / कार्यक्रम), reactions 👍 🙏 🕉️ 🌸 👏, "व्हाट्सएप पर साझा करें". Wall and members are locked until approval.
8. Bhakti: हिंदू कैलेंडर, नाम जाप, चौघड़िया, त्योहार, दैनिक भजन. **Open to everyone, even without login.**
9. Family: "पिता जोड़ें / माता जोड़ें", "रिश्तेदार जोड़ें", "प्रोफ़ाइल बनाएं जिसे मैं संभालूं". The mobile number may be left
   empty for someone without a phone. Each person gets their own सदस्यता आईडी. One mobile number = one account.
- Privacy: the mobile number and date of birth are hidden from other members by default.

## Words to use exactly as the app does
लॉगिन (no hyphen), कोड भेजें, मूल निवास, पिता का गोत्र, समाज वॉल, अनुरोध, कार्यकारिणी, जुड़ें, परिवार, सदस्य.
Numerals stay Western (0-9), as in the app. A voiceover may use a warmer word (मूल गांव) if the screen still makes sense.

## Honesty rules (these came out of real review rounds)
- Never promise approval: the committee **देखेगी** (will look at it); it does not "स्वीकार करेगी".
- "बस मोबाइल नंबर चाहिए" is only true of starting. The form also needs a photo, date of birth, father's name.
- Adding elders = adding them to your family, not a separate registration for them.
- Counts, members and reactions on screen are illustrative: mark screens "स्क्रीन केवल उदाहरण हैं।" (or "Illustrative.").
- No source or citation lines on screen. Keep fact backing in the video's notes.

## Demo data (fictional; never use real members' names or numbers)
- Person: रमेश सुरेश गहलोत (Ramesh Gehlot), gotra गहलोत, father सुरेश, city मुंबई, native धानसा, जालोर.
  Membership ID **RMM1001**. Phone masked or obviously dummy. Initials avatar "RG".
- Samaj: श्री लिखमीदासजी माली समाज सेवा संस्थान, धानसा (Shri Likhmidasji Mali Samaj Seva Sansthan, Dhansa),
  Dhansa · Jalore, Rajasthan.

## Brand kit (files in the plugin's `kit/brand/`)
- Logo: `logo/icon.svg` (flower mark: 8 saffron petals, white centre, gold centre) and `logo/emblem.png`
  (Shri Likhmidasji emblem, always round-clipped and never stretched).
- Fonts: Anek Latin (headlines, UI) and Anek Devanagari (Hindi, the Om glyph). SIL Open Font Licence.
- Palette: maroonD #4A0D12 (fields, end card), maroon #861A20 (buttons, pins), saffron #F2A20C, gold #C98200,
  ink #1D1D1F, grey #6E6E73, light #F2F2F4, cream #FBF7EF (phone stage), border #D8CDB4, terracotta #B4532A,
  tint #FDF1DB, WhatsApp green #25D366 (share pill only).
- Look: flat brand colour, soft long shadows on cards only, subtle radial fields on maroon. No lens flares, glows or
  generic gradients. Avatars are initials circles.
- End card: maroon field, emblem with white and saffron rings, "RAJASTHANI" / "Mali Milan", "अपने समाज से जुड़िए",
  a search box that types "mali-milan.in", then the CTA.

## Videos made so far (all in `videos/`, sources in `projects/`)
| Video | What | Length | Audio | Source |
|---|---|---|---|---|
| Rajasthani Mali Milan - launch | Brand launch film: globe → find your Samaj → join → wall → calendar event → family tree → end card. English headlines. | 30 s, 9:16 | Music + synth SFX, no VO | `projects/malimilan-launch/` (plan: `scene-prompt.txt`) |
| Mali Milan - aise juden (ऐसे जुड़ें) | How to join, step by step on a phone, Hindi | 61 s, 9:16 | Hindi VO (ElevenLabs) + music ducked + SFX | `projects/malimilan-join/` (`BRIEF.md`, `SCRIPT.md`, `STORYBOARD.md`) |

Both use the saas-animation canvas engine (`render.mjs`, `renderAt(t)`, one `B` timing block), 1080×1920, 24 fps.
The join video's Hindi script, voice direction and pronunciation table are in `projects/malimilan-join/SCRIPT.md`.

## Music used so far (licence not cleared)
- Launch film: an instrumental from YouTube ("Chaudhary" intro music, Coke Studio / Amit Trivedi), 4.0–34.0 s of the file.
- Join video: a "Rajasthani Folk Music" compilation downloaded from YouTube.
These tracks are **not** in this folder: they are third-party recordings with no licence on record. For new videos, use
your own track, a CC0 or properly licensed track (record the credit), or a sound added inside Instagram.

## WhatsApp caption pattern (from the join video)
```
माली मिलन से ऐसे जुड़ें 👇
[आमंत्रण लिंक]

1. लिंक खोलकर मोबाइल नंबर डालिए
2. SMS से आया कोड भरिए
3. अपना विवरण और एक साफ़ फ़ोटो लगाइए
4. "जुड़ें" दबाइए
```
