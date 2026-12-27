// Biểu tượng nét từ Lucide (lucide.dev, giấy phép ISC), khung 24×24
export const ICON_PATHS = {
  trending_up: 'M16 7h6v6 M22 7l-8.5 8.5-5-5L2 17',
  trending_down: 'M16 17h6v-6 M22 17l-8.5-8.5-5 5L2 7',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M16 3.128a4 4 0 0 1 0 7.744 M22 21v-2a4 4 0 0 0-3-3.87 M5.0 7.0a4.0 4.0 0 1 0 8.0 0a4.0 4.0 0 1 0 -8.0 0',
  banknote: 'M4.0 6.0h16.0a2.0 2.0 0 0 1 2.0 2.0v8.0a2.0 2.0 0 0 1 -2.0 2.0h-16.0a2.0 2.0 0 0 1 -2.0 -2.0v-8.0a2.0 2.0 0 0 1 2.0 -2.0z M10.0 12.0a2.0 2.0 0 1 0 4.0 0a2.0 2.0 0 1 0 -4.0 0 M6 12h.01M18 12h.01',
  house: 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8 M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  building: 'M10 12h4 M10 8h4 M14 21v-3a2 2 0 0 0-4 0v3 M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2 M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16',
  target: 'M2.0 12.0a10.0 10.0 0 1 0 20.0 0a10.0 10.0 0 1 0 -20.0 0 M6.0 12.0a6.0 6.0 0 1 0 12.0 0a6.0 6.0 0 1 0 -12.0 0 M10.0 12.0a2.0 2.0 0 1 0 4.0 0a2.0 2.0 0 1 0 -4.0 0',
  clock: 'M2.0 12.0a10.0 10.0 0 1 0 20.0 0a10.0 10.0 0 1 0 -20.0 0 M12 6v6l4 2',
  rocket: 'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5 M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09 M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05',
  lightbulb: 'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5 M9 18h6 M10 22h4',
  shield_check: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z M9 12l2 2 4-4',
  shopping_cart: 'M2.05 2.05l1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18 M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25 M16.0 20.0a2.0 2.0 0 1 0 4.0 0a2.0 2.0 0 1 0 -4.0 0 M6.0 20.0a2.0 2.0 0 1 0 4.0 0a2.0 2.0 0 1 0 -4.0 0',
  smartphone: 'M8.0 2.0h8.0a2.0 2.0 0 0 1 2.0 2.0v16.0a2.0 2.0 0 0 1 -2.0 2.0h-8.0a2.0 2.0 0 0 1 -2.0 -2.0v-16.0a2.0 2.0 0 0 1 2.0 -2.0z M12 18h.01',
  globe: 'M2.0 12.0a10.0 10.0 0 1 0 20.0 0a10.0 10.0 0 1 0 -20.0 0 M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20 M2 12h20',
  circle_check: 'M2.0 12.0a10.0 10.0 0 1 0 20.0 0a10.0 10.0 0 1 0 -20.0 0 M16 9l-5.5 5.5L8 12',
  triangle_alert: 'M21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3 M12 9v4 M12 17h.01',
  star: 'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z',
  megaphone: 'M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14 M8 6v8',
  key: 'M2 21l9.6-9.6 M7.5 15.5l2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19 M10.0 7.5a5.5 5.5 0 1 0 11.0 0a5.5 5.5 0 1 0 -11.0 0',
  chart_column: 'M3 3v16a2 2 0 0 0 2 2h16 M18 17V9 M13 17V5 M8 17v-3',
  percent: 'M19 5L5 19 M4.0 6.5a2.5 2.5 0 1 0 5.0 0a2.5 2.5 0 1 0 -5.0 0 M15.0 17.5a2.5 2.5 0 1 0 5.0 0a2.5 2.5 0 1 0 -5.0 0',
  calendar: 'M8 2v3 M16 2v3 M5.0 3.0h14.0a2.0 2.0 0 0 1 2.0 2.0v14.0a2.0 2.0 0 0 1 -2.0 2.0h-14.0a2.0 2.0 0 0 1 -2.0 -2.0v-14.0a2.0 2.0 0 0 1 2.0 -2.0z M3 9h18',
  map_pin: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0 M9.0 10.0a3.0 3.0 0 1 0 6.0 0a3.0 3.0 0 1 0 -6.0 0',
  handshake: 'M11 17l2 2a1 1 0 1 0 3-3 M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4 M21 3l1 11h-2 M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3 M3 4h8',
  brain: 'M12 18V5 M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4 M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294 M17.996 5.125a4 4 0 0 1 2.526 5.77 M18 18a4 4 0 0 0 2-7.465 M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517 M6 18a4 4 0 0 1-2-7.465 M6.004 5.125a4 4 0 0 0-2.526 5.77',
  bot: 'M12 8V4H8 M6.0 8.0h12.0a2.0 2.0 0 0 1 2.0 2.0v8.0a2.0 2.0 0 0 1 -2.0 2.0h-12.0a2.0 2.0 0 0 1 -2.0 -2.0v-8.0a2.0 2.0 0 0 1 2.0 -2.0z M2 14h2 M20 14h2 M15 13v2 M9 13v2',
  search: 'M21 21l-4.34-4.34 M3.0 11.0a8.0 8.0 0 1 0 16.0 0a8.0 8.0 0 1 0 -16.0 0',
  heart: 'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
  zap: 'M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z',
  scale: 'M12 3v18 M19 8l3 8a5 5 0 0 1-6 0zV7 M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1 M5 8l3 8a5 5 0 0 1-6 0zV7 M7 21h10',
  landmark: 'M10 18v-7 M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z M14 18v-7 M18 18v-7 M3 22h18 M6 18v-7',
  wallet: 'M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1 M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4',
};

// ================================================================ Đồ hoạ động cho từng cảnh
// Gemini chọn kiểu đồ hoạ + số liệu (chỉ lấy từ bài), app vẽ animation khớp lời đọc.

export const VIZ_TYPES = {
  number: { name: 'Con số nổi bật', desc: 'một con số quan trọng hiện lớn, số chạy' },
  bars: { name: 'Biểu đồ cột', desc: 'so sánh 2–6 giá trị cùng đơn vị' },
  donut: { name: 'Biểu đồ tròn', desc: 'cơ cấu, tỷ trọng phần trăm' },
  line: { name: 'Biểu đồ đường', desc: 'xu hướng 3–7 mốc thời gian' },
  list: { name: 'Danh sách', desc: '3–6 ý song song kèm biểu tượng' },
  timeline: { name: 'Dòng thời gian', desc: 'các mốc theo thứ tự' },
  flow: { name: 'Sơ đồ', desc: 'nhân quả, các bước vận hành' },
  compare: { name: 'So sánh', desc: 'hai phía cạnh nhau' },
  quote: { name: 'Tô chữ trong bài', desc: 'trích câu trong bài, bút dạ tô theo lời đọc' },
  repo: { name: 'Thẻ repo GitHub', desc: 'tên, mô tả, số sao thật', repo: true },
  terminal: { name: 'Dòng lệnh', desc: 'gõ lệnh cài trong README', repo: true },
  rank: { name: 'Xếp hạng repo', desc: 'top repo theo thứ tự', repo: true },
  ve: { name: 'Tranh vẽ tay', desc: 'tranh nét mực, lên màu nước (ve.js)', repo: true },
};
export const ICON_NAMES = Object.keys(ICON_PATHS);
const PATHS = {};
const icon = n => (PATHS[n] = PATHS[n] || (ICON_PATHS[n] ? new Path2D(ICON_PATHS[n]) : null));

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => 1 - Math.pow(1 - cl(x), 3);
// Dạng phân tích nhân tử giữ đúng 0 ở đầu hiệu ứng, kể cả khi dùng làm bán kính.
export function easeBack(progress) {
  const x = cl(progress);
  return x * (1 + (1 - x) * (3.7 - 2.7 * x));
}
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))) : c.rect(x, y, w, h); }
export function wrapText(c, text, maxW, maxLines = 2) {
  const words = String(text || '').split(/\s+/).filter(Boolean), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) { const keep = lines.slice(0, maxLines); let last = keep[maxLines - 1] + ' ' + lines.slice(maxLines).join(' '); while (c.measureText(last + '…').width > maxW && last.includes(' ')) last = last.slice(0, last.lastIndexOf(' ')); keep[maxLines - 1] = last + '…'; return keep; }
  return lines;
}
/** Cỡ chữ lớn nhất ≤ size để text vừa maxW trên tối đa maxLines dòng. */
export function fit(c, text, maxW, size, min, weight, ff, maxLines = 1) {
  for (let s = size; s >= min; s *= 0.93) { c.font = `${weight} ${s}px ${ff}`; const ls = wrapText(c, text, maxW, 99); if (ls.length <= maxLines) return s; }
  c.font = `${weight} ${min}px ${ff}`; return min;
}
function hex(h) { const m = String(h || '#888').replace('#', ''); const n = parseInt(m.length === 3 ? m.split('').map(x => x + x).join('') : m, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
const rgba = (h, a) => { const [r, g, b] = hex(h); return `rgba(${r},${g},${b},${a})`; };
function mix(a, b, k) { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); }
const PALETTE = ['#f59e0b', '#10b981', '#3b82f6', '#a855f7', '#ef4444', '#14b8a6', '#eab308'];
function colors(accent, n) { const out = [accent]; for (const p of PALETTE) { if (out.length >= n) break; const d = hex(p).reduce((s, v, i) => s + Math.abs(v - hex(accent)[i]), 0); if (d > 120) out.push(p); } return out; }

/** Số trong chuỗi hiển thị chạy từ 0 → giá trị theo p (giữ chữ, đơn vị). */
export function countUp(str, p, lang = 'vi') {
  str = String(str ?? ''); const m = str.match(/\d+(?:[.,]\d+)*/); if (!m || p >= 1) return str;
  const raw = m[0], vi = lang !== 'en', decSep = vi ? ',' : '.', thouSep = vi ? '.' : ',';
  const dec = raw.includes(decSep) ? raw.split(decSep).pop().length : 0;
  const val = parseFloat(raw.split(thouSep).join('').replace(decSep, '.'));
  if (!isFinite(val)) return str;
  return str.replace(raw, (val * p).toLocaleString(vi ? 'vi-VN' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: raw.includes(thouSep) || val >= 10000 }));
}
/** "28,5 tỷ" → 28.5 ; "1.200" → 1200 ; "$1.2B" → 1.2 */
export function parseNum(s, lang = 'vi') {
  const m = String(s ?? '').match(/-?\d+(?:[.,]\d+)*/); if (!m) return NaN;
  let r = m[0];
  if (lang === 'en') r = r.replace(/,/g, '');
  else if (/^\-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(r)) r = r.replace(/\./g, '').replace(',', '.');
  else r = r.replace(',', '.');
  return parseFloat(r);
}
const shown = (it, unit, lang) => it.display || (isFinite(it.value) ? Number(it.value).toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN', { maximumFractionDigits: 2 }) + (unit ? ' ' + unit : '') : '');
const valOf = (it, lang) => isFinite(+it.value) && it.value !== null && it.value !== '' ? +it.value : parseNum(it.display, lang);

/** Làm sạch đồ hoạ Gemini trả về (hoặc người dùng sửa). */
export function cleanViz(v, enabled) {
  if (!v || !v.type || v.type === 'none' || !VIZ_TYPES[v.type]) return null;
  if (enabled && !enabled.includes(v.type)) return null;
  const items = (v.items || []).map(x => ({ label: String(x.label || '').trim(), value: x.value === '' || x.value == null || !isFinite(+x.value) ? null : +x.value, display: String(x.display || '').trim(), icon: ICON_PATHS[x.icon] ? x.icon : '' })).filter(x => x.label || x.display);
  const need = { number: 1, bars: 2, donut: 2, line: 3, list: 2, timeline: 2, flow: 2, compare: 2, quote: 1, repo: 1, terminal: 1, rank: 2, ve: 1 }[v.type];
  if (items.length < need) return null;
  if (['bars', 'donut', 'line'].includes(v.type) && items.filter(x => isFinite(valOf(x))).length < need) return null;
  return { type: v.type, title: String(v.title || '').trim(), unit: String(v.unit || '').trim(), items: items.slice(0, v.type === 'line' ? 8 : v.type === 'quote' ? 1 : 6), ...(v.repo ? { repo: v.repo } : {}) };
}

// ---------------------------------------------------------------- khớp lời đọc
const STOP = new Set('của và là các những một cho với trong được có này đã sẽ đang thì mà khi từ tại theo về ra vào lên nên người việc the a an of and to in for on is are with by at from'.split(' '));
const norm = s => String(s).toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}%]+/gu, ' ').trim();
/** Thời điểm hiện từng ý: tìm chỗ lời đọc nhắc tới ý đó, không thấy thì rải đều trong cảnh. */
export function revealTimes(viz, words, sv) {
  const n = viz.items.length, t0 = sv.start + 0.35, t1 = Math.max(t0 + 0.5, sv.end - 0.7);
  if (viz.type === 'quote' || viz.type === 'repo' || viz.type === 've' || viz.type === 'number' && n === 1) return [t0];
  const toks = words.map(w => norm(w.w));
  const found = viz.items.map(() => null); let from = 0;
  viz.items.forEach((it, k) => {
    const lt = norm(it.label + ' ' + (viz.type === 'timeline' ? it.display : '')).split(' ').filter(x => x && (x.length > 1 || /\d/.test(x)) && !STOP.has(x));
    if (!lt.length) return; const need = lt.length <= 2 ? 1 : Math.ceil(lt.length * 0.45);
    for (let j = from; j < toks.length; j++) {
      const win = new Set(toks.slice(j, j + 6)); const hit = lt.filter(x => win.has(x)).length;
      if (hit >= need) { let jj = j; while (jj < j + 5 && !lt.includes(toks[jj])) jj++; found[k] = Math.max(sv.start, words[jj].start - 0.12); from = jj + 1; break; }
    }
  });
  const out = found.slice();
  for (let k = 0; k < n; k++) {
    if (out[k] != null) continue;
    let a = k - 1; while (a >= 0 && out[a] == null) a--; let b = k + 1; while (b < n && found[b] == null) b++;
    const ta = a >= 0 ? out[a] : t0 - (t1 - t0) / n * 0.3, tb = b < n ? found[b] : t1;
    const ia = a >= 0 ? a : -0.3, ib = b < n ? b : n - 0.6;
    out[k] = ta + (tb - ta) * (k - ia) / (ib - ia);
  }
  for (let k = 0; k < n; k++) { out[k] = cl(out[k], t0, t1); if (k && out[k] < out[k - 1] + 0.3) out[k] = out[k - 1] + 0.3; }
  return out;
}

// ---------------------------------------------------------------- khung panel
export function vizBox(L, W, H) {
  const s = L.s;
  let top = L.full ? L.headY + L.hs * 2.6 : L.imgTop, bot = L.full ? L.capY - 120 * s : Math.min(L.imgBot + 40 * s, L.capY - 130 * s);
  if (L.full && H / W >= 1.6) { top = Math.max(top, H * 0.19); bot = Math.min(bot, H * 0.68); }
  if (W > H) { top = L.headY + L.hs * 1.5; bot = L.capY - 80 * s; }
  const h = bot - top; let w = L.bw; if (W > H) w = Math.min(L.bw, h * 2.1);
  return { x: (W - w) / 2, y: top, w, h };
}

/**
 * Vẽ đồ hoạ cảnh. o: { viz, t, sv, times, th, color, ff, lang, site, artTitle, alpha, L, W, H, enter }
 */
export function drawViz(c, o) {
  const { viz, t, sv, th, color, ff, L, W, H } = o, s = L.s;
  const B = { ...vizBox(L, W, H) }, dark = viz.type === 'quote' ? false : th.dark;
  const u = cl(Math.min(B.w / (980 * s), B.h / (780 * s)), 0.62, 1.15) * s;
  // co khung theo nội dung khi ít ý, căn giữa vùng đồ hoạ
  const n = viz.items.length, horizBars = viz.type === 'bars' && (n > 4 || viz.items.some(it => it.label.length > 16));
  const per = { list: 165, timeline: 175, flow: 205, number: n > 1 ? 215 : 0 }[viz.type] || (horizBars ? 165 : 0);
  if (per) { const need = (viz.title ? 175 : 70) * u + n * per * u + 50 * u; if (need < B.h) { B.y += (B.h - need) / 2; B.h = need; } }
  const fg = dark ? '#ffffff' : '#15151a', mute = dark ? 'rgba(255,255,255,0.62)' : 'rgba(20,20,26,0.58)', line = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.09)';
  const tin = t - sv.start, a = ease(tin / 0.35) * (o.alpha ?? 1), times = o.times;
  const g = { c, s, u, fg, mute, line, dark, color, ff, lang: o.lang, t, times, at: k => cl((t - times[k]) / 0.55), cur: times.reduce((m, x, k) => t >= x - 0.05 ? k : m, -1) };
  c.save(); c.globalAlpha = a;
  const k = 0.94 + 0.06 * easeBack(tin / 0.45); c.translate(B.x + B.w / 2, B.y + B.h / 2); c.scale(k, k); c.translate(-(B.x + B.w / 2), -(B.y + B.h / 2));
  if (viz.type === 'quote') { drawQuote(g, B, viz, o, sv); c.restore(); return; }
  // nền panel
  if (o.panel) o.panel(c, B); else {
  c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowBlur = 40 * s; c.shadowOffsetY = 12 * s;
  c.fillStyle = dark ? 'rgba(20,20,26,0.93)' : 'rgba(255,255,255,0.95)'; rr(c, B.x, B.y, B.w, B.h, 34 * s); c.fill();
  c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.save(); rr(c, B.x, B.y, B.w, B.h, 34 * s); c.clip();
  c.fillStyle = rgba(color, dark ? 0.16 : 0.1); c.beginPath(); c.arc(B.x + B.w * 0.95, B.y + B.h * 0.02, B.w * 0.42, 0, 7); c.fill();
  c.fillStyle = dark ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.04)';
  for (let y = B.y + 30 * s; y < B.y + B.h; y += 44 * s) for (let x = B.x + 30 * s; x < B.x + B.w; x += 44 * s) { c.beginPath(); c.arc(x, y, 2.2 * s, 0, 7); c.fill(); }
  c.restore();
  }
  // tiêu đề panel
  const P = 52 * u; let y = B.y + P;
  if (viz.title) {
    const ts = fit(c, viz.title, B.w - P * 2, 50 * u, 34 * u, 800, ff, 2);
    c.font = `800 ${ts}px ${ff}`; c.fillStyle = fg; c.textBaseline = 'top'; c.textAlign = 'left';
    const ls = wrapText(c, viz.title, B.w - P * 2, 2); ls.forEach((ln, i) => c.fillText(ln, B.x + P, y + i * ts * 1.18));
    y += ls.length * ts * 1.18 + 14 * u;
    c.fillStyle = color; rr(c, B.x + P, y, 90 * u * ease(tin / 0.6), 8 * u, 4 * u); c.fill(); y += 40 * u;
  }
  const A = { x: B.x + P, y, w: B.w - P * 2, h: B.y + B.h - P * 0.8 - y };
  ({ number: drawNumber, bars: drawBars, donut: drawDonut, line: drawLine, list: drawList, timeline: drawTimeline, flow: drawFlow, compare: drawCompare })[viz.type]?.(g, A, viz);
  c.restore();
}

function drawIcon(g, name, cx, cy, size, stroke, lw = 2) {
  const p = icon(name); if (!p) return false; const { c } = g;
  c.save(); c.translate(cx - size / 2, cy - size / 2); c.scale(size / 24, size / 24);
  c.strokeStyle = stroke; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(p); c.restore(); return true;
}
function badge(g, cx, cy, r, it, k, on) {
  const { c, color, ff } = g;
  c.fillStyle = on ? color : (g.dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)'); c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
  if (!on) { c.strokeStyle = g.dark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.45)'; c.lineWidth = 3 * g.u; c.stroke(); }
  if (it.icon && drawIcon(g, it.icon, cx, cy, r * 1.05, on ? '#fff' : g.fg, 2.1)) return;
  c.fillStyle = on ? '#fff' : g.fg; c.font = `800 ${r * 1.05}px ${ff}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(k + 1), cx, cy + r * 0.05); c.textAlign = 'left';
}

// ---- Con số nổi bật (1–3 số)
function drawNumber(g, A, viz) {
  const { c, u, fg, mute, color, ff } = g, n = viz.items.length;
  if (n === 1) {
    const it = viz.items[0], p = ease((g.t - g.times[0]) / 1.2), cx = A.x + A.w / 2;
    const r = Math.min(A.w, A.h) * 0.36, cy = A.y + A.h * 0.42;
    c.lineWidth = 16 * u; c.strokeStyle = g.line; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
    c.strokeStyle = color; c.lineCap = 'round'; c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); c.stroke(); c.lineCap = 'butt';
    if (it.icon) drawIcon(g, it.icon, cx, cy - r * 0.52, r * 0.3, color, 2.2);
    const txt = countUp(shown(it, viz.unit, g.lang), p, g.lang), full = shown(it, viz.unit, g.lang); let fs = fit(c, full, r * 1.7, 170 * u, 60 * u, 900, ff);
    c.font = `900 ${fs}px ${ff}`; fs *= Math.min(1, r * 1.72 / c.measureText(full).width); // số dài không tràn khỏi vòng tròn
    c.font = `900 ${fs}px ${ff}`; c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, cx, cy + (it.icon ? r * 0.08 : 0));
    const ls = fit(c, it.label, A.w * 0.92, 44 * u, 30 * u, 700, ff, 2); c.font = `700 ${ls}px ${ff}`; c.fillStyle = mute;
    wrapText(c, it.label, A.w * 0.92, 2).forEach((ln, i) => c.fillText(ln, cx, cy + r + 50 * u + i * ls * 1.2));
    c.textAlign = 'left'; return;
  }
  const gap = 22 * u, h = (A.h - gap * (n - 1)) / n;
  viz.items.forEach((it, k) => {
    const p = g.at(k); if (p <= 0) return; const y = A.y + k * (h + gap) + (1 - ease(p)) * 30 * u, on = k === g.cur;
    c.save(); c.globalAlpha *= ease(p);
    c.fillStyle = on ? g.color : (g.dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.045)'); rr(c, A.x, y, A.w, h, 24 * u); c.fill();
    const val = shown(it, viz.unit, g.lang), fs = fit(c, val, A.w * 0.46, Math.min(120 * u, h * 0.55), 40 * u, 900, ff);
    c.font = `900 ${fs}px ${ff}`; c.fillStyle = on ? '#fff' : color; c.textBaseline = 'middle'; c.fillText(countUp(val, ease((g.t - g.times[k]) / 1), g.lang), A.x + 34 * u, y + h / 2);
    const lx = A.x + 34 * u + Math.max(c.measureText(val).width, A.w * 0.3) + 30 * u, lw = A.x + A.w - 30 * u - lx;
    const ls = fit(c, it.label, lw, 40 * u, 26 * u, 700, ff, 3); c.font = `700 ${ls}px ${ff}`; c.fillStyle = on ? '#fff' : fg;
    const lines = wrapText(c, it.label, lw, 3); lines.forEach((ln, i) => c.fillText(ln, lx, y + h / 2 + (i - (lines.length - 1) / 2) * ls * 1.2));
    c.restore();
  });
}

// ---- Biểu đồ cột (dọc nếu nhãn ngắn, ngang nếu nhãn dài)
function drawBars(g, A, viz) {
  const { c, u, fg, mute, color, ff } = g, items = viz.items, n = items.length;
  const vals = items.map(it => valOf(it, g.lang)), max = Math.max(...vals.filter(isFinite), 1e-9);
  const horiz = n > 4 || items.some(it => it.label.length > 16);
  if (horiz) {
    const gap = 26 * u, rowH = Math.min((A.h - gap * (n - 1)) / n, 150 * u), y0 = A.y + (A.h - (rowH * n + gap * (n - 1))) / 2;
    const ls = Math.min(38 * u, rowH * 0.34);
    items.forEach((it, k) => {
      const p = ease(g.at(k) * 1.1), y = y0 + k * (rowH + gap), on = k === g.cur;
      c.save(); c.globalAlpha *= 0.35 + 0.65 * cl(g.at(k) * 3);
      c.font = `700 ${ls}px ${ff}`; c.fillStyle = fg; c.textBaseline = 'top'; c.fillText(wrapText(c, it.label, A.w * 0.7, 1)[0], A.x, y);
      const val = shown(it, viz.unit, g.lang); c.font = `900 ${ls * 1.15}px ${ff}`; c.textAlign = 'right'; c.fillStyle = on ? color : fg;
      c.fillText(countUp(val, p, g.lang), A.x + A.w, y - ls * 0.1); c.textAlign = 'left';
      const by = y + ls * 1.35, bh = rowH - ls * 1.35 - 6 * u;
      c.fillStyle = g.line; rr(c, A.x, by, A.w, bh, bh / 2); c.fill();
      c.fillStyle = on ? color : mix(color, g.dark ? '#000000' : '#ffffff', 0.45); rr(c, A.x, by, Math.max(bh, A.w * (vals[k] / max) * p), bh, bh / 2); c.fill();
      c.restore();
    });
    return;
  }
  const labH = 92 * u, valH = 70 * u, baseY = A.y + A.h - labH, topY = A.y + valH, gap = A.w * 0.08, bw = Math.min((A.w - gap * (n + 1)) / n, 210 * u), x0 = A.x + (A.w - (bw * n + gap * (n - 1))) / 2;
  c.strokeStyle = g.line; c.lineWidth = 3 * u; c.beginPath(); c.moveTo(A.x, baseY + 1); c.lineTo(A.x + A.w, baseY + 1); c.stroke();
  for (let i = 1; i <= 3; i++) { const yy = baseY - (baseY - topY) * i / 3; c.setLineDash([8 * u, 10 * u]); c.beginPath(); c.moveTo(A.x, yy); c.lineTo(A.x + A.w, yy); c.stroke(); } c.setLineDash([]);
  items.forEach((it, k) => {
    const p = ease(g.at(k) * 1.05), x = x0 + k * (bw + gap), on = k === g.cur, h = (baseY - topY) * cl(vals[k] / max) * p;
    c.fillStyle = on ? color : mix(color, g.dark ? '#000000' : '#ffffff', 0.45); rr(c, x, baseY - h, bw, h, Math.min(16 * u, h / 2)); c.fill();
    if (on && p > 0.2) { c.fillStyle = 'rgba(255,255,255,0.22)'; rr(c, x, baseY - h, bw * 0.28, h, Math.min(12 * u, h / 2)); c.fill(); }
    const val = shown(it, viz.unit, g.lang); const vs = fit(c, val, bw + gap * 0.9, 50 * u, 24 * u, 900, ff);
    c.save(); c.globalAlpha *= cl(g.at(k) * 2); c.font = `900 ${vs}px ${ff}`; c.fillStyle = on ? color : fg; c.textAlign = 'center'; c.textBaseline = 'bottom';
    c.fillText(countUp(val, p, g.lang), x + bw / 2, baseY - h - 12 * u); c.restore();
    c.font = `700 ${30 * u}px ${ff}`; c.fillStyle = on ? fg : mute; c.textAlign = 'center'; c.textBaseline = 'top';
    wrapText(c, it.label, bw + gap * 0.9, 2).forEach((ln, i) => c.fillText(ln, x + bw / 2, baseY + 16 * u + i * 36 * u)); c.textAlign = 'left';
  });
}

// ---- Biểu đồ tròn
function drawDonut(g, A, viz) {
  const { c, u, fg, mute, ff } = g, items = viz.items, n = items.length, vals = items.map(it => Math.max(0, valOf(it, g.lang) || 0)), sum = vals.reduce((a, b) => a + b, 0) || 1;
  const cols = colors(g.color, n), legH = Math.min(n * 64 * u, A.h * 0.42), r = Math.min(A.w * 0.36, (A.h - legH) * 0.44), cx = A.x + A.w / 2, cy = A.y + (A.h - legH) / 2;
  const th = r * 0.36; let ang = -Math.PI / 2;
  c.lineWidth = th; c.strokeStyle = g.line; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
  items.forEach((it, k) => {
    const p = ease(g.at(k) * 1.1), sweep = Math.PI * 2 * vals[k] / sum;
    if (p > 0) { c.strokeStyle = cols[k]; c.lineWidth = k === g.cur ? th * 1.18 : th; c.beginPath(); c.arc(cx, cy, r, ang, ang + Math.max(0.001, sweep * p - 0.02)); c.stroke(); }
    ang += sweep;
  });
  const ci = Math.max(0, g.cur), it = items[ci];
  if (g.cur >= 0) {
    const val = shown(it, viz.unit, g.lang), fs = fit(c, val, r * 1.2, 96 * u, 36 * u, 900, ff);
    c.font = `900 ${fs}px ${ff}`; c.fillStyle = cols[ci]; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(countUp(val, ease(g.at(ci) * 1.2), g.lang), cx, cy - 8 * u);
    c.font = `700 ${32 * u}px ${ff}`; c.fillStyle = mute; c.fillText(wrapText(c, it.label, r * 1.25, 1)[0], cx, cy + fs * 0.66); c.textAlign = 'left';
  }
  const ly = A.y + A.h - legH, rowH = legH / n, colW = n > 3 ? A.w / 2 : A.w;
  items.forEach((it, k) => {
    const col = n > 3 ? k % 2 : 0, row = n > 3 ? Math.floor(k / 2) : k, rh = n > 3 ? legH / Math.ceil(n / 2) : rowH;
    const x = A.x + col * colW, y = ly + row * rh + rh / 2; c.save(); c.globalAlpha *= 0.35 + 0.65 * cl(g.at(k) * 3);
    c.fillStyle = cols[k]; rr(c, x, y - 16 * u, 32 * u, 32 * u, 9 * u); c.fill();
    c.font = `${k === g.cur ? 800 : 600} ${Math.min(38 * u, rh * 0.55)}px ${ff}`; c.fillStyle = fg; c.textBaseline = 'middle';
    const val = shown(it, viz.unit, g.lang); const vw = c.measureText(val).width;
    c.fillText(wrapText(c, it.label, colW - vw - 90 * u, 1)[0], x + 44 * u, y); c.textAlign = 'right'; c.fillText(val, x + colW - (n > 3 && !col ? 30 * u : 0), y); c.textAlign = 'left'; c.restore();
  });
}

// ---- Biểu đồ đường
function drawLine(g, A, viz) {
  const { c, u, fg, mute, color, ff } = g, items = viz.items, n = items.length, vals = items.map(it => valOf(it, g.lang));
  const lo = Math.min(...vals), hi = Math.max(...vals), pad = (hi - lo) * 0.18 || Math.abs(hi) * 0.2 || 1, min = lo >= 0 && lo - pad < 0 ? 0 : lo - pad, max = hi + pad;
  const labH = 70 * u, top = A.y + 60 * u, bot = A.y + A.h - labH, X = k => A.x + 20 * u + (A.w - 40 * u) * (n === 1 ? 0.5 : k / (n - 1)), Y = v => bot - (bot - top) * (v - min) / (max - min);
  c.strokeStyle = g.line; c.lineWidth = 2 * u; c.setLineDash([8 * u, 10 * u]);
  for (let i = 0; i <= 3; i++) { const yy = top + (bot - top) * i / 3; c.beginPath(); c.moveTo(A.x, yy); c.lineTo(A.x + A.w, yy); c.stroke(); } c.setLineDash([]);
  const cur = g.cur; if (cur < 0) return;
  const head = Math.min(n - 1, cur), headP = cur === 0 ? 1 : ease(g.at(cur) * 1.4);
  const pts = items.map((_, k) => [X(k), Y(vals[k])]);
  const path = []; for (let k = 0; k <= head; k++) { if (k === head && k > 0) { const [ax, ay] = pts[k - 1], [bx, by] = pts[k]; path.push([ax + (bx - ax) * headP, ay + (by - ay) * headP]); } else path.push(pts[k]); }
  const grd = c.createLinearGradient(0, top, 0, bot); grd.addColorStop(0, rgba(color, 0.35)); grd.addColorStop(1, rgba(color, 0));
  c.fillStyle = grd; c.beginPath(); c.moveTo(path[0][0], bot); path.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(path.at(-1)[0], bot); c.closePath(); c.fill();
  c.strokeStyle = color; c.lineWidth = 9 * u; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath(); path.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  items.forEach((it, k) => {
    c.font = `700 ${26 * u}px ${ff}`; c.fillStyle = k <= cur ? fg : mute; c.textAlign = 'center'; c.textBaseline = 'top';
    c.fillText(wrapText(c, it.label, (A.w / n) * 1.1, 1)[0], pts[k][0], bot + 18 * u);
    if (k > head || (k === head && headP < 0.98)) return;
    c.fillStyle = k === cur ? color : (g.dark ? '#1b1b22' : '#fff'); c.strokeStyle = color; c.lineWidth = 6 * u; c.beginPath(); c.arc(pts[k][0], pts[k][1], (k === cur ? 15 : 11) * u, 0, 7); c.fill(); c.stroke();
  });
  if (headP > 0.9) {
    const it = items[cur], val = shown(it, viz.unit, g.lang); c.font = `900 ${44 * u}px ${ff}`;
    const w = c.measureText(val).width + 36 * u, h = 64 * u; let x = pts[cur][0] - w / 2; x = cl(x, A.x, A.x + A.w - w); const y = Math.max(A.y - 10 * u, pts[cur][1] - h - 28 * u);
    c.fillStyle = color; rr(c, x, y, w, h, 14 * u); c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(val, x + w / 2, y + h / 2 + 2 * u);
  }
  c.textAlign = 'left';
}

// ---- Danh sách
function drawList(g, A, viz) {
  const { c, u, fg, color, ff } = g, items = viz.items, n = items.length;
  const gap = 18 * u, rowH = Math.min((A.h - gap * (n - 1)) / n, 170 * u), y0 = A.y + Math.max(0, (A.h - (rowH * n + gap * (n - 1))) / 2) * 0.4, r = Math.min(40 * u, rowH * 0.3);
  const fs = Math.min(48 * u, rowH * 0.34);
  if (n > 1) { c.strokeStyle = g.line; c.lineWidth = 4 * u; c.beginPath(); c.moveTo(A.x + 26 * u + r, y0 + rowH / 2); c.lineTo(A.x + 26 * u + r, y0 + (n - 1) * (rowH + gap) + rowH / 2); c.stroke(); }
  items.forEach((it, k) => {
    const p = g.at(k); if (p <= 0) return; const e = ease(p), y = y0 + k * (rowH + gap), on = k === g.cur, x = A.x + (1 - e) * 60 * u;
    c.save(); c.globalAlpha *= e;
    if (on) { c.fillStyle = rgba(color, g.dark ? 0.24 : 0.14); rr(c, x, y, A.w, rowH, 18 * u); c.fill(); c.fillStyle = color; rr(c, x, y, 8 * u, rowH, 4 * u); c.fill(); }
    badge(g, x + 26 * u + r, y + rowH / 2, r, it, k, on);
    const tx = x + 26 * u + r * 2 + 30 * u, tw = A.x + A.w - tx - 24 * u;
    c.font = `800 ${fs}px ${ff}`; c.fillStyle = fg; c.textBaseline = 'middle';
    const lines = wrapText(c, it.label, tw, 2), lh = fs * 1.16;
    lines.forEach((ln, i) => c.fillText(ln, tx, y + rowH / 2 + (i - (lines.length - 1) / 2) * lh - (it.display ? fs * 0.3 : 0)));
    if (it.display) { c.font = `600 ${fs * 0.62}px ${ff}`; c.fillStyle = on ? color : g.mute; c.fillText(it.display, tx, y + rowH / 2 + (lines.length) * lh / 2 + fs * 0.15); }
    c.restore();
  });
}

// ---- Dòng thời gian
function drawTimeline(g, A, viz) {
  const { c, u, fg, mute, color, ff } = g, items = viz.items, n = items.length;
  const gap = 10 * u, rowH = Math.min((A.h - gap * (n - 1)) / n, 190 * u), y0 = A.y + 10 * u;
  c.font = `900 ${34 * u}px ${ff}`; const tagW = Math.min(A.w * 0.36, Math.max(60 * u, ...items.map(it => c.measureText(it.display || '00').width))), lx = A.x + tagW + 40 * u;
  const yOf = k => y0 + k * (rowH + gap) + 26 * u;
  c.strokeStyle = g.line; c.lineWidth = 8 * u; c.lineCap = 'round'; c.beginPath(); c.moveTo(lx, yOf(0)); c.lineTo(lx, yOf(n - 1)); c.stroke();
  const cur = g.cur; if (cur > 0) { const k = cur, end = yOf(k - 1) + (yOf(k) - yOf(k - 1)) * ease(g.at(k) * 1.6); c.strokeStyle = color; c.beginPath(); c.moveTo(lx, yOf(0)); c.lineTo(lx, end); c.stroke(); }
  c.lineCap = 'butt';
  items.forEach((it, k) => {
    const p = g.at(k), e = ease(p), y = yOf(k), on = k === cur, seen = g.t >= g.times[k] - 0.05;
    c.fillStyle = seen ? color : (g.dark ? '#2a2a33' : '#e5e5ea'); c.beginPath(); c.arc(lx, y, (on ? 22 : 15) * u * (seen ? easeBack(p * 1.6) : 1), 0, 7); c.fill();
    if (on) { c.strokeStyle = rgba(color, 0.35); c.lineWidth = 10 * u; c.beginPath(); c.arc(lx, y, 34 * u, 0, 7); c.stroke(); }
    if (!seen) return; c.save(); c.globalAlpha *= e;
    const tag = it.display || String(k + 1); c.font = `900 ${34 * u}px ${ff}`; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillStyle = on ? color : mute;
    c.fillText(wrapText(c, tag, lx - A.x - 30 * u, 1)[0], lx - 36 * u, y); c.textAlign = 'left';
    const tx = lx + 52 * u + (1 - e) * 40 * u, tw = A.x + A.w - tx, fs = 40 * u;
    c.font = `${on ? 800 : 700} ${fs}px ${ff}`; c.fillStyle = on ? fg : mute; c.textBaseline = 'top';
    wrapText(c, it.label, tw, 2).forEach((ln, i) => c.fillText(ln, tx, y - fs * 0.62 + i * fs * 1.18)); c.restore();
  });
}

// ---- Sơ đồ (nhân quả / các bước)
function drawFlow(g, A, viz) {
  const { c, u, fg, color, ff } = g, items = viz.items.slice(0, 5), n = items.length;
  const arrow = 58 * u, bh = Math.min((A.h - arrow * (n - 1)) / n, 170 * u), y0 = A.y + (A.h - (bh * n + arrow * (n - 1))) / 2, bw = A.w * 0.9, bx = A.x + (A.w - bw) / 2;
  items.forEach((it, k) => {
    const p = g.at(k), e = ease(p), y = y0 + k * (bh + arrow), on = k === g.cur;
    if (k > 0) {
      const ap = cl((g.t - g.times[k] + 0.25) / 0.35), ax = A.x + A.w / 2, ay = y - arrow;
      if (ap > 0) { c.strokeStyle = color; c.lineWidth = 7 * u; c.lineCap = 'round'; c.beginPath(); c.moveTo(ax, ay + 8 * u); c.lineTo(ax, ay + 8 * u + (arrow - 22 * u) * ap); c.stroke(); c.lineCap = 'butt';
        if (ap >= 1) { c.fillStyle = color; c.beginPath(); c.moveTo(ax - 16 * u, y - 18 * u); c.lineTo(ax + 16 * u, y - 18 * u); c.lineTo(ax, y - 2 * u); c.closePath(); c.fill(); } }
    }
    if (p <= 0) { c.strokeStyle = g.line; c.lineWidth = 3 * u; c.setLineDash([10 * u, 10 * u]); rr(c, bx, y, bw, bh, 22 * u); c.stroke(); c.setLineDash([]); return; }
    c.save(); c.globalAlpha *= e; const sc = 0.9 + 0.1 * easeBack(p); c.translate(bx + bw / 2, y + bh / 2); c.scale(sc, sc); c.translate(-(bx + bw / 2), -(y + bh / 2));
    c.fillStyle = on ? color : (g.dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'); rr(c, bx, y, bw, bh, 22 * u); c.fill();
    if (!on) { c.strokeStyle = rgba(color, 0.55); c.lineWidth = 3 * u; c.stroke(); }
    const r = Math.min(34 * u, bh * 0.28), ix = bx + 30 * u + r;
    if (!(it.icon && drawIcon(g, it.icon, ix, y + bh / 2, r * 1.5, on ? '#fff' : color, 2.2))) { c.fillStyle = on ? '#fff' : color; c.font = `900 ${r * 1.3}px ${ff}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(k + 1), ix, y + bh / 2); c.textAlign = 'left'; }
    const tx = ix + r + 26 * u, tw = bx + bw - tx - 24 * u, fs = Math.min(44 * u, bh * 0.3);
    c.font = `800 ${fs}px ${ff}`; c.fillStyle = on ? '#fff' : fg; c.textBaseline = 'middle';
    const lines = wrapText(c, it.label, tw, 2); lines.forEach((ln, i) => c.fillText(ln, tx, y + bh / 2 + (i - (lines.length - 1) / 2) * fs * 1.15));
    c.restore();
  });
}

// ---- So sánh hai phía
function drawCompare(g, A, viz) {
  const { c, u, fg, mute, color, ff } = g, [L0, R0] = viz.items, cols = [color, colors(color, 2)[1]];
  const gap = 40 * u, cw = (A.w - gap) / 2, vals = [valOf(L0, g.lang), valOf(R0, g.lang)], num = vals.every(isFinite) && vals.some(v => v > 0);
  [L0, R0].forEach((it, k) => {
    const p = g.at(k), e = ease(p), x = A.x + k * (cw + gap), on = k === g.cur; if (p <= 0) { c.strokeStyle = g.line; c.lineWidth = 3 * u; c.setLineDash([10 * u, 10 * u]); rr(c, x, A.y, cw, A.h, 26 * u); c.stroke(); c.setLineDash([]); return; }
    c.save(); c.globalAlpha *= e; const dy = (1 - e) * 40 * u;
    c.fillStyle = rgba(cols[k], on ? (g.dark ? 0.26 : 0.16) : (g.dark ? 0.12 : 0.07)); rr(c, x, A.y + dy, cw, A.h, 26 * u); c.fill();
    c.fillStyle = cols[k]; rr(c, x, A.y + dy, cw, 12 * u, 6 * u); c.fill();
    let y = A.y + dy + 50 * u;
    if (it.icon) { drawIcon(g, it.icon, x + cw / 2, y + 36 * u, 72 * u, cols[k], 2); y += 100 * u; }
    const hs = fit(c, it.label, cw - 40 * u, 44 * u, 28 * u, 800, ff, 3); c.font = `800 ${hs}px ${ff}`; c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'top';
    const ls = wrapText(c, it.label, cw - 40 * u, 3); ls.forEach((ln, i) => c.fillText(ln, x + cw / 2, y + i * hs * 1.18)); y += ls.length * hs * 1.18 + 30 * u;
    const val = shown(it, viz.unit, g.lang);
    if (val) { const vs = fit(c, val, cw - 40 * u, 96 * u, 36 * u, 900, ff, 1); c.font = `900 ${vs}px ${ff}`; c.fillStyle = cols[k]; c.fillText(countUp(val, ease(p / 0.9), g.lang), x + cw / 2, y); y += vs * 1.2 + 20 * u; }
    if (num) { const bh = Math.max(40 * u, A.y + A.h - y - 40 * u), h = bh * cl(vals[k] / Math.max(...vals)) * ease(p * 0.8), bw = cw * 0.38;
      c.fillStyle = g.line; rr(c, x + (cw - bw) / 2, y, bw, bh, 14 * u); c.fill(); c.fillStyle = cols[k]; rr(c, x + (cw - bw) / 2, y + bh - h, bw, h, 14 * u); c.fill(); }
    c.textAlign = 'left'; c.restore();
  });
  const vp = ease(g.at(1) * 1.4), r = 44 * u * easeBack(vp); if (vp > 0) {
    c.fillStyle = g.dark ? '#fff' : '#15151a'; c.beginPath(); c.arc(A.x + A.w / 2, A.y + A.h * 0.42, r, 0, 7); c.fill();
    c.fillStyle = g.dark ? '#15151a' : '#fff'; c.font = `900 ${34 * u * easeBack(vp)}px ${ff}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('VS', A.x + A.w / 2, A.y + A.h * 0.42 + 2 * u); c.textAlign = 'left';
  }
}

// ---- Tô chữ trong bài: trang báo giả lập, bút dạ chạy theo lời đọc
function drawQuote(g, B, viz, o, sv) {
  const { c, u, ff } = g, s = g.s, it = viz.items[0], t = g.t;
  const pr = cl((t - sv.start - 0.5) / Math.max(0.8, sv.end - sv.start - 1.1));
  const zoom = 1 + 0.05 * ease(cl((t - sv.start) / Math.max(1, sv.end - sv.start)));
  c.save(); c.translate(B.x + B.w / 2, B.y + B.h / 2); c.rotate(-0.012); c.scale(zoom, zoom); c.translate(-(B.x + B.w / 2), -(B.y + B.h / 2));
  c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 50 * s; c.shadowOffsetY = 18 * s; c.fillStyle = '#fbfaf7'; rr(c, B.x, B.y, B.w, B.h, 18 * s); c.fill(); c.shadowColor = 'transparent';
  const P = 54 * u; let y = B.y + P;
  const site = o.site || ''; c.fillStyle = '#c8102e'; c.beginPath(); c.arc(B.x + P + 22 * u, y + 22 * u, 22 * u, 0, 7); c.fill();
  c.fillStyle = '#fff'; c.font = `900 ${24 * u}px ${ff}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText((site[0] || 'N').toUpperCase(), B.x + P + 22 * u, y + 23 * u); c.textAlign = 'left';
  c.fillStyle = '#222'; c.font = `800 ${28 * u}px ${ff}`; c.fillText(site || 'Bài gốc', B.x + P + 60 * u, y + 22 * u);
  c.fillStyle = '#999'; c.font = `500 ${24 * u}px ${ff}`; c.textAlign = 'right'; c.fillText(o.dateText || '', B.x + B.w - P, y + 22 * u); c.textAlign = 'left';
  y += 70 * u; c.fillStyle = '#e5e2da'; c.fillRect(B.x + P, y, B.w - P * 2, 3 * u); y += 34 * u;
  const tt = o.artTitle || viz.title || ''; if (tt) { c.font = `800 ${44 * u}px Lora, Georgia, serif`; c.fillStyle = '#141414'; c.textBaseline = 'top';
    const ls = wrapText(c, tt, B.w - P * 2, 2); ls.forEach((ln, i) => c.fillText(ln, B.x + P, y + i * 54 * u)); y += ls.length * 54 * u + 30 * u; }
  const filler = n => { c.fillStyle = '#e6e3dc'; for (let i = 0; i < n; i++) { rr(c, B.x + P, y, (B.w - P * 2) * (i === n - 1 ? 0.62 : 0.97 - 0.05 * (i % 2)), 16 * u, 8 * u); c.fill(); y += 36 * u; } };
  filler(2); y += 14 * u;
  const fs = fit(c, it.label, B.w - P * 2, 46 * u, 32 * u, 600, ff, Math.max(3, Math.floor((B.y + B.h - y - 120 * u) / (46 * u * 1.42))));
  c.font = `600 ${fs}px ${ff}`; const lh = fs * 1.42, lines = wrapText(c, it.label, B.w - P * 2, 9);
  const total = lines.reduce((a, l) => a + c.measureText(l).width, 0); let left = total * ease(pr);
  lines.forEach((ln, i) => {
    const w = c.measureText(ln).width, hw = Math.min(w, Math.max(0, left)); left -= w; const ly = y + i * lh;
    if (hw > 0) { c.fillStyle = 'rgba(255,214,0,0.62)'; c.fillRect(B.x + P - 6 * u, ly + fs * 0.12, hw + 12 * u, fs * 1.1); }
    c.fillStyle = '#1b1b1b'; c.textBaseline = 'top'; c.fillText(ln, B.x + P, ly + fs * 0.12);
  });
  y += lines.length * lh + 22 * u; if (y < B.y + B.h - 60 * u) filler(Math.min(3, Math.floor((B.y + B.h - y - 30 * u) / (36 * u))));
  c.restore();
}

// ---------------------------------------------------------------- hoạ tiết động ở chân video
export const FOOTERS = { off: 'Tắt', wave: 'Sóng', dots: 'Chấm chạy', stripes: 'Sọc chéo', bars: 'Cột nhạc' };
export function drawFooter(c, kind, t, W, H, s, color, dark) {
  if (!kind || kind === 'off') return; const h = 64 * s, y0 = H - h;
  c.save(); c.globalAlpha = 0.55;
  const grd = c.createLinearGradient(0, y0, 0, H); grd.addColorStop(0, rgba(color, 0)); grd.addColorStop(1, rgba(color, dark ? 0.5 : 0.35)); c.fillStyle = grd; c.fillRect(0, y0, W, h);
  c.strokeStyle = color; c.fillStyle = color;
  if (kind === 'wave') { for (let k = 0; k < 3; k++) { c.globalAlpha = 0.5 - k * 0.13; c.lineWidth = (5 - k) * s; c.beginPath(); for (let x = 0; x <= W; x += 8 * s) { const y = y0 + h * 0.55 + Math.sin(x / (90 * s) + t * (2.2 + k * 0.7) + k) * (12 - k * 3) * s; x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } }
  else if (kind === 'dots') { const sp = 46 * s; for (let x = -sp + ((t * 70 * s) % sp); x < W + sp; x += sp) for (let r = 0; r < 2; r++) { c.globalAlpha = 0.45 - r * 0.2; c.beginPath(); c.arc(x + r * sp / 2, y0 + h * (0.4 + r * 0.32), (6 - r * 2) * s, 0, 7); c.fill(); } }
  else if (kind === 'stripes') { c.globalAlpha = 0.35; const sp = 40 * s, off = (t * 60 * s) % sp; c.beginPath(); c.rect(0, y0 + h * 0.3, W, h * 0.7); c.clip(); for (let x = -h - sp + off; x < W + h; x += sp) { c.beginPath(); c.moveTo(x, H); c.lineTo(x + h, y0); c.lineTo(x + h + sp * 0.45, y0); c.lineTo(x + sp * 0.45, H); c.fill(); } }
  else if (kind === 'bars') { const bw = 14 * s, sp = 24 * s; for (let i = 0, x = 6 * s; x < W; x += sp, i++) { const v = 0.25 + 0.75 * Math.abs(Math.sin(t * 3.1 + i * 0.7) * Math.cos(t * 1.7 + i * 0.31)); c.globalAlpha = 0.45; rr(c, x, H - v * h * 0.85, bw, v * h * 0.85, 4 * s); c.fill(); } }
  c.restore();
}
