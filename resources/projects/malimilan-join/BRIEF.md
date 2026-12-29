# Mali Milan "ऐसे जुड़ें" (how to join) - brief and verified facts

Second Mali Milan video, after `../malimilan-launch` (30 s launch film). Everything on screen and in the voice is in HINDI.
Stage now: PLAN ONLY (script + storyboard). No build, no render, no ElevenLabs credits spent until the user approves.

## Purpose and audience
Remove the "how do I do it" doubt. Viewers: elders of the Rajasthani Mali samaj, and their grown children who will do it
for them. Seen on WhatsApp first, also Reels/status. Many watch muted, on small phones: big text, one action per scene, slow.

## User's draft (about 60 s)
| Time | On screen | Voiceover |
|---|---|---|
| 0-5 | Hand holding a phone, invite link being tapped | माली मिलन से जुड़ना है? बस मोबाइल नंबर चाहिए। |
| 5-20 | Enter mobile number and log in | लिंक खोलिए, अपना मोबाइल नंबर डालिए और लॉग-इन कीजिए। सब कुछ हिंदी में है। |
| 20-35 | Name, gotra, native village | अपना नाम, गोत्र और मूल गांव भरिए। |
| 35-48 | Join request sent | अपने समाज से जुड़ने का अनुरोध भेजिए। आपकी कार्यकारिणी इसे स्वीकार करेगी। |
| 48-60 | Samaj page, notice wall | बस! अब समाज की सूचनाएं, सदस्य और भक्ति, सब एक जगह। घर के बड़ों का पंजीकरण आप ही कर दीजिए। |

Caption: माली मिलन से जुड़ने का तरीका 👇 [आमंत्रण लिंक]
User asked: plan the scenes and the Hindi script, refine where possible. Demo Samaj only, no real member's details.

## Verified real flow (walked on a local demo copy of the app, 16 Dec 2026; screenshots in `reference/`, overview `reference/sheet.jpg`)
1. `01_samaj_visitor` A link to a Samaj's own page opens it in Hindi (the default language). Button: "जुड़ने के लिए लॉगिन करें".
2. `03_phone_filled` "अपने मोबाइल नंबर से आगे बढ़ें". Field "मोबाइल नंबर", +91, hint "नंबर की पुष्टि के लिए हम SMS से कोड भेजते हैं...". Button "कोड भेजें".
3. `04_code` Code by SMS. The code confirms by itself when complete. Button "कोड की पुष्टि करें". No password.
4. `05_details_top`, `06_details_filled_full` "आप यहां नए हैं / अपने बारे में बताएं। इसमें लगभग दो मिनट लगते हैं।"
   REQUIRED: पहला नाम, पिता का नाम, पिता का गोत्र (a list), सरनेम, लिंग, जन्म तिथि, वर्तमान निवास (शहर), मूल निवास (गांव या कस्बा),
   आपकी फ़ोटो (clear face, checked by the app), consent tick. Optional: कुंठ नाम, वेरा नाम. Button "मेरी प्रोफ़ाइल बनाएं".
5. `07_after_submit` "स्वागत है, रमेश", "आपकी सदस्यता आईडी RMM1095", then card "अब: अपने समाज से जुड़ें" with the Samaj and button "जुड़ें".
   This card appears ONLY when the person came in from a Samaj's page link (or close family is already a member).
   From the home page link they would have to find the Samaj on the map themselves.
6. `08b_request_sent_settled` Toast "अनुरोध भेज दिया गया। समाज की कार्यकारिणी इसे देखेगी।" The committee can accept or send back.
7. After approval: `11_samaj_member` badge "सदस्य", tabs सदस्य | समाज वॉल | जन्मदिन | अभियान | कार्यकारिणी | परिचय.
   `12_wall_view` wall: posts (सूचना / कार्यक्रम), reactions 👍 🙏 🕉️ 🌸 👏, "व्हाट्सएप पर साझा करें". Wall and member list are locked until approval.
8. `13_bhakti` Bhakti: हिंदू कैलेंडर, नाम जाप, चौघड़िया, त्योहार, दैनिक भजन. Open to everyone, even without login.
9. Elders: `09_samaj_pending` (guide: पिता जोड़ें / माता जोड़ें), `15_add_father` "रिश्तेदार जोड़ें". Available right after registering, before approval.
   "प्रोफ़ाइल बनाएं जिसे मैं संभालूं". Mobile number may be left empty for someone without a phone. Each gets their own सदस्यता आईडी.
   This is adding them to one's family (वंश वृक्ष), not a separate registration of the elder. One mobile number = one account.
Privacy: the mobile number is hidden from other members by default; date of birth hidden.
Public address used in the launch film: mali-milan.in

## Where the draft and the app disagree (must be fixed in the script)
- "बस मोबाइल नंबर चाहिए" is true only of logging in/starting. The form also needs a photo, date of birth, father's name etc. Keep the hook's
  promise honest ("शुरू करने के लिए...").
- SMS code step is missing from the draft. It is where elders get stuck.
- Photo is compulsory and missing from the draft; people should have one ready.
- App words: लॉगिन (no hyphen), मूल निवास, पिता का गोत्र, समाज वॉल, अनुरोध, कार्यकारिणी, जुड़ें. Voice may use a warmer word (मूल गांव) if the screen still makes sense.
- "कार्यकारिणी इसे स्वीकार करेगी" promises approval. She/they "देखेगी", and on approval the wall opens.
- "घर के बड़ों का पंजीकरण आप ही कर दीजिए" in the app = add them to your family.
- Hindi numerals stay Western (0-9) as in the app.

## Fictional demo data (use these; the app's Borivali sample names must not be used if they could be real)
Person रमेश सुरेश गहलोत, gotra गहलोत; father सुरेश; city मुंबई; native धानसा, जालोर; phone shown masked or obviously dummy; membership ID RMM1001
(same as the launch film). Samaj: श्री लिखमीदासजी माली समाज सेवा संस्थान, धानसा (same as the launch film). Screens marked "स्क्रीन केवल उदाहरण हैं।".

## Standing preferences of the user
- 9:16, 1080x1920, 24 fps, 1080p straight, `--gpu`, motion-blur sub-frames 2, no 4K. Canvas engine from `../malimilan-launch` (reuse its code, palette, fonts, logo).
- Nothing glitchy. No "sources" lines on screen. No continuous air beds or risers; few soft effects.
- This video DOES have a Hindi voiceover (the user wrote one). Music under it, ducked.
- End card: typed URL search box + CTA.
