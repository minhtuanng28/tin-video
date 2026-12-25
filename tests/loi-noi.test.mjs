import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../loi-noi/ke-hoach.js';

const say = (text, gap = {}) => { let t = 0.5; return K.splitWords(text).map((w, i) => { t += gap[i] || 0; const x = { w, s: t, e: t + 0.22 }; t += 0.26; return x; }); };

test('Tìm đúng đoạn có tiếng nói', () => {
  const rate = 16000, a = new Float32Array(rate * 4); for (let i = 0; i < a.length; i++) { const t = i / rate, on = (t > 0.5 && t < 1.5) || (t > 2.2 && t < 3.4); a[i] = (on ? 0.3 : 0.001) * Math.sin(i * 0.2); }
  const r = K.speechRegions(a, rate); assert.equal(r.length, 2); assert.ok(Math.abs(r[0].s - 0.5) < 0.03 && Math.abs(r[1].e - 3.4) < 0.03);
  assert.deepEqual(K.speechRegions(new Float32Array(rate), rate), []);
});
test('Rải chữ bỏ qua khoảng lặng, mốc luôn tăng', () => {
  const w = K.wordsFromPhrases([{ s: 0, e: 4, text: 'một hai ba bốn' }], [{ s: 0.5, e: 1.5 }, { s: 2.5, e: 3.5 }], 4);
  assert.equal(w.length, 4); assert.ok(Math.abs(w[0].s - 0.5) < 0.01 && Math.abs(w[2].s - 2.5) < 0.05); w.forEach((x, i) => assert.ok(x.e > x.s && (!i || x.s >= w[i - 1].s)));
});
test('Mốc AI chồng nhau hoặc thiếu vẫn dùng được', () => {
  const w = K.wordsFromPhrases([{ s: 1, e: 3, text: 'xin chào bạn' }, { s: 2, e: 1, text: 'hôm nay' }, { s: 99, e: 100, text: 'ngoài clip' }, { text: '' }], [{ s: 0, e: 5 }], 5);
  assert.equal(w.map(x => x.w).join(' '), 'xin chào bạn hôm nay'); w.forEach((x, i) => assert.ok(x.e > x.s && x.e <= 5.1 && (!i || w[i - 1].e <= x.s + 1e-9)));
});
test('Cắt khoảng lặng và chữ bỏ, không lấn chữ đã bỏ', () => {
  const w = say('tôi ờ rất thích nghề này', { 3: 1 }), all = K.buildCuts(w, 5); assert.equal(all.segs.length, 2);
  w[1].cut = true; const c = K.buildCuts(w, 5); assert.equal(c.segs.length, 3); for (const s of c.segs) assert.ok(s.b <= w[1].s + 1e-9 || s.a >= w[1].e - 1e-9);
  assert.equal(K.buildCuts(w.map(x => ({ ...x, cut: false })), 5, { tight: false }).segs.length, 1); assert.ok(c.speech < all.speech);
  for (const s of c.segs) assert.ok(Math.abs(c.toOut(c.toSrc(s.o + 0.05)) - s.o - 0.05) < 1e-6);
  assert.equal(K.buildCuts([], 5).duration, 0);
});
test('Chia cảnh trên máy giữ đủ chữ và hợp nghĩa', () => {
  const w = say('Mua nhà lần đầu, đừng nhìn giá trước. Hàng trăm khách hàng của tôi đã sai lầm ở bước này. Hãy hỏi pháp lý.'), s = K.autoShots(w);
  assert.equal(s.flatMap(x => K.wordsOf(x, w)).length, w.length); assert.equal(s[0].layout, 'dia'); assert.equal(s.at(-1).layout, 'dia'); assert.ok(s.some(x => x.layout === 'mua'));
  s.forEach((x, i) => { assert.ok(x.key.length); assert.ok(!i || x.layout !== s[i - 1].layout || x.layout === 'dia'); });
});
test('“AI” là trí tuệ nhân tạo, “ai” là đại từ', () => { assert.equal(K.pickProp('dùng AI để viết'), 'robot'); assert.equal(K.pickProp('không ai biết'), ''); assert.equal(K.pickProp('cộng đồng này'), 'nguoi'); });
test('Bản chia của AI phải đúng nguyên lời', () => {
  const w = say('Ngân sách nhỏ vẫn thắng lớn.'); w[2].cut = true;
  const s = K.shotsFromPlan({ shots: [{ text: 'Ngân sách', key: 'ngân sách', layout: 'vat', prop: 'tien' }, { text: 'vẫn thắng lớn.', key: 'thắng lớn', layout: 'la', prop: 'khongco' }] }, w);
  assert.deepEqual(s[1].key, [1, 2]); assert.equal(s[1].layout, 'dia'); assert.equal(s[0].prop, 'tien');
  assert.throws(() => K.shotsFromPlan({ shots: [{ text: 'Ngân sách lớn' }] }, w), /không khớp/); assert.throws(() => K.shotsFromPlan({ shots: [{ text: 'Ngân sách' }] }, w), /thiếu/); assert.throws(() => K.shotsFromPlan({}, w), /trống/);
});
test('Dòng thời gian liền mạch', () => { const w = say('Một hai ba bốn năm. Sáu bảy tám chín mười.', { 5: 1 }), s = K.autoShots(w), c = K.buildCuts(w, 6), t = K.timeline(s, w, c); assert.equal(t.shots[0].start, 0); t.shots.forEach((x, i) => { if (i) assert.equal(x.start, t.shots[i - 1].end); assert.ok(x.end > x.start); }); assert.equal(t.shots.at(-1).end, c.duration); });
test('Đọc SRT', () => { const p = K.parseSrt('1\r\n00:00:01,500 --> 00:00:02,000\r\nXin chào\r\n\r\n2\n00:00:03,000 --> 00:00:04,250\n<i>các bạn</i>'); assert.deepEqual(p, [{ s: 1.5, e: 2, text: 'Xin chào' }, { s: 3, e: 4.25, text: 'các bạn' }]); assert.deepEqual(K.parseSrt('chỉ là lời thường'), []); });
test('Lời dán tay ngắt theo dấu câu và khoảng lặng', () => { const p = K.phrasesFromText('Xin chào các bạn. Hôm nay mình nói về quảng cáo nhé. Bắt đầu thôi.', [{ s: 0.5, e: 1.5 }, { s: 2.3, e: 4.4 }, { s: 5, e: 5.7 }]); assert.deepEqual(p.map(x => x.text), ['Xin chào các bạn.', 'Hôm nay mình nói về quảng cáo nhé.', 'Bắt đầu thôi.']); });
test('Vá lỗ trong người, giữ nguyên nền bên ngoài', async () => { const { fillHoles, boxOf } = await import('../loi-noi/tach-nen.js'); const w = 20, h = 20, d = new Float32Array(w * h); for (let y = 5; y < 20; y++) for (let x = 4; x < 16; x++) d[y * w + x] = 1; d[12 * w + 9] = d[12 * w + 10] = 0; d[19 * w + 8] = 0; const m = fillHoles({ data: d, w, h }); assert.equal(m.data[12 * w + 9], 1); assert.equal(m.data[19 * w + 8], 1); assert.equal(m.data[2 * w + 2], 0); assert.deepEqual(boxOf(m), { x0: 0.2, w: 0.6, y0: 0.25, y1: 1 }); });
