// Năm mẫu hình cho mọi loại tin. Tự vẽ bằng canvas cho Mintun, lấy cảm hứng bố cục từ các bộ mã nguồn mở:
// lemomo-ai/lemo-opuscar (tin chữ lớn, khối màu), artemnovitckii/claude-animation-skills (giấy cắt, số tối giản), doorlessai/stickman-video-director (người que).
import { wrapText, fit, easeBack } from './graphics.js?v=7';
import { nenVe, isVe } from './ve.js?v=2';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => 1 - Math.pow(1 - cl(x), 3);
const rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const LOOKS = {
  tin: { panel: '#111114', line: '#ffd400', fg: '#ffffff', mute: '#b5b5bd', accent: '#e5262b', hot: '#ffd400', ok: '#3ddc84', ink: '#111111', r: 0, upper: false, k: 1.04 },
  khoi: { light: true, panel: '#ffffff', line: '#151a3c', fg: '#151a3c', mute: '#5b6080', accent: '#2036c8', hot: '#2036c8', ok: '#0b8f6c', ink: '#ffffff', r: 0, upper: false, k: 1 },
  giay: { light: true, panel: '#fffdf6', line: '#d8ccb2', fg: '#1c1a17', mute: '#6b6354', accent: '#c8281f', hot: '#c8281f', ok: '#2f7d4f', ink: '#ffffff', r: 0, upper: false, k: 1 },
  so: { light: true, panel: '#ffffff', line: '#e4e4e7', fg: '#111113', mute: '#71717a', accent: '#111113', hot: '#111113', ok: '#16a34a', ink: '#ffffff', r: 30, upper: false, k: 0.94 },
  ve: { light: true, panel: '#fbfaf0', line: '#2b3352', fg: '#2b3352', mute: '#6a6f86', accent: '#c2501c', hot: '#c2501c', ok: '#5f7f55', ink: '#ffffff', r: 0, upper: false, k: 1.12 },
  gom: { light: true, panel: '#ffffff', line: '#21479b', fg: '#1d3b80', mute: '#6b7fab', accent: '#21479b', hot: '#21479b', ok: '#2f7d74', ink: '#ffffff', r: 0, upper: false, k: 1.12, nhan: 'rgba(90,140,225,0.28)', ket: '32,66,143' },
  dong: { light: true, panel: '#fdf6e1', line: '#2c211c', fg: '#2c211c', mute: '#7a6a58', accent: '#b23a22', hot: '#b23a22', ok: '#3f7d86', ink: '#ffffff', r: 0, upper: false, k: 1.12, nhan: 'rgba(239,178,54,0.75)', ket: '92,32,20' },
  sen: { light: false, panel: 'rgba(10,24,42,0.72)', line: '#ead19a', fg: '#f6e7bd', mute: '#b9b6a4', accent: '#a9782a', hot: '#ead19a', ok: '#9cc79a', ink: '#ffffff', r: 0, upper: false, k: 1.12, nhan: 'rgba(234,209,154,0.22)', ket: '10,24,42' },
  que: { light: true, panel: '#fffefa', line: '#1b1b1b', fg: '#1b1b1b', mute: '#5f5b53', accent: '#d9432f', hot: '#d9432f', ok: '#2f8f5b', ink: '#ffffff', r: 0, upper: false, k: 1.04 },
};
export const isLook = n => n in LOOKS;
/** Ngắt dòng cân: giữ số dòng nhưng thu hẹp bề ngang để không rớt một từ lẻ xuống dòng cuối. */
function balance(c, text, maxW, maxLines) {
  const base = wrapText(c, text, maxW, maxLines); if (base.length < 2) return base; let lo = maxW * 0.4, hi = maxW, best = base;
  for (let i = 0; i < 12; i++) { const mid = (lo + hi) / 2, ls = wrapText(c, text, mid, 9); if (ls.length <= base.length && ls.every(l => c.measureText(l).width <= maxW)) { best = ls; hi = mid; } else lo = mid; }
  return best;
}
const poly = (c, pts) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
/** Mép giấy xé: đa giác lởm chởm cố định theo hạt giống. */
function torn(c, x, y, w, h, s, seed = 1) {
  const pts = [], st = 26 * s, j = k => (rnd(seed + k) - 0.5) * 9 * s; let k = 0;
  for (let i = 0; i <= w; i += st) pts.push([x + i, y + j(k++)]); for (let i = 0; i <= h; i += st) pts.push([x + w + j(k++), y + i]);
  for (let i = w; i >= 0; i -= st) pts.push([x + i, y + h + j(k++)]); for (let i = h; i >= 0; i -= st) pts.push([x + j(k++), y + i]); poly(c, pts);
}
/** Nét vẽ tay: rung nhẹ, đổi nét 6 lần mỗi giây. */
function sketch(c, pts, s, t = 0, seed = 1, amp = 3) {
  const f = Math.floor(t * 6) % 3; c.beginPath(); pts.forEach(([x, y], i) => { const a = x + (rnd(seed + i * 7 + f * 31) - 0.5) * amp * s, b = y + (rnd(seed + i * 13 + f * 53) - 0.5) * amp * s; i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke();
}
function sketchBox(c, B, s, t, seed) { const n = 7, p = []; for (let i = 0; i < n; i++) p.push([B.x + B.w * i / n, B.y]); for (let i = 0; i < n; i++) p.push([B.x + B.w, B.y + B.h * i / n]); for (let i = 0; i < n; i++) p.push([B.x + B.w - B.w * i / n, B.y + B.h]); for (let i = 0; i <= n; i++) p.push([B.x, B.y + B.h - B.h * i / n]); sketch(c, p, s, t, seed, 4); }

const cache = {};
function still(name, W, H, paint) { const key = W + 'x' + H; if (cache[name]?.key === key) return cache[name].cv; const cv = document.createElement('canvas'); cv.width = W; cv.height = H; paint(cv.getContext('2d')); cache[name] = { key, cv }; return cv; }

export function lookBg(c, name, t, W, H, s) {
  c.drawImage(still(name, W, H, g => {
    if (isVe(name)) nenVe(g, W, H, s, name);
    else if (name === 'tin') {
      const b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#1b1b20'); b.addColorStop(1, '#09090b'); g.fillStyle = b; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,0.025)'; for (let i = -H; i < W; i += 90 * s) { poly(g, [[i, H], [i + 40 * s, H], [i + H * 0.5 + 40 * s, 0], [i + H * 0.5, 0]]); g.fill(); }
    } else if (name === 'khoi') {
      g.fillStyle = '#f6f4ee'; g.fillRect(0, 0, W, H); g.fillStyle = '#2036c8'; poly(g, [[0, H * 0.935], [W, H * 0.83], [W, H], [0, H]]); g.fill();
      g.fillStyle = '#f7d938'; g.fillRect(0, 0, W * 0.3, 128 * s);
    } else if (name === 'giay') {
      g.fillStyle = '#e6d8b8'; g.fillRect(0, 0, W, H); g.lineWidth = 3 * s; g.strokeStyle = 'rgba(122,98,52,0.2)';
      for (let k = 0; k < 3; k++) for (let r = 1; r < 8; r++) { const cx = W * [0.18, 0.86, 0.4][k], cy = H * [0.2, 0.52, 0.92][k]; g.beginPath(); for (let a = 0; a <= 64; a++) { const q = a / 64 * Math.PI * 2, R = r * 62 * s * (1 + 0.16 * Math.sin(q * 3 + k * 2) + 0.09 * Math.sin(q * 5 + r * 0.4)); a ? g.lineTo(cx + Math.cos(q) * R, cy + Math.sin(q) * R * 0.8) : g.moveTo(cx + Math.cos(q) * R, cy + Math.sin(q) * R * 0.8); } g.closePath(); g.stroke(); }
      g.strokeStyle = 'rgba(122,98,52,0.14)'; for (let x = W / 6; x < W; x += W / 6) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = H / 10; y < H; y += H / 10) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      for (let i = 0; i < 2600; i++) { g.fillStyle = i % 2 ? 'rgba(90,70,30,0.10)' : 'rgba(255,255,255,0.22)'; g.fillRect(rnd(i) * W, rnd(i + 9e3) * H, 3 * s, 3 * s); }
      g.fillStyle = '#ffd21f'; torn(g, -20 * s, H * 0.955, W + 40 * s, H * 0.08, s, 5); g.fill();
    } else if (name === 'so') {
      g.fillStyle = '#fafafa'; g.fillRect(0, 0, W, H); g.fillStyle = '#ededf0'; for (let y = H * 0.2; y < H * 0.72; y += H * 0.065) g.fillRect(W * 0.045, y, W * 0.91, 2 * s);
    } else {
      g.fillStyle = '#f3eee2'; g.fillRect(0, 0, W, H); for (let i = 0; i < 1800; i++) { g.fillStyle = 'rgba(120,100,70,0.08)'; g.fillRect(rnd(i) * W, rnd(i + 4e3) * H, 4 * s, 2 * s); }
    }
  }), 0, 0);
  if (name === 'tin') { const y = ((t * 0.12) % 1.3 - 0.15) * H, g = c.createLinearGradient(0, y, 0, y + 260 * s); g.addColorStop(0, 'rgba(229,38,43,0)'); g.addColorStop(0.5, 'rgba(229,38,43,0.10)'); g.addColorStop(1, 'rgba(229,38,43,0)'); c.fillStyle = g; c.fillRect(0, y, W, 260 * s); }
  if (name === 'khoi') { // vòng tròn lồng nhau xoay chậm
    c.save(); c.translate(W * 0.93, 128 * s + 150 * s); c.rotate(t * 0.35); [['#2036c8', 1], ['#c9d3f7', 0.76], ['#12a07a', 0.52], ['#f7d938', 0.28]].forEach(([col, k], i) => { c.fillStyle = col; c.beginPath(); c.arc(i * 14 * s, 0, 132 * s * k, 0, 7); c.fill(); }); c.restore();
    c.fillStyle = '#12a07a'; c.beginPath(); c.arc(W * (0.12 + 0.02 * Math.sin(t)), H * 0.955, 40 * s, 0, 7); c.fill();
  }
}

export function lookPanel(c, name, B, s, fill, t = 0) {
  const k = LOOKS[name]; c.save();
  if (name === 'tin') { c.fillStyle = fill || 'rgba(17,17,20,0.94)'; c.fillRect(B.x, B.y, B.w, B.h); c.fillStyle = k.line; c.fillRect(B.x, B.y, B.w, 10 * s); }
  else if (name === 'khoi') { c.fillStyle = '#f7d938'; c.fillRect(B.x + 20 * s, B.y + 20 * s, B.w, B.h); c.fillStyle = fill || k.panel; c.fillRect(B.x, B.y, B.w, B.h); c.lineWidth = 6 * s; c.strokeStyle = k.line; c.strokeRect(B.x, B.y, B.w, B.h); }
  else if (name === 'giay') { c.shadowColor = 'rgba(60,40,10,0.38)'; c.shadowBlur = 26 * s; c.shadowOffsetY = 12 * s; c.fillStyle = fill || k.panel; torn(c, B.x, B.y, B.w, B.h, s, Math.round(B.w)); c.fill(); c.shadowColor = 'transparent'; tape(c, B.x + 90 * s, B.y, -0.12, s); tape(c, B.x + B.w - 90 * s, B.y, 0.1, s); }
  else if (name === 'so') { c.shadowColor = 'rgba(0,0,0,0.08)'; c.shadowBlur = 40 * s; c.shadowOffsetY = 10 * s; c.fillStyle = fill || k.panel; c.beginPath(); c.roundRect(B.x, B.y, B.w, B.h, 30 * s); c.fill(); c.shadowColor = 'transparent'; c.lineWidth = 2 * s; c.strokeStyle = k.line; c.stroke(); }
  else if (name === 'sen') { // khung kinh: hai đường chỉ vàng, góc lượn
    const g = 34 * s, p = (m, r) => { const x = B.x + m, y = B.y + m, w = B.w - m * 2, h = B.h - m * 2; c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w - r, y + r, x + w, y + r); c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w - r, y + h - r, x + w - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x + r, y + h - r, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x + r, y + r, x + r, y); c.closePath(); };
    p(0, g); c.fillStyle = fill || k.panel; c.fill(); c.strokeStyle = k.line; c.lineWidth = 5 * s; c.stroke(); p(15 * s, g); c.lineWidth = 2 * s; c.stroke();
  }
  else { c.fillStyle = fill || k.panel; c.fillRect(B.x, B.y, B.w, B.h); c.lineWidth = 7 * s; c.lineJoin = c.lineCap = 'round'; c.strokeStyle = k.line; sketchBox(c, B, s, t, 3); }
  c.restore();
}
function tape(c, x, y, a, s) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = 'rgba(255,214,60,0.82)'; c.fillRect(-70 * s, -22 * s, 140 * s, 44 * s); c.restore(); }

/** Ảnh theo mẫu, luôn giữ trọn ảnh trừ mẫu Tin chữ lớn với ảnh dọc. Trả về khung đã vẽ. */
export function lookPhoto(c, name, el, B, s, tin, W, H, blur, t = 0) {
  const iw = el.naturalWidth || el.width, ih = el.naturalHeight || el.height; c.save(); c.imageSmoothingQuality = 'high';
  if (name === 'tin') {
    if (blur) { c.drawImage(blur, 0, 0, W, H); c.fillStyle = 'rgba(0,0,0,0.62)'; c.fillRect(0, 0, W, H); }
    const tall = ih / iw > H / W * 0.62, z = 1.02 + 0.012 * tin; let F;
    if (tall || W > H) { const k = Math.max(W / iw, H / ih) * z; F = { x: (W - iw * k) / 2, y: (H - ih * k) / 2, w: iw * k, h: ih * k }; }
    else { const k = Math.min(W / iw, H * 0.44 / ih); F = { w: iw * k, h: ih * k }; F.x = (W - F.w) / 2; F.y = Math.max(H * 0.125, H * 0.345 - F.h / 2); }
    c.drawImage(el, F.x, F.y, F.w, F.h);
    const g = c.createLinearGradient(0, H * 0.4, 0, H * 0.72); g.addColorStop(0, 'rgba(9,9,11,0)'); g.addColorStop(1, 'rgba(9,9,11,0.94)'); c.fillStyle = g; c.fillRect(0, H * 0.4, W, H * 0.6);
    const g2 = c.createLinearGradient(0, 0, 0, 190 * s); g2.addColorStop(0, 'rgba(9,9,11,0.85)'); g2.addColorStop(1, 'rgba(9,9,11,0)'); c.fillStyle = g2; c.fillRect(0, 0, W, 190 * s);
    c.restore(); return { x: F.x, y: F.y, w: F.w, h: F.h, low: true };
  }
  const m = (name === 'giay' ? 26 : name === 'que' ? 18 : 0) * s, k = Math.min((B.w - m * 2 - (name === 'khoi' ? 26 * s : 0)) / iw, (B.h - m * 2 - 26 * s) / ih), w = iw * k, h = ih * k, F = { x: B.x + (B.w - w) / 2 - m, y: B.y + (B.h - h) / 2 - m, w: w + m * 2, h: h + m * 2 }, e = 0.94 + 0.06 * easeBack(tin / 0.45);
  c.translate(F.x + F.w / 2, F.y + F.h / 2); if (name === 'giay') c.rotate(-0.022 + 0.004 * Math.sin(t * 1.3)); c.scale(e, e); c.translate(-F.x - F.w / 2, -F.y - F.h / 2);
  if (name === 'khoi') { c.fillStyle = '#12a07a'; c.fillRect(F.x - 24 * s, F.y - 24 * s, F.w * 0.4, F.h * 0.4); c.fillStyle = '#f7d938'; c.fillRect(F.x + 24 * s, F.y + 24 * s, F.w, F.h); c.drawImage(el, F.x, F.y, w, h); c.lineWidth = 6 * s; c.strokeStyle = '#151a3c'; c.strokeRect(F.x, F.y, w, h); }
  else if (name === 'so') { c.shadowColor = 'rgba(0,0,0,0.16)'; c.shadowBlur = 44 * s; c.shadowOffsetY = 14 * s; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(F.x, F.y, w, h, 28 * s); c.fill(); c.shadowColor = 'transparent'; c.clip(); c.drawImage(el, F.x, F.y, w, h); }
  else { lookPanel(c, name, F, s, '#ffffff', t); c.drawImage(el, F.x + m, F.y + m, w, h); if (name === 'giay') { tape(c, F.x + 80 * s, F.y, -0.2, s); tape(c, F.x + F.w - 80 * s, F.y, 0.16, s); } }
  c.restore(); return F;
}

/** Tít. low = đặt lớn ở nửa dưới (mẫu Tin chữ lớn trên ảnh). */
export function lookHeadline(c, name, text, hook, tin, L, W, H, ff, low = false, t = 0) {
  const k = LOOKS[name], s = L.s, a = ease(tin / 0.3), left = name === 'tin' || name === 'khoi' || name === 'so', x = left ? L.pad : W / 2;
  const maxW = (name === 'khoi' && !low ? W - 216 * s : W) - L.pad * 2, big = low ? 116 * s : L.hs * (hook ? 1.16 : 1.04) * k.k;
  c.save(); c.textBaseline = 'middle'; c.textAlign = left ? 'left' : 'center';
  const size = fit(c, text, maxW - 30 * s, big, L.hs * 0.66, 900, ff, low ? 3 : 2), lines = (c.font = `900 ${size}px ${ff}`, balance(c, text, maxW - 30 * s, low ? 3 : 2)), lh = size * 1.22, y0 = low ? L.capY - 130 * s - lh * lines.length : L.headY + 6 * s + (lines.length === 1 ? lh * 0.4 : 0);
  c.font = `900 ${size}px ${ff}`;
  lines.forEach((ln, i) => {
    const p = ease((tin - i * 0.09) / 0.28), y = y0 + lh * (i + 0.5), w = c.measureText(ln).width, last = i === lines.length - 1, x0 = left ? x : x - w / 2; c.globalAlpha = a * p;
    if (name === 'tin') { if (last) { c.fillStyle = k.hot; c.fillRect(x0, y - lh * 0.47, (w + 32 * s) * p, lh * 0.94); } c.fillStyle = last ? k.ink : '#fff'; if (!last) { c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 18 * s; } c.fillText(ln, x0 + (last ? 16 * s : 0), y + 3 * s + (1 - p) * 20 * s); c.shadowBlur = 0; }
    else if (name === 'giay') { c.save(); c.translate(W / 2, y); c.rotate((i % 2 ? 0.012 : -0.012)); c.fillStyle = '#fffdf6'; c.shadowColor = 'rgba(60,40,10,0.3)'; c.shadowBlur = 12 * s; c.shadowOffsetY = 5 * s; torn(c, -w / 2 - 26 * s, -lh * 0.47, w + 52 * s, lh * 0.94, s, i + 21); c.fill(); c.shadowColor = 'transparent'; if (last) { c.fillStyle = '#ffd21f'; c.fillRect(-w / 2 - 6 * s, lh * 0.02, (w + 12 * s) * ease((tin - 0.35) / 0.5), lh * 0.32); } c.fillStyle = k.fg; c.fillText(ln, 0, 3 * s); c.restore(); }
    else if (isVe(name)) { if (last) { c.fillStyle = k.nhan || 'rgba(237,192,92,0.62)'; c.beginPath(); c.roundRect(x0 - 14 * s, y + lh * 0.08, (w + 28 * s) * ease((tin - 0.3) / 0.7), lh * 0.34, 16 * s); c.fill(); } c.fillStyle = k.fg; c.fillText(ln, x, y + (1 - p) * 16 * s); }
    else { c.fillStyle = name === 'khoi' && last ? k.accent : k.fg; c.fillText(ln, x, y + (1 - p) * 24 * s); if (name === 'que' && last) { c.strokeStyle = k.accent; c.lineWidth = 9 * s; c.lineCap = 'round'; const q = ease((tin - 0.3) / 0.4), n = 9, pts = []; for (let j = 0; j <= n * q; j++) pts.push([x0 + w * j / n, y + lh * 0.46 + (j % 2) * 6 * s]); if (pts.length > 1) sketch(c, pts, s, t, 9, 3); } }
  });
  c.restore();
}

/** Cảnh chỉ có chữ. */
export function lookStatement(c, name, text, B, s, tin, ff, t = 0) {
  const k = LOOKS[name], P = 62 * s, left = name === 'khoi' || name === 'tin' || name === 'so'; c.save(); c.textBaseline = 'middle'; c.textAlign = left ? 'left' : 'center';
  const dongMax = isVe(name) ? 7 : 4, dam = name === 'sen' ? 700 : 900; let size = fit(c, text, B.w - P * 2, (isVe(name) ? 104 : 156 * k.k) * s, 62 * s, dam, ff, dongMax), lines;
  for (;;) { c.font = `${dam} ${size}px ${ff}`; lines = balance(c, text, B.w - P * 2, dongMax); if (lines.length * size * 1.18 + P * 2 <= B.h || size < 50 * s) break; size *= 0.94; }
  const lh = size * (isVe(name) ? 1.3 : 1.18), h = lh * lines.length + P * 2, F = { x: B.x, y: B.y + (B.h - h) / 2, w: B.w, h };
  if (name !== 'tin' && name !== 'so') lookPanel(c, name, F, s, undefined, t);
  if (name === 'so') { c.fillStyle = k.fg; c.fillRect(F.x + P, F.y + 10 * s, (F.w - P * 2) * ease(tin / 0.7), 6 * s); }
  c.font = `${dam} ${size}px ${ff}`;
  lines.forEach((ln, i) => {
    const p = ease((tin - (isVe(name) ? 0.32 : 0.1) * i) / (isVe(name) ? 0.8 : 0.35)), y = F.y + P + lh * (i + 0.5), w = c.measureText(ln).width, last = i === lines.length - 1, x = left ? F.x + P : F.x + F.w / 2, x0 = left ? x : x - w / 2; c.globalAlpha = p;
    if (last && name === 'tin') { c.fillStyle = k.hot; c.fillRect(x0 - 18 * s, y - lh * 0.47, (w + 36 * s) * p, lh * 0.94); }
    if (last && name === 'giay') { c.fillStyle = '#ffd21f'; c.fillRect(x0 - 8 * s, y + lh * 0.02, (w + 16 * s) * ease((tin - 0.4) / 0.5), lh * 0.34); }
    c.fillStyle = last ? (name === 'tin' ? k.ink : name === 'giay' || name === 'so' || isVe(name) ? k.fg : k.accent) : k.fg; c.fillText(ln, x, y + 3 * s + (1 - p) * 30 * s);
  });
  c.restore(); return F;
}

export function lookLabel(c, name, text, x, y, s, { ff, p = 1 } = {}) {
  const k = LOOKS[name], size = 34 * s; c.save(); c.font = `800 ${size}px ${ff}`; const w = c.measureText(text).width + 40 * s, h = size * 1.6, e = easeBack(p); c.translate(x + w / 2, y + h / 2); c.rotate(name === 'giay' || name === 'que' ? -0.04 : 0); c.scale(e, e);
  c.fillStyle = k.accent; if (name === 'so') { c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h / 2); c.fill(); } else if (name === 'giay') { torn(c, -w / 2, -h / 2, w, h, s, 8); c.fill(); } else c.fillRect(-w / 2, -h / 2, w, h);
  c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, 2 * s); c.restore(); return { w, h };
}

// ---------------------------------------------------------------- người que dẫn chuyện
// Mỗi tư thế: [khuỷu trái, tay trái, khuỷu phải, tay phải] tính theo chiều cao người, gốc ở vai.
const POSE = [
  [[-0.13, 0.12], [-0.05, 0.24], [0.15, -0.05], [0.3, -0.17]],   // chỉ lên bảng
  [[-0.15, 0.1], [-0.27, 0.02], [0.15, 0.1], [0.27, 0.02]],      // xoè tay giải thích
  [[-0.12, 0.13], [-0.03, 0.2], [0.14, 0.03], [0.055, -0.12]],   // chống cằm nghĩ
  [[-0.15, -0.09], [-0.2, -0.27], [0.15, -0.09], [0.2, -0.27]],  // giơ tay mừng
];
export const queRoom = (B, s) => ({ B: { ...B, h: B.h - 330 * s }, foot: B.y + B.h + 26 * s, h: 330 * s });
export function stickman(c, x, foot, h, si, t, s, talking) {
  const cur = POSE[si % POSE.length], bob = Math.sin(t * 5) * 0.008 * h, sh = foot - h * 0.6 + bob, hip = foot - h * 0.3 + bob * 0.5, r = h * 0.155, hy = sh - r * 1.12, P = ([a, b], i) => [x + a * h + Math.sin(t * 6 + i) * 0.012 * h, sh + b * h];
  c.save(); c.strokeStyle = '#1b1b1b'; c.lineWidth = Math.max(4, h * 0.03); c.lineCap = c.lineJoin = 'round';
  c.fillStyle = 'rgba(0,0,0,0.1)'; c.beginPath(); c.ellipse(x, foot + 4 * s, h * 0.24, h * 0.03, 0, 0, 7); c.fill();
  sketch(c, [[x - h * 0.1, foot], [x - h * 0.05, foot - h * 0.15], [x, hip], [x + h * 0.05, foot - h * 0.15], [x + h * 0.1, foot]], s, t, 41, 2);
  sketch(c, [[x, sh - r * 0.2], [x, hip]], s, t, 45, 2); sketch(c, [[x, sh], P(cur[0], 0), P(cur[1], 1)], s, t, 51, 2); sketch(c, [[x, sh], P(cur[2], 2), P(cur[3], 3)], s, t, 57, 2);
  c.fillStyle = '#d9432f'; poly(c, [[x - h * 0.055, sh - h * 0.005], [x + h * 0.055, sh - h * 0.005], [x + h * 0.02, sh + h * 0.035], [x + h * 0.045, sh + h * 0.13], [x, sh + h * 0.04], [x - h * 0.03, sh + h * 0.035]]); c.fill(); // khăn đỏ, dấu riêng của nhân vật
  c.fillStyle = '#fffefa'; c.beginPath(); c.arc(x, hy, r, 0, 7); c.fill(); c.stroke();
  const blink = t % 3.1 < 0.12, ex = r * 0.34; c.fillStyle = '#1b1b1b'; [-1, 1].forEach(d => { c.beginPath(); c.ellipse(x + d * ex + r * 0.1, hy - r * 0.12, r * 0.1, blink ? r * 0.02 : r * 0.15, 0, 0, 7); c.fill(); });
  const o = talking ? Math.abs(Math.sin(t * 11)) : 0.1; c.beginPath(); c.ellipse(x + r * 0.1, hy + r * 0.4, r * 0.22, r * (0.05 + 0.17 * o), 0, 0, 7); c.fill();
  c.restore();
}
