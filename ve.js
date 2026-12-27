// Tranh vẽ tay cho video kể chuyện: nét mực hiện dần rồi lên màu nước, tự vẽ bằng canvas cho Mintun.
// Mỗi tranh là danh sách nét theo khung 1000 × 900, vẽ theo thứ tự: hình sau che hình trước.
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = x => 1 - Math.pow(1 - cl(x), 3);
const rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const noise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return rnd(i) * (1 - u) + rnd(i + 1) * u; };
export const INK = '#2b3352', PAPER = '#f1f1e4';
const C = { cam: '#e58a4e', vang: '#edc05c', la: '#8db274', troi: '#a9cfdd', hong: '#e3a29b', go: '#c99a6d', kem: '#fbf6e4', xanh: '#6f8fb8', da: '#f3cfae', bac: '#d5d8dc', tim: '#a99bc4' };

// ---- mảnh ghép
const E = (cx, cy, rx, ry = rx) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 1 ${rx * 2} 0a${rx} ${ry} 0 1 1 ${-rx * 2} 0`;
const R = (x, y, w, h, r = 8) => `M${x + r} ${y}h${w - r * 2}a${r} ${r} 0 0 1 ${r} ${r}v${h - r * 2}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - r * 2)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - r * 2)}a${r} ${r} 0 0 1 ${r} ${-r}`;
const f = (d, fill, w = 7) => ({ d, fill, w });            // hình kín có màu
const n = (d, w = 7, col) => ({ d, w, col });              // nét hở
const chu = (text, x, y, size, col = INK, weight = 800) => ({ text, x, y, size, col, weight });
const at = (ops, x, y, k = 1) => ops.map(o => ({ ...o, m: [k * (o.m?.[0] ?? 1), x + k * (o.m?.[1] ?? 0), y + k * (o.m?.[2] ?? 0)] }));
const khoi = (x, y, h = 130) => ({ steam: [x, y, h] });
const chen = (x, y, k = 1, col = C.kem) => at([f(E(0, 92, 118, 18), C.bac), f('M-90 0C-86 66 -50 92 0 92C50 92 86 66 90 0Z', col), f(E(0, 0, 90, 20), C.go)], x, y, k);
const ban = (y = 760) => [f(`M40 ${y}C300 ${y - 10} 700 ${y + 10} 960 ${y - 4}L960 ${y + 60}C700 ${y + 74} 300 ${y + 54} 40 ${y + 66}Z`, C.go)];
const canh = (x, y, k = 1) => at([n('M0 0C10 -70 -6 -140 20 -210', 8), f('M4 -60C50 -110 96 -100 110 -84C84 -44 40 -40 4 -60Z', C.la, 6), f('M2 -110C-44 -160 -90 -150 -104 -134C-80 -94 -38 -90 2 -110Z', C.la, 6), f('M12 -160C50 -206 92 -200 104 -184C80 -148 44 -142 12 -160Z', C.la, 6)], x, y, k);
/** Nửa thân người ngồi. toc: 'bui' (tóc búi), 'bac' (tóc bạc ngắn, kính), 'be' (trẻ em). */
function nguoi(x, y, k, { toc = 'bui', ao = C.tim, tocMau = '#aeb2bb' } = {}) {
  const o = [f('M-80 118C-176 146 -214 262 -226 420L226 420C214 262 176 146 80 118C40 146 -40 146 -80 118Z', ao), n('M-34 134C-20 176 20 176 34 134', 6), n('M0 168V250', 5)];
  if (toc === 'bui') o.push(f(E(96, -76, 46, 42), tocMau));
  o.push(f('M-92 0C-96 -118 96 -118 92 0C92 78 50 118 0 118C-50 118 -92 78 -92 0Z', C.da));
  if (toc === 'bui') o.push(f('M-94 10C-116 -132 112 -146 96 6C78 -52 34 -72 -8 -66C-46 -60 -80 -36 -94 10Z', tocMau));
  else if (toc === 'bac') o.push(f('M-94 -4C-112 -112 -40 -138 6 -128C70 -132 112 -90 94 -4C84 -50 62 -70 34 -72C-10 -62 -60 -70 -94 -4Z', '#e4e6ea'), n(E(-38, 6, 30, 27), 6), n(E(38, 6, 30, 27), 6), n('M-8 4C-3 -2 3 -2 8 4', 6));
  else o.push(f('M-96 10C-116 -130 116 -130 96 10C70 -40 40 -44 20 -40C-20 -30 -60 -40 -96 10Z', '#4a4458'));
  const ey = toc === 'bac' ? 8 : 6;
  o.push(n(`M-52 ${ey}q14 -15 28 0`, 6), n(`M24 ${ey}q14 -15 28 0`, 6), n('M-28 54q28 28 56 0', 6), n('M-4 20q-10 18 6 20', 4));
  if (toc !== 'be') o.push(n('M-76 30q8 10 4 22', 3), n('M76 30q-8 10 -4 22', 3));
  o.push({ d: E(-58, 40, 17, 11), fill: C.hong, w: 0 }, { d: E(58, 40, 17, 11), fill: C.hong, w: 0 });
  return at(o, x, y, k);
}
const tay = (x, y, k, ao) => at([f('M-196 250C-180 340 -120 372 -44 352L-40 306C-90 312 -126 290 -136 240Z', ao), f('M196 250C180 340 120 372 44 352L40 306C90 312 126 290 136 240Z', ao), f(E(-34, 328, 26, 24), C.da, 6), f(E(34, 328, 26, 24), C.da, 6)], x, y, k);
const may = (...noiDung) => [f(R(330, 60, 340, 730, 54), '#5b6b8c', 9), f(R(356, 122, 288, 596, 18), '#fdfcf5', 6), n('M460 92H540', 6, '#dfe5ee'), n(E(500, 754, 14), 5, '#dfe5ee'), ...noiDung];
const banhRang = (x, y, r) => { let d = ''; for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, q = i % 4 < 2 ? r : r * 0.78; d += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1); } return d + 'Z'; };

export const TRANH = {
  'am-tra': [...ban(), f('M690 470C842 446 846 652 676 624L672 588C776 604 776 498 692 512Z', C.cam), f('M312 500C246 480 232 424 188 392L226 360C276 392 284 430 330 446Z', C.cam), f('M300 440C286 620 370 742 500 742C630 742 714 620 700 440Z', C.cam), f('M322 440C350 352 650 352 678 440C600 462 400 462 322 440Z', C.vang), f(E(500, 350, 30, 24), C.vang), n('M612 456l-16 44l24 30l-20 42', 5), n('M196 380l10 12l-4 14l18 4', 5), n('M400 560C420 600 440 540 460 580C476 610 500 560 520 584', 5, '#a9502a'), ...chen(170, 660, 0.72), ...chen(850, 664, 0.72), khoi(186, 330, 150), khoi(850, 630, 110)],
  'am-moi': [...ban(), f(R(250, 420, 500, 340, 10), C.xanh), f('M456 420h88v340h-88Z', C.vang), f(R(222, 340, 556, 96, 10), C.xanh), f('M452 340h96v96h-96Z', C.vang), f('M500 336C430 210 296 220 312 296C322 340 420 346 500 336Z', C.vang), f('M500 336C570 210 704 220 688 296C678 340 580 346 500 336Z', C.vang), f(E(500, 330, 34, 28), C.vang), n('M160 260v56M132 288h56', 6, '#d08a1c'), n('M846 230v66M813 263h66', 6, '#d08a1c'), n('M820 420v40M800 440h40', 5, '#d08a1c')],
  'ba-cu': [...canh(130, 730, 1.15), ...nguoi(520, 300, 1.12, { ao: C.tim }), ...ban(), ...tay(520, 300, 1.12, C.tim), ...chen(520, 648, 0.5), khoi(520, 620, 80), ...canh(900, 740, 0.8)],
  'hai-ghe': [f(R(330, 80, 340, 320, 8), C.troi), f(E(566, 190, 46), C.vang), f('M330 330C400 280 460 340 520 306C580 280 620 320 670 300V400H330Z', C.la), n('M500 80V400M330 240H670', 7), n('M300 410H700', 9), ...at([f('M0 0C-6 -20 70 -20 66 0L74 226H-8Z', C.go), n('M-6 226V480M128 236V480', 9), f('M-14 210H140V246H-14Z', C.go)], 150, 330), ...at([f('M0 0C6 -20 -70 -20 -66 0L-74 226H8Z', C.go), n('M6 226V480M-128 236V480', 9), f('M14 210H-140V246H14Z', C.go)], 850, 330), n('M500 620V800M410 812C450 790 550 790 590 812', 10), f(E(500, 600, 190, 40), C.vang), ...chen(440, 556, 0.42), ...chen(566, 556, 0.42), khoi(440, 535, 80)],
  'hai-chen': [...ban(), ...chen(300, 560, 1.7, C.cam), ...chen(700, 560, 1.7, C.kem), n('M250 640C280 610 300 670 340 640', 5, '#a9502a'), n('M650 640C680 610 700 670 740 640', 5, '#5f7f55'), f('M500 330C470 270 390 280 396 346C400 400 470 430 500 470C530 430 600 400 604 346C610 280 530 270 500 330Z', C.hong), khoi(290, 500, 170), khoi(710, 500, 170)],
  'binh-minh': [f(E(742, 220, 92), C.vang), f('M0 560C180 470 330 540 470 500C640 450 820 540 1000 480V800H0Z', C.la, 6), n('M190 660C186 500 200 380 190 240', 14, '#8b6a4a'), ...at([f('M0 0C-60 -70 -140 -50 -150 10C-90 -10 -40 -10 0 0Z', C.la, 6), f('M0 0C60 -70 140 -50 150 10C90 -10 40 -10 0 0Z', C.la, 6), f('M0 0C-30 -90 10 -140 50 -130C46 -80 30 -30 0 0Z', C.la, 6)], 190, 244), f('M330 470H760V690H330Z', C.kem), f('M280 480L390 340H710L810 480C640 500 450 500 280 480Z', C.cam), n('M360 440H740M390 400H716', 5, '#a9502a'), f(R(490, 550, 110, 140, 4), C.go), f(R(380, 550, 70, 66, 4), C.troi), f(R(646, 550, 70, 66, 4), C.troi), n('M500 694C470 740 420 770 330 800M600 694C620 740 640 770 700 800', 6), n('M300 170q18 -20 36 0q18 -20 36 0M420 120q14 -16 28 0q14 -16 28 0', 5)],
  'dt-chu-nho': [...ban(800), ...may(...[180, 214, 248, 306, 340, 374, 432, 466, 500, 558, 592, 626].map((y, i) => n(`M386 ${y}H${[604, 580, 540, 610, 570, 520, 590, 606, 480, 600, 560, 530][i]}`, 4, '#8c93a8'))), n('M770 640L880 770', 22, '#8b6a4a'), f(E(690, 540, 122), '#dcecf2', 10), chu('?', 690, 548, 170, '#c2501c')],
  'dt-cai-dat': may(f(banhRang(500, 330, 118), C.bac), f(E(500, 330, 48), '#fdfcf5'), chu('Cài đặt', 500, 514, 62), f(R(392, 580, 216, 78, 20), C.vang), chu('Màn hình', 500, 621, 42), { ring: [500, 620, 130] }),
  'dt-thanh-truot': may(chu('Cỡ chữ', 500, 200, 58), chu('A', 420, 352, 60), chu('A', 556, 330, 150, '#c2501c'), n('M396 500H604', 12, '#b9c0cd'), { knob: [396, 604, 500] }, n('M400 590H590M400 630H550', 9, '#8c93a8')),
  'dt-chu-to': may(f(R(384, 170, 232, 190, 26), C.troi, 5), chu('Mẹ ăn', 500, 230, 60), chu('cơm chưa?', 500, 302, 38), f(R(384, 410, 232, 190, 26), '#cfe3bd', 5), chu('Mẹ ăn', 500, 470, 60), chu('rồi con', 500, 542, 50), n('M760 250l60 -50M790 330h84M760 410l60 50', 9, '#d08a1c'), n('M240 250l-60 -50M210 330h-84M240 410l-60 50', 9, '#d08a1c')),
  'ong-cu': [...canh(860, 740, 1.15), ...nguoi(480, 300, 1.12, { toc: 'bac', ao: C.xanh }), ...ban(), ...at([f(R(-62, 0, 124, 190, 18), '#5b6b8c'), f(R(-48, 18, 96, 146, 8), '#fdfcf5', 4), n('M-30 56H30M-30 92H18', 9, '#c2501c')], 480, 556), ...at([f(E(-60, 0, 28, 34), C.da, 6), f(E(60, 0, 28, 34), C.da, 6)], 480, 690)],
  'sach-cu': [...ban(), f('M250 690L760 690L780 748H240Z', C.kem), f('M236 640H776V700H236Z', C.la), n('M250 720H766', 4), f('M330 170H690C704 170 710 178 710 192V620H350C336 620 330 610 330 598Z', C.cam), f('M330 170C300 176 296 200 296 220V640C296 612 316 604 350 604', C.kem), n('M380 220H660V560H380Z', 5, '#a9502a'), chu('Sách', 520, 330, 92, '#fff7e6'), chu('tập đọc', 520, 432, 58, '#fff7e6'), n('M470 500C490 480 510 520 530 500C545 488 560 510 572 500', 6, '#fff7e6')],
  'lop-hoc': [f(R(170, 90, 660, 360, 10), '#4f7463', 10), chu('a  ă  â', 500, 210, 118, '#f6f4e6'), chu('cha  mẹ', 500, 350, 92, '#f6f4e6'), n('M640 468H740', 10, '#fff'), ...at([f('M0 0H300V44H0Z', C.go), n('M24 44V210M276 44V210', 9), f('M70 -14L150 -40L230 -14L150 14Z', C.kem, 5)], 110, 590), ...at([f('M0 0H300V44H0Z', C.go), n('M24 44V210M276 44V210', 9), f('M70 -14L150 -40L230 -14L150 14Z', C.kem, 5)], 590, 590)],
  'sach-mo': [...ban(), f('M110 720L500 748L890 720V690H110Z', C.cam), f('M500 330C420 268 250 262 120 304V704C250 664 420 672 500 728Z', C.kem), f('M500 330C580 268 750 262 880 304V704C750 664 580 672 500 728Z', C.kem), n('M176 380C260 356 360 360 440 392M176 436C260 412 360 416 440 448M176 492C260 468 360 472 440 504M176 548C240 530 300 528 350 536', 6, '#8c93a8'), f('M640 420C600 420 590 480 640 500C700 520 760 480 740 440C730 410 690 400 640 420Z', C.vang, 5), n('M640 500C620 540 610 580 616 610M740 470C770 520 780 560 776 600', 6), n('M590 612C680 584 760 592 826 612', 6, '#5f7f55'), khoi(500, 300, 0)],
  'ba-chau': [...nguoi(350, 270, 1.05, { ao: C.tim }), ...nguoi(690, 400, 0.82, { toc: 'be', ao: C.vang }), ...ban(), ...at([f('M-250 0L0 26L250 0V-24H-250Z', C.cam), f('M0 -110C-60 -150 -170 -150 -240 -126V0C-170 -24 -60 -22 0 16Z', C.kem), f('M0 -110C60 -150 170 -150 240 -126V0C170 -24 60 -22 0 16Z', C.kem), n('M-200 -92C-140 -106 -80 -100 -36 -84M-200 -56C-140 -70 -80 -64 -36 -48M200 -92C140 -106 80 -100 36 -84M200 -56C140 -70 80 -64 36 -48', 5, '#8c93a8')], 520, 740)],
};
export const TEN_TRANH = Object.keys(TRANH);

// ---- lấy điểm trên đường SVG, thêm rung tay
const cache = new Map();
function diem(id) {
  if (cache.has(id)) return cache.get(id);
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const out = TRANH[id].map((o, k) => {
    if (!o.d) return { ...o, len: o.text ? 260 : 0 };
    const [s, dx, dy] = o.m || [1, 0, 0], subs = o.d.match(/M[^M]+/g) || []; let len = 0;
    const lines = subs.map((d, j) => {
      el.setAttribute('d', d); const L = el.getTotalLength(), m = Math.max(2, Math.ceil(L * s / 9)), pts = [];
      for (let i = 0; i <= m; i++) { const p = el.getPointAtLength(L * i / m), q = k * 37 + j * 11 + i * 0.16; pts.push([dx + p.x * s + (noise(q) - 0.5) * 7, dy + p.y * s + (noise(q + 500) - 0.5) * 7]); }
      len += L * s; return pts;
    });
    return { ...o, w: (o.w ?? 7) * (s < 1 ? 0.55 + 0.45 * s : 1), lines, len: o.w === 0 ? 0 : len };
  });
  const total = out.reduce((a, o) => a + o.len, 0); let acc = 0; out.forEach(o => { o.from = acc / total; acc += o.len; o.to = acc / total; });
  cache.set(id, out); return out;
}
function mau(c, pts, col, seed) { // màu nước: loang nhẹ, viền đậm, lệch nét một chút
  const p = new Path2D(); pts.forEach(([x, y], i) => i ? p.lineTo(x + 5, y + 6) : p.moveTo(x + 5, y + 6)); p.closePath();
  const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  c.save(); c.globalAlpha *= 0.86; c.fillStyle = col; c.fill(p); c.clip(p);
  for (let i = 0; i < 7; i++) { const r = Math.max(w, h) * (0.14 + rnd(seed + i) * 0.2), x = x0 + rnd(seed + i * 3 + 1) * w, y = y0 + rnd(seed + i * 5 + 2) * h, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, i % 2 ? 'rgba(255,255,255,0.30)' : 'rgba(90,60,30,0.13)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x0, y0, w + 12, h + 12); }
  c.strokeStyle = 'rgba(80,50,30,0.16)'; c.lineWidth = 16; c.stroke(p); c.restore();
}
function net(c, pts, w, col, p) { // nét mực dày mỏng theo tay
  const m = (pts.length - 1) * p; c.strokeStyle = col; c.lineCap = 'round';
  for (let i = 0; i < m; i++) { const [x, y] = pts[i], [u, v] = pts[i + 1], q = Math.min(1, m - i), t = Math.min(1, 0.55 + Math.min(i, pts.length - 1 - i) * 0.12); c.lineWidth = w * t * (0.8 + 0.45 * noise(i * 0.21 + pts.length)); c.beginPath(); c.moveTo(x, y); c.lineTo(x + (u - x) * q, y + (v - y) * q); c.stroke(); }
}
/** Vẽ tranh id vào khung B. tin = giây từ đầu cảnh, dai = độ dài cảnh. */
export function veTranh(c, id, B, tin, dai, ff, xong = false) {
  const ops = diem(TRANH[id] ? id : 'binh-minh'), tv = Math.min(2.4, Math.max(1.2, dai * 0.34)), pv = xong ? 1 : cl(tin / tv), tay = 0.18 + 0.82 * (1 - Math.pow(1 - pv, 1.6)), pm = xong ? 1 : ease((tin - tv * 0.45) / 1.5);
  const k = Math.min(B.w / 1000, B.h / 840) * (1 + 0.035 * cl(tin / Math.max(4, dai)));
  c.save(); c.translate(B.x + B.w / 2, B.y + B.h / 2); c.scale(k, k); c.translate(-500, -440); c.lineJoin = 'round';
  ops.forEach((o, i) => {
    const p = o.to > o.from ? cl((tay - o.from) / (o.to - o.from)) : tay >= o.from ? 1 : 0;
    if (p <= 0 && !(tay >= 1)) return;
    if (o.lines) {
      if (o.fill) o.lines.forEach((pts, j) => { if (o.w) { c.save(); c.globalAlpha *= p; c.fillStyle = PAPER; c.beginPath(); pts.forEach(([x, y], q) => q ? c.lineTo(x, y) : c.moveTo(x, y)); c.fill(); c.restore(); } if (pm > 0) { c.save(); c.beginPath(); c.rect(-60, -60, 1120 * pm, 1020); c.clip(); mau(c, pts, o.fill, i * 17 + j); c.restore(); } });
      if (o.w) { const m = o.lines.length; o.lines.forEach((pts, j) => net(c, pts, o.w, o.col || INK, cl(p * m - j))); }
    } else if (o.text) { c.save(); c.globalAlpha *= ease(p * 1.2); c.font = `${o.weight} ${o.size}px ${ff}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = o.col; c.fillText(o.text, o.x, o.y); c.restore(); }
    else if (o.steam && pm > 0.3 && o.steam[2]) { const [x, y, h] = o.steam; c.save(); c.lineCap = 'round'; for (let j = -1; j <= 1; j++) { const a = (tin * 0.35 + j * 0.33 + 1) % 1; c.globalAlpha = 0.42 * Math.sin(a * Math.PI) * pm; c.strokeStyle = '#7d8aa3'; c.lineWidth = 7; c.beginPath(); for (let q = 0; q <= 10; q++) { const yy = y - 12 - a * h * 0.5 - q * h * 0.055, xx = x + j * 26 + Math.sin(q * 0.7 + tin * 1.4 + j) * 9; q ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
    else if (o.ring && pm > 0.6) { const [x, y, r] = o.ring, a = (tin * 0.6) % 1; c.save(); c.globalAlpha = (1 - a) * 0.8; c.strokeStyle = '#c2501c'; c.lineWidth = 9; c.beginPath(); c.ellipse(x, y, r * (0.9 + a * 0.5), r * 0.55 * (0.9 + a * 0.5), 0, 0, 7); c.stroke(); c.restore(); }
    else if (o.knob) { const [x0, x1, y] = o.knob, a = ease((tin - tv - 0.4) / 2.2), x = x0 + 30 + (x1 - x0 - 50) * (xong ? 1 : a); c.save(); c.globalAlpha *= pm; c.fillStyle = '#c2501c'; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.arc(x, y, 27, 0, 7); c.fill(); c.stroke(); c.restore(); }
  });
  c.restore();
}
/** Nền giấy dó: sợi giấy, đốm điệp lấp lánh nhẹ. */
export function nenGiay(g, W, H, s) {
  g.fillStyle = PAPER; g.fillRect(0, 0, W, H); g.lineCap = 'round';
  for (let i = 0; i < 520; i++) { const x = rnd(i) * W, y = rnd(i + 900) * H, a = rnd(i + 1800) * 6.3, l = (16 + rnd(i + 2700) * 46) * s; g.strokeStyle = i % 3 ? 'rgba(120,116,80,0.10)' : 'rgba(255,255,255,0.55)'; g.lineWidth = (1 + rnd(i + 3600) * 1.6) * s; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 8 * s, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  const v = g.createRadialGradient(W / 2, H * 0.42, H * 0.2, W / 2, H * 0.42, H * 0.75); v.addColorStop(0, 'rgba(255,255,255,0.35)'); v.addColorStop(1, 'rgba(150,146,100,0.20)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
}
