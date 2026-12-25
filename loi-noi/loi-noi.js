// Phòng Dựng lời nói. Chạy hoàn toàn trong trình duyệt, dùng chung cài đặt và Bàn duyệt với Tin → Video.
import * as K from './ke-hoach.js?v=1';
import { createStage, mono, strikeAt, PALETTES } from './canh.js?v=2';
import { createCutter, boxOf } from './tach-nen.js?v=1';
import { TRACKS, renderTrack } from '../music.js?v=9';

const $ = s => document.querySelector(s), FPS = 30, RATE = 48000, MAX_SEC = 300;
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const cfg = () => read('tv_settings', {}), sleep = ms => new Promise(r => setTimeout(r, ms));
const st = { file: null, key: '', MB: null, sink: null, w: 0, h: 0, dur: 0, voice: null, regions: [], words: [], shots: [], photos: [], cuts: null, tl: null, wave: null, cutter: null, cutterTried: false, box: null, meta: {}, video: null, wmode: 'cut', busy: false,
  opt: { pal: 'do', backstage: false, title: '', music: 'none', vol: 10, sfx: true, tight: true, ...read('tv_loinoi_opt', {}) } };
const stage = createStage($('#stage'));
// Đo chữ trước khi phông tải xong sẽ làm chữ dính nhau, nên mọi khung hình đều chờ đủ các độ đậm.
const fonts = Promise.race([Promise.all(['300', '600', '700', '800', '900'].map(w => document.fonts.load(`${w} 40px "Be Vietnam Pro"`, 'Tiếng Việt ₫ “”'))).catch(() => {}), sleep(8000)]);
function log(m, c = '') { const d = document.createElement('div'); d.textContent = m; d.className = c; $('#log').append(d); $('#log').scrollTop = 1e6; }
async function run(name, fn) { // một việc nặng mỗi lúc, lỗi luôn hiện ra
  if (st.busy) return; stop(); st.busy = true; gate();
  try { return await fn(); } catch (e) { console.error(e); log(`${name}: ${e.message || e}`, 'e'); return null; } finally { st.busy = false; gate(); }
}
function gate() { const ready = !!st.tl?.shots.length; for (const [s, on] of [['#btnPlay', ready], ['#btnRender', ready], ['#btnHear', !!st.voice], ['#btnOwn', !!st.voice], ['#btnAI', ready], ['#btnAuto', ready], ['#btnSend', !!st.video && !st.video.sent]]) $(s).disabled = st.busy || !on; $('#file').disabled = st.busy; }

// ---------------------------------------------------------------- đọc clip
async function load(file) {
  if (!file) return;
  log(`Đang đọc ${file.name}…`);
  const MB = st.MB ||= await import('../lib/mediabunny.min.mjs'), input = new MB.Input({ formats: MB.ALL_FORMATS, source: new MB.BlobSource(file) });
  const vt = await input.getPrimaryVideoTrack().catch(() => { throw new Error('File này không phải video đọc được. Hãy chọn MP4, MOV hoặc WebM.'); }), at = await input.getPrimaryAudioTrack();
  if (!vt) throw new Error('File này không có hình.'); if (!at) throw new Error('Clip không có tiếng nên không khớp lời được.');
  if (!(await vt.canDecode())) throw new Error('Trình duyệt không đọc được định dạng hình này. Trên iPhone vào Cài đặt → Camera → Định dạng → Tương thích nhất, hoặc xuất lại MP4 H.264.');
  const dur = await input.computeDuration(); if (dur > MAX_SEC) throw new Error(`Clip dài ${Math.round(dur / 60)} phút, tối đa 5 phút. Hãy cắt bớt trước.`);
  const voice = await decodeVoice(file, at, dur, MB), k = Math.min(1, 1080 / vt.displayWidth), w = Math.round(vt.displayWidth * k), h = Math.round(vt.displayHeight * k);
  Object.assign(st, { file, key: `${file.name}|${file.size}|${dur.toFixed(1)}`, dur, voice, w, h, sink: new MB.CanvasSink(vt, { width: w, poolSize: 0 }), words: [], shots: [], photos: [], cuts: null, tl: null, box: null, meta: {}, video: null });
  reader.reset(); st.regions = K.speechRegions(voice.getChannelData(0), voice.sampleRate);
  $('#dropName').textContent = file.name; $('#dropInfo').textContent = `${fmt(dur)} · ${vt.displayWidth}×${vt.displayHeight}`; $('#speech').classList.remove('hidden'); showOut(false); $('#cSend').classList.add('hidden');
  if (!st.regions.length) log('Không nghe thấy tiếng nói trong clip.', 'w');
  await preparePerson();
  const saved = read('tv_loinoi_drafts', {})[st.key];
  if (saved) { st.words = saved.words; st.shots = saved.shots; st.meta = saved.meta || {}; if (saved.lost) log('Ảnh tự thêm không lưu trong bản nháp, hãy chọn lại.', 'w'); rebuild(); log('Đã mở lại bản nháp của clip này.', 'o'); }
  else { $('#cWords').classList.add('hidden'); $('#cShots').classList.add('hidden'); await still(Math.min(1, dur / 2)); log('Đã đọc clip. Bước tiếp theo: chép lời.', 'o'); }
}
async function decodeVoice(file, track, dur, MB) {
  let buf = null;
  try {
    if (!(await track.canDecode())) throw 0; const n = Math.ceil(dur * track.sampleRate) + 1, mix = new Float32Array(n);
    for await (const { buffer, timestamp } of new MB.AudioBufferSink(track).buffers()) { const at = Math.round(timestamp * track.sampleRate); for (let c = 0; c < buffer.numberOfChannels; c++) { const d = buffer.getChannelData(c); for (let i = Math.max(0, -at); i < d.length && at + i < n; i++) mix[at + i] += d[i] / buffer.numberOfChannels; } }
    buf = new AudioBuffer({ length: n, sampleRate: track.sampleRate, numberOfChannels: 1 }); buf.copyToChannel(mix, 0);
  } catch { buf = await ac().decodeAudioData(await file.arrayBuffer()); }
  return resample(buf, RATE);
}
async function resample(buf, rate) { const oc = new OfflineAudioContext(1, Math.max(1, Math.ceil(buf.duration * rate)), rate), s = oc.createBufferSource(); s.buffer = buf; s.connect(oc.destination); s.start(); return oc.startRendering(); }
let AC = null; const ac = () => AC ||= new (window.AudioContext || window.webkitAudioContext)();

/** Lấy khung hình tuần tự, chỉ tua lại khi nhảy xa. */
const reader = { it: null, cur: null, next: null,
  reset() { this.it?.return?.(); this.it = this.cur = this.next = null; },
  async get(t) {
    if (!this.it || (this.cur && (t < this.cur.timestamp - 0.02 || t > this.cur.timestamp + 1.5))) { this.reset(); this.it = st.sink.canvases(Math.max(0, t)); this.cur = (await this.it.next()).value || null; this.next = (await this.it.next()).value || null; }
    while (this.next && this.next.timestamp <= t + 0.004) { this.cur = this.next; this.next = (await this.it.next()).value || null; }
    return this.cur?.canvas || null;
  } };
async function preparePerson() {
  if (!st.cutterTried) { st.cutterTried = true; log('Đang tải bộ tách nền (lần đầu khoảng 10 MB)…'); try { st.cutter = await (window.__lnCutter || createCutter)(); } catch (e) { console.warn(e); log('Không tải được bộ tách nền, người sẽ nằm trong khung ảnh.', 'w'); } }
  if (!st.cutter) return; const boxes = [];
  for (let i = 0; i < 7; i++) { const t = st.dur * (i + 0.5) / 7, f = await reader.get(t), m = f && st.cutter(f, st.w, st.h, t), b = m && boxOf(m); if (b) boxes.push(b); }
  if (boxes.length < 3) { st.box = null; log('Không thấy rõ người trong clip nên không tách nền.', 'w'); return; }
  const med = k => boxes.map(b => b[k]).sort((a, b) => a - b)[boxes.length >> 1]; st.box = { x0: med('x0'), w: med('w'), y0: med('y0'), y1: med('y1') };
}
async function personAt(src, need) {
  const f = await reader.get(src); if (!f) return null; const p = { raw: f, w: st.w, h: st.h, box: st.box || { x0: 0.1, w: 0.8, y0: 0.05, y1: 1 } };
  if (need) { const m = st.box && st.cutter ? st.cutter(f, st.w, st.h, src) : null; p.img = mono(f, st.w, st.h, m?.canvas); p.cut = !!m; } return p;
}
const env = person => ({ person, pal: PALETTES[st.opt.pal] || PALETTES.do, photos: st.photos, meta: { left: cfg().channel || 'Mintun', right: new Date().getFullYear() + '' }, handle: cfg().handle ?? '@mintun', backstage: st.opt.backstage, title: st.opt.title, wave: st.wave });
async function frame(t) { await fonts; const s = st.tl.shots.find(s => t < s.end) || st.tl.shots.at(-1), need = K.LAYOUTS[s.layout]?.person; const p = need || st.opt.backstage ? await personAt(st.cuts.toSrc(t), need && s.layout !== 'goc') : null; stage.draw(t, st.tl, env(p)); }
async function still(src) { const f = await reader.get(src), c = $('#stage').getContext('2d'); $('#stage').width = 1080; $('#stage').height = 1920; if (f) { const k = Math.max(1080 / st.w, 1920 / st.h); c.drawImage(f, (1080 - st.w * k) / 2, (1920 - st.h * k) / 2, st.w * k, st.h * k); } }

// ---------------------------------------------------------------- Gemini
async function gemini(parts, wait = 150000) {
  const S = cfg(); if (!S.geminiKey) throw new Error('Chưa có Gemini API key. Mở Tin → Video, vào Cài đặt để nhập, rồi quay lại. Bạn cũng có thể dùng lời có sẵn.');
  const day = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10), used = Object.values(read('tv_usage', {})[day] || {}).reduce((a, u) => a + u.i + u.o, 0);
  if (S.dayCap > 0 && used >= S.dayCap) throw new Error('Đã chạm giới hạn token Gemini bạn đặt cho hôm nay.');
  const models = [...new Set([S.textModel || 'gemini-3.6-flash', ...(S.fallbackModels || 'gemini-3.7-flash, gemini-3.8-flash, gemini-3.5-flash, gemini-3.5-flash-lite').split(/[\s,]+/)].filter(Boolean))]; let last = '';
  for (const model of models) {
    const stopper = new AbortController(), timer = setTimeout(() => stopper.abort(), wait);
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, { method: 'POST', signal: stopper.signal, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': S.geminiKey }, body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseMimeType: 'application/json', temperature: 0.2, maxOutputTokens: 16000 } }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { last = j.error?.message || `HTTP ${r.status}`; if ([404, 429].includes(r.status) || r.status >= 500) { log(`${model} không dùng được lúc này (${r.status}), thử model khác.`, 'w'); continue; } throw Object.assign(new Error('Gemini: ' + last), { final: true }); }
      const u = j.usageMetadata; if (u) { const all = read('tv_usage', {}), m = ((all[day] ||= {})[model] ||= { i: 0, o: 0, n: 0 }); m.i += u.promptTokenCount || 0; m.o += (u.candidatesTokenCount || 0) + (u.thoughtsTokenCount || 0); m.n++; write('tv_usage', all); }
      const text = (j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join(''); return JSON.parse(text.replace(/^```(?:json)?|```$/g, '').trim());
    } catch (e) { if (e.final) throw e; last = e.name === 'AbortError' ? 'trả lời quá lâu' : e instanceof SyntaxError ? 'trả về sai định dạng' : e.message; log(`${model}: ${last}`, 'w'); } finally { clearTimeout(timer); }
  }
  throw new Error('Gemini không trả lời được: ' + last);
}
async function wav16() { const b = await resample(st.voice, 16000), d = b.getChannelData(0), v = new DataView(new ArrayBuffer(44 + d.length * 2)), s = (o, x) => [...x].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); v.setUint32(4, 36 + d.length * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, d.length * 2, true); for (let i = 0; i < d.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, d[i])) * 32767, true); return new Blob([v], { type: 'audio/wav' }); }
const b64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = () => no(r.error); r.readAsDataURL(blob); });
async function hear() { log('Gemini đang nghe và chép lời…'); const j = await gemini([{ text: K.promptTranscribe() }, { inlineData: { mimeType: 'audio/wav', data: await b64(await wav16()) } }]); usePhrases(j.phrases || []); await aiShots(true); }
async function aiShots(soft) {
  log('AI đang chia cảnh, có thể mất hơn một phút. Bản chia trên máy đã hiện sẵn bên dưới.');
  try { const j = await gemini([{ text: K.promptShots(st.words, st.cuts.duration) }], 80000); usePlan(j); log(`Đã chia ${st.shots.length} cảnh.`, 'o'); }
  catch (e) { if (!soft) throw e; log(`AI chưa chia cảnh được (${e.message}). Đang dùng bản chia trên máy.`, 'w'); }
}

// ---------------------------------------------------------------- lời và cảnh
function usePhrases(list) { const w = K.wordsFromPhrases(list, st.regions, st.dur); if (!w.length) throw new Error('Không chép được chữ nào. Kiểm tra tiếng trong clip.'); st.words = w; st.meta = {}; st.shots = K.autoShots(w); rebuild(); log(`Đã khớp ${w.length} chữ.`, 'o'); }
function useOwn(text) { const srt = K.parseSrt(text); if (srt.length) return usePhrases(srt); if (!K.splitWords(text).length) throw new Error('Hãy dán lời trước.'); const p = K.phrasesFromText(text, st.regions); usePhrases(p.length ? p : [{ s: 0, e: st.dur, text }]); }
function usePlan(p) { st.shots = K.shotsFromPlan(p, st.words); st.meta = { title: p.title || '', caption: [p.caption, (p.hashtags || []).join(' ')].filter(Boolean).join('\n\n') }; if (p.title && !st.opt.title) st.opt.title = $('#title').value = p.title.slice(0, 70); rebuild(); }
function rebuild() {
  st.cuts = K.buildCuts(st.words, st.dur, { tight: st.opt.tight }); st.tl = K.timeline(st.shots, st.words, st.cuts); st.video = null; showOut(false); $('#cSend').classList.add('hidden');
  const v = st.voice.getChannelData(0); st.wave = Array.from({ length: 156 }, (_, i) => { const a = Math.floor(st.cuts.toSrc(i / 156 * st.cuts.duration) * RATE); let m = 0; for (let k = 0; k < 2400; k += 8) m = Math.max(m, Math.abs(v[a + k] || 0)); return m; }); const top = Math.max(0.05, ...st.wave); st.wave = st.wave.map(x => x / top);
  renderWords(); renderShots(); save(); gate(); stage.reset(); seekTo(Math.min(+$('#seek').value / 1000 * st.cuts.duration, Math.max(0, st.cuts.duration - 0.1)));
}
function save() { const all = read('tv_loinoi_drafts', {}); all[st.key] = { at: Date.now(), words: st.words, shots: st.shots.map(s => ({ ...s, photo: undefined, layout: s.layout === 'anh' ? 'chu' : s.layout })), lost: st.shots.some(s => s.layout === 'anh'), meta: st.meta }; const keep = Object.entries(all).sort((a, b) => b[1].at - a[1].at).slice(0, 8); write('tv_loinoi_drafts', Object.fromEntries(keep)); write('tv_loinoi_opt', st.opt); }
/** Đổi chữ bị bỏ mà vẫn giữ đúng cụm nhấn của từng cảnh. */
function changeWords(fn) { const keys = st.shots.map(s => { const w = K.wordsOf(s, st.words); return s.key.map(k => w[k]); }); fn(); st.shots.forEach((s, i) => { const w = K.wordsOf(s, st.words); s.key = keys[i].map(x => w.indexOf(x)).filter(k => k >= 0); if (!s.key.length && w.length) s.key = K.pickKey(w.map(x => x.w)); }); rebuild(); }
/** Sửa một chữ. Gõ thêm chữ thì chia thời gian của chữ cũ cho các chữ mới. */
function editWord(i, text) { const parts = K.splitWords(text); if (!parts.length) return rebuild(); const old = st.words[i], more = K.spread(parts, [], old.s, old.e), extra = parts.length - 1; changeWords(() => { old.w = parts[0]; old.e = more[0].e; st.words.splice(i + 1, 0, ...more.slice(1)); for (const s of st.shots) { if (s.from > i) s.from += extra; if (s.to >= i) s.to += extra; } }); }
const FILL = /^(ờ|ừm|ừ|à|ờm|um|uh|uhm|erm|hmm)$/i, bare = w => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
function dropFillers() { let n = 0; changeWords(() => st.words.forEach((w, i) => { if (w.cut) return; const next = st.words[i + 1]; if (FILL.test(bare(w.w)) || (next && !next.cut && bare(next.w) === bare(w.w) && next.s - w.e < 0.5 && !/[.!?]$/.test(w.w) && !DOUBLE.has(bare(w.w)))) { w.cut = true; n++; } })); log(n ? `Đã bỏ ${n} chữ. Bấm lại chữ nào cần giữ.` : 'Không thấy từ đệm hay chữ lặp.', 'o'); }
const DOUBLE = new Set('luôn xanh đều dần mãi xa hay nhanh từ rất ngày người nhà nơi đời very over again'.split(' ')); // từ láy và phép lặp có chủ ý

function renderWords() {
  $('#cWords').classList.remove('hidden'); const saved = st.dur - st.cuts.speech; $('#cutInfo').textContent = `Còn ${fmt(st.cuts.duration)} từ ${fmt(st.dur)}, đã cắt ${saved.toFixed(1)} giây.`;
  const box = $('#words'); box.replaceChildren(...st.words.map((w, i) => { const b = document.createElement('button'); b.textContent = w.w; b.className = w.cut ? 'cut' : ''; b.setAttribute('aria-pressed', !!w.cut); b.onclick = () => {
    if (st.busy) return;
    if (st.wmode === 'cut') { if (!w.cut && st.words.filter(x => !x.cut).length < 3) return log('Cần giữ lại ít nhất hai chữ.', 'w'); changeWords(() => { w.cut = !w.cut; }); }
    else { const f = document.createElement('input'); f.value = w.w; f.setAttribute('aria-label', 'Sửa chữ'); let done = false; const ok = keep => { if (done) return; done = true; const v = f.value.trim().replace(/\s+/g, ' '); if (keep && v && v !== w.w) editWord(i, v); else f.replaceWith(b); }; f.onkeydown = e => { if (e.key === 'Enter') ok(true); if (e.key === 'Escape') ok(false); }; f.onblur = () => ok(true); b.replaceWith(f); f.select(); } }; return b; }));
}
function option(sel, map, val, none) { if (none) sel.add(new Option(none, '')); for (const [k, v] of Object.entries(map)) sel.add(new Option(v.name || v, k)); sel.value = val || ''; }
function renderShots() {
  $('#cShots').classList.remove('hidden'); const list = [];
  st.shots.forEach((s, i) => {
    const ws = K.wordsOf(s, st.words); if (!ws.length) return; const at = st.tl.shots.find(x => x.from === s.from), el = document.createElement('div'); el.className = 'shot'; el.dataset.at = at.start;
    const n = document.createElement('button'); n.className = 'n'; n.textContent = at.start.toFixed(1) + ' giây'; n.onclick = () => { if (!st.busy) { stop(); seekTo(at.start + Math.min(1.2, (at.end - at.start) * 0.85)); } };
    const r = document.createElement('div'), tx = document.createElement('div'); tx.className = 'tx';
    ws.forEach((w, k) => { const b = document.createElement('button'); b.textContent = w.w; b.setAttribute('aria-pressed', s.key.includes(k)); b.onclick = () => { if (st.busy) return; const has = s.key.includes(k), adj = s.key.some(x => Math.abs(x - k) === 1); s.key = has ? s.key.filter(x => x !== k) : adj ? [...s.key, k].sort((a, b) => a - b) : [k]; if (!s.key.length) s.key = [k]; rebuild(); }; tx.append(b); });
    const row = document.createElement('div'); row.className = 'row'; const lay = document.createElement('select'); lay.setAttribute('aria-label', 'Bố cục'); option(lay, K.LAYOUTS, s.layout); lay.onchange = () => { if (lay.value === 'anh') return pickPhoto(s, lay); s.layout = lay.value; if (/^(vat|vatgiay|mua)$/.test(s.layout) && !s.prop) s.prop = 'bong'; rebuild(); }; row.append(lay);
    if (/^(vat|vatgiay|mua)$/.test(s.layout)) { const p = document.createElement('select'); p.setAttribute('aria-label', 'Vật minh hoạ'); option(p, K.PROPS, s.prop); p.onchange = () => { s.prop = p.value; rebuild(); }; row.append(p); }
    const act = (t, fn) => { const b = document.createElement('button'); b.className = 'sm'; b.textContent = t; b.onclick = () => { if (!st.busy) { fn(); rebuild(); } }; row.append(b); };
    if (i) act('Gộp lên', () => { const p = st.shots[i - 1], kw = p.key.map(k => K.wordsOf(p, st.words)[k]); p.to = s.to; st.shots.splice(i, 1); p.key = kw.map(w => K.wordsOf(p, st.words).indexOf(w)).filter(k => k >= 0); });
    if (ws.length > 3) act('Tách', () => { const mid = st.words.indexOf(ws[Math.ceil(ws.length / 2)]), b = { from: mid, to: s.to, layout: '', prop: null }; s.to = mid - 1; s.key = K.pickKey(K.wordsOf(s, st.words).map(w => w.w)); st.shots.splice(i + 1, 0, b); K.styleShots(st.shots, st.words); });
    r.append(tx, row); el.append(n, r); list.push(el);
  });
  $('#shots').replaceChildren(...list);
}
function pickPhoto(s, sel) { const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.onchange = async () => { const im = new Image(); im.src = URL.createObjectURL(f.files[0]); try { await im.decode(); st.photos.push(im); s.photo = st.photos.length - 1; s.layout = 'anh'; rebuild(); } catch { log('Không mở được ảnh này.', 'e'); } }; f.click(); sel.value = s.layout; }

// ---------------------------------------------------------------- tiếng
async function mix() {
  const d = st.tl.duration, oc = new OfflineAudioContext(2, Math.ceil(d * RATE), RATE), v = st.voice.getChannelData(0); let peak = 0.01; for (let i = 0; i < v.length; i += 3) peak = Math.max(peak, Math.abs(v[i]));
  const bus = oc.createGain(); bus.gain.value = Math.min(3, 0.89 / peak); bus.connect(oc.destination);
  for (const s of st.cuts.segs) { const b = oc.createBufferSource(), g = oc.createGain(), len = s.b - s.a, f = Math.min(0.012, len / 3); b.buffer = st.voice; g.gain.setValueAtTime(0, s.o); g.gain.linearRampToValueAtTime(1, s.o + f); g.gain.setValueAtTime(1, s.o + len - f); g.gain.linearRampToValueAtTime(0, s.o + len); b.connect(g).connect(bus); b.start(s.o, s.a, len); }
  if (TRACKS[st.opt.music] && st.opt.vol > 0) { const b = oc.createBufferSource(), g = oc.createGain(); b.buffer = await renderTrack(st.opt.music, d); b.loop = true; g.gain.setValueAtTime(0, 0); g.gain.linearRampToValueAtTime(st.opt.vol / 100, 0.4); g.gain.setValueAtTime(st.opt.vol / 100, Math.max(0.5, d - 0.8)); g.gain.linearRampToValueAtTime(0, d); b.connect(g).connect(oc.destination); b.start(); }
  if (st.opt.sfx) st.tl.shots.forEach((s, i) => { if (i) swish(oc, Math.max(0, s.start - 0.06), 0.1); if (s.layout === 'mua' || s.layout === 'gach') thud(oc, s.layout === 'gach' ? strikeAt(s) : s.start, 0.32); });
  return oc.startRendering();
}
function swish(oc, t, vol) { const n = Math.floor(RATE * 0.3), b = oc.createBuffer(1, n, RATE), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const s = oc.createBufferSource(), f = oc.createBiquadFilter(), g = oc.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = 0.9; f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(3600, t + 0.2); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); s.connect(f).connect(g).connect(oc.destination); s.start(t); }
function thud(oc, t, vol) { const o = oc.createOscillator(), g = oc.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.22); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); o.connect(g).connect(oc.destination); o.start(t); o.stop(t + 0.32); }

// ---------------------------------------------------------------- xem thử
let playing = null, seekJob = 0;
const fmt = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function mark(t) { $('#seek').value = t / st.tl.duration * 1000; $('#time').textContent = fmt(t); let on = null; document.querySelectorAll('.shot').forEach(e => { e.classList.remove('on'); if (+e.dataset.at <= t + 0.01) on = e; }); on?.classList.add('on'); }
async function seekTo(t) { if (!st.tl?.shots.length) return; const job = ++seekJob; await document.fonts?.ready; if (job !== seekJob || playing) return; showOut(false); mark(t); lock = lock.then(() => job === seekJob ? frame(t) : 0).catch(e => console.error(e)); return lock; }
let lock = Promise.resolve(); // bộ đọc khung hình chỉ phục vụ một lượt mỗi lúc
async function play() {
  if (playing) return stop(); showOut(false); await ac().resume(); const from = +$('#seek').value > 985 ? 0 : +$('#seek').value / 1000 * st.tl.duration, me = playing = {}; $('#btnPlay').textContent = 'Dừng'; const buf = await mix(); if (playing !== me) return;
  await lock; stage.reset(); const s = ac().createBufferSource(); s.buffer = buf; s.connect(ac().destination); const t0 = ac().currentTime + 0.05; s.start(t0, from); me.src = s;
  while (playing === me) { const t = from + Math.max(0, ac().currentTime - t0); if (t >= st.tl.duration) { stop(); break; } await (lock = frame(t).catch(e => { console.error(e); })); mark(t); await new Promise(r => requestAnimationFrame(r)); }
}
function stop() { if (!playing) return; try { playing.src?.stop(); } catch {} playing = null; $('#btnPlay').textContent = 'Xem thử'; }
function showOut(on) { $('#out').classList.toggle('hidden', !on); $('#stage').classList.toggle('hidden', on); if (!on) $('#out').pause(); }

// ---------------------------------------------------------------- xuất
async function render() {
  if (!('VideoEncoder' in window)) throw new Error('Trình duyệt này không xuất được video. Hãy mở bằng Chrome hoặc Edge trên máy tính.');
  const MB = st.MB, canvas = $('#stage'), d = st.tl.duration, bar = $('#bar'), t0 = performance.now(); bar.classList.remove('hidden'); bar.value = 0; showOut(false); await fonts; st.tl.shots.forEach(s => { s.set = null; });
  try {
    const format = new MB.Mp4OutputFormat({ fastStart: 'in-memory' }), v = await MB.getFirstEncodableVideoCodec(['avc', 'hevc', 'vp9', 'av1'].filter(c => format.getSupportedVideoCodecs().includes(c)), { width: 1080, height: 1920 }), a = await MB.getFirstEncodableAudioCodec(['aac', 'opus'].filter(c => format.getSupportedAudioCodecs().includes(c)));
    if (!v || !a) throw new Error('Máy này không mã hoá được video 1080×1920 kèm tiếng.'); if (a !== 'aac') log('Trình duyệt không có AAC nên dùng Opus, Facebook và TikTok có thể mất tiếng. Hãy dựng trên Chrome của Mac hoặc Windows.', 'w');
    const target = new MB.BufferTarget(), out = new MB.Output({ format, target }), rate = Math.round(Math.min(9e6, 30e6 * 8 / d - 2e5)), vs = new MB.CanvasSource(canvas, { codec: v, bitrate: rate, keyFrameInterval: 2 }), as = new MB.AudioBufferSource({ codec: a, bitrate: 160000 });
    out.addVideoTrack(vs, { frameRate: FPS }); out.addAudioTrack(as); await out.start(); await as.add(await mix()); await lock; stage.reset(); reader.reset(); const n = Math.ceil(d * FPS);
    for (let f = 0; f < n; f++) { await frame(f / FPS); await vs.add(f / FPS, 1 / FPS); if (f % 8 === 0) { bar.value = f / n; await sleep(0); } }
    await out.finalize(); const blob = new Blob([target.buffer], { type: 'video/mp4' }); st.video = { blob, dur: d }; const url = URL.createObjectURL(blob); $('#out').src = url; $('#dl').href = url; $('#dl').download = slug(st.meta.title || st.file.name) + '.mp4'; showOut(true);
    log(`Xong: ${fmt(d)}, ${(blob.size / 1e6).toFixed(1)} MB, dựng trong ${Math.round((performance.now() - t0) / 1000)} giây.`, 'o'); $('#cSend').classList.remove('hidden'); $('#ptitle').value ||= st.meta.title || ''; if (!$('#caption').value) $('#caption').value = st.meta.caption || ''; loadTuyen(); return blob;
  } finally { bar.classList.add('hidden'); }
}
const slug = s => s.replace(/\.\w{2,4}$/, '').normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 60) || 'loi-noi';

// ---------------------------------------------------------------- Bàn duyệt
async function desk(action, data = {}, ms = 60000) {
  const url = localStorage.getItem('bdb_api_url'), key = localStorage.getItem('bdb_key'); if (!url || !key) throw new Error('Chưa kết nối Bàn duyệt. Mở Bàn duyệt trong Học viện một lần trên máy này.');
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { const r = await fetch(url, { method: 'POST', signal: c.signal, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, key, ...data }) }), j = await r.json(); if (!j.ok) throw new Error(j.loi || 'Bàn duyệt báo lỗi.'); return j; }
  catch (e) { throw e.name === 'AbortError' ? new Error('Quá thời gian chờ. Hãy xem Bàn duyệt trước khi gửi lại, thẻ có thể đã vào.') : e; } finally { clearTimeout(t); }
}
let routes = null;
async function loadTuyen() { const s = $('#tuyen'); if (routes) return; try { routes = (await desk('tuyen')).tuyen; s.replaceChildren(...routes.map(t => new Option(`${t.ten_tuyen || t.tuyen_id} · ${t.ten_page || t.page_key}`, t.tuyen_id))); const want = localStorage.getItem('tv_desk_tuyen'), g = routes.find(t => t.tuyen_id === want) || routes.find(t => /mkt|marketing/i.test(t.tuyen_id)); if (g) s.value = g.tuyen_id; } catch (e) { s.replaceChildren(new Option('Chưa kết nối', '')); log(e.message, 'w'); } }
async function send() {
  const v = st.video, title = $('#ptitle').value.trim(), caption = $('#caption').value.trim(), tuyen = $('#tuyen').value; if (!v || v.sent) return;
  if (!title) throw new Error('Hãy đặt tên video.'); if (!tuyen) throw new Error('Hãy chọn tuyến.'); if (v.blob.size > 34e6) throw new Error('Video nặng hơn 34 MB, Bàn duyệt không nhận.');
  log('Đang tải video lên Bàn duyệt…'); const first = st.tl.shots[0]; await lock; stage.reset(); await frame(Math.max(0, first.end - 0.05)); const cover = await new Promise(r => $('#stage').toBlob(r, 'image/jpeg', 0.88));
  const r = await desk('them_video', { tuyen_id: tuyen, gio_dang: $('#gio').value, ngay_dang: $('#ngay').value, thay_bai: '', video_b64: await b64(v.blob), ten_file: slug(title), anh_bia_b64: await b64(cover), tieu_de: title, link_nguon: '', ten_nguon: '', binh_luan: '', kich_ban: st.words.filter(w => !w.cut).map(w => w.w).join(' '), giu_caption: !!caption, caption_goi_y: caption, thoi_luong: Math.round(v.dur), ti_le: '9:16', che_do: '' }, 300000);
  v.sent = true; localStorage.setItem('tv_desk_tuyen', tuyen); log('Đã gửi. Mở Bàn duyệt trong Học viện để xem và duyệt.', 'o'); for (const w of [window.parent !== window && window.parent, window.opener]) try { w && w.postMessage({ type: 'tv-sent', id: r.id, title }, location.origin); } catch {} return r.id;
}

// ---------------------------------------------------------------- nút bấm
$('#file').onchange = e => { const f = e.target.files[0]; e.target.value = ''; run('Đọc clip', () => load(f)); };
for (const n of ['dragover', 'dragleave', 'drop']) $('#drop').addEventListener(n, e => { e.preventDefault(); $('#drop').classList.toggle('over', n === 'dragover'); if (n === 'drop') run('Đọc clip', () => load(e.dataTransfer.files[0])); });
$('#btnHear').onclick = () => run('Chép lời', hear); $('#btnHave').onclick = () => $('#have').classList.toggle('hidden'); $('#btnOwn').onclick = () => run('Khớp lời', async () => useOwn($('#own').value));
$('#btnAI').onclick = () => run('Chia cảnh', () => aiShots(false)); $('#btnAuto').onclick = () => run('Chia cảnh', async () => { st.shots = K.autoShots(st.words); rebuild(); }); $('#btnFill').onclick = () => { if (!st.busy) dropFillers(); };
$('#wmode').onclick = e => { const m = e.target.dataset.m; if (!m) return; st.wmode = m; $('#wmode').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); };
$('#btnPlay').onclick = () => play().catch(e => { stop(); log('Xem thử: ' + e.message, 'e'); }); $('#seek').oninput = e => { stop(); seekTo(e.target.value / 1000 * (st.tl?.duration || 0)); }; $('#btnRender').onclick = () => run('Dựng video', render); $('#btnSend').onclick = () => run('Gửi duyệt', send);
const redraw = () => { save(); st.video = null; $('#cSend').classList.add('hidden'); gate(); if (!playing) { stage.reset(); seekTo(+$('#seek').value / 1000 * (st.tl?.duration || 0)); } };
$('#pals').replaceChildren(...Object.entries(PALETTES).map(([k, p]) => { const b = document.createElement('button'); b.innerHTML = `<i style="background:linear-gradient(90deg,${p.accent} 50%,${p.paper} 50%)"></i>`; b.append(p.name); b.setAttribute('aria-pressed', k === st.opt.pal); b.onclick = () => { if (st.busy) return; st.opt.pal = k; $('#pals').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); redraw(); }; return b; }));
$('#music').add(new Option('Không nhạc', 'none')); for (const [k, v] of Object.entries(TRACKS)) $('#music').add(new Option(v.name || v.label || k, k));
$('#music').value = st.opt.music; $('#mvol').value = st.opt.vol; $('#sfx').checked = st.opt.sfx; $('#tight').checked = st.opt.tight; $('#backstage').checked = st.opt.backstage; $('#title').value = st.opt.title; $('#titleBox').classList.toggle('hidden', !st.opt.backstage);
$('#music').onchange = e => { st.opt.music = e.target.value; redraw(); }; $('#mvol').onchange = e => { st.opt.vol = +e.target.value; redraw(); }; $('#sfx').onchange = e => { st.opt.sfx = e.target.checked; redraw(); }; $('#tight').onchange = e => { st.opt.tight = e.target.checked; if (st.words.length) rebuild(); };
$('#backstage').onchange = e => { st.opt.backstage = e.target.checked; $('#titleBox').classList.toggle('hidden', !e.target.checked); redraw(); }; $('#title').oninput = e => { st.opt.title = e.target.value; redraw(); };
if (window.parent !== window) { $('#toAcademy').classList.add('hidden'); }
fonts.then(() => { document.fonts.addEventListener?.('loadingdone', () => { if (st.tl && !playing && !st.busy) { st.tl.shots.forEach(s => { s.set = null; }); redraw(); } }); });
gate();
/** Cổng cho Claude điều khiển qua trình duyệt. Không trả key. */
window.__ln = { state: st, load: f => run('Đọc clip', () => load(f)), hear: () => run('Chép lời', hear), own: t => run('Khớp lời', async () => useOwn(t)), plan: p => run('Chia cảnh', async () => usePlan(p)), text: () => st.words.filter(w => !w.cut).map(w => w.w).join(' '), fillers: dropFillers, frame: async t => { await lock; stage.reset(); await frame(t); return $('#stage'); }, render: () => run('Dựng video', render), next: t => frame(t), layouts: K.LAYOUTS, props: K.PROPS, log: () => $('#log').innerText };
