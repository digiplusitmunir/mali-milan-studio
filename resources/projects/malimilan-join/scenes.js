// "How to join" film: timing, scenes, frame assembly. HAND = false leaves only the tap rings.
const HAND = true;

// ===== ALL TIMING LIVES HERE =====
// One row per voice line, locked to the recordings in audio/: at = start (s), dur = length of the speech (s), n = words,
// words = start of each word in seconds from `at` (local Whisper, snapped to the measured pauses).
// Lines 8 and 9 have 0.6 s and 0.4 s of extra silence added inside an existing pause (see audio_work/voice.py).
const VO = [
  { at: 0.35, dur: 4.78, n: 11, words: [0, 0.32, 0.6, 0.82, 1.12, 2.2, 2.98, 3.42, 3.72, 3.94, 4.2] },
  { at: 5.55, dur: 3.52, n: 9, words: [0, 0.38, 0.56, 0.78, 2.06, 2.38, 2.62, 2.86, 3.08] },
  { at: 10.75, dur: 3.85, n: 8, words: [0, 0.24, 0.72, 1.02, 1.97, 2.1, 2.42, 3.22] },
  { at: 15.1, dur: 3.45, n: 8, words: [0, 0.48, 1.12, 1.36, 2.2, 2.42, 2.74, 2.98] },
  { at: 19.5, dur: 4.49, n: 10, words: [0, 0.2, 0.5, 1.43, 1.56, 1.84, 2.3, 2.95, 3.62, 3.96] },
  { at: 26.1, dur: 2.07, n: 7, words: [0, 0.28, 0.54, 0.74, 1.08, 1.38, 1.6] },
  { at: 30.45, dur: 5.38, n: 9, words: [0, 0.22, 0.54, 2.02, 2.36, 3.3, 3.78, 4.0, 4.76] },
  { at: 36.6, dur: 7.26, n: 15, words: [0, 0.46, 0.84, 1.14, 1.86, 2.08, 2.74, 3.02, 3.46, 5.35, 5.72, 5.92, 6.38, 6.54, 6.76] },
  { at: 44.6, dur: 8.3, n: 20, words: [0, 0.22, 0.44, 0.62, 2.04, 2.36, 2.54, 2.92, 3.22, 3.5, 3.74, 4.12, 4.22, 4.48, 6.36, 6.56, 6.7, 7.5, 7.56, 7.8] },
  { at: 54.85, dur: 4.61, n: 8, words: [0, 0.84, 1.1, 2.31, 3.3, 3.52, 3.98, 4.18] } ];
const END = 62;
const w = (line, i) => { const v = VO[line - 1]; return v.words ? v.at + v.words[i] : v.at + v.dur * i / v.n; };   // when word i (0-based) of a line starts
const fin = line => VO[line - 1].at + VO[line - 1].dur;   // when a line stops
const B = (() => { const b = {};
  b.s1 = { m2: 0.75, dots: [1.15, 1.95], inv: 2.0, num: [w(1, 6) - 0.15, fin(1) - 0.05] };   // number card on "मोबाइल नंबर"
  b.s2 = { tap: w(2, 3) + 0.08 }; { const T = b.s2.tap, H = w(2, 6);   // link tap on "खोलिए", language switch on "हिंदी"
    b.s1.zoom = [fin(1) - 0.05, T - 0.15]; Object.assign(b.s2, { dive: [T + 0.14, T + 1.0], cap: T + 0.62, phone: [T + 0.97, T + 1.65], load: [T + 0.9, T + 1.55], hindi: [H, fin(2) + 0.2], push: [fin(2) + 0.15, fin(2) + 0.8], tap2: fin(2) + 0.9 }); }
  b.s3 = { flood: [b.s2.tap2 + 0.14, b.s2.tap2 + 0.85], cap: w(3, 0) - 0.1, push: [w(3, 0) - 0.1, w(3, 1) + 0.5], type: [w(3, 1), w(3, 3) + 0.5], down: [w(3, 4), w(3, 5) + 0.2], tap: w(3, 6) + 0.12 };
  b.s4 = { flood: [b.s3.tap + 0.34, b.s3.tap + 1.1], cap: b.s3.tap + 1.05, phone: [b.s3.tap + 1.05, b.s3.tap + 1.9], fly: [w(4, 0), w(4, 3) + 0.1], banner: w(4, 3), push: [w(4, 3) + 0.3, w(4, 5)], type: [w(4, 5), fin(4) - 0.1], ok: fin(4) + 0.08 };
  b.s5 = { flood: [b.s4.ok + 0.5, b.s4.ok + 1.1], cap: w(5, 0) - 0.1, name: [w(5, 2) - 0.05, w(5, 2) + 0.45], toB: [w(5, 2) + 0.5, w(5, 4) - 0.02], tapG: w(5, 5) + 0.05, pick: w(5, 5) + 0.2, toC: [w(5, 6) + 0.08, w(5, 7) + 0.03], map: [w(5, 7) - 0.05, w(5, 8) - 0.02], village: [w(5, 8), w(5, 8) + 0.45], back: [fin(5) + 0.05, fin(5) + 0.8], scroll: [fin(5) + 0.25, fin(5) + 1.4] };
  b.s6 = { flood: [b.s5.scroll[1] + 0.05, b.s5.scroll[1] + 0.75], cap: w(6, 0) + 0.1, push: [w(6, 0) + 0.25, w(6, 4) + 0.05], snap: w(6, 4) + 0.14, shrink: [w(6, 5) + 0.12, w(6, 5) + 0.87], ok: w(6, 5) + 0.87, tap: w(6, 5) + 1.72 };
  b.s7 = { flood: [b.s6.tap + 0.14, b.s6.tap + 0.82], cap: b.s6.tap + 0.75, push: [b.s6.tap + 0.75, w(7, 1) + 0.05], tap: w(7, 1) + 0.24, cap2: w(7, 1) + 0.85, pull: [w(7, 5) - 0.35, w(7, 7) + 0.05], look: w(7, 7) };
  b.s8 = { close: [fin(7) + 0.1, fin(7) + 0.65], cap: w(8, 0) - 0.1, open: [w(8, 2) + 0.1, w(8, 4) + 0.1], badge: w(8, 4) - 0.2, note: w(8, 5) - 0.1, mem: w(8, 7) - 0.1, capOut: w(8, 8) + 0.75, tap: w(8, 9) - 0.75, flood: [w(8, 9) - 0.62, w(8, 9) + 0.02], cap2: w(8, 9) - 0.08, bhajan: w(8, 9) + 0.02, fest: w(8, 11) - 0.05 };
  b.s9 = { flood: [fin(8) + 0.05, fin(8) + 0.75], cap: w(9, 1), phone: [w(9, 3) + 0.45, w(9, 4) - 0.1], tap: w(9, 4) + 0.15, sheet: [w(9, 4) + 0.3, w(9, 4) + 0.8], tapF: w(9, 8) + 0.1, form: [w(9, 8) + 0.25, w(9, 8) + 0.65], fill: [w(9, 8) + 0.7, w(9, 14) - 0.65], scroll: [w(9, 14) - 0.65, w(9, 14) - 0.05], cap2: w(9, 14) - 0.1, tapAdd: w(9, 19) + 0.2, pull: [w(9, 19) + 0.35, w(9, 19) + 1.3], father: w(9, 19) + 1.3, mother: w(9, 19) + 1.95 };
  b.s10 = { flood: [w(10, 2) + 0.2, w(10, 2) + 0.85], start: w(10, 2) + 0.45, words: w(10, 2) + 0.9, box: w(10, 3) - 0.05, type: [w(10, 3) + 0.1, w(10, 3) + 0.95], cta: w(10, 4) - 0.05, sheen: [w(10, 5), w(10, 5) + 1.4] };
  return b; })();

// ---------- headline, step pills, note ----------
const DARK = { a: '#fff', b: C.saffron, n: 'rgba(255,255,255,0.95)' }, LITE = { a: C.ink, b: C.maroon, n: '#43372F' };
const note = (g, col, y = 274) => tx(g, 'स्क्रीन केवल उदाहरण हैं।', 540, y, 32, 600, col.n, 'center');
function head(g, t, l1, a, b, col, o = {}) { words(g, l1, 540, o.y || 466, { t, in: a, out: b, font: F(700, 96), color: col.a }); }
function sub(g, t, l, a, b, col) { words(g, l, 540, 552, { t, in: a, out: b, font: F(700, 52), color: col.b, rise: 12 }); }
function pills(g, kt, n, from, a = 1) {   // कदम 1-4; the maroon pill slides from step `from` to step n as kt goes 0 -> 1
  if (a <= 0) return; const k = inOutCubic(kt), R = 25, PW = 168, GAP = 26, act = lerp(from, n, k), P = []; let x0 = 0;
  for (let i = 1; i <= 4; i++) { const wd = lerp(2 * R, PW, clamp01(1 - Math.abs(act - i))); P.push([x0, wd]); x0 += wd + GAP; }
  const left = 540 - (x0 - GAP) / 2; g.save(); g.translate(0, -20); g.globalAlpha *= a; box(g, left - 18, 316, x0 - GAP + 36, 78, 39, 'rgba(255,255,255,0.94)');
  P.forEach(([px, wd], i) => { const x = left + px, on = clamp01(1 - Math.abs(act - (i + 1))), done = i + 1 < act - 0.4; box(g, x, 330, wd, 50, 25, done ? C.greenL : C.fill); if (done && on < 0.5) tick(g, x + wd / 2, 355, 19, 1, C.green, null);
    if (on > 0) { g.save(); g.globalAlpha *= on; box(g, x, 330, wd, 50, 25, C.maroon); g.restore(); } if (on > 0.6) tx(g, 'कदम ' + (i + 1), x + wd / 2, 367, 34, 700, '#fff', 'center', (on - 0.6) / 0.4); else if (!done) tx(g, String(i + 1), x + wd / 2, 366, 30, 700, C.grey, 'center', 1 - on / 0.6); });
  g.restore();
}
// a shape that grows until it is the next scene
function flood(g, k, r, col, next) {
  if (k <= 0) return; const e = inOutCubic(k), u = e * e * (1.6 - 0.6 * e); g.save();
  if (r.circle) { g.beginPath(); g.arc(lerp(r.x + r.w / 2, 540, u), lerp(r.y + r.h / 2, 960, u), lerp(r.w / 2, 1180, u), 0, TAU); } else rr(g, lerp(r.x, -80, u), lerp(r.y, -80, u), lerp(r.w, W + 160, u), lerp(r.h, H + 160, u), lerp(r.r || 20, 60, u));
  g.fillStyle = col; g.fill(); if (r.c && k < 0.4) { g.save(); g.globalAlpha = 1 - sine(prog(k, 0.12, 0.4)); g.fillStyle = r.c; g.fill(); if (r.tick) tick(g, lerp(r.x + r.w / 2, 540, u), lerp(r.y + r.h / 2, 960, u), lerp(r.w / 2, 400, u) * 0.8, 1, '#fff', null); if (r.l) tx(g, r.l[0], lerp(r.x + r.w / 2, 540, u), lerp(r.y + r.h / 2, 960, u) + r.l[1] * 0.35, r.l[1], 700, r.l[2], 'center'); g.restore(); } g.clip(); const a = sine(prog(k, 0.3, 0.8)); if (a > 0) { const s = lerp(1.09, 1, outCubic(prog(k, 0.3, 1))), L = LAY(); const lg = L.getContext('2d'); lg.reset(); lg.setTransform(SCALE, 0, 0, SCALE, 0, 0); next(lg); g.globalAlpha = a; g.translate(540, 960); g.scale(s, s); g.drawImage(L, -540, -960, W, H); } g.restore();
}
let LAYC = null; const LAY = () => LAYC || (LAYC = mk());   // the incoming scene is drawn whole, then faded, so its layers never show through each other
const myHand = (g, t, tap, at, o = {}) => hand(g, t, tap, at, HAND ? o : { ...o, noHand: true });
const press = (t, tap) => Q(Math.sin(Math.PI * prog(t, tap - 0.08, tap + 0.18)));
const blink = t => Math.floor(t * 2.2) % 2 === 0;
const pulse = (t, a, b) => Q(fade(t, a, b, 0.25) * (0.72 + 0.28 * Math.sin((t - a) * 6)));

// ================= SCENE 1: the link arrives in the family chat =================
const zoom1 = t => inOutCubic(prog(t, ...B.s1.zoom));   // push in on the link bubble, then on through its picture
const cam1 = t => ({ x: 0, y: 0, z: 1 + 0.05 * sine(prog(t, 0, B.s1.zoom[0])) + 0.45 * zoom1(t) + 0.7 * inOutCubic(prog(t, ...B.s2.dive)), fx: 540, fy: 1040 });
const pose1 = t => { const d = inOutCubic(prog(t, ...B.s2.dive)), z = zoom1(t), e = sine(prog(t, 0, B.s1.zoom[0])), f = 1 - z; return { x: 540, y: lerp(lerp(634 - 8 * Math.sin(t * 0.8) * f, 26, z), -958, d), s: lerp(lerp(1.03 + 0.04 * e, 1.55, z), 2.8, d), ry: lerp(0.14, -0.05, e) * f, rx: 0.02 * f, rz: lerp(-0.016, 0.006, e) * f }; };
const chat1 = t => ({ m2: Q(outCubic(prog(t, B.s1.m2, B.s1.m2 + 0.35))), ty: Q(outCubic(prog(t, B.s1.dots[0], B.s1.dots[0] + 0.25)) * (1 - outCubic(prog(t, B.s1.inv, B.s1.inv + 0.3)))), dot: Q((t * 1.4) % 1) * (t < B.s1.inv + 0.4 ? 1 : 0), inv: Q(outCubic(prog(t, B.s1.inv, B.s1.inv + 0.5))), press: Q(sine(prog(t, B.s2.tap - 0.04, B.s2.tap + 0.06))), ring: pulse(t, B.s1.zoom[0] + 0.7, B.s2.tap + 0.1) });
function numberChip(g, w0, h) { shadowBox(g, 0, 0, w0, h, 34, '#fff', 0.4, 40, 16); box(g, 22, 22, 108, h - 44, 24, C.maroon); box(g, 56, h / 2 - 34, 40, 68, 9, null, '#fff', 5); g.fillStyle = '#fff'; g.fillRect(68, h / 2 + 22, 16, 5); tx(g, 'मोबाइल नंबर', 156, 64, 34, 600, C.grey); tx(g, '+91 98XXX XXXXX', 156, 118, 48, 700, C.ink); }
function scene1(g, t) {
  const cam = cam1(t), p = pose1(t), o = B.s1.zoom[0], ex = []; W1(g, t, cam); chatters(g, t, cam);
  const a = outCubic(prog(t, B.s1.num[0], B.s1.num[0] + 0.55)), b = inOutCubic(prog(t, B.s1.num[1] - 0.2, B.s1.num[1] + 0.25));   // the number card sits over the older messages, clear of the link and the typing bar
  if (a > 0.002 && b < 1) ex.push(card3('num', 560, 150, numberChip, {}, { x: lerp(1500, 540, a) - 1100 * b, y: 862, z: 70, s: 1.1, ry: lerp(0.8, -0.08, a) + 0.04 * Math.sin(t * 1.4), rz: -0.025, a: clamp01(a * 2), bias: 500 }));
  drawPhone(g, p, 'chat', chat1(t), null, ex);
  words(g, 'माली मिलन से', 540, 410, { t, in: -2, out: o, font: F(700, 132), color: '#fff' }); words(g, 'ऐसे जुड़ें', 540, 554, { t, in: -2, out: o, font: F(700, 132), color: C.saffron }); if (t < B.s2.dive[0]) { g.save(); g.globalAlpha = 1 - sine(prog(t, o, o + 0.3)); note(g, DARK, 236); g.restore(); }
  myHand(g, t, B.s2.tap, tt => onPh(pose1(Math.min(tt, B.s2.dive[0])), 262, 978), { in: 0.6, rest: 0.15, hold: 0.12 });
}

// ================= SCENE 2: the Samaj's page opens =================
const cam2 = t => ({ x: 0, y: 0, z: lerp(1.25, 1.0, sine(prog(t, B.s2.dive[0], B.s2.phone[0] + 0.5))) + 0.35 * inOutCubic(prog(t, ...B.s2.push)), fx: 540, fy: 1060 });
const pose2 = t => { const k = outCubic(prog(t, ...B.s2.phone)), b = inOutCubic(prog(t, ...B.s2.push)); return { x: 540, y: lerp(1980, 622, k) - 14 * b, s: lerp(1.06, 1.62, b), ry: lerp(-0.5, 0.1, k) * (1 - b), rx: lerp(0.3, 0, k), rz: lerp(0.08, -0.012, k) * (1 - b) }; };
function togChip(g, w0, h) { shadowBox(g, 0, 0, w0, h, h / 2, C.fill, 0.4, 36, 14); box(g, w0 / 2, 10, w0 / 2 - 10, h - 20, h / 2, '#fff', C.saffron, 6); tx(g, 'EN', w0 * 0.27, h * 0.66, 52, 600, '#9A9AA2', 'center'); tx(g, 'हिंदी', w0 * 0.74, h * 0.66, 58, 700, C.maroon, 'center'); }
function letterTile(g, w0, h, s) { shadowBox(g, 0, 0, w0, h, 30, s.c, 0.35, 26, 12); tx(g, s.l, w0 / 2, h * 0.72, 84, 700, '#FFF4DC', 'center'); }
const LETTERS = [['अ', 130, 820, C.maroon], ['क', 945, 900, '#1F6F6B'], ['म', 135, 1260, '#C9572A'], ['ग', 945, 1330, C.maroon]];
function scene2(g, t) {
  const p = pose2(t), b = sine(prog(t, ...B.s2.phone)) * 0.6 + 0.35 * sine(prog(t, ...B.s2.push)), ex = []; W2(g, t, cam2(t), { blur: Q(b) });
  const kh = outCubic(prog(t, B.s2.hindi[0], B.s2.hindi[0] + 0.45)) * (1 - inOutCubic(prog(t, B.s2.hindi[1] - 0.1, B.s2.hindi[1] + 0.25)));
  LETTERS.forEach(([l, x, y, c], i) => { const k = outCubic(prog(t, B.s2.hindi[0] - 0.5 + i * 0.1, B.s2.hindi[0] + 0.1 + i * 0.1)) * (1 - inOutCubic(prog(t, B.s2.push[0] + i * 0.04, B.s2.push[0] + 0.6))); if (k > 0.003) ex.push(card3('let' + i, 130, 130, letterTile, { l, c }, { x: lerp(540, x, k), y: y + 8 * Math.sin(t * 1.5 + i), z: -30, s: lerp(0.4, 1, k), ry: 0.35 * Math.sin(t * 0.9 + i), rz: i % 2 ? 0.1 : -0.1, a: k, bias: -200 })); });
  if (kh > 0.002) { const o = onPh(p, 320, 84); ex.push(card3('tog', 380, 120, togChip, {}, { x: lerp(o[0], 540, kh), y: lerp(o[1], 1560, kh), z: 80 * kh, s: lerp(0.35, 1.25, kh), ry: 0.12 * Math.sin(t * 1.5), rx: -0.1 * kh, a: clamp01(kh * 1.8), bias: 600 })); }
  drawPhone(g, p, 'samaj', { member: 0, load: Q(1 - sine(prog(t, B.s2.load[1] - 0.22, B.s2.load[1]))), lp: Q(inOutCubic(prog(t, B.s2.load[0], B.s2.load[1] - 0.15))), press: press(t, B.s2.tap2), ring: pulse(t, B.s2.push[0] + 0.2, B.s2.tap2 + 0.3), tog: pulse(t, B.s2.hindi[0] - 0.3, B.s2.hindi[1]) }, null, ex);
  head(g, t, 'समाज का लिंक खोलें', B.s2.cap, B.s2.tap2 + 0.1, LITE); note(g, LITE); myHand(g, t, B.s2.tap2, tt => onPh(pose2(tt), 330, 360));
}

// ================= SCENE 3: step 1, the number, in the marigold field =================
const cam3 = t => ({ x: 30 * Math.sin(t * 0.3), y: -30 * prog(t, ...B.s3.flood), z: 1 + 0.4 * inOutCubic(prog(t, ...B.s3.push)) + 0.04 * prog(t, B.s3.push[1], B.s3.tap), fx: 540, fy: 1100 });
const pose3 = t => { const b = inOutCubic(prog(t, ...B.s3.push)), d = inOutCubic(prog(t, ...B.s3.down)); return { x: 540, y: lerp(636, 606, b), s: lerp(1.04, 1.64, b) - 0.06 * d, ry: lerp(-0.2, 0, b), rx: 0.04 * (1 - b), rz: 0.012 * (1 - b) }; };
function scene3(g, t) {
  const p = pose3(t), n = Math.round(10 * prog(t, ...B.s3.type)); W3(g, t, cam3(t), { blur: Q(0.1 + 0.75 * prog(t, ...B.s3.push)) });
  const kp = Q(outCubic(prog(t, B.s3.push[0], B.s3.push[0] + 0.5)));
  drawPhone(g, p, 'phone', { n, kp, key: t < B.s3.type[1] && n > 0 && n < 3 ? DATA.phoneMask[n - 1] : '', on: Q(sine(prog(t, B.s3.type[1], B.s3.type[1] + 0.3))), caret: n < 10 && (n > 0 || blink(t)), foc: pulse(t, B.s3.push[0], B.s3.type[1] + 0.3), press: press(t, B.s3.tap), ring: pulse(t, B.s3.type[1] + 0.3, B.s3.tap + 0.3) });
  head(g, t, 'मोबाइल नंबर डालें', B.s3.cap, B.s4.flood[0] - 0.05, LITE, { y: 496 }); note(g, LITE); pills(g, 1, 1, 1, fade(t, B.s3.cap - 0.3)); myHand(g, t, B.s3.tap, tt => onPh(pose3(tt), 350, 544));
}

// ================= SCENE 4: step 2, the SMS flies in over the rooftops =================
const cam4 = t => ({ x: 40 * sine(prog(t, B.s4.flood[0], B.s4.fly[1])), y: -20, z: 1.06 - 0.06 * sine(prog(t, B.s4.flood[0], B.s4.fly[0] + 0.6)) + 0.4 * inOutCubic(prog(t, ...B.s4.push)), fx: 540, fy: 1060 });
const pose4 = t => { const k = outCubic(prog(t, ...B.s4.phone)), b = inOutCubic(prog(t, ...B.s4.push)); return { x: lerp(640, 540, b), y: lerp(2000, 650, k) - 25 * b, s: lerp(1.0, 1.62, b), ry: lerp(0.7, 0.2, k) * (1 - b), rz: lerp(-0.12, 0.02, k) * (1 - b), rx: 0.03 * (1 - b) }; };
const okR = t => 64 * outBack(prog(t, B.s4.ok, B.s4.ok + 0.35)) * (1 - 0.08 * Math.sin(Math.PI * prog(t, B.s5.flood[0] - 0.14, B.s5.flood[0] + 0.04)));
function smsPath(u) { const q0 = [165, 880], e = onPh(pose4(B.s4.fly[1]), 260, 110), c1 = [330, 600], c2 = [720, 640], v = 1 - u; return [0, 1].map(i => v * v * v * q0[i] + 3 * v * v * u * c1[i] + 3 * v * u * u * c2[i] + u * u * u * e[i]); }
function scene4(g, t) {
  const p = pose4(t), n = Math.round(6 * prog(t, ...B.s4.type)), ok = prog(t, B.s4.ok, B.s4.ok + 0.35); W4(g, t, cam4(t), { blur: Q(0.85 * inOutCubic(prog(t, ...B.s4.push))) });
  const kb = Q(outCubic(prog(t, B.s4.banner, B.s4.banner + 0.45)) * (1 - inOutCubic(prog(t, B.s4.ok, B.s4.ok + 0.3))));
  drawPhone(g, p, 'phone', { n: 10, code: n, kp: 1, key: t < B.s4.type[1] + 0.06 && n > 0 ? DATA.code[n - 1] : '', on: Q(sine(prog(t, B.s4.type[1], B.s4.type[1] + 0.25))), caret: n < 6 && blink(t), foc: pulse(t, B.s4.push[0] + 0.3, B.s4.ok + 0.4), ok: ok > 0 ? 1 : 0 }, { k: kb, a: 'माली मिलन का कोड: 482176', b: 'इसे किसी को न बताएं।', o: { sms: 1, s1: 29, s2: 25 } });
  const f = prog(t, ...B.s4.fly); if (f > 0 && f < 1) { const u = sine(f); g.save(); for (let i = 1; i < 15; i++) { const uu = u - i * 0.026; if (uu < 0) break; const a = smsPath(uu); g.globalAlpha = 0.85 * (1 - i / 15) * (1 - prog(f, 0.92, 1)); circ(g, a[0], a[1], 7 - i * 0.3, C.saffron); } g.globalAlpha = 1 - prog(f, 0.93, 1); const a = smsPath(u), b = smsPath(Math.min(1, u + 0.02)); envelope(g, a[0], a[1], lerp(0.5, 1.15, Math.sin(Math.PI * Math.min(0.72, f) / 1.1)), Math.atan2(b[1] - a[1], b[0] - a[0]) * 0.35); g.restore(); }
  head(g, t, 'SMS वाला कोड भरें', B.s4.cap, B.s5.flood[0] + 0.1, DARK, { y: 478 }); sub(g, t, 'पासवर्ड नहीं चाहिए', B.s4.banner + 0.2, B.s5.flood[0] + 0.1, DARK); note(g, DARK); pills(g, prog(t, B.s4.cap - 0.1, B.s4.cap + 0.4), 2, 1);
  if (ok > 0) { const c = onPh(p, 424, 384), r = okR(t); g.save(); g.shadowColor = 'rgba(0,0,0,0.3)'; g.shadowBlur = 30; circ(g, c[0], c[1], r, C.green); g.restore(); tick(g, c[0], c[1], r * 0.8, prog(t, B.s4.ok + 0.1, B.s4.ok + 0.4), '#fff', null); }
}

// ================= SCENE 5: step 3, the form as three large cards =================
const CW = 820, CH = 800, STEP = 980;
const x5 = t => kf(t, [[B.s5.toB[0], 0], [B.s5.toB[1], STEP], [B.s5.toC[0], STEP], [B.s5.toC[1], 2 * STEP]]);
function cardBase(g, w0, h, n, title) { shadowBox(g, 0, 0, w0, h, 44, '#fff', 0.3, 46, 18); box(g, 10, 10, w0 - 20, h - 20, 36, null, C.tint, 6); circ(g, 70, 78, 32, C.maroon); tx(g, n, 70, 91, 38, 700, '#fff', 'center'); tx(g, title, 122, 94, 52, 700); tx(g, '*', 134 + tw(g, title, 52, 700), 94, 52, 700, '#A30F17'); }
function cardName(g, w0, h, s) { cardBase(g, w0, h, '1', 'पहला नाम'); g.save(); rr(g, 60, 150, w0 - 120, 380, 30); g.clip(); g.fillStyle = '#DCEBEA'; g.fillRect(60, 150, w0, 380); flower(g, w0 / 2, 400, 14, () => 1, 0.2, { color: '#BFDAD7', centre: false }); person(g, { ...WHO.ramesh, x: w0 / 2, y: 420, s: 1.35, t: s.t, len: 240 }); g.restore(); field(g, { x: 60, y: 580, w: w0 - 120, h: 140 }, s.v, { size: 76, focus: s.f, caret: s.c }); if (s.d) tick(g, w0 - 130, 650, 34, s.d); }
const GOTRA = ['सोलंकी', 'गहलोत', 'भाटी', 'टाक'];
function cardGotra(g, w0, h, s) { cardBase(g, w0, h, '2', 'पिता का गोत्र'); field(g, { x: 60, y: 140, w: w0 - 120, h: 130 }, s.p > 0 ? 'गहलोत' : '', { ph: 'गोत्र चुनें', size: 66, focus: s.f, sel: s.p < 0.5 }); if (s.p > 0) tick(g, w0 - 130, 205, 34, s.p); GOTRA.forEach((l, i) => { const y = 300 + i * 114, on = i === 1 ? s.p : 0; box(g, 60, y, w0 - 120, 100, 22, `rgb(${Math.round(lerp(242, 134, on))},${Math.round(lerp(242, 26, on))},${Math.round(lerp(244, 32, on))})`); tx(g, l, 100, y + 67, 50, i === 1 ? 700 : 500, on > 0.5 ? '#fff' : C.ink); }); }
const mapXY = (lon, lat, z) => [410 + (lon - lerp(73.9, 72.75, z)) * 72 * (1 + 1.5 * z), 370 - (lat - lerp(26.7, 25.05, z)) * 79 * (1 + 1.5 * z)];
function cardMap(g, w0, h, s) { cardBase(g, w0, h, '3', 'मूल निवास'); g.save(); rr(g, 60, 136, w0 - 120, 450, 30); g.clip(); g.fillStyle = '#F3E6CB'; g.fillRect(60, 136, w0, 450); g.beginPath(); RAJ.forEach((p, i) => { const a = mapXY(p[0], p[1], s.z); i ? g.lineTo(...a) : g.moveTo(...a); }); g.closePath(); g.fillStyle = '#F0B873'; g.fill(); g.strokeStyle = C.maroon; g.lineWidth = 5; g.lineJoin = 'round'; g.stroke(); const rl = mapXY(73.9, 27.1, s.z); tx(g, 'राजस्थान', rl[0], rl[1], 46, 700, 'rgba(74,13,18,0.55)', 'center');
  const d = mapXY(72.75, 25.05, s.z); if (s.pin > 0) { g.save(); g.translate(d[0], d[1] - 46 * (1 - s.pin)); g.globalAlpha = clamp01(s.pin * 2); ell(g, 0, 4, 24, 8, 'rgba(40,10,5,0.3)'); g.beginPath(); g.moveTo(0, 2); g.bezierCurveTo(-56, -56, -40, -112, 0, -112); g.bezierCurveTo(40, -112, 56, -56, 0, 2); g.fillStyle = C.maroon; g.fill(); circ(g, 0, -70, 17, '#fff'); g.restore(); tx(g, 'धानसा', d[0] + 52, d[1] - 50, 50, 700, C.maroonD, 'left', s.pin); } g.restore(); field(g, { x: 60, y: 618, w: w0 - 120, h: 130 }, s.v, { size: 66, focus: s.f, caret: s.c, ph: 'गांव या कस्बा' }); if (s.d) tick(g, w0 - 130, 683, 34, s.d); }
const pose5 = t => { const k = inOutCubic(prog(t, ...B.s5.back)); return { x: 540, y: lerp(1950, 626, k), s: lerp(1.5, 1.08, k), ry: lerp(0.3, 0, k), rx: lerp(0.4, 0, k) }; };
function scene5(g, t) {
  const S = B.s5, xo = x5(t), bk = inOutCubic(prog(t, ...S.back)), L = []; W5(g, t, { x: xo + 120 * bk, y: 0, z: 1.06 - 0.06 * bk, fx: 540, fy: 1080 });
  const st = [{ t: t < S.toB[1] ? Math.round(t * 12) / 12 : 0, v: typed(DATA.first, prog(t, ...S.name)), f: pulse(t, S.flood[1] - 0.4, S.name[1] + 0.2), c: t < S.name[1] && blink(t), d: Q(outCubic(prog(t, S.name[1], S.name[1] + 0.3))) },
    { p: Q(outCubic(prog(t, S.pick, S.pick + 0.25))), f: pulse(t, S.toB[0] + 0.3, S.pick + 0.3) },
    { z: Q(inOutCubic(prog(t, ...S.map))), pin: Q(outCubic(prog(t, S.village[0] - 0.15, S.village[0] + 0.25))), v: typed('धानसा', prog(t, ...S.village)), f: pulse(t, S.toC[0] + 0.2, S.village[1] + 0.2), c: t < S.village[1] && blink(t), d: Q(outCubic(prog(t, S.village[1], S.village[1] + 0.3))) }];
  if (bk < 1) [cardName, cardGotra, cardMap].forEach((fn, i) => { const d = (i * STEP - xo) / STEP; if (Math.abs(d) > 1.5 && bk === 0) return; const pu = 1 + 0.035 * sine(prog(t, [S.flood[0], S.toB[0], S.toC[0]][i], [S.toB[0], S.toC[0], S.back[0]][i]));
    L.push(card3('form' + i, CW, CH, fn, st[i], { x: lerp(540 + d * STEP, 540, bk), y: lerp(1060, 1000 + i * 120, bk), z: -260 * Math.min(1.4, Math.abs(d)) * (1 - bk) - 300 * bk, s: pu * lerp(1, 0.55, bk), ry: -0.5 * Math.max(-1.2, Math.min(1.2, d)) * (1 - bk), a: 1 - sine(prog(bk, 0.35, 0.8)), bias: 300 + i }, 1.4)); });
  draw3D(g, L); if (bk > 0) drawPhone(g, pose5(t), 'formphoto', { scroll: Math.round(sine(prog(t, ...S.scroll)) * 640), k: Q(sine(prog(t, S.scroll[0] + 0.45, S.scroll[1]))) });
  head(g, t, 'अपना विवरण भरें', S.cap, B.s6.flood[0] + 0.15, LITE, { y: 478 }); sub(g, t, 'लगभग 2 मिनट', S.cap + 0.45, B.s6.flood[0] + 0.15, LITE); note(g, LITE); pills(g, prog(t, S.cap - 0.1, S.cap + 0.4), 3, 2);
  myHand(g, t, S.tapG, () => [620, 1126], { in: 0.4, rest: 0.1, hold: 0.2 });
}

// ================= SCENE 6: the photo =================
const cam6 = t => ({ x: 0, y: 0, z: 1 + 0.42 * inOutCubic(prog(t, ...B.s6.push)) + 0.02 * prog(t, B.s6.push[1], B.s6.shrink[1]), fx: 540, fy: 640 });
const lk6 = t => outCubic(prog(t, B.s6.ok + 0.2, B.s6.ok + 0.6));
const pose6 = t => { const b = inOutCubic(prog(t, B.s6.ok - 0.1, B.s6.tap - 0.05)); return { x: 540, y: lerp(626, 608, b), s: lerp(1.08, 1.27, b), ry: lerp(0.12, 0, b), rz: -0.01 * (1 - b) }; };
function brackets(g, t) { const v = fade(t, B.s6.push[0] - 0.1, B.s6.snap + 0.2), k = inOutCubic(prog(t, ...B.s6.push)); if (v <= 0) return; const hw = lerp(400, 310, k), hh = lerp(400, 430, k), cy = lerp(1080, 1215, k); g.save(); g.globalAlpha *= v; g.strokeStyle = '#fff'; g.lineWidth = 12; g.lineCap = g.lineJoin = 'round'; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { g.beginPath(); g.moveTo(540 + a * hw, cy + b * (hh - 80)); g.lineTo(540 + a * hw, cy + b * hh); g.lineTo(540 + a * (hw - 80), cy + b * hh); g.stroke(); }); g.restore(); }
function scene6(g, t) {
  const S = B.s6, sh = inOutCubic(prog(t, ...S.shrink)), p = pose6(t);
  if (sh > 0) {   // pull back: the picture becomes the photo in the phone
    W6(g, t, { x: 0, y: 0, z: lerp(1.25, 1.0, sh), fx: 540, fy: 1010 }, { blur: 0.85, noMan: 1 }); drawPhone(g, p, 'photo', { has: 1, ok: Q(outCubic(prog(t, S.ok, S.ok + 0.35))), press: 0 }, null, lk6(t) > 0 ? [lift('create', p, AT.create, 'मेरी प्रोफ़ाइल बनाएं', lk6(t), press(t, S.tap), pulse(t, S.ok + 0.35, S.tap + 0.3), 33)] : []);
    if (sh < 1) { const c = onPh(p, AT.photo.x, AT.photo.y), r = AT.photo.r * p.s, m = 1 - Math.pow(1 - sh, 1.6), R = lerp(1400, r, m), z0 = cam6(S.shrink[0]).z, zc = lerp(z0, 1, m), o = lerp(z0, r / 250, m) / zc, X = lerp(540, c[0], m), Y = lerp(640 + 410 * z0, c[1], m);
      g.save(); circ(g, X, Y, R + 8 * sh, '#fff'); g.beginPath(); g.arc(X, Y, R, 0, TAU); g.clip(); g.translate(X, Y); g.scale(o, o); g.translate(-540, -(640 + 410 * zc)); W6(g, t, { x: 0, y: 0, z: zc, fx: 540, fy: 640 }); g.restore(); }
  } else { W6(g, t, cam6(t)); brackets(g, t); }
  const fl = fade(t, S.snap - 0.14, S.snap + 0.06, 0.2); if (fl > 0) { g.fillStyle = `rgba(255,250,235,${0.42 * fl})`; g.fillRect(0, 0, W, H); }
  head(g, t, 'साफ़ फ़ोटो लगाएं', S.cap, B.s7.flood[0] + 0.1, DARK, { y: 496 }); note(g, DARK); pills(g, 1, 3, 3); myHand(g, t, S.tap, tt => onPh(pose6(tt), 350, 866));
}

// ================= SCENE 7: step 4, join; the committee sees the request =================
const cam7 = t => ({ x: 0, y: 0, z: 1.12 + 0.28 * inOutCubic(prog(t, ...B.s7.push)) - 0.4 * inOutCubic(prog(t, ...B.s7.pull)) + 0.06 * sine(prog(t, B.s7.pull[1], B.s8.close[1])), fx: 540, fy: 1150 });
const pose7 = t => { const b = inOutCubic(prog(t, ...B.s7.push)), k = inOutCubic(prog(t, ...B.s7.pull)); return { x: 540, y: lerp(lerp(630, 608, b), 2100, k), s: lerp(lerp(1.06, 1.42, b), 0.9, k), ry: lerp(0.14, 0, b) - 0.5 * k, rz: 0.1 * k, rx: 0.3 * k }; };
function reqCard(g, w0, h) { shadowBox(g, 0, 0, w0, h, 34, '#fff', 0.4, 44, 18); box(g, 9, 9, w0 - 18, h - 18, 27, null, C.saffron, 5); avatar(g, 104, 116, 62, 'ramesh', '#CFE3DA', 0.5, C.tint); tx(g, 'जुड़ने का अनुरोध', 192, 70, 36, 600, C.maroon); tx(g, 'रमेश गहलोत', 192, 126, 54, 700); tx(g, DATA.id + ' · धानसा', 192, 178, 34, 500, C.grey); }
function scene7(g, t) {
  const S = B.s7, p = pose7(t), pk = prog(t, ...S.pull), kr = inOutCubic(prog(t, S.pull[0] - 0.1, S.pull[1])), b = onPh(p, 260, 730), cap = prog(t, ...S.push); W7(g, t, cam7(t), { blur: Q(0.9 * (1 - inOutCubic(pk))), people: inOutCubic(prog(pk, 0.1, 0.75)), look: 1 });
  drawPhone(g, p, 'welcome', { sent: Q(sine(prog(t, S.tap + 0.15, S.tap + 0.45))), press: press(t, S.tap), ring: pulse(t, S.push[0] + 0.3, S.tap + 0.3) });
  if (kr > 0.002) { const sh = prog(t, S.pull[1], S.pull[1] + 0.8); draw3D(g, [card3('req', 620, 230, reqCard, {}, { x: lerp(b[0], 540, kr), y: lerp(b[1], 1345, kr) + 8 * Math.sin(t * 1.6) * kr - 120 * Math.sin(Math.PI * kr), z: 60, s: lerp(0.5, 1.16, kr), ry: lerp(-0.6, 0.05 * Math.sin(t), kr), rx: lerp(0.3, -0.14, kr), a: clamp01(kr * 4), sheen: 0.22 * Math.sin(Math.PI * sh), sheenPos: lerp(-0.2, 1.2, sh) })]); }
  head(g, t, '“जुड़ें” दबाएं', S.cap, S.cap2 - 0.25, LITE, { y: 496 }); head(g, t, 'अनुरोध भेज दिया गया', S.cap2, B.s8.close[0] + 0.2, LITE, { y: 478 }); sub(g, t, 'कार्यकारिणी इसे देखेगी', S.look - 0.2, B.s8.close[0] + 0.2, LITE); note(g, LITE); pills(g, prog(t, S.cap - 0.1, S.cap + 0.4), 4, 3);
  myHand(g, t, S.tap, tt => onPh(pose7(Math.min(tt, S.pull[0])), 360, 734));
}

// ================= SCENE 8: the doors open after approval; then Bhakti, open to all =================
const cam8 = t => ({ x: 0, y: 0, z: lerp(1.35, 1.0, outCubic(prog(t, B.s8.open[0], B.s8.open[1] + 0.8))) + 0.12 * inOutCubic(prog(t, B.s8.note, B.s8.tap)), fx: 540, fy: 1100 });
const pose8 = t => { const b = inOutCubic(prog(t, B.s8.capOut - 0.12, B.s8.tap)); return { x: 540, y: lerp(636, 480, b), s: lerp(1.02, 1.1, b), ry: lerp(-0.12, 0, b), rz: 0.01 * (1 - b) }; };
function noticeCard(g, w0, h) { shadowBox(g, 0, 0, w0, h, 34, '#fff', 0.36, 40, 16); rr(g, 0, 0, w0, 26, [34, 34, 0, 0]); g.fillStyle = C.saffron; g.fill(); box(g, 36, 52, 130, 54, 27, C.rose); tx(g, 'सूचना', 101, 91, 34, 700, C.maroon, 'center'); tx(g, 'समाज वॉल', w0 - 36, 90, 32, 600, C.grey, 'right'); tx(g, 'स्नेह मिलन समारोह', 36, 174, 56, 700); icon(g, 'cal', 56, 222, 1.5, C.maroon); tx(g, 'रविवार, 14 मार्च · शाम 5 बजे', 88, 233, 36, 600, C.maroon); icon(g, 'pin', 56, 278, 1.5, C.grey); tx(g, 'समाज भवन, धानसा', 88, 289, 36, 500, C.grey); }
function memCard(g, w0, h) { shadowBox(g, 0, 0, w0, h, 34, '#fff', 0.36, 40, 16); tx(g, 'सदस्य', 36, 66, 42, 700, C.maroon); [['c3', 'कविता सोलंकी', '#F3C9C0'], ['c4', 'प्रकाश भाटी', '#CFE3DA']].forEach(([a, n, c], i) => { const x = 82 + i * 350; avatar(g, x, 142, 46, a, c, 0.5, C.tint); tx(g, n, x + 62, 154, 35, 600); }); }
function tabCall(g, p, sx, l, ic, t, tap) { const k = outBack(prog(t, tap - 0.5, tap - 0.15)) * (1 - inOutCubic(prog(t, tap + 0.02, tap + 0.16))), a = onPh(p, sx, AT.tabs.y - 10); if (k <= 0) return; const x = Math.max(200, Math.min(880, a[0])); g.save(); g.translate(a[0], a[1]); g.scale(k, k); g.translate(-a[0], -a[1]); shadowBox(g, x - 130, a[1] - 128, 260, 104, 34, '#fff', 0.4, 34, 12); poly(g, [[a[0] - 22, a[1] - 26], [a[0] + 22, a[1] - 26], [a[0], a[1] - 2]], '#fff'); icon(g, ic, x - 78, a[1] - 76, 2.1, C.maroon, 2.3); tx(g, l, x + 34, a[1] - 57, 52, 700, C.maroon, 'center'); g.restore(); }
function plaque(g, k, s, member) { if (k <= 0) return; g.save(); g.translate(540, 1085); g.scale(s, s); g.globalAlpha *= k; shadowBox(g, -300, -80, 600, 160, 80, '#fff', 0.5, 50, 18); if (member) { tick(g, -130, 0, 50); tx(g, 'सदस्य', 45, 26, 80, 700, C.green, 'center'); } else { emblem(g, -222, 0, 48); tx(g, 'रमेश गहलोत', 50, -8, 46, 700, C.ink, 'center'); tx(g, 'अनुरोध भेजा गया', 50, 46, 40, 600, C.terra, 'center'); } g.restore(); }
function scene8a(g, t) {
  const S = B.s8, p = pose8(t), open = inOutCubic(prog(t, ...S.open)), b1 = inOutCubic(prog(t, S.capOut - 0.3, S.tap)); W8(g, t, cam8(t), { blur: Q(0.3 + 0.35 * prog(t, S.note, S.mem) + 0.2 * b1) });
  const bc = inOutCubic(prog(t, S.capOut - 0.3, S.capOut + 0.08)), kn = outCubic(prog(t, S.note, S.note + 0.6)) * (1 - bc), km = outCubic(prog(t, S.mem, S.mem + 0.6)) * (1 - bc), ex = [];
  if (kn > 0.003) { const o = onPh(p, 260, 560); ex.push(card3('notice', 720, 326, noticeCard, {}, { x: lerp(o[0], 540, kn), y: lerp(o[1], 1090, kn) + 5 * Math.sin(t * 1.4), z: 90 * kn, s: lerp(0.62, 1.16, kn), ry: lerp(0.4, -0.06, kn), a: clamp01(kn * 2.5), bias: 500 })); }
  if (km > 0.003) ex.push(card3('members', 720, 214, memCard, {}, { x: 540, y: lerp(1640, 1460, km) + 5 * Math.sin(t * 1.4 + 1), z: 110 * km, s: lerp(0.7, 1.16, km), ry: lerp(-0.5, 0.05, km), a: clamp01(km * 2.5), bias: 620 }));
  drawPhone(g, p, 'samaj', { member: 1, flip: Q(prog(t, S.badge, S.badge + 0.5)), tab: 1, user: 'photo' }, null, ex); if (b1 > 0.3) tabCall(g, p, tabX('member', 3), 'भक्ति', 'diya', t, S.tap);
  if (open < 1) { door(g, true, open); door(g, false, open); const pop = outBack(prog(t, S.cap - 0.1, S.cap + 0.3)), tu = prog(t, S.open[0] - 0.4, S.open[0] - 0.05), fl = Math.abs(Math.cos(Math.PI * tu)); g.save(); g.translate(0, 1085 * (1 - Math.max(0.04, fl))); g.scale(1, Math.max(0.04, fl)); plaque(g, 1 - prog(open, 0.1, 0.5), pop, tu > 0.5); g.restore(); }
  // "after approval": white on the closed doors, ink once they are open
  const sw = sine(prog(t, S.open[0] + 0.35, S.open[0] + 0.6)); [[1 - sw, C.saffron, '#fff'], [sw, C.green, C.ink]].forEach(([a, c1, c2]) => { if (a <= 0) return; g.save(); const L = LAY(), lg = L.getContext('2d'); lg.reset(); lg.setTransform(SCALE, 0, 0, SCALE, 0, 0); words(lg, 'मंज़ूरी के बाद:', 540, 380, { t, in: S.cap, out: S.capOut, font: F(700, 60), color: c1 }); words(lg, 'सूचनाएं और सदस्य', 540, 496, { t, in: S.cap + 0.15, out: S.capOut, font: F(700, 96), color: c2 }); g.globalAlpha = a; g.drawImage(L, 0, 0, W, H); g.restore(); }); note(g, sw > 0.5 ? LITE : DARK);
  myHand(g, t, S.tap, tt => onPh(pose8(tt), tabX('member', 3) + 8, AT.tabs.y + 36), { in: 0.45, rest: 0.05 });
}
const cam9 = t => ({ x: 0, y: 0, z: 1.0 + 0.22 * sine(prog(t, B.s8.flood[0], B.s9.flood[1])), fx: 540, fy: 1200 });
const pose9 = t => { const k = outCubic(prog(t, B.s8.flood[0] + 0.1, B.s8.flood[1] + 0.3)), b = inOutCubic(prog(t, B.s8.cap2 + 0.4, B.s9.flood[0])); return { x: 540, y: lerp(760, 616, k), s: lerp(1.0, 1.08, k) + 0.24 * b, ry: lerp(0.2, -0.05, k) + 0.05 * b }; };
function bigTile(g, w0, h, s) { shadowBox(g, 0, 0, w0, h, 40, '#fff', 0.5, 46, 18); box(g, 8, 8, w0 - 16, h - 16, 33, null, C.saffron, 6); circ(g, w0 / 2, 118, 72, C.maroon); icon(g, s.i, w0 / 2, 118, 3.4, '#fff', 2.1); tx(g, s.l, w0 / 2, 262, 62, 700, C.ink, 'center'); }
function scene8b(g, t) {
  const S = B.s8, p = pose9(t), L = []; W9(g, t, cam9(t));
  [['दैनिक भजन', 'music', S.bhajan, 305, 4], ['त्योहार', 'diya', S.fest, 775, 3]].forEach(([l, i, at, x, ti]) => { const k = outCubic(prog(t, at, at + 0.6)); if (k <= 0.003) return; const r = AT.tile(ti), o = onPh(p, r.x + 46, r.y + 60); L.push(card3('tile' + ti, 380, 310, bigTile, { l, i }, { x: lerp(o[0], x, k), y: lerp(o[1], 1330, k) + 8 * Math.sin(t * 1.6 + ti), z: 100 * k, s: lerp(0.3, 1.1, k), ry: lerp(0.6, ti === 4 ? 0.1 : -0.1, k), rx: -0.05, a: clamp01(k * 3), bias: 600 + ti })); });
  drawPhone(g, p, 'bhakti', { on: t > S.fest ? 3 : 4, pos: Q(0.1 + 0.35 * prog(t, S.flood[0], B.s9.flood[1])) }, null, L);
  for (let i = 0; i < 6; i++) { const u = (t * 0.28 + i / 6) % 1, a = fade(t, S.bhajan + 0.3) * Math.sin(Math.PI * u); if (a > 0) { g.save(); g.globalAlpha = a; icon(g, 'music', (i % 2 ? 985 : 95) + 30 * Math.sin(t * 1.2 + i), 1180 - u * 420, 2.3, C.saffron, 2.4); g.restore(); } }
  head(g, t, 'भक्ति सबके लिए खुली', S.cap2, B.s9.flood[0] + 0.15, DARK, { y: 480 }); note(g, DARK);
}

// ================= SCENE 9: add the elders at home =================
const cam10 = t => ({ x: 0, y: 0, z: 1.14 - 0.08 * sine(prog(t, B.s9.flood[0], B.s9.phone[0] + 0.4)) + 0.22 * inOutCubic(prog(t, ...B.s9.phone)) - 0.28 * inOutCubic(prog(t, ...B.s9.pull)), fx: 540, fy: 1250 });
const pose10 = t => { const S = B.s9, k = outCubic(prog(t, ...S.phone)), b = inOutCubic(prog(t, S.tap + 0.1, S.sheet[1])), c = inOutCubic(prog(t, S.form[0], S.form[1] + 0.3)), o = inOutCubic(prog(t, S.scroll[0], S.scroll[1] + 0.25)), e = inOutCubic(prog(t, ...S.pull)); return { x: 540, y: lerp(lerp(2000, 618, k), 608, b) + 6 * c + 560 * e, s: lerp(1.08, 1.42, b) - 0.32 * o - 0.88 * e, ry: lerp(0.5, 0.05, k) * (1 - b) - 0.3 * e, rz: 0.06 * (1 - k), a: 1 - sine(prog(e, 0.55, 0.95)) }; };
function kin(g, w0, h, s) { shadowBox(g, 0, 0, w0, h, 34, '#fff', 0.34, 34, 12); box(g, 7, 7, w0 - 14, h - 14, 28, null, C.saffron, 5); tx(g, s.r, 36, 62, 36, 700, '#855600'); tx(g, s.n, 36, 122, 58, 700); tx(g, s.i, 36, 166, 32, 500, C.grey); tick(g, w0 - 62, 58, 28); }
function scene9(g, t) {
  const S = B.s9, p = pose10(t), e = inOutCubic(prog(t, ...S.pull)), f = (a, b) => Q(prog(t, lerp(S.fill[0], S.fill[1], a), lerp(S.fill[0], S.fill[1], b))), L = [], kl = outCubic(prog(t, S.tapAdd - 0.85, S.tapAdd - 0.45)); W10(g, t, cam10(t), { blur: Q(0.9 * inOutCubic(prog(t, ...S.phone)) * (1 - e)), son: e, look: lerp(0.6, 0.2, e) });
  if (t < S.tap + 0.06) drawPhone(g, p, 'bhakti', { on: 3, pos: 0.45 }); else drawPhone(g, p, 'family', { sheet: Q(outCubic(prog(t, ...S.sheet))), press: press(t, S.tapF), ring: pulse(t, S.sheet[1] - 0.1, S.tapF + 0.2), form: Q(outCubic(prog(t, ...S.form))), go: Q(outCubic(prog(t, S.tap + 0.06, S.tap + 0.4))), v: [f(0, 0.3), f(0.32, 0.68), f(0.72, 1)], scroll: Math.round(250 * sine(prog(t, ...S.scroll))), empty: pulse(t, S.scroll[1] - 0.1, S.tapAdd + 0.4), press2: 0 }, null, kl > 0 ? [lift('add', p, AT.addBtn, 'रमेश के पिता के रूप में जोड़ें', kl, press(t, S.tapAdd), pulse(t, S.tapAdd - 0.75, S.tapAdd + 0.2))] : []);
  const ks = outCubic(prog(t, S.cap2, S.cap2 + 0.45)) * (1 - inOutCubic(prog(t, S.pull[0], S.pull[0] + 0.3))); if (ks > 0.003) { const c = onPh(p, 260, 818); L.push(card3('skip', 560, 116, (g, w0, h) => { shadowBox(g, 0, 0, w0, h, 34, C.saffron, 0.35, 34, 12); poly(g, [[250, 4], [310, 4], [280, -26]], C.saffron); tx(g, 'खाली छोड़ सकते हैं', w0 / 2, 78, 56, 700, C.maroonD, 'center'); }, {}, { x: c[0], y: c[1] + 14 + 24 * (1 - ks), z: 50, s: lerp(0.7, 1.1, ks), ry: lerp(0.4, 0.04 * Math.sin(t * 1.5), ks), a: clamp01(ks * 2) })); }
  if (e > 0.5) { const a = sine(prog(t, S.father - 0.35, S.father + 0.1)), b = sine(prog(t, S.mother - 0.3, S.mother + 0.1)); if (a > 0) { g.save(); g.strokeStyle = C.saffron; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(540, 1270); g.lineTo(540, lerp(1270, 760, clamp01(a * 1.5))); if (a > 0.66) { g.moveTo(540, 760); g.lineTo(lerp(540, 420, (a - 0.66) * 3), 760); } if (b > 0) { g.moveTo(540, 760); g.lineTo(lerp(540, 660, b), 760); } g.stroke(); circ(g, 540, 760, 24 * outBack(prog(a, 0.5, 1)), C.maroon); g.restore(); } }
  [['kinF', { r: 'पिता', n: DATA.father, i: DATA.idF }, 262, S.father, 1], ['kinM', { r: 'माता', n: 'गीता', i: DATA.idM }, 818, S.mother, -1]].forEach(([nm, s, x, at, d]) => { const k = outCubic(prog(t, at, at + 0.5)); if (k > 0) L.push(card3(nm, 440, 190, kin, s, { x, y: lerp(820, 760, k), z: 40, s: lerp(0.7, 1, k), ry: d * lerp(0.5, 0.05, k), a: clamp01(k * 2) })); }); draw3D(g, L);
  head(g, t, 'घर के बड़ों को जोड़ें', S.cap, S.cap2 - 0.3, LITE, { y: 450 }); head(g, t, 'फ़ोन न हो, तो भी', S.cap2, B.s10.flood[0] + 0.1, LITE, { y: 450 }); sub(g, t, 'इसी तरह माता को भी', S.father + 0.2, B.s10.flood[0] + 0.1, LITE); note(g, LITE);
  if (t < S.tap + 0.3) tabCall(g, p, tabX('member', 1), 'परिवार', 'tree', t, S.tap);
  myHand(g, t, S.tap, tt => onPh(pose10(Math.min(tt, S.tap + 0.1)), tabX('member', 1) + 8, AT.tabs.y + 36), { in: 0.4, rest: 0.1, hold: 0.15 }); myHand(g, t, S.tapF, tt => onPh(pose10(tt), 275, 450), { in: 0.45 }); myHand(g, t, S.tapAdd, tt => onPh(pose10(Math.min(tt, S.pull[0])), 380, 1002), { in: 0.45, rest: 0.1, hold: 0.12 });
}

// ================= SCENE 10: end card =================
function scene10(g, t) {
  const S = B.s10, cx = 540, cy = 700; g.fillStyle = rgrad(g, 540, 860, 1400, ['#7A171E', '#5E1117', C.maroonD]); g.fillRect(0, 0, W, H); flower(g, 540, 700, 40, () => 1, -t * 0.03, { color: C.saffron, centre: false, alpha: 0.07 });
  const sc = lerp(0.93, 1, outCubic(prog(t, S.start, S.start + 0.8))); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy); flower(g, cx, cy, 10.4, i => outCubic(prog(t, S.start + 0.05 + i * 0.05, S.start + 0.5 + i * 0.05)), (t - S.start) * 0.07, { centre: false });
  circ(g, cx, cy, 157, C.maroonD); circ(g, cx, cy, 149, C.saffron); circ(g, cx, cy, 141, '#fff'); emblem(g, cx, cy, 134, false); const k = prog(t, ...S.sheen); if (k > 0 && k < 1) { g.save(); g.beginPath(); g.arc(cx, cy, 134, 0, 7); g.clip(); const p = lerp(-1.4, 1.4, sine(k)) * 134, gr = g.createLinearGradient(cx + p - 90, cy + p - 90, cx + p + 90, cy + p + 90); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.42)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(cx - 150, cy - 150, 300, 300); g.restore(); } g.restore();
  words(g, 'राजस्थानी', 540, 1036, { t, in: S.words, font: F(700, 50), color: C.saffron, blur: 6, rise: 12 }); words(g, 'माली मिलन', 540, 1200, { t, in: S.words + 0.12, font: F(700, 148), color: '#fff', stagger: 0.1 });
  const kb = outCubic(prog(t, S.box, S.box + 0.5)); if (kb > 0) { g.save(); g.globalAlpha = kb; g.translate(0, (1 - kb) * 20); shadowBox(g, 200, 1262, 680, 104, 52, '#fff', 0.4, 30, 10); g.strokeStyle = C.maroon; g.lineWidth = 5.5; g.lineCap = 'round'; g.beginPath(); g.arc(262, 1310, 17, 0, 7); g.stroke(); g.beginPath(); g.moveTo(274, 1322); g.lineTo(288, 1336); g.stroke(); const s0 = DATA.url.slice(0, Math.floor(DATA.url.length * prog(t, ...S.type))); tx(g, s0, 316, 1331, 50, 600); if (t > S.type[0] - 0.2 && (t < S.type[1] || blink(t))) { g.fillStyle = C.maroon; g.fillRect(321 + tw(g, s0, 50, 600), 1288, 4, 54); } g.restore(); }
  const kc = outCubic(prog(t, S.cta, S.cta + 0.5)); if (kc > 0) { g.save(); g.globalAlpha = kc; g.translate(0, (1 - kc) * 24); shadowBox(g, 170, 1428, 740, 132, 66, C.saffron, 0.4, 34, 12); g.restore(); words(g, 'अपने समाज से जुड़िए', 540, 1517, { t, in: S.cta + 0.05, font: F(700, 74), color: C.maroonD, blur: 6, rise: 12 }); }
}

// ---------- frame assembly: every change is a shape of this scene growing into the next ----------
const dot = (c, R) => ({ x: c[0] - R, y: c[1] - R, w: 2 * R, h: 2 * R, circle: 1 });
function frame(g, t) {
  const b = B;
  if (t < b.s2.dive[0]) return scene1(g, t);
  if (t < b.s2.dive[1]) {   // zoom in through the picture on the link card; it opens into the village
    const k = inOutCubic(prog(t, ...b.s2.dive)), p = pose1(t), c = onPh(p, AT.pic.x + AT.pic.w / 2, AT.pic.y + AT.pic.h / 2), cx = lerp(c[0], 540, k), cy = lerp(c[1], 960, k), hw = lerp(AT.pic.w / 2 * p.s, 560, k), hh = lerp(AT.pic.h / 2 * p.s, 980, k), z = lerp(0.4 * p.s, 1, k);
    scene1(g, t); g.save(); rr(g, cx - hw, cy - hh, 2 * hw, 2 * hh, 14 * p.s * (1 - k)); g.clip(); g.translate(cx, cy); g.scale(z, z); g.translate(-540, -lerp(992, 960, k)); const c2 = cam2(t); W2(g, t, { ...c2, z: lerp(1, c2.z, sine(prog(k, 0.1, 0.95))) }); g.restore(); head(g, t, 'समाज का लिंक खोलें', b.s2.cap, null, LITE); return; }
  if (t < b.s3.flood[0]) return scene2(g, t);
  if (t < b.s3.flood[1]) { scene2(g, t); return flood(g, prog(t, ...b.s3.flood), { ...rectPh(pose2(t), AT.login), c: '#FFFFFF', l: ['जुड़ने के लिए लॉगिन करें', 31 * pose2(t).s, C.maroon] }, '#FFF1D6', g => scene3(g, t)); }
  if (t < b.s4.flood[0]) return scene3(g, t);
  if (t < b.s4.flood[1]) { scene3(g, t); return flood(g, prog(t, ...b.s4.flood), { ...rectPh(pose3(t), AT.send), c: C.maroon, l: ['कोड भेजें', 35 * pose3(t).s, '#fff'] }, '#2A2660', g => scene4(g, t)); }
  if (t < b.s5.flood[0]) return scene4(g, t);
  if (t < b.s5.flood[1]) { scene4(g, t); return flood(g, prog(t, ...b.s5.flood), { ...dot(onPh(pose4(t), 424, 384), okR(b.s5.flood[0])), c: C.green, tick: 1 }, C.green, g => scene5(g, t)); }
  if (t < b.s6.flood[0]) return scene5(g, t);
  if (t < b.s6.flood[1]) { const p = pose5(t); scene5(g, t); return flood(g, prog(t, ...b.s6.flood), dot(onPh(p, AT.photo.x, AT.photo.y), AT.photo.r * p.s), '#0F5A5A', g => scene6(g, t)); }
  if (t < b.s7.flood[0]) return scene6(g, t);
  if (t < b.s7.flood[1]) { scene6(g, t); return flood(g, prog(t, ...b.s7.flood), { ...liftRect(pose6(t), AT.create), c: C.maroon, l: ['मेरी प्रोफ़ाइल बनाएं', 33 * 1.2 * pose6(t).s, '#fff'] }, '#F0BC68', g => scene7(g, t)); }
  if (t < b.s8.close[1]) { scene7(g, t); const k = inOutCubic(prog(t, ...b.s8.close)); if (k > 0) { g.save(); g.translate(-540 * (1 - k), 0); door(g, true, 0); g.restore(); g.save(); g.translate(540 * (1 - k), 0); door(g, false, 0); g.restore(); } return; }
  if (t < b.s8.flood[0]) return scene8a(g, t);
  if (t < b.s8.flood[1]) { scene8a(g, t); return flood(g, prog(t, ...b.s8.flood), dot(onPh(pose8(t), tabX('member', 3), AT.tabs.y + 30), 60), C.saffron, g => scene8b(g, t)); }
  if (t < b.s9.flood[0]) return scene8b(g, t);
  if (t < b.s9.flood[1]) { scene8b(g, t); return flood(g, prog(t, ...b.s9.flood), { ...dot([775, 1330 - 45 + 8 * Math.sin(t * 1.6 + 3)], 88), c: C.maroon }, '#FFE9B0', g => scene9(g, t)); }
  if (t < b.s10.flood[0]) return scene9(g, t);
  if (t < b.s10.flood[1]) { scene9(g, t); return flood(g, prog(t, ...b.s10.flood), dot([540, 760], 24), C.maroon, g => scene10(g, t)); }
  scene10(g, t);
}

// ---------- motion blur: 2 sub-frames over a very short shutter (a long one shows as double images with only 2) ----------
const SUB = parseInt(q.get('sub') || '2'), SHUTTER = 0.04 / 24; let built = false;
function render(t) {
  if (!built) { buildPhone(); built = true; }
  const A = ACC.getContext('2d'); A.setTransform(1, 0, 0, 1, 0, 0); A.globalAlpha = 1; A.clearRect(0, 0, ACC.width, ACC.height);
  for (let i = 0; i < SUB; i++) { SUBI = i; FZN = 0; const ts = SUB === 1 ? t : Math.max(0, Math.min(END - 0.0001, t + (i / (SUB - 1) - 0.5) * SHUTTER)), g = TMP.getContext('2d'); g.reset(); g.setTransform(SCALE, 0, 0, SCALE, 0, 0); frame(g, ts); A.globalAlpha = 1 / (i + 1); A.drawImage(TMP, 0, 0); } SUBI = 0;
  MAIN.setTransform(1, 0, 0, 1, 0, 0); MAIN.globalAlpha = 1; MAIN.drawImage(ACC, 0, 0);
}
function buildEvents() { const b = B; return [['msg.out', b.s1.m2], ['msg.in', b.s1.inv], ['number', b.s1.num[0]], ['link.tap', b.s2.tap], ['link.open', b.s2.dive[0]], ['hindi', b.s2.hindi[0]], ['login.tap', b.s2.tap2], ['send.tap', b.s3.tap], ['sms.fly', b.s4.fly[0]], ['sms.land', b.s4.banner], ['code.ok', b.s4.ok], ['card.b', b.s5.toB[0]], ['gotra.tap', b.s5.tapG], ['card.c', b.s5.toC[0]], ['pin', b.s5.village[0]], ['photo.snap', b.s6.snap], ['photo.ok', b.s6.ok], ['create.tap', b.s6.tap], ['join.tap', b.s7.tap], ['request.fly', b.s7.pull[0]], ['doors.close', b.s8.close[1]], ['doors.open', b.s8.open[0]], ['notice', b.s8.note], ['members', b.s8.mem], ['bhakti.tap', b.s8.tap], ['bhajan', b.s8.bhajan], ['festival', b.s8.fest], ['family.tap', b.s9.tap], ['father.tap', b.s9.tapF], ['add.tap', b.s9.tapAdd], ['father', b.s9.father], ['mother', b.s9.mother], ['end.land', b.s10.flood[1]], ['search.box', b.s10.box], ['cta', b.s10.cta], ['end', END]].map(([name, t]) => ({ name, t: Math.round(t * 1000) / 1000 })); }
window.B = B; window.TOTAL = END; window.renderAt = t => render(t);
window.ready = Promise.all([load('emblem', 'assets/logo/emblem.png'), ...[400, 500, 600, 700, 800].flatMap(k => [document.fonts.load(`${k} 40px Anek`, 'Aa1'), document.fonts.load(`${k} 40px AnekDev`, 'अक')])]).then(() => { window.EVENTS = buildEvents(); if (q.has('t')) render(parseFloat(q.get('t'))); else (function tick(n) { render((n / 1000) % END); requestAnimationFrame(tick); })(0); return true; });
