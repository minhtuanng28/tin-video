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
  else if (toc === 'nu') { o.unshift(f('M-104 -10C-130 -150 130 -150 104 -10C112 70 120 130 96 170H-96C-120 130 -112 70 -104 -10Z', '#4a4458')); o.push(f('M-94 10C-110 -128 110 -128 94 10C80 -40 50 -70 10 -74C-10 -50 -60 -30 -94 10Z', '#4a4458')); }
  else o.push(f('M-96 10C-116 -130 116 -130 96 10C70 -40 40 -44 20 -40C-20 -30 -60 -40 -96 10Z', '#4a4458'));
  const ey = toc === 'bac' ? 8 : 6;
  o.push(n(`M-52 ${ey}q14 -15 28 0`, 6), n(`M24 ${ey}q14 -15 28 0`, 6), n('M-28 54q28 28 56 0', 6), n('M-4 20q-10 18 6 20', 4));
  if (toc === 'bui' || toc === 'bac') o.push(n('M-76 30q8 10 4 22', 3), n('M76 30q-8 10 -4 22', 3));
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
  'lop-hoc': [f(R(170, 90, 660, 360, 10), '#4f7463', 10), chu('a  ă  â', 500, 210, 118, '#f6f4e6'), chu('cha  mẹ', 500, 350, 92, '#f6f4e6'), n('M640 468H740', 10, '#ffffff'), ...at([f('M0 0H300V44H0Z', C.go), n('M24 44V210M276 44V210', 9), f('M70 -14L150 -40L230 -14L150 14Z', C.kem, 5)], 110, 590), ...at([f('M0 0H300V44H0Z', C.go), n('M24 44V210M276 44V210', 9), f('M70 -14L150 -40L230 -14L150 14Z', C.kem, 5)], 590, 590)],
  'sach-mo': [...ban(), f('M110 720L500 748L890 720V690H110Z', C.cam), f('M500 330C420 268 250 262 120 304V704C250 664 420 672 500 728Z', C.kem), f('M500 330C580 268 750 262 880 304V704C750 664 580 672 500 728Z', C.kem), n('M176 380C260 356 360 360 440 392M176 436C260 412 360 416 440 448M176 492C260 468 360 472 440 504M176 548C240 530 300 528 350 536', 6, '#8c93a8'), f('M640 420C600 420 590 480 640 500C700 520 760 480 740 440C730 410 690 400 640 420Z', C.vang, 5), n('M640 500C620 540 610 580 616 610M740 470C770 520 780 560 776 600', 6), n('M590 612C680 584 760 592 826 612', 6, '#5f7f55'), khoi(500, 300, 0)],
  'ba-chau': [...nguoi(350, 270, 1.05, { ao: C.tim }), ...nguoi(690, 400, 0.82, { toc: 'be', ao: C.vang }), ...ban(), ...at([f('M-250 0L0 26L250 0V-24H-250Z', C.cam), f('M0 -110C-60 -150 -170 -150 -240 -126V0C-170 -24 -60 -22 0 16Z', C.kem), f('M0 -110C60 -150 170 -150 240 -126V0C170 -24 60 -22 0 16Z', C.kem), n('M-200 -92C-140 -106 -80 -100 -36 -84M-200 -56C-140 -70 -80 -64 -36 -48M200 -92C140 -106 80 -100 36 -84M200 -56C140 -70 80 -64 36 -48', 5, '#8c93a8')], 520, 740)],
};
// ---- mảnh ghép cho bộ tranh thứ hai
const mir = d => d.replace(/([MLC])([^MLCZHV]+)/g, (_, c, p) => c + p.trim().split(/[\s,]+/).map((v, i) => i % 2 ? v : -v).join(' '));
const sen = (x, y, k = 1, col = C.hong) => at([...['M0 0C-90 -14 -190 -50 -226 -128C-140 -134 -50 -96 0 0Z', 'M0 0C-86 -44 -132 -116 -124 -190C-64 -160 -18 -96 0 0Z'].flatMap(d => [f(d, col), f(mir(d), col)]), f('M0 0C-52 -56 -46 -160 0 -216C46 -160 52 -56 0 0Z', col)], x, y, k);
const laSen = (x, y, k = 1) => at([f('M-150 0C-140 -44 140 -44 150 0C140 40 40 44 0 6C-40 44 -140 40 -150 0Z', C.la, 6), n('M0 4L-70 -20M0 4L70 -20M0 4V-28', 4, '#5f7f55')], x, y, k);
const lua = (x, y, k = 1) => at([f('M0 0C-90 -30 -84 -130 -30 -190C-26 -150 0 -150 6 -230C70 -170 100 -60 0 0Z', C.cam), f('M0 -6C-40 -26 -34 -80 0 -124C34 -80 40 -26 0 -6Z', C.vang, 5)], x, y, k);
const nha = (x, y, k = 1, mai = C.cam) => at([f('M-150 0V-150H150V0Z', C.kem), f('M-190 -140L-110 -250H110L190 -140C80 -124 -80 -124 -190 -140Z', mai), f(R(-34, -100, 68, 100, 4), C.go), f(R(-120, -100, 50, 46, 4), C.troi, 5), f(R(70, -100, 50, 46, 4), C.troi, 5)], x, y, k);
const cayTo = (x, y, k = 1, col = C.la) => at([f('M-16 0C-10 -60 -14 -120 -10 -170H12C16 -120 12 -60 22 0Z', C.go), f('M0 -150C-110 -140 -140 -230 -80 -280C-80 -350 40 -370 74 -310C150 -300 150 -190 80 -170C60 -146 30 -146 0 -150Z', col)], x, y, k);
const chau = (x, y, k = 1) => at([f('M-90 0H90L66 130H-66Z', C.cam), f(R(-104, -28, 208, 38, 8), C.cam)], x, y, k);
const mam = (x, y, h, k = 1) => at([n(`M0 0C8 ${-h * 0.4} -8 ${-h * 0.7} 0 ${-h}`, 9, '#5f7f55'), f(`M0 ${-h * 0.45}C40 ${-h * 0.45 - 60} 100 ${-h * 0.45 - 56} 120 ${-h * 0.45 - 36}C90 ${-h * 0.45 + 6} 40 ${-h * 0.45 + 10} 0 ${-h * 0.45}Z`, C.la, 6), f(`M0 ${-h * 0.62}C-40 ${-h * 0.62 - 60} -100 ${-h * 0.62 - 56} -120 ${-h * 0.62 - 36}C-90 ${-h * 0.62 + 6} -40 ${-h * 0.62 + 10} 0 ${-h * 0.62}Z`, C.la, 6), f(`M0 ${-h}C-30 ${-h - 50} -14 ${-h - 90} 0 ${-h - 104}C22 ${-h - 80} 30 ${-h - 40} 0 ${-h}Z`, C.la, 6)], x, y, k);
const nut = (x, y, col) => f(E(x, y, 40), col, 6);
const hoaDao = (x, y, k = 1) => at([0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * Math.PI * 0.4; return f(E(Math.cos(a) * 26, Math.sin(a) * 26, 21), '#f0a9a6', 5); }).concat(f(E(0, 0, 11), C.vang, 4)), x, y, k);
const nuoc = y => [n(`M60 ${y}q40 -18 80 0t80 0M330 ${y + 26}q40 -18 80 0t80 0t80 0M700 ${y}q40 -18 80 0t80 0M160 ${y + 60}q40 -18 80 0t80 0M600 ${y + 64}q40 -18 80 0t80 0`, 5, '#6f8fb8')];
const lich = (a, b) => [f(R(250, 130, 500, 600, 16), C.kem), f(R(250, 130, 500, 140, 16), '#d9553a'), n('M350 100V170M650 100V170', 14), chu(b, 500, 206, 74, '#fff7e6'), chu(a, 500, 480, a.length > 2 ? 150 : 280, '#c2501c'), n('M330 660H670', 5, '#8c93a8'), n('M750 700L690 730H750Z', 5)];
const tien = (x, y, k = 1) => at([f(R(-190, -70, 380, 170, 10), '#9cc3a5'), f(R(-210, -100, 380, 170, 10), '#bcd9b6'), f(E(-20, -15, 50), '#e4f0dc', 5), n('M-170 -70h40M90 40h50', 5)], x, y, k);

Object.assign(TRANH, {
  'dt-goi': may(f(E(500, 260, 74), C.bac), n('M462 282C470 230 530 230 538 282M478 244a22 22 0 1 1 44 0', 6), chu('Số lạ', 500, 396, 68, '#c2501c'), nut(430, 620, '#d9553a'), nut(570, 620, '#7fb069'), { ring: [570, 620, 60] }, n('M250 220C210 290 210 380 250 450M190 170C130 270 130 400 190 500M750 220C790 290 790 380 750 450M810 170C870 270 870 400 810 500', 9, '#d08a1c')),
  'dt-cup-may': may(chu('Cúp máy', 500, 230, 56), chu('trước đã', 500, 300, 50), f(E(500, 500, 92), '#d9553a', 8), n('M448 516C470 480 530 480 552 516', 22, '#fff7e6')),
  'dt-goi-con': may(f('M500 330C470 270 400 280 404 340C408 384 470 410 500 446C530 410 592 384 596 340C600 280 530 270 500 330Z', C.hong), chu('Con gọi', 500, 200, 60), nut(500, 600, '#7fb069'), { ring: [500, 600, 70] }),
  'dt-otp': may(f(R(380, 200, 240, 210, 24), C.vang, 6), chu('Mã OTP', 500, 262, 52), chu('• • • •', 500, 344, 76, '#c2501c'), n('M396 480H604M396 530H560', 8, '#8c93a8')),
  'dt-so': may(chu('113', 500, 210, 104, '#c2501c'), chu('Công an', 500, 280, 34), chu('114', 500, 390, 104, '#c2501c'), chu('Cứu hoả', 500, 460, 34), chu('115', 500, 570, 104, '#c2501c'), chu('Cấp cứu', 500, 640, 34)),
  'dt-nhan-tin': may(f(R(384, 170, 220, 150, 24), C.troi, 5), chu('Lâu quá', 494, 222, 44), chu('không gặp!', 494, 276, 38), f(R(396, 380, 220, 150, 24), '#cfe3bd', 5), chu('Bạn khoẻ', 506, 432, 42), chu('không?', 506, 486, 42)),
  'dt-day': may(chu('Bộ nhớ', 500, 210, 58), f(R(384, 290, 232, 70, 18), '#fdfcf5', 6), f(R(392, 298, 206, 54, 12), '#d9553a', 4), chu('Đầy rồi!', 500, 450, 58, '#c2501c'), n('M396 550H604M396 600H560', 8, '#8c93a8')),
  'dt-xoa-anh': may(...[[384, 180], [508, 180], [384, 330], [508, 330], [384, 480], [508, 480]].flatMap(([x, y], i) => [f(R(x, y, 108, 126, 10), [C.troi, C.la, C.hong, C.vang, C.troi, C.la][i], 5), n(`M${x + 14} ${y + 104}l30 -40l24 24l26 -36`, 4)]), n('M400 200l76 86M476 200l-76 86M524 350l76 86M600 350l-76 86', 11, '#c2501c')),
  'la-chan': [f('M500 110C600 180 700 200 790 196C800 460 700 660 500 760C300 660 200 460 210 196C300 200 400 180 500 110Z', '#8db274', 10), n('M360 430L466 540L660 320', 34, '#fff7e6')],
  'tien': [...ban(), ...tien(520, 520, 1.5), n('M320 200L680 340M680 200L320 340', 26, '#c2501c')],
  'chia-khoa': [f(E(300, 400, 150), C.vang, 10), f(E(300, 400, 70), PAPER, 8), f('M440 366H840V434H800V500H750V434H700V480H650V434H440Z', C.vang, 10)],
  'cua-nha': [f(R(300, 90, 400, 680, 10), C.go, 10), f(R(350, 150, 300, 220, 8), '#dcb489', 6), f(R(350, 420, 300, 290, 8), '#dcb489', 6), f(E(640, 440, 24), C.vang, 6), n('M200 776H800', 10), ...canh(200, 776, 1.1), ...canh(830, 776, 0.9)],
  'cua-so': [f(R(220, 90, 560, 520, 8), C.troi, 9), f(E(620, 250, 70), C.vang), f('M220 480C330 410 420 480 520 450C620 420 700 440 780 400V610H220Z', C.la), n('M500 90V610M220 350H780', 9), f('M220 80C250 260 230 450 170 620H120V80Z', C.hong), f('M780 80C750 260 770 450 830 620H880V80Z', C.hong), n('M100 80H900', 12), f(R(170, 610, 660, 40, 6), C.go), ...at([chau(0, 0, 0.7), mam(0, -14, 110, 0.7)].flat(), 330, 540)],
  'dong-ho': [...ban(), n('M380 700L340 760M620 700L660 760', 16), f(E(360, 210, 70), C.vang), f(E(640, 210, 70), C.vang), f(E(500, 460, 260), C.xanh, 10), f(E(500, 460, 206), '#fdfcf5', 6), chu('12', 500, 304, 56), chu('6', 500, 620, 56), chu('3', 656, 462, 56), chu('9', 346, 462, 56), n('M500 460V330', 14, '#c2501c'), n('M500 460L400 540', 14), f(E(500, 460, 16), INK)],
  'coc-nuoc': [...ban(), f('M360 300H640L606 760H394Z', '#dcecf2', 9), f('M372 440C440 420 560 460 630 440L606 750H394Z', C.troi, 6), n('M420 350L436 640', 8, '#ffffff'), ...canh(800, 760, 1.2)],
  'mam-com': [f(E(500, 540, 430, 190), C.go, 9), f(E(500, 530, 370, 150), '#dcb489', 5), ...at([f(E(0, 0, 130, 50), C.kem), f(E(0, -8, 90, 30), C.la, 5)], 500, 520), ...chen(270, 440, 0.7), ...chen(730, 440, 0.7), ...chen(270, 590, 0.7), ...chen(730, 590, 0.7), khoi(500, 470, 170), n('M420 680L600 700M430 660L610 680', 8)],
  'hanh-la': [...ban(), ...[430, 480, 530, 575].flatMap((x, i) => [n(`M${x} 560C${x - 10} 440 ${x + 14 * (i - 1.5)} 340 ${x + 34 * (i - 1.5)} ${190 + i % 2 * 50}`, 15, '#5f9a55'), f(`M${x - 14} 640C${x - 20} 590 ${x - 8} 560 ${x} 540C${x + 8} 560 ${x + 20} 590 ${x + 14} 640Z`, '#ffffff', 5)]), f('M370 480H640L624 760H386Z', 'rgba(190,222,234,0.55)', 9), n('M384 600C440 584 560 616 630 600M430 650l-8 40M480 650v46M530 650l6 42M575 650l10 36', 5, '#6f8fb8')],
  'dao-thot': [...ban(), f(R(180, 560, 640, 150, 30), '#dcb489', 9), ...[300, 350, 400, 450].map(x => f(E(x, 616, 22, 15), C.la, 5)), f('M520 610L800 380L840 420L620 640Z', C.bac, 7), f('M800 380L900 290L940 332L840 420Z', C.go, 7), n('M250 540C300 470 340 500 400 440', 12, '#5f9a55')],
  'vo-gao': [...ban(), f('M170 460C180 640 300 740 500 740C700 740 820 640 830 460Z', C.bac, 10), f(E(500, 460, 330, 80), '#eef1ee', 7), f('M250 470C330 420 420 430 500 440C590 424 690 430 750 470C660 510 340 510 250 470Z', '#ffffff', 5), n('M560 90C560 200 540 300 540 420M590 90C590 200 580 300 574 420', 8, '#6f8fb8'), n('M340 466h14M400 456h14M470 472h14M620 460h14M660 474h14', 6)],
  'tuoi-cay': [...ban(), ...chau(300, 610, 1.15), ...mam(300, 594, 260, 1.15), f(R(610, 380, 250, 260, 30), C.xanh, 9), f('M620 470L470 350L436 380L620 580Z', C.xanh, 8), n('M850 420C960 420 960 600 850 600', 14), n('M440 400l-30 60M410 380l-40 70M470 430l-20 60', 7, '#6f8fb8')],
  'hai-cay': [f(E(500, 190, 90), C.vang), ...ban(), ...chau(270, 620, 1), ...mam(270, 606, 330, 1), ...chau(720, 620, 1), ...mam(720, 606, 130, 1)],
  'xe-dap': [n('M60 776H940', 8), f(E(270, 610, 160), PAPER, 11), n(E(270, 610, 20), 7), f(E(740, 610, 160), PAPER, 11), n(E(740, 610, 20), 7), n('M270 610L400 360H650L740 610M400 360L500 610H270M500 610L650 360', 13, '#c2501c'), n('M380 330H440M410 360V330', 14), n('M650 360L630 270C690 250 730 270 740 300', 12), f('M700 330H870L846 450H724Z', '#dcb489', 7), n(E(500, 610, 34), 8), n('M270 460v300M120 610h300M740 460v300M590 610h300', 3, '#8c93a8')],
  'duong-lang': [f(E(740, 190, 80), C.vang), f('M0 500C200 420 400 470 560 440C740 410 860 440 1000 420V800H0Z', C.la, 6), f('M420 800C470 660 560 620 520 540C500 500 560 470 600 450C620 470 580 500 610 540C680 620 640 700 700 800Z', '#e9d3a4', 6), ...nha(680, 480, 0.8), ...cayTo(180, 620, 1.1), ...cayTo(880, 640, 0.9)],
  'bo-con': [...canh(120, 740, 1), ...nguoi(380, 290, 1.05, { toc: 'nam', ao: C.xanh }), ...nguoi(700, 420, 0.8, { toc: 'be', ao: C.vang }), ...ban()],
  'vo-chong': [...nguoi(330, 310, 1.02, { toc: 'nam', ao: C.xanh }), ...nguoi(680, 320, 1, { toc: 'nu', ao: C.hong }), ...ban(), ...chen(500, 690, 0.6), khoi(500, 670, 90)],
  'ong-ba': [...nguoi(330, 300, 1.04, { toc: 'bac', ao: C.xanh }), ...nguoi(680, 314, 1, { ao: C.tim }), ...ban(), ...at([f('M0 40C-24 -8 -84 0 -80 48C-76 84 -24 106 0 134C24 106 76 84 80 48C84 0 24 -8 0 40Z', C.hong, 6)], 505, 90)],
  'hai-nha': [f('M0 640C250 590 700 600 1000 630V800H0Z', C.la, 6), ...nha(240, 660, 1.05), ...nha(760, 660, 1.05, C.xanh), ...[440, 480, 520, 560].map(x => f(`M${x - 13} 720V600L${x} 580L${x + 13} 600V720Z`, C.go, 5)), n('M420 640H580', 7), f(E(500, 170, 70), C.vang)],
  'bat-canh': [...ban(), f('M170 460C180 640 320 750 500 750C680 750 820 640 830 460Z', C.kem, 10), f(E(500, 460, 330, 84), C.cam, 8), f(E(400, 456, 60, 20), C.la, 5), f(E(560, 474, 70, 22), C.la, 5), f(E(620, 440, 40, 14), C.vang, 4), n('M210 560C330 620 670 620 790 560', 7, '#6f8fb8'), khoi(420, 400, 230), khoi(600, 400, 230)],
  'banh-chung': [...ban(), ...at([f(R(-170, -170, 340, 340, 18), '#7da562', 9), n('M-170 -60H170M-170 60H170M-60 -170V170M60 -170V170', 9, '#e9d9a4'), n('M-150 -120C-60 -110 60 -140 150 -120M-150 20C-40 30 60 0 150 16', 4, '#5f7f55')], 320, 560), ...at([f('M-150 -90H110L170 -150H-90Z', '#a8c98a', 8), f('M-150 -90H110V130H-150Z', '#8db274', 9), f('M110 -90L170 -150V70L110 130Z', '#7da562', 8), f(R(-128, -66, 216, 172, 6), '#f3ecd0', 5), f(E(-20, 20, 78, 42), C.vang, 5)], 690, 600)],
  'noi-banh': [f(E(290, 200, 60), '#fff3cf'), ...lua(400, 790, 0.9), ...lua(500, 800, 1.1), ...lua(610, 790, 0.9), f('M270 310H730V600C730 640 700 660 660 660H340C300 660 270 640 270 600Z', C.bac, 10), f(E(500, 310, 230, 44), '#eef1ee', 8), f('M300 300C330 230 670 230 700 300C600 326 400 326 300 300Z', C.bac, 8), f(E(500, 238, 28, 18), INK, 5), n('M270 420C200 420 200 500 270 500M730 420C800 420 800 500 730 500', 12), khoi(380, 220, 200), khoi(630, 220, 200), f('M170 790L330 740L350 780L190 830Z', C.go, 7), f('M830 790L670 740L650 780L810 830Z', C.go, 7)],
  'canh-dao': [...ban(), f('M420 560C380 640 400 760 440 760H560C600 760 620 640 580 560C560 530 560 500 570 470H430C440 500 440 530 420 560Z', C.xanh, 9), n('M500 480C490 380 560 320 540 220C530 160 580 120 620 90M520 360C440 330 380 280 330 200M545 270C640 250 700 230 760 160M380 262C340 270 300 270 260 250', 13, '#8b6a4a'), ...[[620, 90, 1], [560, 180, 0.9], [330, 196, 1], [255, 250, 0.8], [440, 320, 0.9], [760, 156, 1], [670, 240, 0.9], [510, 420, 0.8]].flatMap(a => hoaDao(...a))],
  'lich-cu': lich('31', 'THÁNG 12'), 'lich-moi': lich('1', 'THÁNG 1'),
  'la-thu': [...ban(), f(R(190, 240, 620, 430, 14), C.kem, 10), n('M196 250L500 480L804 250M196 660L410 450M804 660L590 450', 8), ...at([f('M0 40C-24 -8 -84 0 -80 48C-76 84 -24 106 0 134C24 106 76 84 80 48C84 0 24 -8 0 40Z', '#d9553a', 6)], 500, 420)],
  'to-giay': [f(R(230, 90, 540, 660, 6), '#fdf6d8', 9), f('M420 60L580 76L574 126L414 110Z', 'rgba(237,192,92,0.9)', 5), chu('Gọi khi cần', 500, 200, 72, '#c2501c'), ...[['Con cả', 320], ['Con út', 430], ['Hàng xóm', 540]].flatMap(([t, y]) => [chu(t, 400, y, 56), n(`M540 ${y + 14}H710`, 9, '#8c93a8')]), chu('Cấp cứu 115', 500, 662, 62)],
  'ganh-da': [n('M120 300C300 180 700 180 880 300', 20, '#8b6a4a'), n('M160 290L90 520M160 290L250 520M840 290L750 520M840 290L910 520', 6), f('M60 520H280L250 680H90Z', '#dcb489', 9), f('M720 520H940L910 680H750Z', '#dcb489', 9), ...at([f('M-90 60C-110 -10 -50 -70 10 -64C80 -60 110 0 90 60Z', C.bac, 7)], 170, 476), chu('giận', 172, 474, 48), ...at([f('M-90 60C-110 -10 -50 -70 10 -64C80 -60 110 0 90 60Z', C.bac, 7)], 830, 476), chu('lo', 834, 474, 54), ...nguoi(500, 380, 0.8, { toc: 'bac', ao: C.la })],
  'thung-rac': [n('M60 776H940', 8), f('M330 330H670L636 770H364Z', C.xanh, 10), f(R(300, 270, 400, 62, 12), C.xanh, 9), n('M420 400L436 700M500 400V700M580 400L564 700', 8), f(R(430, 220, 140, 52, 14), C.xanh, 8), ...at([f(R(-60, -70, 120, 140, 8), C.kem, 6), n('M-34 -30H34M-34 4H34', 5)], 210, 420), ...at([f(R(-60, -70, 120, 140, 8), C.hong, 6), n('M-34 20l26 -34l20 20l24 -30', 5)], 800, 380)],
  // ---- lời Phật dạy: không vẽ tượng hay hình Phật
  'hoa-sen': [...laSen(270, 700, 1.1), ...laSen(740, 720, 1.2), n('M500 560C510 640 490 700 500 790', 12, '#5f7f55'), ...sen(500, 580, 1.75), ...nuoc(760)],
  'sen-trang': [f(E(500, 230, 150), '#f6ecc6', 7), ...laSen(230, 690, 1), ...laSen(790, 700, 0.9), ...sen(500, 690, 1.1), ...sen(250, 660, 0.55), ...sen(780, 670, 0.5), ...nuoc(740)],
  'la-bo-de': [...at([f('M0 -150C70 -230 200 -170 190 -40C180 70 60 120 0 260C-60 120 -180 70 -190 -40C-200 -170 -70 -230 0 -150Z', C.la, 9), n('M0 -260C10 -220 -6 -190 0 -150V230M0 -60L-120 -110M0 -60L120 -110M0 20L-130 -10M0 20L130 -10M0 90L-80 80M0 90L80 80', 6, '#5f7f55')], 500, 440, 1.35)],
  'ngon-den': [...ban(), f('M330 610C340 700 420 744 500 744C580 744 660 700 670 610Z', C.go, 9), f(E(500, 610, 172, 40), C.vang, 7), ...lua(500, 600, 1.35), n('M250 330l-60 -30M750 330l60 -30M220 470h-70M780 470h70M320 200l-40 -50M680 200l40 -50', 8, '#d08a1c')],
  'ngon-lua': [...lua(500, 740, 2.5), n('M160 770H840', 10), n('M300 780L420 730M700 780L580 730', 18, '#8b6a4a')],
  'chum-nuoc': [n('M60 790H940', 8), f('M340 330C230 440 240 680 390 780H610C760 680 770 440 660 330Z', C.go, 10), f(E(500, 330, 172, 44), C.troi, 8), n('M296 520C400 560 600 560 704 520', 8, '#8b6a4a'), ...[[500, 70, 1], [500, 170, 1.2], [500, 266, 0.8]].map(([x, y, k]) => f(`M${x} ${y - 34 * k}C${x + 26 * k} ${y} ${x + 22 * k} ${y + 26 * k} ${x} ${y + 26 * k}C${x - 22 * k} ${y + 26 * k} ${x - 26 * k} ${y} ${x} ${y - 34 * k}Z`, C.troi, 6)), n('M430 332q20 -12 40 0M530 336q20 -12 40 0', 5, '#6f8fb8')],
  'guong': [...ban(), f(E(500, 380, 240, 290), C.go, 10), f(E(500, 380, 196, 244), '#dcecf2', 7), n('M400 300L480 200M400 400L560 200', 9, '#ffffff'), f('M430 660H570L600 760H400Z', C.go, 9)],
  'nui-trang': [f(E(690, 210, 110), '#f6ecc6', 7), f('M0 620L210 330L360 510L590 260L1000 640V800H0Z', C.xanh, 8), f('M0 700C250 620 420 700 620 660C800 630 900 660 1000 640V800H0Z', C.la, 7), n('M480 800C500 740 560 720 540 680C520 640 580 600 590 540', 9, '#e9d3a4'), n('M150 250q40 -26 80 0t80 0M400 150q30 -20 60 0t60 0', 6, '#8c93a8')],
  'con-thuyen': [f(E(260, 220, 90), '#f6ecc6', 7), f('M0 560C200 500 330 540 480 510C660 480 820 530 1000 500V800H0Z', C.troi, 6), f('M230 580C330 600 690 600 800 570C760 680 660 700 520 700C380 700 270 670 230 580Z', C.go, 10), n('M520 580V230', 12, '#8b6a4a'), f('M530 240C650 300 690 420 680 540L530 556Z', C.kem, 8), n('M60 640q40 -18 80 0M860 620q40 -18 80 0M180 740q40 -18 80 0t80 0M640 760q40 -18 80 0t80 0', 6, '#6f8fb8')],
  'mai-chua': [f(E(500, 200, 120), '#f6ecc6', 6), ...cayTo(130, 740, 1.2), ...cayTo(880, 740, 1.1), f('M300 740V500H700V740Z', C.kem, 9), f(R(440, 560, 120, 180, 6), C.go, 7), f(R(340, 560, 70, 90, 4), '#dcb489', 6), f(R(590, 560, 70, 90, 4), '#dcb489', 6), f('M210 510C270 490 300 440 310 400H690C700 440 730 490 790 510C640 526 360 526 210 510Z', C.cam, 9), f('M380 400V330H620V400Z', C.kem, 7), f('M310 336C360 320 384 280 394 246H606C616 280 640 320 690 336C580 350 420 350 310 336Z', C.cam, 9), f('M270 740H730L770 790H230Z', C.bac, 8)],
  'chuong': [n('M500 60V150', 12), f('M500 140C620 150 640 300 660 460C670 540 700 580 740 620H260C300 580 330 540 340 460C360 300 380 150 500 140Z', C.vang, 11), n('M352 440H648M330 500H670M398 260H602', 7, '#a97a1f'), f(E(500, 650, 44, 34), C.go, 8), n('M200 300C150 380 150 470 200 550M130 250C60 360 60 500 130 610M800 300C850 380 850 470 800 550M870 250C940 360 940 500 870 610', 8, '#d08a1c')],
});
export const TEN_TRANH = Object.keys(TRANH);

// ---- bốn mẫu dùng chung bộ tranh, khác giấy, mực và màu
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const tron = (a, b, k) => /^#[\da-f]{6}$/i.test(a) ? '#' + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * k).toString(16).padStart(2, '0')).join('') : a;
const sang = h => { const [r, g, b] = hx(h); return (r * 0.3 + g * 0.59 + b * 0.11) / 255; };
const DONG = { [C.cam]: '#dc5b30', [C.vang]: '#efb236', [C.la]: '#58996a', [C.troi]: '#9fcdc4', [C.hong]: '#ea8f84', [C.go]: '#b5773c', [C.xanh]: '#3f7d86', [C.tim]: '#9a5a78' };
const nho = {}, lay = (k, c, fn) => { const q = k + c; return nho[q] ?? (nho[q] = fn(c)); };
export const VE = {
  ve: { ink: INK, paper: PAPER, mau: c => c, muc: c => c },
  gom: { ink: '#21479b', paper: '#fbfcfa', mau: c => /^#/.test(c) ? tron('#2f5bb5', '#ffffff', Math.min(0.97, Math.pow(sang(c), 1.5) * 1.12)) : 'rgba(150,180,230,0.35)', muc: c => sang(c) > 0.85 ? '#ffffff' : '#21479b' },
  dong: { ink: '#2c211c', paper: '#f8edd0', mau: c => DONG[c] || c, muc: c => c === INK ? '#2c211c' : c },
  sen: { ink: '#ead19a', paper: '#142a45', toi: true, mau: c => /^#/.test(c) ? tron(c, '#142a45', [C.vang, C.cam, '#f6ecc6'].includes(c) ? 0.1 : c === C.hong ? 0.22 : 0.46) : 'rgba(120,160,200,0.25)', muc: c => c === INK ? '#ead19a' : tron(c, '#f4dfae', 0.62) },
};
export const isVe = k => k in VE;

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
function mau(c, pts, col, seed, toi) { // màu nước: loang nhẹ, viền đậm, lệch nét một chút
  const p = new Path2D(); pts.forEach(([x, y], i) => i ? p.lineTo(x + 5, y + 6) : p.moveTo(x + 5, y + 6)); p.closePath();
  const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  c.save(); c.globalAlpha *= 0.86; c.fillStyle = col; c.fill(p); c.clip(p);
  for (let i = 0; i < 7; i++) { const r = Math.max(w, h) * (0.14 + rnd(seed + i) * 0.2), x = x0 + rnd(seed + i * 3 + 1) * w, y = y0 + rnd(seed + i * 5 + 2) * h, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, i % 2 ? `rgba(255,255,255,${toi ? 0.10 : 0.30})` : 'rgba(90,60,30,0.13)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x0, y0, w + 12, h + 12); }
  c.strokeStyle = 'rgba(80,50,30,0.16)'; c.lineWidth = 16; c.stroke(p); c.restore();
}
function net(c, pts, w, col, p) { // nét mực dày mỏng theo tay
  const m = (pts.length - 1) * p; c.strokeStyle = col; c.lineCap = 'round';
  for (let i = 0; i < m; i++) { const [x, y] = pts[i], [u, v] = pts[i + 1], q = Math.min(1, m - i), t = Math.min(1, 0.55 + Math.min(i, pts.length - 1 - i) * 0.12); c.lineWidth = w * t * (0.8 + 0.45 * noise(i * 0.21 + pts.length)); c.beginPath(); c.moveTo(x, y); c.lineTo(x + (u - x) * q, y + (v - y) * q); c.stroke(); }
}
/** Vẽ tranh id vào khung B. tin = giây từ đầu cảnh, dai = độ dài cảnh. */
export function veTranh(c, id, B, tin, dai, ff, xong = false, kieu = 've') {
  const V = VE[kieu] || VE.ve, tk = VE[kieu] ? kieu : 've', sac = x => lay(tk + 'm', x, V.mau), muc = x => lay(tk + 'i', x, V.muc);
  const ops = diem(TRANH[id] ? id : 'binh-minh'), tv = Math.min(2.4, Math.max(1.2, dai * 0.34)), pv = xong ? 1 : cl(tin / tv), tay = 0.18 + 0.82 * (1 - Math.pow(1 - pv, 1.6)), pm = xong ? 1 : ease((tin - tv * 0.45) / 1.5);
  const k = Math.min(B.w / 1000, B.h / 840) * (1 + 0.035 * cl(tin / Math.max(4, dai)));
  c.save(); c.translate(B.x + B.w / 2, B.y + B.h / 2); c.scale(k, k); c.translate(-500, -440); c.lineJoin = 'round';
  ops.forEach((o, i) => {
    const p = o.to > o.from ? cl((tay - o.from) / (o.to - o.from)) : tay >= o.from ? 1 : 0;
    if (p <= 0 && !(tay >= 1)) return;
    if (o.lines) {
      if (o.fill) o.lines.forEach((pts, j) => { if (o.w) { c.save(); c.globalAlpha *= p; c.fillStyle = V.paper; c.beginPath(); pts.forEach(([x, y], q) => q ? c.lineTo(x, y) : c.moveTo(x, y)); c.fill(); c.restore(); } if (pm > 0) { c.save(); c.beginPath(); c.rect(-60, -60, 1120 * pm, 1020); c.clip(); mau(c, pts, o.fill === PAPER ? V.paper : sac(o.fill), i * 17 + j, V.toi); c.restore(); } });
      if (o.w) { const m = o.lines.length; o.lines.forEach((pts, j) => net(c, pts, o.w, muc(o.col || INK), cl(p * m - j))); }
    } else if (o.text) { c.save(); c.globalAlpha *= ease(p * 1.2); c.font = `${o.weight} ${o.size}px ${ff}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = muc(o.col); c.fillText(o.text, o.x, o.y); c.restore(); }
    else if (o.steam && pm > 0.3 && o.steam[2]) { const [x, y, h] = o.steam; c.save(); c.lineCap = 'round'; for (let j = -1; j <= 1; j++) { const a = (tin * 0.35 + j * 0.33 + 1) % 1; c.globalAlpha = 0.42 * Math.sin(a * Math.PI) * pm; c.strokeStyle = V.toi ? '#dfe6f0' : '#7d8aa3'; c.lineWidth = 7; c.beginPath(); for (let q = 0; q <= 10; q++) { const yy = y - 12 - a * h * 0.5 - q * h * 0.055, xx = x + j * 26 + Math.sin(q * 0.7 + tin * 1.4 + j) * 9; q ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore(); }
    else if (o.ring && pm > 0.6) { const [x, y, r] = o.ring, a = (tin * 0.6) % 1; c.save(); c.globalAlpha = (1 - a) * 0.8; c.strokeStyle = muc('#c2501c'); c.lineWidth = 9; c.beginPath(); c.ellipse(x, y, r * (0.9 + a * 0.5), r * 0.55 * (0.9 + a * 0.5), 0, 0, 7); c.stroke(); c.restore(); }
    else if (o.knob) { const [x0, x1, y] = o.knob, a = ease((tin - tv - 0.4) / 2.2), x = x0 + 30 + (x1 - x0 - 50) * (xong ? 1 : a); c.save(); c.globalAlpha *= pm; c.fillStyle = muc('#c2501c'); c.strokeStyle = V.ink; c.lineWidth = 7; c.beginPath(); c.arc(x, y, 27, 0, 7); c.fill(); c.stroke(); c.restore(); }
  });
  c.restore();
}
/** Nền của từng mẫu. */
export function nenVe(g, W, H, s, kieu) {
  if (kieu === 'gom') return nenGom(g, W, H, s);
  if (kieu === 'dong') return nenDong(g, W, H, s);
  if (kieu === 'sen') return nenSen(g, W, H, s);
  nenGiay(g, W, H, s);
}
/** Men gốm: nền trắng rạn, hai dải sóng nước xanh lam. */
function nenGom(g, W, H, s) {
  g.fillStyle = '#fbfcfa'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(60,90,150,0.07)'; g.lineWidth = 1.6 * s;
  for (let i = 0; i < 90; i++) { let x = rnd(i) * W, y = rnd(i + 90) * H, a = rnd(i + 180) * 6.3; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 7; j++) { a += (rnd(i * 7 + j) - 0.5) * 1.5; x += Math.cos(a) * 46 * s; y += Math.sin(a) * 46 * s; g.lineTo(x, y); } g.stroke(); }
  const dai = y0 => { const r = 54 * s; g.save(); g.beginPath(); g.rect(0, y0, W, 112 * s); g.clip(); g.fillStyle = '#eef3fb'; g.fillRect(0, y0, W, 112 * s); g.strokeStyle = '#21479b'; for (let h = 0; h < 4; h++) for (let x = -r + (h % 2) * r; x < W + r; x += r * 2) for (let k = 1; k <= 3; k++) { g.lineWidth = (k === 3 ? 5 : 3) * s; g.globalAlpha = k === 3 ? 0.9 : 0.55; g.beginPath(); g.arc(x, y0 + (h + 1) * 38 * s + 20 * s, r * k / 3, Math.PI, 0); g.stroke(); } g.restore(); g.fillStyle = '#21479b'; g.fillRect(0, y0 - 7 * s, W, 7 * s); g.fillRect(0, y0 + 112 * s, W, 7 * s); };
  dai(H - 228 * s);
}
/** Tranh dân gian: giấy điệp óng, khung mộc bản đậm. */
function nenDong(g, W, H, s) {
  g.fillStyle = '#f8edd0'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 1500; i++) { g.fillStyle = i % 3 ? 'rgba(255,255,255,0.55)' : 'rgba(190,150,80,0.16)'; const r = (1.4 + rnd(i + 5e3) * 3) * s; g.fillRect(rnd(i) * W, rnd(i + 2e3) * H, r * 1.6, r); }
  g.strokeStyle = 'rgba(200,160,90,0.12)'; g.lineWidth = 5 * s; for (let y = -40 * s; y < H; y += 26 * s) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W * 0.3, y + 12 * s, W * 0.7, y - 10 * s, W, y + 6 * s); g.stroke(); }
  g.strokeStyle = '#8e2f1c'; g.lineWidth = 11 * s; g.strokeRect(20 * s, 20 * s, W - 40 * s, H - 40 * s); g.lineWidth = 4 * s; g.strokeRect(36 * s, 36 * s, W - 72 * s, H - 72 * s);
}
/** Đêm sen: trời khuya, trăng mờ, mặt nước lặng, viền chỉ vàng. */
function nenSen(g, W, H, s) {
  const b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#0c1b30'); b.addColorStop(0.55, '#142a45'); b.addColorStop(1, '#0b1a2b'); g.fillStyle = b; g.fillRect(0, 0, W, H);
  const v = g.createRadialGradient(W / 2, H * 0.42, 0, W / 2, H * 0.42, W * 0.85); v.addColorStop(0, 'rgba(236,205,140,0.17)'); v.addColorStop(1, 'rgba(236,205,140,0)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,240,205,${0.15 + rnd(i) * 0.45})`; const r = (1 + rnd(i + 50) * 2.2) * s; g.beginPath(); g.arc(rnd(i + 100) * W, rnd(i + 200) * H * 0.62, r, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(234,209,154,0.16)'; g.lineWidth = 3 * s; for (let i = 0; i < 26; i++) { const y = H * (0.86 + 0.1 * rnd(i + 7)), x = rnd(i + 31) * W, l = (50 + rnd(i + 61) * 130) * s; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 8 * s, x + l, y); g.stroke(); }
  g.strokeStyle = 'rgba(234,209,154,0.55)'; g.lineWidth = 3 * s; const m = 26 * s, q = 46 * s; g.beginPath(); [[m, m, 1, 1], [W - m, m, -1, 1], [W - m, H - m, -1, -1], [m, H - m, 1, -1]].forEach(([x, y, a, c]) => { g.moveTo(x, y + c * q * 3); g.lineTo(x, y + c * q); g.quadraticCurveTo(x + a * q, y + c * q, x + a * q, y); g.lineTo(x + a * q * 3, y); }); g.stroke();
}
/** Nền giấy dó: sợi giấy, đốm điệp lấp lánh nhẹ. */
function nenGiay(g, W, H, s) {
  g.fillStyle = PAPER; g.fillRect(0, 0, W, H); g.lineCap = 'round';
  for (let i = 0; i < 520; i++) { const x = rnd(i) * W, y = rnd(i + 900) * H, a = rnd(i + 1800) * 6.3, l = (16 + rnd(i + 2700) * 46) * s; g.strokeStyle = i % 3 ? 'rgba(120,116,80,0.10)' : 'rgba(255,255,255,0.55)'; g.lineWidth = (1 + rnd(i + 3600) * 1.6) * s; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 8 * s, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  const v = g.createRadialGradient(W / 2, H * 0.42, H * 0.2, W / 2, H * 0.42, H * 0.75); v.addColorStop(0, 'rgba(255,255,255,0.35)'); v.addColorStop(1, 'rgba(150,146,100,0.20)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
}
