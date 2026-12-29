// Shared helpers (from ../malimilan-launch, extended): easing, Hindi-safe text, layers, people, hand.
const W = 1080, H = 1920, q = new URLSearchParams(location.search), SCALE = parseFloat(q.get('scale') || '1');
const C = { maroonD: '#4A0D12', maroon: '#861A20', saffron: '#F2A20C', gold: '#C98200', ink: '#1D1D1F', grey: '#6E6E73', light: '#F2F2F4', fill: '#ECECF0', line: '#E2E2E7',
  cream: '#FBF7EF', terra: '#B4532A', saffronD: '#D98A06', tint: '#FDECC8', rose: '#FCF0ED', green: '#17602D', greenL: '#DBF0E1', teal: '#0F5A5A', night: '#191C47' };
const F = (w, s) => `${w} ${s}px Anek, AnekDev, "Segoe UI Emoji"`;
const clamp01 = v => Math.max(0, Math.min(1, v)), lerp = (a, b, k) => a + (b - a) * k, prog = (t, a, b) => clamp01((t - a) / (b - a));
const outCubic = k => 1 - Math.pow(1 - clamp01(k), 3), inOutCubic = k => { k = clamp01(k); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const sine = k => 0.5 - 0.5 * Math.cos(Math.PI * clamp01(k)), outBack = k => { k = clamp01(k) - 1; return 1 + 2.1 * k * k * k + 1.1 * k * k; };
const Q = v => Math.round(v * 200) / 200, TAU = Math.PI * 2;
const hsh = (i, s) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
// keyframes: kf(t, [[t0, v0], [t1, v1], ...]) eased (inOut) between neighbours; v can be a number or an array
function kf(t, ks, ez = inOutCubic) { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const a = ks[i - 1], b = ks[i], k = ez((t - a[0]) / (b[0] - a[0])); return Array.isArray(a[1]) ? a[1].map((v, j) => lerp(v, b[1][j], k)) : lerp(a[1], b[1], k); } return ks[ks.length - 1][1]; }
const fade = (t, a, b, d = 0.3) => sine(prog(t, a, a + d)) * (b == null ? 1 : 1 - sine(prog(t, b, b + d)));

const cv = document.getElementById('c'); cv.width = W * SCALE; cv.height = H * SCALE; const MAIN = cv.getContext('2d');
const mk = (w = cv.width, h = cv.height) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const TMP = mk(), ACC = mk(), S3 = GL3D.create(W * SCALE, H * SCALE), IMG = {};
const load = (k, src) => new Promise(r => { const i = new Image(); i.onload = () => { IMG[k] = i; r(); }; i.onerror = () => { console.error('missing ' + src); r(); }; i.src = src; });

// ---------- drawing ----------
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, typeof r === 'number' ? Math.max(0, Math.min(r, w / 2, h / 2)) : r); }
function box(g, x, y, w, h, r, fill, stroke, lw = 2) { rr(g, x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } }
function circ(g, x, y, r, fill) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fillStyle = fill; g.fill(); }
function ell(g, x, y, rx, ry, fill, rot = 0) { g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); g.fillStyle = fill; g.fill(); }
function poly(g, pts, fill) { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = fill; g.fill(); }
function tx(g, s, x, y, size, w = 500, col = C.ink, al = 'left', a = 1) { g.save(); g.globalAlpha *= a; g.font = F(w, size); g.fillStyle = col; g.textAlign = al; g.fillText(s, x, y); g.restore(); }
function tw(g, s, size, w) { g.save(); g.font = F(w, size); const m = g.measureText(s).width; g.restore(); return m; }
function wrap(g, s, x, y, maxw, lh, size, w = 400, col = C.grey, al = 'left') { let ln = ''; g.save(); g.font = F(w, size); const out = []; s.split(' ').forEach(p => { const n = ln ? ln + ' ' + p : p; if (g.measureText(n).width > maxw && ln) { out.push(ln); ln = p; } else ln = n; }); out.push(ln); g.restore(); out.forEach((l, i) => tx(g, l, x, y + i * lh, size, w, col, al)); return y + (out.length - 1) * lh; }
const SEG = new Intl.Segmenter('hi', { granularity: 'grapheme' });
const typed = (s, k) => { const p = [...SEG.segment(s)].map(x => x.segment); return p.slice(0, Math.round(p.length * clamp01(k))).join(''); };
// word-by-word reveal (Hindi is never split inside a word)
function words(g, str, x, y, o) {
  const t = o.t, parts = str.split(' '); g.save(); g.font = o.font; g.fillStyle = o.color; g.textAlign = 'left';
  const sp = g.measureText(' ').width, ws = parts.map(p => g.measureText(p).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (parts.length - 1);
  let cx = x - tot / 2; const st = o.stagger ?? 0.08, d = o.dur ?? 0.5, rise = o.rise ?? 22, bl = o.blur ?? 10;
  parts.forEach((p, i) => {
    const k = outCubic(prog(t, o.in + i * st, o.in + i * st + d)), ko = o.out != null ? sine(prog(t, o.out + i * 0.03, o.out + i * 0.03 + 0.3)) : 0, a = k * (1 - ko);
    if (a > 0.003) { const b = (1 - k) * bl + ko * bl; g.globalAlpha = a; g.filter = b > 0.05 ? `blur(${(b * SCALE).toFixed(2)}px)` : 'none'; g.fillText(p, cx, y + (1 - k) * rise - ko * rise * 0.6); }
    cx += ws[i] + sp;
  });
  g.restore();
}
// a world layer seen by the 2D camera cam = {x, y, z, (fx, fy: zoom centre on screen)}; d = depth factor (0 far .. 1 subject plane .. >1 foreground)
function layer(g, cam, d, fn) { g.save(); const s = 1 + (cam.z - 1) * d, fx = cam.fx ?? 540, fy = cam.fy ?? 960; g.translate(fx, fy); g.scale(s, s); g.translate(-fx - cam.x * d, -fy - cam.y * d); fn(g); g.restore(); }
// a still layer drawn once into a bitmap with margins, plus a soft copy for depth of field
const CACHE = {}, MG = 320;
function still(g, key, fn, blur = 0) {
  let c = CACHE[key]; if (!c) { const a = mk(W + 2 * MG, H + 2 * MG), ag = a.getContext('2d'); ag.translate(MG, MG); fn(ag); c = CACHE[key] = { a }; }
  if (blur < 0.99) g.drawImage(c.a, -MG, -MG);
  if (blur > 0.01) { if (!c.b) { c.b = mk(c.a.width / 4, c.a.height / 4); const bg = c.b.getContext('2d'); bg.filter = 'blur(3.2px)'; bg.drawImage(c.a, 0, 0, c.b.width, c.b.height); } g.save(); g.globalAlpha *= blur; g.imageSmoothingQuality = 'high'; g.drawImage(c.b, -MG, -MG, c.a.width, c.a.height); g.restore(); }
}
const full = (g, fill) => { g.fillStyle = fill; g.fillRect(-MG, -MG, W + 2 * MG, H + 2 * MG); };
function vgrad(g, y0, y1, stops) { const gr = g.createLinearGradient(0, y0, 0, y1); stops.forEach((s, i) => gr.addColorStop(Array.isArray(s) ? s[0] : i / (stops.length - 1), Array.isArray(s) ? s[1] : s)); return gr; }
function rgrad(g, x, y, r, stops) { const gr = g.createRadialGradient(x, y, 0, x, y, r); stops.forEach((s, i) => gr.addColorStop(i / (stops.length - 1), s)); return gr; }

// ---------- 3D panels: 1 world unit = 1 px on screen at z = 0, screen centre = origin ----------
const CAM3 = { eye: [0, 0, 960 / Math.tan(18 * Math.PI / 180)], target: [0, 0, 0], fov: 36 };
function draw3D(g, panels) { if (panels.length) g.drawImage(S3.render(panels, CAM3), 0, 0, W, H); }
function panel(w, h, pad, draw, ts = 2) {
  const c = mk(Math.round((w + pad * 2) * ts), Math.round((h + pad * 2) * ts)), p = { c, w: w + pad * 2, h: h + pad * 2, tex: null, key: null };
  p.redraw = (...a) => { const key = JSON.stringify(a); if (key === p.key && p.tex) return p; p.key = key; const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height);
    g.setTransform(ts, 0, 0, ts, pad * ts, pad * ts); draw(g, ...a); if (p.tex) p.tex.update(); else p.tex = S3.texture(c); return p; };
  return p;
}
let SUBI = 0; const FROZEN = {};   // screens and cards keep one state per frame, so text inside them is never doubled by motion blur
const PAN = {};   // named cards, redrawn only when their state changes
function card3(name, w, h, draw, st, pose, ts = 1.6) { const p = PAN[name] || (PAN[name] = panel(w, h, 60, (g, s) => draw(g, w, h, s), ts)); if (SUBI === 0 || !p.key) p.redraw(st); return { tex: p.tex, w: p.w, h: p.h, pos: [pose.x - 540, 960 - pose.y, pose.z || 0], rot: [pose.rx || 0, pose.ry || 0, pose.rz || 0], scale: pose.s ?? 1, alpha: pose.a ?? 1, bias: pose.bias ?? 300, blur: pose.blur || 0, sheen: pose.sheen || 0, sheenPos: pose.sheenPos ?? 0.5 }; }
function rotPt(pose, lx, ly) { const cx = Math.cos(pose.rx || 0), sx = Math.sin(pose.rx || 0), cy = Math.cos(pose.ry || 0), sy = Math.sin(pose.ry || 0), cz = Math.cos(pose.rz || 0), sz = Math.sin(pose.rz || 0);
  let x = lx * cz - ly * sz, y = lx * sz + ly * cz, z = 0; const y1 = y * cx - z * sx, z1 = y * sx + z * cx; return [x * cy + z1 * sy, y1, -x * sy + z1 * cy]; }
function onPose(pose, cx, cy, lx, ly) { const s = pose.s ?? 1, v = rotPt(pose, lx * s, -ly * s), p = S3.project([cx - 540 + v[0], 960 - cy + v[1], (pose.z || 0) + v[2]], CAM3); return [p[0] / SCALE, p[1] / SCALE]; }
function shadowBox(g, x, y, w, h, r, fill, a = 0.22, b = 34, dy = 14) { g.save(); g.shadowColor = `rgba(40,12,10,${a})`; g.shadowBlur = b; g.shadowOffsetY = dy; rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); g.restore(); }

// ---------- brand ----------
function flower(g, cx, cy, s, kfn, rot = 0, o = {}) {
  g.save(); g.translate(cx, cy); g.rotate(rot); g.fillStyle = o.color || C.saffron; const ga = g.globalAlpha * (o.alpha ?? 1);
  for (let i = 0; i < 8; i++) { const k = kfn(i); if (k <= 0.001) continue; g.save(); g.rotate(i * Math.PI / 4); g.globalAlpha = ga * clamp01(k * 2.5); g.beginPath(); g.ellipse(0, -12 * s * k, 6 * s * (0.55 + 0.45 * k), 14 * s * k, 0, 0, 7); g.fill(); g.restore(); }
  if (o.centre !== false) { g.globalAlpha = ga; circ(g, 0, 0, 8 * s, '#fff'); circ(g, 0, 0, 4 * s, C.gold); }
  g.restore();
}
function emblem(g, x, y, r, ring = true) {
  if (ring) { circ(g, x, y, r * 1.09, C.saffron); circ(g, x, y, r * 1.04, '#fff'); }
  g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.fillStyle = '#fff'; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.imageSmoothingQuality = 'high'; const s = r * 2 * 1.04; if (IMG.emblem) g.drawImage(IMG.emblem, x - s / 2, y - s / 2 + r * 0.04, s, s); g.restore();
}
function tick(g, x, y, r, k = 1, col = C.green, bg = C.greenL) { if (bg) circ(g, x, y, r, bg); g.save(); g.strokeStyle = col; g.lineWidth = r * 0.24; g.lineCap = g.lineJoin = 'round'; const L = r * 1.5; g.setLineDash([L * k, 99999]); g.beginPath(); g.moveTo(x - r * 0.42, y + r * 0.04); g.lineTo(x - r * 0.1, y + r * 0.36); g.lineTo(x + r * 0.46, y - r * 0.32); if (k > 0.01) g.stroke(); g.restore(); }
function marigold(g, x, y, r, col = C.saffron, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); for (let j = 0; j < 3; j++) { const R = r * (1 - j * 0.28), n = 12 - j * 3; g.fillStyle = j === 0 ? shade(col, -0.14) : j === 1 ? col : shade(col, 0.18); g.beginPath(); for (let i = 0; i < n; i++) { const a = i * TAU / n + j * 0.3; g.moveTo(Math.cos(a) * R * 0.72, Math.sin(a) * R * 0.72); g.arc(Math.cos(a) * R * 0.72, Math.sin(a) * R * 0.72, R * 0.32, 0, TAU); } g.fill(); circ(g, 0, 0, R * 0.74, g.fillStyle); } g.restore(); }
function shade(hex, k) { const n = parseInt(hex.slice(1), 16), f = v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
function garland(g, x0, y0, x1, y1, sag, n, r, sway = 0) { for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x0, x1, u) + sway * Math.sin(Math.PI * u), y = lerp(y0, y1, u) + sag * 4 * u * (1 - u); marigold(g, x, y, r, i % 3 === 1 ? '#E8590C' : C.saffron, i); } }
function strand(g, x, y, n, r, sway) { for (let i = 0; i < n; i++) { const u = i / n; marigold(g, x + sway * u * u, y + i * r * 1.55, r, i % 4 === 3 ? '#FFF4DC' : i % 2 ? C.saffron : '#E8590C', i); } }
function diya(g, x, y, s, t, i = 0, lit = 1) { g.save(); g.translate(x, y); g.scale(s, s); const fl = 1 + 0.08 * Math.sin(t * 9 + i * 2.1) + 0.05 * Math.sin(t * 15 + i), sw = 2 * Math.sin(t * 4 + i * 1.7);
  if (lit > 0) { g.globalAlpha *= lit; g.fillStyle = rgrad(g, 0, -34, 120, ['rgba(255,196,80,0.42)', 'rgba(255,170,60,0)']); g.fillRect(-120, -154, 240, 240); g.beginPath(); g.moveTo(0, -4); g.bezierCurveTo(-18, -18, -12 + sw, -40 * fl, sw, -66 * fl); g.bezierCurveTo(12 + sw, -40 * fl, 18, -18, 0, -4); g.fillStyle = '#FFB52E'; g.fill(); ell(g, sw * 0.4, -20, 6, 15 * fl, '#FFF2C4'); g.globalAlpha /= lit; }
  g.beginPath(); g.moveTo(-50, -6); g.quadraticCurveTo(-34, 34, 0, 34); g.quadraticCurveTo(34, 34, 50, -6); g.quadraticCurveTo(0, 10, -50, -6); g.fillStyle = '#B4532A'; g.fill(); g.beginPath(); g.ellipse(0, -5, 50, 9, 0, 0, TAU); g.fillStyle = '#8E3D1D'; g.fill(); g.strokeStyle = '#F2C879'; g.lineWidth = 3; g.setLineDash([2, 8]); g.lineCap = 'round'; g.beginPath(); g.moveTo(-36, 12); g.quadraticCurveTo(0, 30, 36, 12); g.stroke(); g.restore(); }

// ---------- people (invented, flat, modestly dressed). Origin = base of the neck; head radius about 56 ----------
function person(g, o) {
  const { x, y, s = 1, t = 0, seed = 0, skin = '#B87A4E', top = '#F3E9DA', look = 0, legs } = o, sk2 = shade(skin, -0.13), br = Math.sin(t * 1.7 + seed * 2) * 1.6, hb = Math.sin(t * 1.1 + seed) * 0.018 + (o.tilt || 0);
  g.save(); g.translate(x, y); g.scale(s * (o.flip ? -1 : 1), s); g.lineCap = g.lineJoin = 'round';
  const L = o.len ?? 260, sw = o.woman ? 88 : 104;
  if (o.veil) { g.beginPath(); g.moveTo(-66, -110); g.bezierCurveTo(-120, 0, -sw - 26, 80, -sw - 18, L * 0.8); g.lineTo(sw + 18, L * 0.8); g.bezierCurveTo(sw + 26, 80, 120, 0, 66, -110); g.closePath(); g.fillStyle = shade(o.veil, -0.16); g.fill(); }
  if (legs) legs(g, L);
  // torso
  g.beginPath(); g.moveTo(-26, -8); g.bezierCurveTo(-60, 4, -sw, 10, -sw, 56); g.lineTo(-sw - 4 - (o.flare || 0), L); g.quadraticCurveTo(0, L + 16, sw + 4 + (o.flare || 0), L); g.lineTo(sw, 56); g.bezierCurveTo(sw, 10, 60, 4, 26, -8); g.closePath(); g.fillStyle = top; g.fill();
  g.save(); g.clip(); g.fillStyle = 'rgba(60,20,10,0.07)'; g.fillRect(24, -20, 160, L + 60);
  if (o.vest) { g.fillStyle = o.vest; g.beginPath(); g.moveTo(-130, -20); g.lineTo(-24, -14); g.lineTo(-8, 90); g.lineTo(-12, L + 30); g.lineTo(-130, L + 30); g.closePath(); g.fill(); g.beginPath(); g.moveTo(130, -20); g.lineTo(24, -14); g.lineTo(8, 90); g.lineTo(12, L + 30); g.lineTo(130, L + 30); g.closePath(); g.fill(); }
  if (!o.woman) { g.strokeStyle = 'rgba(60,20,10,0.22)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 6); g.lineTo(0, 112); g.stroke(); [34, 62, 90].forEach(b => circ(g, 0, b, 3.6, 'rgba(60,20,10,0.4)')); }
  else { g.strokeStyle = C.saffron; g.lineWidth = 5; g.beginPath(); g.arc(0, -14, 46, 0.3, Math.PI - 0.3); g.stroke(); }
  if (o.scarf) { g.fillStyle = o.scarf; g.fillRect(-72, -20, 34, L * 0.72); g.fillRect(40, -20, 34, L * 0.72); g.fillStyle = C.saffron; g.fillRect(-72, L * 0.72 - 34, 34, 8); g.fillRect(40, L * 0.72 - 34, 34, 8); }
  g.restore();
  // neck and head
  g.save(); g.translate(0, br); g.beginPath(); g.moveTo(-23, -44); g.lineTo(-25, -4); g.quadraticCurveTo(0, 20, 25, -4); g.lineTo(23, -44); g.fillStyle = sk2; g.fill();
  g.rotate(hb); const dx = look * 9;
  if (!o.veil && !o.turban) { g.fillStyle = o.hair || '#2A1B16'; g.beginPath(); g.ellipse(0, -100, 59, 56, 0, 0, TAU); g.fill(); }
  ell(g, -53, -82, 9, 14, sk2); ell(g, 53, -82, 9, 14, sk2); g.beginPath(); g.moveTo(-52, -100); g.bezierCurveTo(-54, -50, -34, -22, 0, -20); g.bezierCurveTo(34, -22, 54, -50, 52, -100); g.bezierCurveTo(48, -146, -48, -146, -52, -100); g.fillStyle = skin; g.fill();
  if (!o.turban) { g.fillStyle = o.hair || '#2A1B16'; g.beginPath(); if (o.woman) { g.moveTo(-54, -78); g.bezierCurveTo(-50, -118, -18, -128, 0, -136); g.bezierCurveTo(18, -128, 50, -118, 54, -78); g.bezierCurveTo(70, -150, 30, -164, 0, -164); g.bezierCurveTo(-30, -164, -70, -150, -54, -78); } else { g.moveTo(-55, -84); g.bezierCurveTo(-52, -112, -44, -120, -20, -122); g.bezierCurveTo(10, -120, 36, -128, 46, -116); g.bezierCurveTo(52, -108, 53, -96, 55, -84); g.bezierCurveTo(72, -150, 34, -166, -2, -164); g.bezierCurveTo(-40, -164, -70, -144, -55, -84); } g.fill(); }
  const bl = (() => { const p = (t + seed * 1.37) % 3.7; return p < 0.14 ? Math.abs(p - 0.07) / 0.07 : 1; })();
  [-20, 20].forEach(e => { ell(g, e + dx, -82, 5.4, 6.4 * Math.max(0.12, bl), '#2A1712'); g.strokeStyle = o.brow || '#2A1B16'; g.lineWidth = 4.2; g.beginPath(); g.moveTo(e + dx - 11, -97); g.quadraticCurveTo(e + dx, -103, e + dx + 11, -97); g.stroke(); });
  if (o.glasses) { g.strokeStyle = '#3B2A22'; g.lineWidth = 3; [-21, 21].forEach(e => { g.beginPath(); g.arc(e + dx, -81, 16, 0, TAU); g.stroke(); }); g.beginPath(); g.moveTo(-5 + dx, -82); g.lineTo(5 + dx, -82); g.stroke(); }
  g.strokeStyle = sk2; g.lineWidth = 4.5; g.beginPath(); g.moveTo(1 + dx, -78); g.quadraticCurveTo(9 + dx, -62, -1 + dx, -61); g.stroke();
  g.strokeStyle = '#7A2E22'; g.lineWidth = 4; g.beginPath(); g.moveTo(-14 + dx * 0.8, -44); g.quadraticCurveTo(dx * 0.8, -33, 14 + dx * 0.8, -44); g.stroke();
  if (o.mous) { g.fillStyle = o.mous; g.beginPath(); g.moveTo(dx, -56); g.bezierCurveTo(-10 + dx, -60, -26 + dx, -52, -33 + dx, -56); g.bezierCurveTo(-28 + dx, -42, -10 + dx, -44, dx, -49); g.bezierCurveTo(10 + dx, -44, 28 + dx, -42, 33 + dx, -56); g.bezierCurveTo(26 + dx, -52, 10 + dx, -60, dx, -56); g.fill(); }
  if (o.woman) { circ(g, dx, -110, 5, '#B3282D'); circ(g, -53, -64, 6, C.saffron); circ(g, 53, -64, 6, C.saffron); }
  if (o.turban) { const T = o.turban, T2 = shade(T, -0.16), T3 = shade(T, 0.16); g.beginPath(); g.moveTo(54, -128); g.bezierCurveTo(86, -104, 74, -50, 84, -20); g.lineTo(62, -22); g.bezierCurveTo(60, -60, 54, -90, 44, -112); g.closePath(); g.fillStyle = T2; g.fill();
    g.beginPath(); g.moveTo(-66, -108); g.bezierCurveTo(-92, -168, -40, -196, 4, -192); g.bezierCurveTo(56, -192, 90, -160, 66, -108); g.bezierCurveTo(30, -124, -30, -124, -66, -108); g.fillStyle = T; g.fill();
    g.save(); g.clip(); g.lineWidth = 9; [[T2, 0], [T3, 22], [T2, 44], [T3, 66]].forEach(([c, d]) => { g.strokeStyle = c; g.beginPath(); g.moveTo(-96, -128 - d * 0.5); g.quadraticCurveTo(0, -176 - d * 0.4, 96, -104 - d); g.stroke(); }); g.restore(); }
  if (o.veil) { const V = o.veil; g.beginPath(); g.moveTo(-56, -58); g.bezierCurveTo(-58, -120, -34, -142, 0, -144); g.bezierCurveTo(34, -142, 58, -120, 56, -58); g.lineTo(74, 10); g.bezierCurveTo(92, -60, 92, -176, 0, -178); g.bezierCurveTo(-92, -176, -92, -60, -74, 10); g.closePath(); g.fillStyle = V; g.fill(); g.strokeStyle = o.veilEdge || C.saffron; g.lineWidth = 6; g.beginPath(); g.moveTo(-56, -50); g.bezierCurveTo(-60, -120, -34, -142, 0, -144); g.bezierCurveTo(34, -142, 60, -120, 56, -50); g.stroke(); for (let i = 0; i < 9; i++) { const a = Math.PI * (1.1 + i * 0.1); circ(g, Math.cos(a) * 73, -92 + Math.sin(a) * 70, 3.6, rgba('#FFF4DC', 0.85)); } }
  g.restore();
  if (o.veil) { g.beginPath(); g.moveTo(-74, -6); g.bezierCurveTo(-60, 60, 10, 96, sw + 10, 128); g.lineTo(sw + 16, 196); g.bezierCurveTo(0, 170, -96, 100, -sw - 8, 40); g.closePath(); g.fillStyle = shade(o.veil, 0.06); g.fill(); g.strokeStyle = o.veilEdge || C.saffron; g.lineWidth = 6; g.beginPath(); g.moveTo(sw + 16, 194); g.bezierCurveTo(0, 168, -96, 98, -sw - 8, 42); g.stroke(); }
  // arms: [[shoulder side -1|1, elbow x,y, hand x,y], ...]
  (o.arms || []).forEach(a => { const sx = a[0] * (sw - 14); g.strokeStyle = skin; g.lineWidth = 26; g.beginPath(); g.moveTo(a[1], a[2]); g.lineTo(a[3], a[4]); g.stroke(); circ(g, a[3], a[4], 20, skin); g.strokeStyle = shade(top[0] === '#' ? top : '#F3E9DA', -0.06); g.lineWidth = 44; g.beginPath(); g.moveTo(sx, 48); g.quadraticCurveTo(a[1] * 1.04, a[2] * 0.8, a[1], a[2]); g.lineTo(lerp(a[1], a[3], 0.45), lerp(a[2], a[4], 0.45)); g.stroke(); if (o.woman) { g.strokeStyle = '#B3282D'; g.lineWidth = 6; g.beginPath(); const ux = a[3] - a[1], uy = a[4] - a[2], ul = Math.hypot(ux, uy) || 1, mx = lerp(a[1], a[3], 0.72), my = lerp(a[2], a[4], 0.72); g.moveTo(mx - uy / ul * 13, my + ux / ul * 13); g.lineTo(mx + uy / ul * 13, my - ux / ul * 13); g.stroke(); } });
  g.restore();
}
const WHO = {   // the cast
  ramesh: { skin: '#B97C50', top: '#EAF0F2', vest: '#2F5D73', mous: '#2A1B16', seed: 1 },
  father: { skin: '#A96E45', top: '#FBF3E4', turban: '#D8452B', mous: '#EDE7DF', brow: '#CFC7BE', glasses: true, seed: 2 },
  mother: { skin: '#B27A50', top: '#8E2F55', woman: true, veil: '#E08A12', veilEdge: '#8E1F2A', hair: '#8D8681', brow: '#5B4A43', seed: 3 },
  priya: { skin: '#BF8459', top: '#1F6F6B', woman: true, veil: '#C23B5A', veilEdge: '#F2C879', seed: 4 },
  c1: { skin: '#A66B42', top: '#FFFFFF', vest: '#6B3A22', turban: '#F2A20C', mous: '#E9E3DA', brow: '#CFC7BE', seed: 5 },
  c2: { skin: '#BC8156', top: '#EADBC4', mous: '#3A2A22', glasses: true, seed: 6, scarf: '#861A20' },
  c3: { skin: '#B5784D', top: '#7B2E6B', woman: true, veil: '#F0B429', veilEdge: '#861A20', seed: 7 },
  c4: { skin: '#9E6540', top: '#F7F0E2', turban: '#B3282D', mous: '#4B3A32', vest: '#3E4A2F', seed: 8 },
};
function avatar(g, x, y, r, who, bg, t = 0, ring = '#fff') { if (ring) circ(g, x, y, r * 1.08, ring); g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); g.fillStyle = bg; g.fillRect(x - r, y - r, 2 * r, 2 * r); person(g, { ...WHO[who], x, y: y + r * 0.62, s: r / 104, t }); g.restore(); }

// the pointing hand: fingertip at (0,0), finger leans up-left; a rigid shape that only slides and presses
function handShape(g) {
  const sk = '#C68A5C', sd = '#A96E45'; g.save(); g.rotate(-0.42); g.shadowColor = 'rgba(40,12,10,0.28)'; g.shadowBlur = 22; g.shadowOffsetX = 8; g.shadowOffsetY = 14;
  g.beginPath(); g.moveTo(-25, 24); g.arc(0, 24, 25, Math.PI, 0); g.lineTo(27, 150); g.bezierCurveTo(60, 132, 70, 146, 76, 160); g.bezierCurveTo(104, 146, 118, 160, 122, 178); g.bezierCurveTo(146, 168, 160, 184, 160, 206); g.bezierCurveTo(164, 262, 150, 300, 128, 330); g.lineTo(22, 330); g.bezierCurveTo(0, 300, -46, 262, -70, 222); g.bezierCurveTo(-84, 196, -56, 184, -38, 200); g.lineTo(-27, 212); g.closePath(); g.fillStyle = sk; g.fill(); g.shadowColor = 'transparent';
  g.strokeStyle = sd; g.lineWidth = 5; g.lineCap = 'round'; [[76, 162, 76, 206], [122, 180, 121, 218], [27, 152, 27, 200]].forEach(l => { g.beginPath(); g.moveTo(l[0], l[1]); g.lineTo(l[2], l[3]); g.stroke(); });
  g.beginPath(); g.ellipse(0, 18, 14, 15, 0, 0, TAU); g.fillStyle = '#EBC3A0'; g.fill(); rr(g, 8, 322, 134, 34, 10); g.fillStyle = C.saffron; g.fill(); rr(g, 0, 350, 150, 190, 14); g.fillStyle = C.maroon; g.fill(); g.restore();
}
// taps: [{t, at: fn(t) -> [x, y]}]; the hand comes 0.45 s before and leaves after
function hand(g, t, tap, at, o = {}) { const inn = o.in ?? 0.55, a = tap - inn - (o.rest ?? 0.2), out = tap + (o.hold ?? 0.3); if (t < a - 0.01 || t > out + 0.45) return; const k = outCubic(prog(t, a, a + inn)), ko = inOutCubic(prog(t, out, out + 0.45)), p = at(t), pr = Math.sin(Math.PI * prog(t, tap - 0.08, tap + 0.16)); const off = (1 - k) + ko; ring(g, p[0], p[1], prog(t, tap, tap + 0.5), o.col || C.maroon); if (o.noHand) return; g.save(); g.translate(p[0] + off * 620, p[1] + off * 900 + (1 - pr) * 10); g.scale((o.s ?? 0.92) * (1 - 0.04 * pr), (o.s ?? 0.92) * (1 - 0.04 * pr)); handShape(g); g.restore(); }
function ring(g, x, y, k, col) { if (k <= 0 || k >= 1) return; g.save(); g.globalAlpha = 0.42 * (1 - k); circ(g, x, y, lerp(10, 84, outCubic(k)), col); g.globalAlpha = 0.9 * (1 - k); g.strokeStyle = C.saffron; g.lineWidth = 6; g.beginPath(); g.arc(x, y, lerp(16, 112, outCubic(k)), 0, TAU); g.stroke(); g.restore(); }
