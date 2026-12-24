// Ba mẫu hình cho video repo GitHub: Pixel đêm biển · Lưới neon · Thẻ công nghệ.
// Hình vẽ riêng cho Mintun bằng canvas, không dùng ảnh hay nhân vật của kênh khác.
import { wrapText, fit, countUp, easeBack } from './graphics.js?v=6';

import { LOOKS, isLook, lookBg, lookPanel, lookHeadline, lookStatement, lookLabel } from './styles.js?v=3';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => 1 - Math.pow(1 - cl(x), 3);
export const MONO = '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace';
export const REPO_VIZ = ['repo', 'terminal', 'rank'];

const SKIN = {
  ...LOOKS,
  pixel: { panel: '#120a2b', line: '#4fe0c0', fg: '#f7ecd2', mute: '#b9a6dc', accent: '#ff4f8b', hot: '#ffcf3f', ok: '#4fe0c0', ink: '#1a0f36', r: 0, upper: true, k: 1.28 },
  neon: { panel: '#071831', line: '#2fb8ff', fg: '#ffffff', mute: '#93b4d8', accent: '#2f8bff', hot: '#ffd54a', ok: '#3ddc97', ink: '#04101f', r: 34, upper: false, k: 1 },
  card: { panel: '#12141c', line: '#3d4a78', fg: '#ffffff', mute: '#a5adc4', accent: '#e8845c', hot: '#ffd84d', ok: '#5fd38a', ink: '#17120f', r: 30, upper: false, k: 1 },
};
export const skinOf = name => SKIN[name] || SKIN.card;
const LANG_COLOR = { TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#4b8bbe', Rust: '#dea584', Go: '#00add8', HTML: '#e34c26', CSS: '#8a63d2', Shell: '#89e051', Swift: '#f05138', 'C++': '#f34b7d', Java: '#b07219', Kotlin: '#a97bff' };

function box(c, x, y, w, h, r) { c.beginPath(); if (r && c.roundRect) c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); else c.rect(x, y, w, h); }
const up = (k, t) => k.upper ? String(t).toLocaleUpperCase('vi') : String(t);
/** Cắt chuỗi một dòng cho vừa bề ngang. */
function clip(c, text, w) { text = String(text); if (c.measureText(text).width <= w) return text; while (text && c.measureText(text + '…').width > w) text = text.slice(0, -1); return text + '…'; }

/** Cỡ chữ để cả dòng vừa bề ngang. Tên repo không có dấu cách nên không thể trông vào ngắt dòng. */
function fitLine(c, text, w, size, min, weight, ff) { c.font = `${weight} ${size}px ${ff}`; return Math.max(min, Math.min(size, size * w / c.measureText(text).width)); }

// ---------------------------------------------------------------- nền
const cache = {};
function still(name, W, H, paint) {
  const key = [name, W, H].join(); if (cache[name]?.key === key) return cache[name].cv;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; paint(cv.getContext('2d')); cache[name] = { key, cv }; return cv;
}
const PALM = ['..#..##...', '.##.#..#..', '#..##.##..', '..##.#..#.', '.#..#...#.', '....#.....', '....#.....', '...##.....', '...#......', '...#......', '..##......', '..#.......'];
export function skinBg(c, name, t, W, H, s) {
  if (isLook(name)) return lookBg(c, name, t, W, H, s);
  if (name === 'pixel') {
    const u = Math.max(4, Math.round(12 * s)), sea = Math.round(H * 0.835 / u) * u;
    c.drawImage(still(name, W, H, g => {
      const sky = ['#160b33', '#1d0f42', '#271350', '#33185d', '#451d66', '#5e246b', '#7d2d6d', '#a33c69'];
      const bh = Math.ceil(sea / u / sky.length) * u; sky.forEach((col, i) => { g.fillStyle = col; g.fillRect(0, i * bh, W, bh + 1); });
      g.fillStyle = 'rgba(255,255,255,0.035)'; for (let x = 0; x < W; x += u * 6) g.fillRect(x, 0, 2, sea); for (let y = 0; y < sea; y += u * 6) g.fillRect(0, y, W, 2);
      const R = 9, mx = Math.round(W * 0.77 / u) * u; g.fillStyle = '#ffcf3f';
      for (let j = 0; j < R; j++) { const half = Math.round(Math.sqrt(R * R - j * j)); g.fillStyle = j < 3 ? '#ff9f4a' : '#ffcf3f'; g.fillRect(mx - half * u, sea - (j + 1) * u, half * 2 * u, u); }
      g.fillStyle = '#1b1240'; g.fillRect(0, sea, W, H - sea);
      g.fillStyle = '#0f0926'; [[0, 5, 34], [3, 4, 26], [7, 2, 17]].forEach(([x, h, w]) => g.fillRect(x * u * 0.5, sea - (h > 4 ? 1 : h > 2 ? 2 : 3) * u, w * u, u));
      const px = 9 * u, py = sea - (PALM.length + 3) * u; PALM.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '#') g.fillRect(px + i * u, py + j * u, u, u); }));
    }), 0, 0);
    for (let i = 0; i < 22; i++) { // sao nhấp nháy
      const x = Math.round(((i * 197 + 61) % 1000) / 1000 * W / u) * u, y = Math.round(((i * 331 + 97) % 1000) / 1000 * sea * 0.86 / u) * u, k = Math.sin(t * 2.1 + i * 1.7);
      if (k < -0.35) continue; const p = u / 3; c.fillStyle = k > 0.5 ? '#fff3cf' : 'rgba(255,243,207,0.55)'; c.fillRect(x, y, p, p); c.fillRect(x - p, y, p, p); c.fillRect(x + p, y, p, p); c.fillRect(x, y - p, p, p); c.fillRect(x, y + p, p, p);
    }
    for (let j = 0; sea + (j * 2 + 1) * u < H; j++) { // sóng
      c.fillStyle = j % 2 ? '#2c1d63' : '#35247a'; const step = Math.floor(t * 3 + j * 1.3) % 14;
      for (let x = -14; x * u < W; x += 14) c.fillRect((x + (j % 2 ? step : 14 - step)) * u, sea + (j * 2 + 1) * u, (4 + (j * 3) % 5) * u, u / 2);
      if (j < 7) { c.fillStyle = 'rgba(255,190,80,0.55)'; const w = (9 - j) * u; c.fillRect(Math.round(W * 0.77 / u) * u - w / 2 + (step % 3 - 1) * u, sea + (j * 2) * u + u / 2, w, u / 2); }
    }
    return;
  }
  c.drawImage(still(name, W, H, g => {
    const neon = name === 'neon', base = g.createLinearGradient(0, 0, neon ? 0 : W * 0.4, H);
    if (neon) { base.addColorStop(0, '#04101f'); base.addColorStop(0.45, '#072347'); base.addColorStop(1, '#030a15'); } else { base.addColorStop(0, '#231a1b'); base.addColorStop(0.5, '#171720'); base.addColorStop(1, '#0a1a2c'); }
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    const step = (neon ? 60 : 108) * s; g.fillStyle = neon ? 'rgba(80,170,255,0.09)' : 'rgba(255,255,255,0.045)';
    for (let x = step / 2; x < W; x += step) g.fillRect(x, 0, 2, H); for (let y = step / 2; y < H; y += step) g.fillRect(0, y, W, 2);
    const v = g.createRadialGradient(W / 2, H * 0.42, 0, W / 2, H * 0.42, H * 0.6); v.addColorStop(0, neon ? 'rgba(30,120,255,0.28)' : 'rgba(232,132,92,0.13)'); v.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  }), 0, 0);
  if (name === 'neon') { // tia quét chậm
    const y = ((t * 0.09) % 1.2 - 0.1) * H, g = c.createLinearGradient(0, y - 160 * s, 0, y); g.addColorStop(0, 'rgba(47,184,255,0)'); g.addColorStop(1, 'rgba(47,184,255,0.12)'); c.fillStyle = g; c.fillRect(0, y - 160 * s, W, 160 * s);
  }
}

// ---------------------------------------------------------------- khung
export function skinPanel(c, name, B, s, fill) {
  if (isLook(name)) return lookPanel(c, name, B, s, fill);
  const k = skinOf(name), lw = (name === 'pixel' ? 7 : 4) * s; c.save();
  if (name === 'pixel') { c.fillStyle = 'rgba(8,4,22,0.75)'; c.fillRect(B.x + 14 * s, B.y + 14 * s, B.w, B.h); }
  else { c.shadowColor = name === 'neon' ? 'rgba(47,184,255,0.75)' : 'rgba(0,0,0,0.45)'; c.shadowBlur = (name === 'neon' ? 34 : 40) * s; }
  c.fillStyle = fill || k.panel; box(c, B.x, B.y, B.w, B.h, k.r * s); c.fill(); c.shadowBlur = 0; c.shadowColor = 'transparent';
  c.strokeStyle = k.line; c.lineWidth = lw; box(c, B.x, B.y, B.w, B.h, k.r * s); c.stroke(); c.restore();
}
/** Nhãn nhỏ: pixel là miếng dán nghiêng, mẫu khác là viên thuốc. */
export function skinLabel(c, name, text, x, y, s, { ff, p = 1, center = false, color } = {}) {
  if (isLook(name)) return lookLabel(c, name, text, x, y, s, { ff, p });
  const k = skinOf(name), size = 36 * k.k * s; c.save(); c.font = `800 ${size}px ${ff}`; const w = c.measureText(up(k, text)).width + 44 * s, h = size * 1.5;
  c.translate(center ? x : x + w / 2, y + h / 2); if (name === 'pixel') c.rotate(-0.045); const e = easeBack(p); c.scale(e, e);
  if (name === 'pixel') { c.fillStyle = 'rgba(8,4,22,0.7)'; c.fillRect(-w / 2 + 7 * s, -h / 2 + 7 * s, w, h); }
  c.fillStyle = color || k.hot; box(c, -w / 2, -h / 2, w, h, name === 'pixel' ? 0 : h / 2); c.fill();
  c.fillStyle = k.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(up(k, text), 0, 2 * s); c.restore(); return { w, h };
}

/** Tít trên cùng, căn giữa. */
export function skinHeadline(c, name, text, hook, tin, L, W, ff, { H = 1920, low = false, t = 0 } = {}) {
  if (isLook(name)) return lookHeadline(c, name, text, hook, tin, L, W, H, ff, low, t);
  const k = skinOf(name), s = L.s, a = ease(tin / 0.35), txt = up(k, text), maxW = W - 150 * s;
  c.save(); c.globalAlpha *= a; c.textAlign = 'center'; c.textBaseline = 'middle';
  const size = fit(c, txt, maxW, L.hs * (hook ? 1.12 : 1) * k.k, L.hs * 0.7, 900, ff, 2), lines = wrapText(c, txt, maxW, 2), lh = size * 1.16;
  c.font = `900 ${size}px ${ff}`; let y = L.headY + (hook ? 6 : 14) * s + (1 - a) * 24 * s + (lines.length === 1 ? lh * 0.45 : 0);
  const wide = Math.max(...lines.map(l => c.measureText(l).width)), bh = lh * lines.length;
  if (hook && name === 'pixel') skinPanel(c, name, { x: W / 2 - wide / 2 - 30 * s, y: y - 20 * s, w: wide + 60 * s, h: bh + 30 * s }, s);
  if (name === 'card') { c.fillStyle = k.accent; box(c, W / 2 - wide / 2 - 36 * s, y - 6 * s, wide + 72 * s, bh + 12 * s, lines.length > 1 ? 34 * s : bh); c.fill(); }
  lines.forEach((ln, i) => {
    const ly = y + lh * (i + 0.5) + 3 * s;
    if (name === 'pixel') { c.fillStyle = 'rgba(8,4,22,0.85)'; c.fillText(ln, W / 2 + 5 * s, ly + 5 * s); c.fillStyle = hook ? k.accent : k.fg; }
    else if (name === 'card') c.fillStyle = k.ink; else { c.shadowColor = 'rgba(47,184,255,0.8)'; c.shadowBlur = 26 * s; c.fillStyle = hook ? '#9fe0ff' : '#fff'; }
    c.fillText(ln, W / 2, ly); c.shadowBlur = 0;
  });
  c.restore();
}

/** Phụ đề pixel: hộp tối, chữ xanh ngọc, gạch chân hồng. */
export function skinCaption(c, words, active, y, W, s, ff) {
  const k = SKIN.pixel; c.save(); c.textBaseline = 'middle'; let size = 88 * s; c.font = `800 ${size}px ${ff}`;
  const full = words.join(' '); if (c.measureText(full).width > W - 170 * s) { size *= (W - 170 * s) / c.measureText(full).width; c.font = `800 ${size}px ${ff}`; }
  const w = c.measureText(full).width, h = size * 1.4, x0 = W / 2 - w / 2;
  c.fillStyle = 'rgba(15,8,38,0.94)'; c.fillRect(x0 - 38 * s, y - h / 2, w + 76 * s, h); c.fillStyle = k.accent; c.fillRect(x0 - 38 * s, y + h / 2, w + 76 * s, 9 * s);
  let x = x0; words.forEach((word, i) => { c.fillStyle = i === active ? k.hot : k.ok; c.fillText(word, x, y + 2 * s); x += c.measureText(word + ' ').width; }); c.restore();
}

/** Ảnh README trong khung trình duyệt. */
export function browserFrame(c, name, el, B, s, tin, addr) {
  const k = skinOf(name), iw = el.naturalWidth || el.width, ih = el.naturalHeight || el.height, bar = 64 * s, m = 12 * s;
  const scale = Math.min((B.w - m * 2) / iw, (B.h - bar - m) / ih), tall = ih / iw > 1.5, w = tall ? B.w - m * 2 : iw * scale, h = tall ? B.h - bar - m : ih * scale;
  const F = { w: Math.max(w + m * 2, B.w * 0.72), h: h + bar + m }; F.x = B.x + (B.w - F.w) / 2; F.y = B.y + (B.h - F.h) / 2;
  const e = 0.95 + 0.05 * easeBack(tin / 0.45); c.save(); c.translate(F.x + F.w / 2, F.y + F.h / 2); c.scale(e, e); c.translate(-F.x - F.w / 2, -F.y - F.h / 2);
  skinPanel(c, name, F, s);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => { c.fillStyle = col; const d = 18 * s, x = F.x + 26 * s + i * 30 * s, y = F.y + bar / 2 - d / 2; box(c, x, y, d, d, name === 'pixel' ? 0 : d); c.fill(); });
  c.fillStyle = 'rgba(255,255,255,0.09)'; box(c, F.x + 130 * s, F.y + 13 * s, F.w - 156 * s, bar - 26 * s, name === 'pixel' ? 0 : 19 * s); c.fill();
  c.font = `500 ${23 * s}px ${MONO}`; c.fillStyle = k.mute; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(clip(c, addr, F.w - 200 * s), F.x + 150 * s, F.y + bar / 2 + s);
  c.save(); box(c, F.x + m, F.y + bar, F.w - m * 2, h, name === 'pixel' ? 0 : 16 * s); c.clip(); c.imageSmoothingQuality = 'high';
  if (tall) { const nh = w * ih / iw, off = (nh - h) * ease(cl((tin - 0.6) / 5)); c.drawImage(el, F.x + m, F.y + bar - off, w, nh); } // ảnh dài: cuộn xuống
  else { c.fillStyle = '#fff1'; c.fillRect(F.x + m, F.y + bar, F.w - m * 2, h); c.drawImage(el, F.x + (F.w - w) / 2, F.y + bar, w, h); }
  c.restore(); c.restore(); return F;
}

/** Cảnh không có ảnh hay đồ hoạ: câu chốt cỡ lớn. */
export function statement(c, name, text, B, s, tin, ff, t = 0) {
  if (isLook(name)) return lookStatement(c, name, text, B, s, tin, ff, t);
  const k = skinOf(name), txt = up(k, text), size = fit(c, txt, B.w - 130 * s, 150 * k.k * s, 60 * s, 900, ff, 4), lines = wrapText(c, txt, B.w - 130 * s, 4), lh = size * 1.14, h = lh * lines.length + 130 * s;
  const F = { x: B.x, y: B.y + (B.h - h) / 2, w: B.w, h }; skinPanel(c, name, F, s);
  c.save(); c.font = `900 ${size}px ${ff}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach((ln, i) => { const p = ease((tin - 0.12 * i) / 0.4), y = F.y + 65 * s + lh * (i + 0.5) + (1 - p) * 36 * s; c.globalAlpha = p; if (name === 'pixel') { c.fillStyle = 'rgba(0,0,0,0.6)'; c.fillText(ln, B.x + B.w / 2 + 6 * s, y + 6 * s); } c.fillStyle = i === lines.length - 1 ? k.hot : k.fg; c.fillText(ln, B.x + B.w / 2, y); });
  c.restore(); return F;
}

// ---------------------------------------------------------------- đồ hoạ repo
function star(c, x, y, r, col, pixel) {
  c.fillStyle = col; if (pixel) { const u = r / 4; ['...##...', '...##...', '########', '.######.', '..####..', '.##..##.', '.#....#.'].forEach((row, j) => [...row].forEach((ch, i) => { if (ch === '#') c.fillRect(Math.round(x + (i - 4) * u), Math.round(y + (j - 3.5) * u), Math.ceil(u), Math.ceil(u)); })); return; }
  c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.44 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill();
}
export function drawRepoViz(c, { viz, t, sv, times, skin, ff, lang, B, s, alpha = 1 }) {
  const k = skinOf(skin), tin = t - sv.start; c.save(); c.globalAlpha *= alpha; c.textAlign = 'left'; c.textBaseline = 'middle';
  ({ repo: card, terminal, rank })[viz.type]?.(c, { viz, t, tin, sv, times, skin, k, ff, lang, B, s }); c.restore();
}
function card(c, { viz, tin, skin, k, ff, lang, B, s }) {
  const it = viz.items[0], r = viz.repo || {}, [owner, name] = it.label.includes('/') ? it.label.split('/') : ['', it.label], px = skin === 'pixel', P = 60 * s;
  const ds = (px ? 46 : 38) * s; c.font = `600 ${ds}px ${ff}`; const desc = wrapText(c, viz.title || r.desc || '', B.w - P * 2, 3), h = 720 * s + desc.length * 54 * s, F = { x: B.x, y: B.y + (B.h - h) / 2 + (1 - ease(tin / 0.45)) * 50 * s, w: B.w, h };
  skinPanel(c, skin, F, s); let y = F.y + 74 * s; const x = F.x + P;
  c.font = `500 ${32 * s}px ${MONO}`; c.fillStyle = k.mute; c.fillText(clip(c, 'github.com/' + (owner ? owner + '/' : ''), B.w - P * 2), x, y); y += 74 * s;
  const ns = fitLine(c, name, B.w - P * 2, 92 * k.k * s, 40 * s, 900, ff); c.font = `900 ${ns}px ${ff}`; c.fillStyle = k.fg; c.fillText(clip(c, name, B.w - P * 2), x, y); y += 94 * s;
  c.font = `600 ${ds}px ${ff}`; c.fillStyle = k.mute; desc.forEach(ln => { c.fillText(ln, x, y); y += 54 * s; });
  y += 116 * s; const p = ease((tin - 0.35) / 1.3), txt = countUp(it.display, p, lang), pop = easeBack((tin - 0.3) / 0.45);
  star(c, x + 62 * s, y, 62 * s * pop, k.hot, px); const fs = fitLine(c, it.display, B.w - P * 2 - 170 * s, 170 * k.k * s, 70 * s, 900, ff);
  c.font = `900 ${fs}px ${ff}`; if (px) { c.fillStyle = '#8a5a00'; c.fillText(txt, x + 158 * s, y + 8 * s); } c.fillStyle = k.hot; c.fillText(txt, x + 150 * s, y); y += fs * 0.5 + 34 * s;
  c.font = `700 ${(px ? 42 : 36) * s}px ${ff}`; c.fillStyle = k.mute; c.fillText(lang === 'en' ? 'stars on GitHub' : 'sao trên GitHub', x + 152 * s, y); y += 96 * s;
  const chips = [r.lang && [r.lang, LANG_COLOR[r.lang] || k.line], [r.license || (lang === 'en' ? 'License: check' : 'Giấy phép: cần xem'), r.license ? k.ok : k.hot], r.forks > 0 && [r.forks.toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN') + (lang === 'en' ? ' forks' : ' fork'), k.accent]].filter(Boolean); let cx = x;
  chips.forEach(([txt2, col], i) => { const q = ease((tin - 0.9 - i * 0.15) / 0.35); c.font = `700 ${33 * s}px ${ff}`; const w = c.measureText(txt2).width + 74 * s; if (cx + w > F.x + F.w - P * 0.5) return; c.save(); c.globalAlpha *= q; c.fillStyle = k.light ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.09)'; box(c, cx, y - 32 * s, w, 64 * s, px ? 0 : 32 * s); c.fill(); c.fillStyle = col; box(c, cx + 22 * s, y - 10 * s, 20 * s, 20 * s, px ? 0 : 10 * s); c.fill(); c.fillStyle = k.fg; c.fillText(txt2, cx + 54 * s, y + 2 * s); c.restore(); cx += w + 18 * s; });
}
function terminal(c, { viz, t, tin, sv, times, skin, k, ff, B, s }) {
  if (k.light) k = { ...k, fg: '#f5f5f5', mute: '#a9adb8', ok: '#4fd39a', hot: '#ffd54a' }; // cửa sổ lệnh luôn nền tối
  const [cmd, ...out] = viz.items, P = 52 * s, bar = 76 * s, w = B.w - P * 2; let fs = 46 * s; c.font = `800 ${fs}px ${MONO}`;
  const breakCmd = () => { const lines = []; let cur = '$ '; for (const ch of cmd.label) { if (c.measureText(cur + ch).width > w) { const at = cur.lastIndexOf(' '); if (at > 4) { lines.push(cur.slice(0, at)); cur = '  ' + cur.slice(at + 1) + ch; } else { lines.push(cur); cur = '  ' + ch; } } else cur += ch; } return [...lines, cur]; };
  let lines = breakCmd(); if (lines.length > 3) { fs = 36 * s; c.font = `800 ${fs}px ${MONO}`; lines = breakCmd(); }
  const lh = fs * 1.5, h = bar + 70 * s + lines.length * lh + (out.length ? 30 * s + out.length * 84 * s : 0) + 50 * s, F = { x: B.x, y: B.y + (B.h - h) / 2, w: B.w, h };
  skinPanel(c, skin, F, s, skin === 'pixel' ? '#0d0820' : '#0b0e15');
  ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => { const d = 22 * s; c.fillStyle = col; box(c, F.x + 34 * s + i * 36 * s, F.y + bar / 2 - d / 2, d, d, skin === 'pixel' ? 0 : d); c.fill(); });
  c.font = `500 ${28 * s}px ${MONO}`; c.fillStyle = k.mute; c.textAlign = 'center'; c.fillText('terminal', F.x + F.w / 2, F.y + bar / 2); c.textAlign = 'left'; c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(F.x + 6 * s, F.y + bar, F.w - 12 * s, 2 * s);
  const total = lines.join('').length, typing = Math.min(1.8, (sv.end - sv.start) * 0.4), n = Math.floor(cl((tin - 0.35) / typing) * total); let left = n, y = F.y + bar + 40 * s + lh / 2, tail = [F.x + P, y];
  c.font = `800 ${fs}px ${MONO}`; lines.forEach(ln => { const part = ln.slice(0, Math.max(0, left)); left -= ln.length; if (part.startsWith('$')) { c.fillStyle = k.ok; c.fillText('$', F.x + P, y); c.fillStyle = k.fg; c.fillText(part.slice(1), F.x + P + c.measureText('$').width, y); } else { c.fillStyle = k.fg; c.fillText(part, F.x + P, y); } if (part) tail = [F.x + P + c.measureText(part).width, y]; y += lh; });
  if (tin % 0.9 < 0.55 || n < total) { c.fillStyle = k.hot; c.fillRect(tail[0] + 6 * s, tail[1] - fs * 0.55, fs * 0.5, fs * 1.05); }
  y += 30 * s - lh / 2 + 42 * s; const start = sv.start + 0.35 + typing + 0.25;
  out.forEach((it, i) => { const p = ease((t - Math.max(start + i * 0.4, times[i + 1] || 0)) / 0.35); if (p > 0) { c.save(); c.globalAlpha *= p; c.font = `800 ${40 * s}px ${MONO}`; c.fillStyle = k.ok; c.fillText('✓', F.x + P + (1 - p) * 30 * s, y); c.font = `700 ${42 * (skin === 'pixel' ? 1.15 : 1) * s}px ${ff}`; c.fillStyle = k.fg; c.fillText(clip(c, it.label, w - 70 * s), F.x + P + 62 * s + (1 - p) * 30 * s, y); c.restore(); } y += 84 * s; });
}
function rank(c, { viz, t, times, skin, k, ff, lang, B, s }) {
  const n = viz.items.length, gap = 22 * s, h = Math.min(176 * s, (B.h - gap * (n - 1)) / n), y0 = B.y + (B.h - (h * n + gap * (n - 1))) / 2, max = Math.max(...viz.items.map(x => x.value || 1)), px = skin === 'pixel';
  viz.items.forEach((it, i) => {
    const p = cl((t - times[i]) / 0.5); if (p <= 0) return; const e = ease(p), F = { x: B.x + (1 - e) * 90 * s, y: y0 + i * (h + gap), w: B.w, h }; c.save(); c.globalAlpha *= e; skinPanel(c, skin, F, s * 0.75);
    c.fillStyle = k.accent; c.globalAlpha *= 0.28; c.fillRect(F.x + 8 * s, F.y + h - 20 * s, (F.w - 16 * s) * Math.max(0.04, (it.value || 0) / max) * ease((t - times[i]) / 1), 12 * s); c.globalAlpha /= 0.28;
    c.font = `900 ${h * 0.5 * (px ? 1.2 : 1)}px ${ff}`; c.textAlign = 'center'; c.fillStyle = i ? k.fg : k.hot; c.fillText(String(i + 1), F.x + 66 * s, F.y + h / 2); c.textAlign = 'right';
    c.font = `900 ${50 * k.k * s}px ${ff}`; c.fillStyle = k.hot; const val = countUp(it.display, ease((t - times[i]) / 1), lang), vw = c.measureText(it.display).width; c.fillText(val, F.x + F.w - 36 * s, F.y + h / 2); star(c, F.x + F.w - 36 * s - vw - 36 * s, F.y + h / 2, 22 * s, k.hot, px); c.textAlign = 'left';
    const [owner, name] = it.label.split('/'), tw = F.w - 130 * s - vw - 120 * s; c.font = `900 ${50 * k.k * s}px ${ff}`; const ns = fitLine(c, name || owner, tw, 50 * k.k * s, 26 * s, 900, ff); c.font = `900 ${ns}px ${ff}`; c.fillStyle = k.fg; c.fillText(clip(c, name || owner, tw), F.x + 126 * s, F.y + h * 0.4); if (name) { c.font = `500 ${27 * s}px ${MONO}`; c.fillStyle = k.mute; c.fillText(clip(c, owner, tw), F.x + 126 * s, F.y + h * 0.7); } c.restore();
  });
}
