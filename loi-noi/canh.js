// Vẽ khung hình: bố cục cảnh, chữ hiện theo lời, chuyển cảnh, khung hậu trường.
import { prop } from './vat.js?v=1';
import { LAYOUTS } from './ke-hoach.js?v=1';

export const PALETTES = {
  do: { name: 'Đỏ, đen, giấy', accent: '#c8102e', paper: '#efeade', ink: '#121212', dark: '#0b0b0c' },
  cam: { name: 'Cam Mintun', accent: '#ff5a1f', paper: '#f4eee4', ink: '#15110e', dark: '#0c0a09' },
  luc: { name: 'Lục Indochine', accent: '#0f7a5a', paper: '#efece0', ink: '#0f1a16', dark: '#08100d' },
  lam: { name: 'Lam điện', accent: '#2447ff', paper: '#eceef2', ink: '#0c0f1c', dark: '#07080f' },
};
const W = 1080, H = 1920, FF = '"Be Vietnam Pro",Inter,system-ui,sans-serif';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), out3 = x => 1 - (1 - cl(x)) ** 3, inOut = x => { x = cl(x); return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2; };
const back = x => { x = cl(x); return 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2; };
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const hash = n => { let x = Math.imul((n + 1) ^ 0x9e3779b9, 0x85ebca6b); x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };

let grain = null;
function drawGrain(c, f, a) {
  if (!grain) grain = [0, 1, 2, 3].map(() => { const cv = mk(270, 480), x = cv.getContext('2d'), d = x.createImageData(270, 480); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); return cv; });
  c.save(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = a; c.drawImage(grain[f % 4], 0, 0, W, H); c.restore();
}

// ---------------------------------------------------------------- chữ
/** Xếp chữ của cảnh: cụm nhấn đứng riêng một dòng thật to, phần còn lại nét mảnh. */
export function typeset(c, words, key, { maxW = 930, small = 76, big = 236, minBig = 118, solo = false, maxH = 480 } = {}) {
  const lines = [], keys = new Set(key), sp = 0.24;
  const measure = (w, s, b) => { c.font = `${b ? 900 : 300} ${s}px ${FF}`; return c.measureText(w).width; };
  let i = 0;
  while (i < words.length) {
    const isKey = keys.has(i); let j = i; while (j < words.length && keys.has(j) === isKey) j++;
    const run = words.slice(i, j).map((w, k) => ({ ...w, i: i + k })), txt = w => isKey ? w.w.replace(/[,;:.…]+$/, '') : w.w;
    if (isKey) {
      const at = 100, ws = run.map(w => measure(txt(w), at, true)), full = ws.reduce((a, b) => a + b, 0) + sp * at * (run.length - 1);
      const one = cl(maxW / full * at, 0, big);
      const split = one < minBig && run.length > 1 ? Math.ceil(run.length / 2) : run.length;
      for (let k = 0; k < run.length; k += split) { const part = run.slice(k, k + split), pw = ws.slice(k, k + split), sum = pw.reduce((a, b) => a + b, 0) + sp * at * (part.length - 1); lines.push({ size: cl(maxW / sum * at, 40, big), key: true, items: part.map((w, q) => ({ ...w, txt: txt(w), width: pw[q] / at })) }); }
    } else {
      let cur = [], x = 0;
      for (const w of run) { const ww = measure(w.w, small, false); if (cur.length && x + ww > maxW) { lines.push({ size: small, items: cur }); cur = []; x = 0; } cur.push({ ...w, txt: w.w, width: ww / small }); x += ww + sp * small; }
      if (cur.length) lines.push({ size: small, items: cur });
    }
    i = j;
  }
  let y = 0;
  for (const l of lines) { l.lh = l.size * (l.key ? 1.16 : 1.3); l.y = y + l.lh / 2; y += l.lh; let x = 0; for (const it of l.items) { it.x = x; x += (it.width + sp) * l.size; } l.w = x - sp * l.size; }
  // Khối chữ quá cao sẽ đè lên hình, nên thu cỡ chữ nhấn rồi xếp lại.
  if (y > maxH && big > minBig * 0.75) return typeset(c, words, key, { maxW, small, big: big * 0.86, minBig: Math.min(minBig, big * 0.86), solo, maxH });
  return { lines: solo ? lines.filter(l => l.key) : lines, h: y };
}
function drawType(c, set, t, { x, y, align = 'left', color, keyColor, last = null, glow = false }) {
  c.textBaseline = 'middle'; c.textAlign = 'left';
  for (const l of set.lines) {
    const ox = align === 'center' ? x - l.w / 2 : x;
    for (const w of l.items) {
      const d = t - w.t + 0.05; if (d < 0) continue;
      const k = out3(d / (l.key ? 0.22 : 0.26)), s = l.size * (l.key ? 1.16 - 0.16 * k : 1);
      c.save(); c.globalAlpha = k; c.font = `${l.key ? 900 : 300} ${s}px ${FF}`;
      if (glow && l.key) { c.shadowColor = 'rgba(255,255,255,.35)'; c.shadowBlur = 34; }
      c.fillStyle = l.key ? (last && w.i === last ? color : keyColor) : color;
      c.fillText(w.txt, ox + w.x - (s - l.size) * w.width / 2, y + l.y + (1 - k) * (l.key ? 10 : 22)); c.restore();
    }
  }
}
const ghosts = new Map();
/** Chữ khổng lồ mờ phía sau người. Vẽ nhỏ rồi phóng to để có độ nhoè mà không tốn máy. */
function ghost(c, text, t, col, a, y = 0.52) {
  const key = text + col; let g = ghosts.get(key);
  if (!g) { const m = mk(10, 10).getContext('2d'); m.font = `900 60px ${FF}`; const w = Math.ceil(m.measureText(text).width) + 40; g = mk(w, 100); const q = g.getContext('2d'); q.font = `900 60px ${FF}`; q.fillStyle = col; q.textBaseline = 'middle'; q.fillText(text, 20, 52); if (ghosts.size > 60) ghosts.clear(); ghosts.set(key, g); }
  const h = 760, w = g.width * h / 100; c.save(); c.globalAlpha = a; c.drawImage(g, -60 - (Math.max(0, w - W) * 0.35 + 70) * cl(t / 3), H * y - h / 2, w, h); c.restore();
}

// ---------------------------------------------------------------- người
const work = { a: null, b: null };
/** Đen trắng, tăng tương phản nhẹ. Dùng phép trộn màu để chạy được cả trên Safari. */
export function mono(src, w, h, mask) {
  const cv = work.a = work.a && work.a.width === w && work.a.height === h ? work.a : mk(w, h), c = cv.getContext('2d');
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, w, h); c.drawImage(src, 0, 0, w, h);
  c.globalCompositeOperation = 'saturation'; c.fillStyle = '#808080'; c.fillRect(0, 0, w, h);
  const d = work.b = work.b && work.b.width === w && work.b.height === h ? work.b : mk(w, h), q = d.getContext('2d'); q.globalCompositeOperation = 'copy'; q.drawImage(cv, 0, 0);
  c.globalCompositeOperation = 'soft-light'; c.globalAlpha = 0.6; c.drawImage(d, 0, 0); c.globalAlpha = 1;
  if (mask) { c.globalCompositeOperation = 'destination-in'; c.imageSmoothingQuality = 'high'; c.drawImage(mask, 0, 0, w, h); }
  c.globalCompositeOperation = 'source-over'; return cv;
}
function place(p, { top = 0.42, wide = 0.7, cx = 0.5, zoom = 1 }) { // vị trí người đã tách nền: đỉnh đầu ở top, luôn phủ tới đáy khung
  const b = p.box, bw = b.w * p.w, bh = (b.y1 - b.y0) * p.h, L = b.x0 < 0.03, R = b.x0 + b.w > 0.97;
  let s = Math.max((1 - top) * H / bh, wide * W / bw) * zoom; if (L && R) s = Math.max(s, W / p.w);
  let x = cx * W - (b.x0 + b.w / 2) * p.w * s; // người chạm mép clip thì đẩy mép đó ra ngoài khung, khỏi lộ vết cắt thẳng
  if (L) x = Math.min(x, 0); if (R) x = Math.max(x, W - p.w * s);
  return { x, y: top * H - b.y0 * p.h * s, w: p.w * s, h: p.h * s, mid: x + (b.x0 + b.w / 2) * p.w * s };
}
function person(c, p, o) { const r = place(p, o); c.drawImage(p.img, r.x, r.y, r.w, r.h); }
function cover(c, img, iw, ih, x, y, w, h, fy = 0.3, zoom = 1) { const s = Math.max(w / iw, h / ih) * zoom; c.drawImage(img, x + (w - iw * s) / 2, y + (h - ih * s) * fy, iw * s, ih * s); }
/** Khi không tách được nền: người nằm trong khung ảnh. */
function framed(c, p, pal, x, y, w, h, shift = 26) { c.fillStyle = pal.accent; c.fillRect(x + shift, y - shift, w, h); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); cover(c, p.img, p.w, p.h, x, y, w, h, 0.06); c.restore(); }

// ---------------------------------------------------------------- nền
function paper(c, pal, meta) {
  c.fillStyle = pal.paper; c.fillRect(0, 0, W, H);
  const v = c.createRadialGradient(W / 2, H * 0.4, 300, W / 2, H * 0.5, 1250); v.addColorStop(0, 'rgba(255,255,255,.35)'); v.addColorStop(1, 'rgba(90,70,40,.16)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (!meta) return;
  c.fillStyle = pal.ink; c.globalAlpha = 0.75; c.fillRect(72, 196, W - 144, 2); c.font = `600 24px ${FF}`; c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.fillText(meta.left, 72, 178); c.textAlign = 'right'; c.fillText(meta.right, W - 72, 178); c.globalAlpha = 1;
}
function dark(c, pal, x = 0.5, y = 0.5, col = 'rgba(255,255,255,.11)') { c.fillStyle = pal.dark; c.fillRect(0, 0, W, H); const v = c.createRadialGradient(W * x, H * y, 40, W * x, H * y, 980); v.addColorStop(0, col); v.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
function flat(c, col) { c.fillStyle = col; c.fillRect(0, 0, W, H); const v = c.createRadialGradient(W * 0.5, H * 0.42, 200, W * 0.5, H * 0.5, 1200); v.addColorStop(0, 'rgba(255,255,255,.14)'); v.addColorStop(1, 'rgba(0,0,0,.4)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
function shadow(c, x, y, rx, a = 0.5) { c.save(); c.translate(x, y); c.scale(1, 0.14); const v = c.createRadialGradient(0, 0, 0, 0, 0, rx); v.addColorStop(0, `rgba(0,0,0,${a})`); v.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = v; c.beginPath(); c.arc(0, 0, rx, 0, 7); c.fill(); c.restore(); }

// ---------------------------------------------------------------- bố cục
const SCENE = {
  dia(c, s, t, e) {
    const { pal, p } = e, k = back(t / 0.42), z = 1 + 0.035 * cl(t / 4); paper(c, pal, e.meta);
    const set = s.set ||= typeset(c, s.words, s.key, { big: 220 }), y = Math.max(236, Math.min(330, 690 - set.h));
    if (e.cut) { const top = 0.415, mid = cl(place(p, { top, wide: 0.72 }).mid, W * 0.42, W * 0.58); c.fillStyle = pal.accent; c.beginPath(); c.arc(mid, H * 0.68, 452 * Math.max(0, k) * z, 0, 7); c.fill(); person(c, p, { top: top + 0.02 * (1 - out3(t / 0.4)), wide: 0.72, zoom: z }); }
    else framed(c, p, pal, 110, 830, W - 246, H - 830);
    drawType(c, set, s.t0 + t, { x: 80, y, color: pal.ink, keyColor: s.tail ? pal.accent : pal.ink });
  },
  bong(c, s, t, e) {
    dark(c, e.pal, 0.55, 0.62); ghost(c, s.keyText, t, '#fff', 0.13); const z = 1 + 0.05 * cl(t / 4), set = s.set ||= typeset(c, s.words, s.key, { big: 210 });
    if (e.cut) { person(c, e.p, { top: 0.4, wide: 0.8, cx: 0.52, zoom: z }); } else framed(c, e.p, e.pal, 90, 850, W - 206, 900);
    fade(c, e.pal.dark, 0.86); drawType(c, set, s.t0 + t, { x: 80, y: Math.max(200, 660 - set.h), color: '#e9e9e9', keyColor: '#fff', glow: true });
  },
  mau(c, s, t, e) {
    flat(c, e.pal.accent); ghost(c, s.keyText, t, '#fff', 0.16, 0.5); const set = s.set ||= typeset(c, s.words, s.key, { big: 200, maxW: 900 });
    if (e.cut) person(c, e.p, { top: 0.39, wide: 0.86, cx: 0.6 - 0.02 * cl(t / 3), zoom: 1 + 0.03 * cl(t / 3) }); else framed(c, e.p, { accent: '#fff' }, 160, 850, W - 250, 900);
    drawType(c, set, s.t0 + t, { x: 80, y: Math.max(190, 640 - set.h), color: '#fff', keyColor: '#fff' });
  },
  tron(c, s, t, e) {
    dark(c, e.pal, 0.5, 0.56); ghost(c, s.keyText, t, '#fff', 0.09); const r = 330 * back(t / 0.4), x = W / 2, y = 1130, set = s.set ||= typeset(c, s.words, s.key, { big: 190 });
    if (r > 1) { c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = '#8b8b8b'; c.fill(); c.clip(); const b = e.p.box, z = 1 + 0.05 * cl(t / 3);
      if (e.cut) { const q = Math.max(660 * 1.0 / ((b.y1 - b.y0) * e.p.h), 660 * 0.8 / (b.w * e.p.w)) * z; c.drawImage(e.p.img, x - (b.x0 + b.w / 2) * e.p.w * q, y - 255 - b.y0 * e.p.h * q, e.p.w * q, e.p.h * q); } else cover(c, e.p.img, e.p.w, e.p.h, x - 330, y - 330, 660, 660, 0.2, z);
      c.restore(); c.lineWidth = 5; c.strokeStyle = '#fff'; c.beginPath(); c.arc(x, y, r + 20, -1.57, -1.57 + 6.283 * cl(t / Math.max(0.6, s.end - s.start))); c.stroke(); }
    drawType(c, set, s.t0 + t, { x: W / 2, y: Math.max(190, 700 - set.h), align: 'center', color: '#dcdcdc', keyColor: '#fff' });
  },
  goc(c, s, t, e) {
    cover(c, e.p.raw, e.p.w, e.p.h, 0, 0, W, H, 0.3, 1 + 0.05 * cl(t / 4)); fade(c, '#000', 0.45); const set = s.set ||= typeset(c, s.words, s.key, { big: 180, small: 70 });
    drawType(c, set, s.t0 + t, { x: 80, y: 1430 - set.h, color: '#fff', keyColor: '#fff', glow: true });
  },
  vat(c, s, t, e) {
    const onPaper = s.layout === 'vatgiay', pal = e.pal; if (onPaper) paper(c, pal, e.meta); else { dark(c, pal, 0.5, 0.58, 'rgba(255,255,255,.2)'); beam(c, t); }
    const set = s.set ||= typeset(c, s.words, s.key, { big: 230 }), q = t - cl((s.words[s.key[0]]?.t ?? s.t0) - s.t0 - 0.12, 0, 0.35), k = out3(q / 0.4), size = 820, y = 1190;
    if (onPaper) { c.fillStyle = pal.accent; c.beginPath(); c.arc(W / 2, y, 430 * out3(t / 0.35), 0, 7); c.fill(); }
    if (q > 0) { shadow(c, W / 2, y + 400, 400 * k, onPaper ? 0.35 : 0.8); c.save(); c.globalAlpha = cl(q / 0.12); c.translate(W / 2, y - (1 - back(q / 0.42)) * 420 + Math.sin(t * 1.6) * 7); c.rotate((1 - k) * -0.24 + Math.sin(t * 0.9) * 0.02); const z = 1 + 0.05 * cl(t / 4); c.drawImage(prop(s.prop || 'bong', onPaper ? pal.ink : pal.accent), -size / 2 * z, -size / 2 * z, size * z, size * z); c.restore(); }
    drawType(c, set, s.t0 + t, { x: W / 2, y: Math.max(230, 700 - set.h), align: 'center', color: onPaper ? pal.ink : '#e6e6e6', keyColor: onPaper ? pal.ink : '#fff', glow: !onPaper });
  },
  mua(c, s, t, e) {
    flat(c, e.pal.accent); const im = prop({ nguoi: 'motnguoi', tien: 'motxu' }[s.prop] || s.prop || 'bong', '#fff', 380), n = 46, set = s.set ||= typeset(c, s.words, s.key, { big: 250 });
    for (let i = 0; i < n; i++) { const born = i * Math.min(0.026, (s.end - s.start) * 0.4 / n), d = t - born; if (d < 0) continue; const z = 190 + hash(i) * 190, col = i % 6, row = Math.floor(i / 6), x = (col + 0.5 + (hash(i + 90) - 0.5) * 0.9) * W / 6, end = H + 40 - row * 262 - hash(i + 40) * 90, y0 = -260, T = Math.sqrt(2 * (end - y0) / 7600), y = d < T ? y0 + 3800 * d * d : end - Math.abs(Math.sin((d - T) * 11)) * 60 * Math.exp(-(d - T) * 7); c.save(); c.translate(x, y); c.rotate((hash(i + 7) - 0.5) * 1.1 + d * 0.05); c.drawImage(im, -z / 2, -z / 2, z, z); c.restore(); }
    const v = c.createRadialGradient(W / 2, 900, 60, W / 2, 900, 760); v.addColorStop(0, 'rgba(0,0,0,.74)'); v.addColorStop(0.55, 'rgba(0,0,0,.5)'); v.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
    drawType(c, set, s.t0 + t, { x: W / 2, y: 900 - set.h / 2, align: 'center', color: '#fff', keyColor: '#fff' });
  },
  gach(c, s, t, e) {
    dark(c, e.pal, 0.5, 0.5, 'rgba(255,255,255,.16)'); const k = back(t / 0.36), size = 900, set = s.set ||= typeset(c, s.words, s.key, { big: 200, small: 80, maxH: 700 }), top = 960 - set.h / 2;
    c.save(); c.translate(W / 2, 960); c.rotate(-0.1 + 0.05 * t); c.scale(k, k); c.globalAlpha = 0.72; c.drawImage(prop('giay', e.pal.accent, 900), -size / 2, -size / 2, size, size); c.restore();
    const v = c.createRadialGradient(W / 2, 960, 40, W / 2, 960, 520); v.addColorStop(0, 'rgba(0,0,0,.62)'); v.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
    drawType(c, set, s.t0 + t, { x: W / 2, y: top, align: 'center', color: '#f0f0f0', keyColor: '#fff', glow: true });
    for (const l of set.lines.filter(l => l.key)) { const d = s.t0 + t - strikeAt(s); if (d <= 0) continue; c.fillStyle = e.pal.accent; c.fillRect(W / 2 - l.w / 2 - 36, top + l.y - l.size * 0.02, (l.w + 72) * out3(d / 0.2), Math.max(12, l.size * 0.1)); }
  },
  chu(c, s, t, e) {
    const m = s.i % 3; if (m === 0) flat(c, e.pal.accent); else if (m === 1) paper(c, e.pal, e.meta); else dark(c, e.pal); const set = s.set ||= typeset(c, s.words, s.key, { big: 330, small: 92, maxW: 940, maxH: 1000 }), ink = m === 1 ? e.pal.ink : '#fff', z = 1 + 0.04 * cl(t / 3);
    c.save(); c.translate(80, 900); c.scale(z, z); drawType(c, set, s.t0 + t, { x: 0, y: -set.h / 2, color: ink, keyColor: ink, glow: m === 2 }); c.fillStyle = m === 0 ? '#fff' : e.pal.accent; c.fillRect(0, set.h / 2 + 34, 210 * out3(t / 0.5), 12); c.restore();
  },
  anh(c, s, t, e) {
    const im = e.photo; if (!im) return SCENE.chu(c, s, t, e); paper(c, e.pal, e.meta); const set = s.set ||= typeset(c, s.words, s.key, { big: 200 }), y = 860, h = 760, x = 110, w = W - 246, k = inOut(t / 0.45);
    c.fillStyle = e.pal.accent; c.fillRect(x + 36, y - 36, w * k, h); c.save(); c.beginPath(); c.rect(x, y + h * (1 - k), w, h * k); c.clip(); const g = s.gray ||= grayPhoto(im); cover(c, g, g.width, g.height, x, y, w, h, 0.5, 1.02 + 0.06 * cl(t / 4)); c.restore();
    drawType(c, set, s.t0 + t, { x: 80, y: Math.max(236, 770 - set.h), color: e.pal.ink, keyColor: e.pal.ink });
  },
};
SCENE.vatgiay = SCENE.vat;
/** Vạch gạch chữ chạy ngay khi nói xong cụm nhấn, và luôn đủ thời gian để nhìn thấy trước khi hết cảnh. */
export const strikeAt = s => Math.max(s.words[s.key[0] ?? 0].t + 0.1, Math.min(Math.max(...s.key.map(k => s.words[k].e)), s.end - 0.5));
function grayPhoto(im) { const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height, s = Math.min(1, 1400 / Math.max(w, h)), g = mono(im, Math.round(w * s), Math.round(h * s)), cv = mk(g.width, g.height); cv.getContext('2d').drawImage(g, 0, 0); return cv; }
function fade(c, col, a) { const g = c.createLinearGradient(0, H * 0.72, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, col); c.save(); c.globalAlpha = a; c.fillStyle = g; c.fillRect(0, H * 0.7, W, H * 0.3); c.restore(); }
function beam(c, t) { c.save(); c.globalAlpha = 0.75 * out3(t / 0.5); const g = c.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(W / 2 - 60, -20); c.lineTo(W / 2 + 60, -20); c.lineTo(W / 2 + 470, 1560); c.lineTo(W / 2 - 470, 1560); c.fill(); c.restore(); }

/** Máy vẽ. Gọi draw() theo thứ tự thời gian thì có chuyển cảnh; nhảy cóc thì vẽ thẳng cảnh. */
export function createStage(canvas) {
  const main = mk(W, H), m = main.getContext('2d', { alpha: false }), snap = mk(W, H), sx = snap.getContext('2d', { alpha: false }), next = mk(W, H), nx = next.getContext('2d', { alpha: false });
  let lastShot = -1, lastT = -9, snapFor = -1;
  function shotAt(tl, t) { let i = tl.shots.findIndex(s => t < s.end - 1e-6); return i < 0 ? tl.shots.length - 1 : i; }
  function draw(t, tl, env) {
    const i = shotAt(tl, t), s = tl.shots[i]; if (!s) { m.fillStyle = '#111'; m.fillRect(0, 0, W, H); return blit(t, tl, env); }
    s.i = i; s.t0 = s.start; s.tail = i === tl.shots.length - 1; s.keyText ??= s.key.map(k => s.words[k].w.replace(/[^\p{L}\p{N}%]+$/u, '')).join(' ') || s.words[0].w;
    if (i !== lastShot) { if (i === lastShot + 1 && t - lastT < 0.2 && t >= lastT) { sx.drawImage(main, 0, 0); snapFor = i; } else snapFor = -1; }
    lastShot = i; lastT = t;
    const d = t - s.start, p = env.person, e = { ...env, p, cut: !!p?.cut, photo: env.photos?.[s.photo] };
    let fn = SCENE[s.layout] || SCENE.chu; if (LAYOUTS[s.layout]?.person && !p) fn = SCENE.chu;
    const D = 0.26, moving = env.trans !== false && snapFor === i && d < D && s.end - s.start > 0.5, c = moving ? nx : m;
    c.save(); fn(c, s, d, e); c.restore();
    if (moving) { // quét nhanh, nhoè theo hướng chạy
      const k = inOut(d / D), dir = i % 2 ? 1 : -1, up = i % 3 === 2, v = Math.sin(Math.PI * k), n = 14;
      for (const [im, off] of [[snap, -k], [next, 1 - k]]) for (let q = 0; q < n; q++) { const o = (off * dir + dir * (q / n - 0.5) * 0.12 * v); m.globalAlpha = 1 / (q + 1); const X = up ? 0 : o * W, Y = up ? o * H : 0; m.save(); m.beginPath(); m.rect(up ? 0 : off * dir * W, up ? off * dir * H : 0, W, H); m.clip(); m.drawImage(im, X, Y); m.restore(); }
      m.globalAlpha = 1;
    }
    drawGrain(m, Math.floor(t * 12), 0.13);
    if (env.handle) { m.font = `600 28px ${FF}`; m.textAlign = 'center'; m.textBaseline = 'alphabetic'; m.fillStyle = 'rgba(255,255,255,.72)'; m.shadowColor = 'rgba(0,0,0,.55)'; m.shadowBlur = 8; m.fillText(env.handle, W / 2, 1610); m.shadowBlur = 0; }
    blit(t, tl, env, i);
  }
  const c = canvas.getContext('2d', { alpha: false }), thumbs = [];
  function blit(t, tl, env, i = 0) {
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    if (!env.backstage) { c.drawImage(main, 0, 0); return; }
    backstage(c, main, t, tl, env, i, thumbs);
  }
  return { draw, reset() { lastShot = snapFor = -1; lastT = -9; thumbs.length = 0; }, main };
}

/** Khung hậu trường: clip gốc, nhật ký cắt và bản đã dựng trên cùng một màn hình. */
function backstage(c, main, t, tl, env, i, thumbs) {
  const pal = env.pal, p = env.person; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#0a0b0b'; c.fillRect(0, 0, W, H);
  const v = c.createRadialGradient(W * 0.6, 380, 60, W * 0.6, 700, 1200); v.addColorStop(0, pal.accent); v.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = 0.34; c.fillStyle = v; c.fillRect(0, 0, W, H); c.globalAlpha = 1;
  if (env.title) { c.fillStyle = '#fff'; c.font = `800 62px ${FF}`; c.textAlign = 'center'; c.textBaseline = 'middle'; const lines = wrapText(c, env.title, 900).slice(0, 2); lines.forEach((l, k) => c.fillText(l, W / 2, 220 + k * 76 - (lines.length - 1) * 38)); }
  c.save(); c.transform(1, -0.055, 0, 1, 0, 400); // nghiêng nhẹ như nhìn chéo màn hình
  c.fillStyle = '#050505'; c.beginPath(); c.roundRect(34, -10, 1012, 1236, 26); c.fill(); c.fillStyle = '#17191a'; c.fillRect(54, 10, 972, 1196);
  const ew = 540, eh = 960, ex = 470, ey = 50; c.drawImage(main, ex, ey, ew, eh); c.strokeStyle = pal.accent; c.lineWidth = 3; c.strokeRect(ex, ey, ew, eh);
  c.fillStyle = '#9b9f9f'; c.font = `600 20px ${FF}`; c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.fillText('ĐÃ DỰNG', ex, 38); c.textAlign = 'right'; const z = n => String(Math.floor(n)).padStart(2, '0'); c.fillText(`${z(t / 60)}:${z(t % 60)}:${z(t % 1 * 30)}`, ex + ew, 38);
  c.textAlign = 'left'; c.fillStyle = '#202425'; c.beginPath(); c.roundRect(72, 50, 380, 690, 16); c.fill(); c.fillStyle = '#fff'; c.font = `800 24px ${FF}`; c.fillText('Dựng lời nói', 94, 92); c.fillStyle = pal.accent; c.beginPath(); c.arc(428, 84, 7, 0, 7); c.fill();
  const first = Math.max(0, i - 4); c.save(); c.beginPath(); c.rect(72, 110, 380, 620); c.clip();
  for (let k = first; k <= i; k++) { const s = tl.shots[k], y = 124 + (k - first) * 120, on = k === i; if (on || !thumbs[k]) { thumbs[k] ||= mk(54, 96); if (on) thumbs[k].getContext('2d').drawImage(main, 0, 0, 54, 96); } c.globalAlpha = on ? 1 : 0.62; c.fillStyle = on ? '#2c3132' : 'transparent'; c.beginPath(); c.roundRect(82, y, 360, 110, 10); c.fill(); c.drawImage(thumbs[k], 90, y + 7, 54, 96); c.fillStyle = '#fff'; c.font = `700 23px ${FF}`; const key = s.key.map(q => s.words[q].w).join(' ') || s.words[0].w; c.fillText(clip(c, `“${key.replace(/[.,!?]+$/, '')}”`, 270), 160, y + 46); c.fillStyle = '#a5abab'; c.font = `500 19px ${FF}`; c.fillText(clip(c, LAYOUTS[s.layout]?.name || '', 270), 160, y + 78); }
  c.restore(); c.globalAlpha = 1;
  c.fillStyle = '#9b9f9f'; c.font = `600 20px ${FF}`; c.fillText('GỐC', 72, 772); c.save(); c.beginPath(); c.rect(72, 784, 380, 226); c.clip(); if (p) cover(c, p.raw, p.w, p.h, 72, 784, 380, 226, 0.22); else { c.fillStyle = '#333'; c.fillRect(72, 784, 380, 226); } c.restore();
  const x0 = 72, w = 936, y = 1060; c.fillStyle = '#101212'; c.fillRect(x0, y, w, 110); tl.shots.forEach((s, k) => { const a = x0 + s.start / tl.duration * w, b = x0 + s.end / tl.duration * w; c.fillStyle = k < i ? pal.accent : k === i ? '#fff' : '#3a4040'; c.fillRect(a + 1.5, y + 14, Math.max(1, b - a - 3), 34); });
  for (let k = 0; k < 156; k++) { const q = k / 156, h = 6 + (env.wave?.[Math.floor(q * env.wave.length)] || 0) * 38; c.fillStyle = q < t / tl.duration ? '#e8e8e8' : '#4a5151'; c.fillRect(x0 + q * w, y + 80 - h / 2, 3, h); } c.fillStyle = '#fff'; c.fillRect(x0 + cl(t / tl.duration) * w - 2, y - 8, 4, 126); c.restore();
  if (env.handle) { c.font = `600 30px ${FF}`; c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,.75)'; c.fillText(env.handle, W / 2, 1700); }
}
const clip = (c, s, w) => { while (s.length > 3 && c.measureText(s).width > w) s = s.slice(0, -2) + '…'; return s; };
function wrapText(c, text, w) { const out = []; let l = ''; for (const x of text.split(/\s+/)) { if (l && c.measureText(l + ' ' + x).width > w) { out.push(l); l = x; } else l = l ? l + ' ' + x : x; } if (l) out.push(l); return out; }
