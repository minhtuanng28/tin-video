// Vật minh hoạ vẽ bằng canvas, đen trắng với một màu nhấn. Mỗi vật nằm trong ô [-1, 1] và chỉ vẽ một lần rồi nhớ lại.
const P2 = Math.PI * 2;
const rnd = seed => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const g = v => `rgb(${v | 0},${v | 0},${v | 0})`;
const lin = (c, x0, y0, x1, y1, ...st) => { const q = c.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, v]) => q.addColorStop(o, typeof v === 'number' ? g(v) : v)); return q; };
const rad = (c, x, y, r0, r1, ...st) => { const q = c.createRadialGradient(x, y, r0, x + r0 * 0.4, y + r0 * 0.4, r1); st.forEach(([o, v]) => q.addColorStop(o, typeof v === 'number' ? g(v) : v)); return q; };
const poly = (c, fill, ...p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = fill; c.fill(); };
const rr = (c, x, y, w, h, r, fill) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill(); };
const disc = (c, x, y, r, fill) => { c.beginPath(); c.arc(x, y, r, 0, P2); c.fillStyle = fill; c.fill(); };
const line = (c, col, w, ...p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(); };

function windows(c, x, y, w, h, cols, rows, skew, lit, r, base) {
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const x0 = x + (i + 0.2) * w / cols, x1 = x + (i + 0.8) * w / cols, y0 = y + (j + 0.22) * h / rows, y1 = y + (j + 0.74) * h / rows;
    const k = v => (v - x) * skew; poly(c, r() < 0.12 ? lit : g(base + r() * 70), [x0, y0 + k(x0)], [x1, y0 + k(x1)], [x1, y1 + k(x1)], [x0, y1 + k(x0)]);
  }
}
const DRAW = {
  toanha(c, a) {
    const r = rnd(7), tower = (x, top, w, col, row) => {
      poly(c, lin(c, x, top, x, 0.95, [0, 232], [1, 120]), [x, top], [x + w, top + w * 0.3], [x + w, 0.95], [x, 0.95]);
      poly(c, lin(c, x, top, x, 0.95, [0, 110], [1, 36]), [x, top], [x - w * 0.62, top + w * 0.24], [x - w * 0.62, 0.95], [x, 0.95]);
      windows(c, x + 0.02, top + 0.05, w - 0.04, 0.86 - top, col, row, 0.3, a, r, 34);
      windows(c, x - w * 0.6, top + 0.05 + w * 0.23, w * 0.58, 0.8 - top - w * 0.1, Math.max(2, col - 1), row, -0.39, a, r, 14);
    };
    tower(-0.36, -0.42, 0.42, 4, 13); tower(0.52, -0.2, 0.4, 4, 11); tower(0.1, -0.95, 0.42, 4, 19);
    line(c, g(220), 0.014, [0.1, -0.95], [0.1, -1.0]); disc(c, 0.1, -0.985, 0.02, a);
  },
  nha(c, a) {
    poly(c, lin(c, 0, -0.1, 0, 0.8, [0, 246], [1, 176]), [-0.1, -0.05], [0.82, -0.05], [0.82, 0.8], [-0.1, 0.8]);
    poly(c, lin(c, -0.75, 0, -0.1, 0, [0, 74], [1, 128]), [-0.1, -0.05], [-0.1, 0.8], [-0.74, 0.62], [-0.74, -0.03]);
    poly(c, lin(c, 0, -0.75, 0, 0, [0, 120], [1, 58]), [-0.42, -0.72], [-0.1, -0.05], [-0.74, -0.03]);
    poly(c, a, [-0.42, -0.76], [0.56, -0.7], [0.96, 0.02], [-0.06, 0.02]);
    for (let i = 1; i < 6; i++) line(c, 'rgba(0,0,0,.2)', 0.012, [-0.42 + 0.36 * i / 6, -0.76 + 0.78 * i / 6], [0.56 + 0.4 * i / 6, -0.7 + 0.72 * i / 6]);
    rr(c, 0.48, 0.3, 0.2, 0.5, 0.01, g(34)); disc(c, 0.64, 0.56, 0.016, g(230));
    for (const x of [0.02, 0.24]) { rr(c, x, 0.24, 0.17, 0.24, 0.01, g(40)); line(c, g(236), 0.014, [x + 0.085, 0.24], [x + 0.085, 0.48]); line(c, g(236), 0.014, [x, 0.36], [x + 0.17, 0.36]); }
    poly(c, g(24), [-0.62, 0.2], [-0.34, 0.22], [-0.34, 0.5], [-0.62, 0.46]);
    poly(c, lin(c, 0, -0.95, 0, -0.5, [0, 210], [1, 120]), [0.3, -0.96], [0.46, -0.96], [0.46, -0.56], [0.3, -0.56]);
  },
  chiakhoa(c, a) {
    c.save(); c.rotate(-0.7);
    c.lineWidth = 0.17; c.strokeStyle = lin(c, -0.9, -0.4, -0.2, 0.4, [0, 250], [0.5, 120], [1, 226]); c.beginPath(); c.arc(-0.52, 0, 0.3, 0, P2); c.stroke();
    rr(c, -0.18, -0.085, 1.1, 0.17, 0.05, lin(c, 0, -0.09, 0, 0.09, [0, 252], [0.5, 150], [1, 70]));
    for (const [x, h] of [[0.46, 0.2], [0.62, 0.28], [0.78, 0.17]]) rr(c, x, 0.06, 0.1, h, 0.02, lin(c, 0, 0.05, 0, 0.35, [0, 170], [1, 66]));
    c.restore(); disc(c, -0.72, 0.56, 0.16, a); disc(c, -0.72, 0.56, 0.05, g(20));
  },
  tien(c, a) {
    const coin = (x, y, r) => { c.save(); c.translate(x, y); c.scale(1, 0.36); disc(c, 0, r * 0.4, r, g(52)); c.fillStyle = lin(c, -r, 0, r, 0, [0, 90], [0.3, 226], [0.6, 120], [1, 60]); c.fillRect(-r, 0, r * 2, r * 0.4); disc(c, 0, 0, r, lin(c, -r, -r, r, r, [0, 255], [0.5, 170], [1, 214])); c.lineWidth = r * 0.07; c.strokeStyle = g(98); c.beginPath(); c.arc(0, 0, r * 0.76, 0, P2); c.stroke(); c.restore(); };
    for (let i = 0; i < 4; i++) coin(-0.5 + (i % 2) * 0.03, 0.72 - i * 0.14, 0.36);
    for (let i = 0; i < 7; i++) coin(0.36 - (i % 3) * 0.025, 0.72 - i * 0.14, 0.38);
    c.save(); c.translate(-0.34, -0.42); c.rotate(-0.25); disc(c, 0.04, 0.04, 0.42, g(44)); disc(c, 0, 0, 0.42, a); c.lineWidth = 0.028; c.strokeStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(0, 0, 0.33, 0, P2); c.stroke();
    c.fillStyle = '#fff'; c.font = '900 0.46px "Be Vietnam Pro",Inter,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₫', 0, 0.03); c.restore();
  },
  bieudo(c, a) {
    [0.3, 0.46, 0.4, 0.72, 1.0, 1.4].forEach((h, i) => { const x = -0.92 + i * 0.31, y = 0.82 - h, last = i === 5; poly(c, last ? a : lin(c, 0, y, 0, 0.82, [0, 240], [1, 128]), [x, y], [x + 0.2, y], [x + 0.2, 0.82], [x, 0.82]); poly(c, g(last ? 60 : 70), [x + 0.2, y], [x + 0.26, y - 0.05], [x + 0.26, 0.77], [x + 0.2, 0.82]); poly(c, g(255), [x, y], [x + 0.06, y - 0.05], [x + 0.26, y - 0.05], [x + 0.2, y]); });
    line(c, g(250), 0.03, [-0.86, 0.2], [-0.5, -0.02], [-0.2, 0.06], [0.12, -0.36], [0.42, -0.72]); poly(c, g(250), [0.56, -0.9], [0.52, -0.64], [0.32, -0.8]);
  },
  dienthoai(c, a) {
    c.save(); c.rotate(0.14); rr(c, -0.46, -0.94, 0.96, 1.9, 0.15, g(34)); rr(c, -0.5, -0.96, 0.96, 1.9, 0.15, lin(c, -0.5, 0, 0.5, 0, [0, 206], [0.1, 70], [0.9, 60], [1, 170])); rr(c, -0.46, -0.92, 0.88, 1.82, 0.12, g(16)); rr(c, -0.16, -0.88, 0.28, 0.065, 0.03, g(0));
    rr(c, -0.38, -0.7, 0.72, 0.62, 0.05, a); poly(c, '#fff', [-0.12, -0.54], [0.16, -0.39], [-0.12, -0.24]);
    for (const [y, w, v] of [[0.02, 0.6, 210], [0.14, 0.42, 120]]) rr(c, -0.38, y, w, 0.06, 0.03, g(v));
    for (let i = 0; i < 3; i++) rr(c, -0.38 + i * 0.25, 0.3, 0.22, 0.26, 0.04, g(70 + i * 40)); rr(c, -0.38, 0.66, 0.72, 0.12, 0.06, g(236)); c.restore();
  },
  dongho(c, a) {
    disc(c, 0.03, 0.05, 0.92, g(24)); disc(c, 0, 0, 0.92, lin(c, -0.7, -0.7, 0.7, 0.7, [0, 255], [0.5, 90], [1, 196])); disc(c, 0, 0, 0.8, rad(c, -0.2, -0.25, 0, 1.1, [0, 255], [1, 206]));
    for (let i = 0; i < 60; i++) { const q = i / 60 * P2, big = i % 5 === 0, r = big ? 0.6 : 0.69; line(c, g(big ? 20 : 120), big ? 0.034 : 0.01, [Math.sin(q) * r, -Math.cos(q) * r], [Math.sin(q) * 0.73, -Math.cos(q) * 0.73]); }
    line(c, g(18), 0.07, [0, 0], [-0.3, -0.25]); line(c, g(18), 0.05, [0, 0], [0.24, -0.5]); line(c, a, 0.024, [-0.06, -0.14], [0.26, 0.56]); disc(c, 0, 0, 0.06, a);
  },
  bongden(c, a) {
    disc(c, 0, -0.26, 0.98, rad(c, 0, -0.26, 0.2, 0.98, [0, 'rgba(255,255,255,.34)'], [1, 'rgba(255,255,255,0)']));
    c.beginPath(); c.moveTo(-0.24, 0.46); c.bezierCurveTo(-0.26, 0.16, -0.62, 0.1, -0.62, -0.3); c.arc(0, -0.3, 0.62, Math.PI, 0); c.bezierCurveTo(0.62, 0.1, 0.26, 0.16, 0.24, 0.46); c.closePath(); c.fillStyle = rad(c, -0.18, -0.46, 0.02, 1.0, [0, 255], [0.55, 214], [1, 116]); c.fill();
    line(c, a, 0.04, [-0.12, 0.42], [-0.18, -0.12], [-0.07, -0.24], [0, -0.1], [0.07, -0.24], [0.18, -0.12], [0.12, 0.42]);
    for (let i = 0; i < 4; i++) rr(c, -0.25 + i * 0.015, 0.48 + i * 0.1, 0.5 - i * 0.03, 0.08, 0.04, lin(c, -0.25, 0, 0.25, 0, [0, 60], [0.35, 236], [1, 44])); rr(c, -0.1, 0.88, 0.2, 0.08, 0.04, g(40));
  },
  muctieu(c, a) {
    [[0.92, 240], [0.74, a], [0.56, 240], [0.38, a], [0.18, 240]].forEach(([r, v]) => { disc(c, 0, 0.04, r, typeof v === 'number' ? g(v) : v); }); disc(c, 0, 0.04, 0.92, lin(c, -0.8, -0.8, 0.8, 0.8, [0, 'rgba(255,255,255,.16)'], [1, 'rgba(0,0,0,.42)']));
    line(c, 'rgba(0,0,0,.35)', 0.05, [0.04, 0.1], [0.72, -0.42]); line(c, g(20), 0.055, [0, 0.04], [0.78, -0.7]); poly(c, g(250), [0.62, -0.55], [0.66, -0.82], [0.92, -0.98], [0.88, -0.74]); poly(c, g(170), [0.62, -0.55], [0.88, -0.74], [1, -0.86], [0.86, -0.52]);
  },
  giay(c) {
    const r = rnd(23), rings = [0, 0.3, 0.56, 0.78, 0.94], pts = rings.map((q, k) => Array.from({ length: k ? 6 + k * 5 : 1 }, (_, i, z) => { const n = k ? 6 + k * 5 : 1, t = (i + r() * 0.7) / n * P2, R = q * (0.9 + r() * 0.17); return [Math.cos(t) * R, Math.sin(t) * R, Math.sqrt(Math.max(0, 1 - R * R)) + (r() - 0.5) * 0.5, t]; }));
    const face = (p, q, s) => { const u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], v = [s[0] - p[0], s[1] - p[1], s[2] - p[2]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = n.map(x => x / l * (n[2] < 0 ? -1 : 1)); const b = Math.max(0, -n[0] * 0.5 - n[1] * 0.62 + n[2] * 0.6), col = g(52 + 200 * Math.min(1, b)); poly(c, col, p, q, s); line(c, col, 0.006, p, q, s, p); };
    for (let k = 1; k < rings.length; k++) { const A = pts[k - 1], B = pts[k]; for (let i = 0; i < B.length; i++) { const b0 = B[i], b1 = B[(i + 1) % B.length], near = p => A.reduce((m, x) => Math.hypot(x[0] - p[0], x[1] - p[1]) < Math.hypot(m[0] - p[0], m[1] - p[1]) ? x : m), a0 = near(b0), a1 = near(b1); face(a0, b0, b1); if (a0 !== a1) face(a0, b1, a1); } }
  },
  loa(c, a) {
    c.save(); c.rotate(-0.24); rr(c, -0.34, 0.2, 0.2, 0.56, 0.05, g(70)); poly(c, lin(c, 0, -0.7, 0, 0.7, [0, 252], [0.5, 170], [1, 66]), [-0.4, -0.22], [0.46, -0.68], [0.46, 0.68], [-0.4, 0.22]); rr(c, -0.72, -0.23, 0.36, 0.46, 0.1, a);
    c.save(); c.translate(0.46, 0); c.scale(0.26, 1); disc(c, 0, 0, 0.7, g(226)); disc(c, 0, 0, 0.58, g(34)); disc(c, 0.1, 0, 0.2, g(130)); c.restore();
    for (const [q, l] of [[-0.42, 0.24], [0, 0.28], [0.42, 0.24]]) line(c, g(246), 0.045, [0.68 + Math.cos(q) * 0.06, Math.sin(q) * 0.7], [0.68 + Math.cos(q) * (0.06 + l), Math.sin(q) * (0.7 + l)]); c.restore();
  },
  nguoi(c, a) {
    const r = rnd(5), one = (x, y, k, v) => { c.beginPath(); c.moveTo(x - 0.26 * k, y + 0.62 * k); c.bezierCurveTo(x - 0.26 * k, y + 0.1 * k, x + 0.26 * k, y + 0.1 * k, x + 0.26 * k, y + 0.62 * k); c.closePath(); c.fillStyle = v; c.fill(); disc(c, x, y, 0.14 * k, v); };
    [[-0.45, 0.72, 8], [-0.16, 0.9, 6], [0.2, 1.12, 5]].forEach(([y, k, n], row) => { for (let i = 0; i < n; i++) { const x = -0.86 + (i + (row % 2) * 0.5) * 1.72 / (n - 0.5) + (r() - 0.5) * 0.05; one(x, y + (r() - 0.5) * 0.07, k, row === 2 && i === 2 ? a : lin(c, 0, y - 0.2, 0, y + 0.7, [0, 110 + row * 60 + r() * 18], [1, 30 + row * 28])); } });
  },
  motxu(c) { disc(c, 0.05, 0.07, 0.86, g(40)); disc(c, 0, 0, 0.86, lin(c, -0.7, -0.7, 0.7, 0.7, [0, 255], [0.5, 150], [1, 214])); c.lineWidth = 0.05; c.strokeStyle = g(90); c.beginPath(); c.arc(0, 0, 0.68, 0, P2); c.stroke(); c.fillStyle = g(36); c.font = '900 0.95px "Be Vietnam Pro",Inter,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('₫', 0, 0.05); },
  motnguoi(c) { // một người, dùng khi rơi đầy màn
    disc(c, 0, -0.42, 0.36, rad(c, -0.12, -0.55, 0.02, 0.75, [0, 255], [1, 110])); c.beginPath(); c.moveTo(-0.72, 0.9); c.bezierCurveTo(-0.72, -0.18, 0.72, -0.18, 0.72, 0.9); c.closePath(); c.fillStyle = lin(c, -0.6, 0, 0.6, 0.9, [0, 246], [1, 84]); c.fill();
  },
  tim(c, a) {
    const p = () => { c.beginPath(); c.moveTo(0, 0.84); c.bezierCurveTo(-1.3, 0, -0.86, -0.98, 0, -0.38); c.bezierCurveTo(0.86, -0.98, 1.3, 0, 0, 0.84); c.closePath(); };
    p(); c.fillStyle = a; c.fill(); c.fillStyle = rad(c, -0.36, -0.36, 0.02, 1.3, [0, 'rgba(255,255,255,.6)'], [0.3, 'rgba(255,255,255,0)'], [0.6, 'rgba(0,0,0,.08)'], [1, 'rgba(0,0,0,.6)']); c.fill();
  },
  bong(c) {
    disc(c, 0, 0, 0.93, rad(c, -0.32, -0.38, 0.03, 1.5, [0, 250], [0.42, 150], [0.8, 46], [1, 18])); c.save(); c.beginPath(); c.arc(0, 0, 0.93, 0, P2); c.clip(); c.rotate(0.4);
    const k = 'rgba(10,10,10,.8)'; line(c, k, 0.03, [-1, 0], [1, 0]); line(c, k, 0.03, [0, -1], [0, 1]); for (const x of [-1.18, 1.18]) { c.beginPath(); c.arc(x, 0, 0.78, 0, P2); c.strokeStyle = k; c.lineWidth = 0.03; c.stroke(); } c.restore();
  },
  khoa(c, a) {
    c.lineWidth = 0.17; c.strokeStyle = lin(c, -0.5, 0, 0.5, 0, [0, 90], [0.25, 250], [0.6, 130], [1, 70]); c.beginPath(); c.moveTo(-0.38, 0.05); c.lineTo(-0.38, -0.42); c.arc(0, -0.42, 0.38, Math.PI, 0); c.lineTo(0.38, 0.05); c.stroke();
    rr(c, -0.62, -0.06, 1.28, 0.98, 0.12, g(30)); rr(c, -0.66, -0.1, 1.28, 0.98, 0.12, lin(c, -0.6, 0, 0.6, 0.9, [0, 246], [0.5, 160], [1, 96])); disc(c, -0.02, 0.3, 0.14, a); poly(c, a, [-0.07, 0.34], [0.03, 0.34], [0.08, 0.66], [-0.12, 0.66]);
  },
  chat(c, a) {
    const b = (x, y, w, h, col, side) => { rr(c, x, y, w, h, 0.13, col); poly(c, col, side ? [x + w - 0.3, y + h - 0.03] : [x + 0.14, y + h - 0.03], side ? [x + w - 0.1, y + h - 0.03] : [x + 0.34, y + h - 0.03], side ? [x + w - 0.08, y + h + 0.17] : [x + 0.1, y + h + 0.17]); };
    b(-0.92, -0.86, 1.3, 0.6, lin(c, 0, -0.86, 0, -0.2, [0, 250], [1, 196]), false); rr(c, -0.76, -0.7, 0.94, 0.08, 0.04, g(60)); rr(c, -0.76, -0.52, 0.6, 0.08, 0.04, g(130));
    b(-0.38, 0.06, 1.3, 0.6, a, true); for (let i = 0; i < 3; i++) disc(c, 0.03 + i * 0.24, 0.36, 0.075, '#fff');
  },
  robot(c, a) {
    line(c, g(170), 0.05, [0, -0.6], [0, -0.86]); disc(c, 0, -0.9, 0.08, a); for (const x of [-0.84, 0.7]) rr(c, x, -0.3, 0.14, 0.38, 0.05, g(90));
    rr(c, -0.7, -0.62, 1.4, 1.05, 0.26, lin(c, -0.6, -0.6, 0.6, 0.5, [0, 255], [0.6, 188], [1, 110])); rr(c, -0.55, -0.44, 1.1, 0.66, 0.2, g(16)); for (const x of [-0.25, 0.25]) disc(c, x, -0.14, 0.11, a); line(c, g(240), 0.03, [-0.13, 0.07], [0, 0.11], [0.13, 0.07]);
    rr(c, -0.12, 0.42, 0.24, 0.12, 0.02, g(80)); poly(c, lin(c, 0, 0.5, 0, 0.98, [0, 216], [1, 90]), [-0.46, 0.54], [0.46, 0.54], [0.62, 0.96], [-0.62, 0.96]); disc(c, 0, 0.75, 0.08, a);
  },
  cup(c, a) {
    c.lineWidth = 0.085; c.strokeStyle = lin(c, -0.9, 0, 0.9, 0, [0, 230], [0.5, 90], [1, 210]); for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 0.54, -0.42, 0.28, s > 0 ? -1.5 : 1.7, s > 0 ? 1.45 : 4.64); c.stroke(); }
    c.beginPath(); c.moveTo(-0.58, -0.84); c.lineTo(0.58, -0.84); c.bezierCurveTo(0.58, 0, 0.3, 0.18, 0.09, 0.26); c.lineTo(0.09, 0.56); c.lineTo(-0.09, 0.56); c.lineTo(-0.09, 0.26); c.bezierCurveTo(-0.3, 0.18, -0.58, 0, -0.58, -0.84); c.fillStyle = lin(c, -0.58, 0, 0.58, 0, [0, 84], [0.28, 255], [0.55, 170], [1, 62]); c.fill();
    rr(c, -0.63, -0.92, 1.26, 0.12, 0.05, lin(c, -0.6, 0, 0.6, 0, [0, 130], [0.3, 255], [1, 90])); rr(c, -0.3, 0.54, 0.6, 0.12, 0.03, g(190)); rr(c, -0.42, 0.66, 0.84, 0.28, 0.03, g(34)); rr(c, -0.2, 0.74, 0.4, 0.12, 0.02, a);
    c.beginPath(); for (let i = 0; i < 10; i++) { const q = -Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? 0.09 : 0.21; c.lineTo(Math.cos(q) * R, -0.42 + Math.sin(q) * R); } c.closePath(); c.fillStyle = a; c.fill();
  },
};
const cache = new Map();
/** Hình đã vẽ sẵn của một vật, vuông, cạnh 2/1.1 lần kích thước vật. */
export function prop(id, accent, size = 760) {
  const key = `${id}|${accent}|${size}`; if (cache.has(key)) return cache.get(key);
  const cv = document.createElement('canvas'); cv.width = cv.height = size; const c = cv.getContext('2d');
  c.translate(size / 2, size / 2); c.scale(size / 2.2, size / 2.2); (DRAW[id] || DRAW.bong)(c, accent);
  if (cache.size > 90) cache.clear(); cache.set(key, cv); return cv;
}
export const PROP_IDS = Object.keys(DRAW);
