// Tin → Video · bản cá nhân
// Quy trình: đọc bài → lấy ảnh → Gemini viết kịch bản → (fact-check) → giọng đọc AI → khớp phụ đề → trộn nhạc → dựng MP4 (canvas + Mediabunny)

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const W = 1080, H = 1920, FPS = 30;
const OUTRO = 2.6;          // giây
const VOICE_OFFSET = 0.25;  // giọng bắt đầu sau 0.25s
const FONT = '"Be Vietnam Pro", system-ui, sans-serif';

// ---------------------------------------------------------------- settings
const DEFAULTS = {
  geminiKey: '', textModel: 'gemini-3.6-flash',
  ttsProvider: 'gemini', ttsModel: 'gemini-3.8-flash-tts', voice: 'Charon', accent: 'Northern (Hanoi)',
  ttsMode: 'whole', ttsStyle: 'mature, confident Hanoi man in his early 30s, warm low voice, natural and fairly brisk news-reading pace with short pauses',
  elevenKey: '', elevenVoice: '', elevenModel: 'eleven_v3',
  fptKey: '', fptVoice: 'leminh', fptSpeed: 0,
  channel: 'Mintun', color: '#ff5a1f', hl: '#ffd54a', outro: 'Theo dõi để xem tin nóng mỗi ngày', layout: 'box',
  bgmVol: 0.12, jinaKey: '', brief: '', len: 60, mode: 'check',
};
const S = Object.assign({}, DEFAULTS, safeJSON(localStorage.getItem('tv_settings')) || {});
const PRESET_NAM_BAC = { voice: 'Charon', accent: 'Northern (Hanoi)', ttsStyle: DEFAULTS.ttsStyle, fptVoice: 'leminh' };
if (!S.v2) { Object.assign(S, PRESET_NAM_BAC, { v2: 1 }); try { localStorage.setItem('tv_settings', JSON.stringify(S)); } catch {} }
function saveS() { try { localStorage.setItem('tv_settings', JSON.stringify(S)); } catch {} }
function safeJSON(t) { try { return JSON.parse(t); } catch { return null; } }

// ---------------------------------------------------------------- state
const state = {
  article: null,   // {url, title, text, site}
  images: [],      // {src, alt, thumb, on, el?:HTMLImageElement, blur?:canvas}
  script: null,    // {title, scenes:[{text, headline, image}], caption, hashtags}
  voice: null,     // {buffer: AudioBuffer, words:[...], scenes:[{start,end}], key}
  bgm: null,       // ArrayBuffer
  busy: false,
};

// ---------------------------------------------------------------- UI helpers
const logEl = $('#log');
function log(msg, cls = '') {
  const d = document.createElement('div');
  if (cls) d.className = cls;
  d.textContent = new Date().toLocaleTimeString('vi-VN') + '  ' + msg;
  logEl.appendChild(d); logEl.scrollTop = logEl.scrollHeight;
}
function status(msg, p = null) {
  $('#status').textContent = msg;
  if (p != null) $('#bar').style.width = Math.round(p * 100) + '%';
}
function pipe(k, st) {
  const el = $(`#pipe [data-k="${k}"]`); if (!el) return;
  el.classList.remove('run', 'done'); if (st) el.classList.add(st);
}
function resetPipe(keys) { keys.forEach(k => pipe(k, '')); }
function busy(on) {
  state.busy = on;
  ['#btnRead', '#btnScript', '#btnRender', '#btnRerender', '#btnRescript', '#btnUsePaste'].forEach(s => { const b = $(s); if (b) b.disabled = on; });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } }

// ---------------------------------------------------------------- settings dialog
const dlg = $('#dlg');
const FIELDS = ['geminiKey', 'textModel', 'ttsProvider', 'ttsModel', 'voice', 'accent', 'ttsMode', 'ttsStyle', 'elevenKey', 'elevenVoice', 'elevenModel', 'fptKey', 'fptVoice', 'fptSpeed', 'channel', 'color', 'outro', 'hl', 'layout', 'bgmVol', 'jinaKey'];
function fillSettings() {
  FIELDS.forEach(k => { const el = $('#s_' + k); if (el) el.value = S[k]; });
  $('#bgmVolV').textContent = Math.round(S.bgmVol * 100) + '%';
  toggleTtsBoxes();
}
function readSettings() {
  FIELDS.forEach(k => { const el = $('#s_' + k); if (el) S[k] = (el.type === 'range' || el.type === 'number') ? (parseFloat(el.value) || 0) : el.value.trim(); });
  saveS(); checkKey();
}
function toggleTtsBoxes() {
  const p = $('#s_ttsProvider').value;
  $('#geminiTtsBox').classList.toggle('hidden', p !== 'gemini');
  $('#elevenBox').classList.toggle('hidden', p !== 'eleven');
  $('#fptBox').classList.toggle('hidden', p !== 'fpt');
}
$('#btnPresetNamBac').onclick = () => {
  $('#s_voice').value = PRESET_NAM_BAC.voice; $('#s_accent').value = PRESET_NAM_BAC.accent;
  $('#s_ttsStyle').value = PRESET_NAM_BAC.ttsStyle; $('#s_fptVoice').value = 'leminh';
  readSettings(); log('Đã chọn giọng nam miền Bắc ~30 tuổi, chững chạc.', 'o');
};
$('#btnTestVoice').onclick = async () => {
  readSettings();
  const b = $('#btnTestVoice'); b.disabled = true; b.textContent = 'Đang tạo…';
  try {
    const text = `Chào các bạn, mình là ${S.channel || 'Mintun'}. Hôm nay có một tin đáng chú ý về thị trường bất động sản Hà Nội: giá căn hộ tăng mười hai phần trăm chỉ trong ba tháng.`;
    const buf = S.ttsProvider === 'eleven' ? (await elevenTTS(text)).buffer : await ttsOne(text);
    const a = $('#voiceSample'); a.src = URL.createObjectURL(encodeWav(buf)); a.classList.remove('hidden'); a.play().catch(() => {});
    log(`Nghe thử: ${S.ttsProvider === 'gemini' ? S.voice + ' · ' + S.ttsModel : S.ttsProvider === 'fpt' ? 'FPT ' + S.fptVoice : 'ElevenLabs'} (${buf.duration.toFixed(1)}s).`, 'o');
  } catch (e) { log(e.message, 'e'); alert(e.message); }
  finally { b.disabled = false; b.textContent = '▶ Nghe thử giọng'; }
};
function checkKey() { $('#needKey').classList.toggle('hidden', !!S.geminiKey); }
$('#btnSettings').onclick = () => { fillSettings(); dlg.showModal(); };
$('#btnCloseDlg').onclick = () => { readSettings(); dlg.close(); };
$('#btnSaveSettings').onclick = () => { readSettings(); dlg.close(); log('Đã lưu cài đặt.', 'o'); };
$('#s_ttsProvider').onchange = toggleTtsBoxes;
$('#s_bgmVol').oninput = e => { $('#bgmVolV').textContent = Math.round(e.target.value * 100) + '%'; };
$('#s_bgm').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  state.bgm = await f.arrayBuffer();
  await idbSet('bgm', { name: f.name, data: state.bgm });
  $('#bgmName').textContent = 'Nhạc nền: ' + f.name;
};
$('#btnClearBgm').onclick = async () => { state.bgm = null; await idbSet('bgm', null); $('#bgmName').textContent = 'Chưa có nhạc nền.'; $('#s_bgm').value = ''; };

// tiny IndexedDB for bgm
function idb() { return new Promise((res, rej) => { const r = indexedDB.open('tinvideo', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function idbSet(k, v) { try { const db = await idb(); await new Promise(r => { const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(v, k); tx.oncomplete = r; tx.onerror = r; }); } catch {} }
async function idbGet(k) { try { const db = await idb(); return await new Promise(r => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => r(q.result); q.onerror = () => r(null); }); } catch { return null; } }

// ---------------------------------------------------------------- step 1: read article
$('#btnPasteMode').onclick = () => $('#pasteBox').classList.toggle('hidden');
$('#btnUsePaste').onclick = () => {
  const text = $('#pasteText').value.trim();
  if (text.length < 100) return alert('Nội dung bài hơi ngắn, dán thêm nhé.');
  setArticle({ url: $('#url').value.trim(), title: $('#pasteTitle').value.trim() || text.slice(0, 80), text, images: [] });
};
$('#btnRead').onclick = readArticle;
$('#url').addEventListener('keydown', e => { if (e.key === 'Enter') readArticle(); });

async function readArticle() {
  const url = $('#url').value.trim();
  if (!/^https?:\/\//i.test(url)) return alert('Dán link bài báo bắt đầu bằng http(s)://');
  busy(true); resetPipe(['read', 'images', 'script', 'check', 'tts', 'sync', 'mix', 'render']);
  pipe('read', 'run'); status('Đang đọc bài…', 0.05);
  try {
    let art = null, errs = [];
    try { art = await viaJina(url); } catch (e) { errs.push('Jina: ' + e.message); }
    if (!art || art.text.length < 300) {
      try { const b = await viaProxy(url); if (!art || b.text.length > art.text.length) art = { ...b, images: mergeImgs(b.images, art?.images || []) }; else art.images = mergeImgs(art.images, b.images); }
      catch (e) { errs.push('Proxy: ' + e.message); }
    }
    if (!art || art.text.length < 150) throw new Error('Không đọc được bài. ' + errs.join(' · ') + ' → Thử “dán chữ bài báo”.');
    log(`Đọc được ${art.text.length.toLocaleString('vi-VN')} ký tự, ${art.images.length} ảnh.`, 'o');
    setArticle({ url, ...art });
  } catch (e) {
    pipe('read', ''); status('Lỗi đọc bài.', 0); log(e.message, 'e'); alert(e.message);
  } finally { busy(false); }
}

async function viaJina(url) {
  const headers = { 'X-With-Images-Summary': 'true', 'X-Retain-Images': 'all' };
  if (S.jinaKey) headers.Authorization = 'Bearer ' + S.jinaKey;
  const r = await fetch('https://r.jina.ai/' + url, { headers });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const t = await r.text();
  const title = (t.match(/^Title:\s*(.+)$/m) || [])[1] || '';
  const body = t.split(/Markdown Content:\s*/)[1] || t;
  const images = [...t.matchAll(/!\[([^\]]*)\]\((https?:\/\/[^)\s]+)/g)].map(m => ({ alt: m[1].replace(/^Image \d+:?\s*/i, ''), src: m[2] }));
  return { title: title.trim(), text: cleanMarkdown(body), images: filterImgs(images) };
}

function cleanMarkdown(md) {
  let s = md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/[*_`>|]+/g, ' ')
    .replace(/^\s*[-=]{3,}\s*$/gm, '');
  const lines = s.split(/\n+/).map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const keep = lines.filter(l => l.split(' ').length >= 8 && !/^(Images?:|Chia sẻ|Bình luận|Đăng nhập|Theo dõi|Quảng cáo|Xem thêm|Tags?:)/i.test(l));
  return keep.join('\n\n').slice(0, 16000);
}

const PROXIES = [
  u => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
  u => 'https://corsproxy.io/?url=' + encodeURIComponent(u),
  u => 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(u),
];
async function viaProxy(url) {
  let html = null, last;
  for (const p of PROXIES) {
    try { const r = await fetch(p(url)); if (r.ok) { html = await r.text(); if (html.length > 2000) break; } } catch (e) { last = e; }
  }
  if (!html) throw new Error(last?.message || 'proxy lỗi');
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const meta = n => doc.querySelector(`meta[property="${n}"],meta[name="${n}"]`)?.content || '';
  const title = meta('og:title') || doc.title || '';
  const root = doc.querySelector('article, .fck_detail, .detail-content, .maincontent, .content-detail, main') || doc.body;
  const ps = [...root.querySelectorAll('p, h2')].map(p => p.textContent.replace(/\s+/g, ' ').trim()).filter(t => t.split(' ').length >= 8);
  const imgs = [];
  const og = meta('og:image'); if (og) imgs.push({ src: og, alt: 'Ảnh đại diện' });
  root.querySelectorAll('img').forEach(im => {
    let src = im.getAttribute('data-src') || im.getAttribute('data-original') || im.getAttribute('src') || '';
    const ss = im.getAttribute('data-srcset') || im.getAttribute('srcset');
    if ((!src || src.startsWith('data:')) && ss) src = ss.split(',').pop().trim().split(' ')[0];
    if (!src || src.startsWith('data:')) return;
    try { src = new URL(src, url).href; } catch { return; }
    imgs.push({ src, alt: im.alt || im.closest('figure')?.querySelector('figcaption')?.textContent?.trim() || '' });
  });
  return { title: title.trim(), text: ps.join('\n\n').slice(0, 16000), images: filterImgs(imgs) };
}

function filterImgs(list) {
  const seen = new Set(), out = [];
  for (const im of list) {
    const src = im.src.replace(/&amp;/g, '&');
    if (/\.(svg|gif|ico|html?|php|aspx?)(\?|$)/i.test(src)) continue;
    if (/logo|icon|avatar|sprite|banner|pixel|1x1|blank|placeholder|emoji|qrcode|button|\/graphics\/|restruct\/i\/|avplayer|doubleclick|googlesyndication|adsystem|\/ads?\//i.test(src)) continue;
    if (/^(e\.)?vnexpress\.net$|^(download|tải)/i.test((im.alt || '').trim())) continue;
    const k = src.split('?')[0];
    if (seen.has(k)) continue; seen.add(k);
    out.push({ src, alt: (im.alt || '').slice(0, 160) });
    if (out.length >= 24) break;
  }
  return out;
}
function mergeImgs(a, b) { return filterImgs([...(a || []), ...(b || [])]); }

function proxied(src, w = 1440) {
  if (src.startsWith('blob:') || src.startsWith('data:')) return src;
  return 'https://wsrv.nl/?url=' + encodeURIComponent(src) + `&w=${w}&output=jpg&q=85`;
}

function setArticle(a) {
  state.article = { url: a.url, title: a.title, text: a.text, site: hostOf(a.url) || 'nguồn tự nhập' };
  state.images = (a.images || []).map(im => ({ ...im, on: true }));
  state.script = null; state.voice = null;
  pipe('read', 'done');
  $('#artTitle').textContent = a.title;
  $('#artText').textContent = a.text.slice(0, 2500) + (a.text.length > 2500 ? '…' : '');
  renderImgs();
  $('#step2').classList.remove('hidden'); $('#step3').classList.add('hidden'); $('#step4').classList.add('hidden');
  status('Đã đọc bài. Kiểm tra ảnh rồi bấm “Viết kịch bản”.', 0.15);
  $('#step2').scrollIntoView({ behavior: 'smooth', block: 'start' });
  preloadImages();
}

function renderImgs() {
  const box = $('#imgs'); box.innerHTML = '';
  state.images.forEach((im, i) => {
    const d = document.createElement('div');
    d.className = 'im ' + (im.on ? 'on' : 'off');
    const img = document.createElement('img'); img.loading = 'lazy'; img.src = proxied(im.src, 320); img.alt = im.alt;
    img.onerror = () => { d.title = 'Ảnh không tải được'; d.classList.add('off'); im.on = false; im.bad = true; };
    const ix = document.createElement('span'); ix.className = 'ix'; ix.textContent = '#' + (i + 1);
    d.append(img, ix);
    d.onclick = () => { if (im.bad) return; im.on = !im.on; d.className = 'im ' + (im.on ? 'on' : 'off'); };
    box.appendChild(d);
  });
  const add = document.createElement('div'); add.className = 'im add'; add.textContent = '+ Thêm ảnh';
  add.onclick = () => $('#fileImgs').click();
  box.appendChild(add);
}
$('#fileImgs').onchange = e => {
  [...e.target.files].forEach(f => state.images.push({ src: URL.createObjectURL(f), alt: f.name, on: true, own: true }));
  e.target.value = ''; renderImgs(); preloadImages();
};

// ---------------------------------------------------------------- images for canvas
function loadImg(src) {
  return new Promise((res, rej) => {
    const i = new Image(); i.crossOrigin = 'anonymous'; i.decoding = 'async';
    i.onload = () => res(i); i.onerror = () => rej(new Error('img')); i.src = src;
  });
}
async function ensureImage(im) {
  if (im.el || im.bad) return im.el;
  try { im.el = await loadImg(proxied(im.src)); }
  catch { try { im.el = await loadImg(im.src); } catch { im.bad = true; return null; } }
  im.blur = makeBlur(im.el);
  return im.el;
}
function preloadImages() { state.images.forEach(im => ensureImage(im).catch(() => {})); }
function makeBlur(img) {
  // nền mờ: thu nhỏ rồi phóng to (chạy được trên mọi trình duyệt)
  const s = document.createElement('canvas'); s.width = 36; s.height = 64;
  const c = s.getContext('2d'); coverDraw(c, img, 0, 0, 36, 64, 1, 0.5, 0.5);
  const b = document.createElement('canvas'); b.width = 270; b.height = 480;
  const bc = b.getContext('2d'); bc.imageSmoothingQuality = 'high'; bc.drawImage(s, 0, 0, 270, 480);
  return b;
}

// ---------------------------------------------------------------- Gemini
async function gemini(model, body, tries = 3) {
  if (!S.geminiKey) { dlg.showModal(); fillSettings(); throw new Error('Cần Gemini API key (⚙ Cài đặt).'); }
  for (let a = 1; ; a++) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': S.geminiKey }, body: JSON.stringify(body),
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok) return j;
    const msg = j.error?.message || ('HTTP ' + r.status);
    if ((r.status === 429 || r.status >= 500) && a < tries) {
      const sec = parseFloat((msg.match(/retry in ([\d.]+)s/i) || [])[1]) || 8 * a;
      log(`Gemini báo bận (${r.status}), thử lại sau ${Math.ceil(sec)}s…`, 'w');
      await sleep(Math.min(sec, 60) * 1000 + 500); continue;
    }
    if (r.status === 404) throw new Error(`Model “${model}” không tồn tại hoặc key chưa có quyền. Đổi model trong ⚙ Cài đặt.`);
    throw new Error('Gemini: ' + msg);
  }
}
function textOf(j) { return (j.candidates?.[0]?.content?.parts || []).filter(p => p.text && !p.thought).map(p => p.text).join(''); }
function parseJSONLoose(t) {
  t = t.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  try { return JSON.parse(t); } catch {}
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a >= 0 && b > a) return JSON.parse(t.slice(a, b + 1));
  throw new Error('AI trả về không đúng định dạng JSON.');
}

const SCRIPT_SCHEMA = {
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING' },
    scenes: { type: 'ARRAY', items: { type: 'OBJECT', properties: {
      text: { type: 'STRING' }, headline: { type: 'STRING' }, image: { type: 'INTEGER' },
    }, required: ['text', 'headline', 'image'] } },
    caption: { type: 'STRING' },
    hashtags: { type: 'ARRAY', items: { type: 'STRING' } },
  },
  required: ['title', 'scenes', 'caption', 'hashtags'],
};

function scriptPrompt(len, brief) {
  const words = Math.round((len - OUTRO) * 3.4);
  const nScenes = len <= 30 ? '5–6' : len <= 60 ? '8–10' : '11–14';
  return `Bạn là biên tập viên video tin tức ngắn (TikTok/Reels/Shorts) tiếng Việt.
Nhiệm vụ: chuyển bài báo thành kịch bản lời đọc cho video dọc dài khoảng ${len} giây.

QUY TẮC BẮT BUỘC
- Chỉ dùng thông tin có trong bài. Không bịa, không thêm số liệu, tên người, trích dẫn ngoài bài.
- Tổng lời đọc khoảng ${words} chữ (±10%), chia ${nScenes} cảnh. Mỗi cảnh 1–2 câu ngắn, đọc dưới 9 giây.
- Cảnh 1 là HOOK: một câu gây tò mò, nêu điều bất ngờ hoặc quan trọng nhất, không chào hỏi.
- Viết để ĐỌC THÀNH TIẾNG: câu ngắn, đời thường, không viết tắt (TP.HCM → Thành phố Hồ Chí Minh, BĐS → bất động sản, % → phần trăm), số tiền ghi rõ đơn vị.
- Nhắc nguồn đúng 1 lần ở cảnh 2 hoặc 3 (ví dụ “theo ${state.article.site}”).
- Cảnh cuối: chốt ý + câu kết (mặc định: một câu hỏi gợi người xem bình luận).
- "headline": chữ lớn trên màn hình, 2–7 chữ, khác lời đọc, giống tít báo, không dấu chấm cuối.
- "image": số thứ tự ảnh hợp nội dung cảnh nhất trong danh sách ảnh bên dưới; -1 nếu không có ảnh. Rải đều các ảnh, hạn chế lặp 2 cảnh liền nhau.
- "caption": 1–2 câu để đăng kèm video. "hashtags": 4–6 hashtag tiếng Việt không dấu hoặc tiếng Anh, có dấu #.
${brief ? `\nLỜI DẶN CỦA NGƯỜI DÙNG (chỉ đổi cách kể, không đổi dữ kiện):\n${brief}\n` : ''}`;
}

function articleBlock() {
  const imgs = state.images.map((im, i) => ({ im, i })).filter(x => x.im.on && !x.im.bad);
  const list = imgs.length ? imgs.map(x => `#${x.i}: ${x.im.alt || '(không chú thích)'}`).join('\n') : '(không có ảnh)';
  return `TIÊU ĐỀ: ${state.article.title}\nNGUỒN: ${state.article.site}\n\nNỘI DUNG BÀI:\n${state.article.text}\n\nDANH SÁCH ẢNH (dùng số sau dấu #):\n${list}`;
}

$('#btnScript').onclick = writeScript;
$('#btnRescript').onclick = writeScript;
$('#brief').value = S.brief;
$('#brief').oninput = e => { S.brief = e.target.value; saveS(); };
$$('#briefChips .chip').forEach(c => c.onclick = () => { const b = $('#brief'); b.value = (b.value.trim() + ' ' + c.dataset.t).trim(); S.brief = b.value; saveS(); });
segInit('#segLen', 'len', v => parseInt(v));
segInit('#segMode', 'mode', v => v);
function segInit(sel, key, cast) {
  $$(sel + ' button').forEach(b => {
    b.classList.toggle('on', String(S[key]) === b.dataset.v);
    b.onclick = () => { $$(sel + ' button').forEach(x => x.classList.remove('on')); b.classList.add('on'); S[key] = cast(b.dataset.v); saveS(); };
  });
}

async function writeScript() {
  if (!state.article) return;
  busy(true); resetPipe(['script', 'check', 'tts', 'sync', 'mix', 'render']);
  try {
    pipe('images', 'done');
    pipe('script', 'run'); status('Gemini đang viết kịch bản…', 0.25);
    const j = await gemini(S.textModel, {
      systemInstruction: { parts: [{ text: scriptPrompt(S.len, S.brief.trim()) }] },
      contents: [{ role: 'user', parts: [{ text: articleBlock() }] }],
      generationConfig: { temperature: 0.7, responseMimeType: 'application/json', responseSchema: SCRIPT_SCHEMA },
    });
    let sc = parseJSONLoose(textOf(j));
    sc.notes = [];
    pipe('script', 'done'); log(`Kịch bản: ${sc.scenes.length} cảnh.`, 'o');

    if (S.mode === 'check') {
      pipe('check', 'run'); status('Đang tự kiểm tra và sửa kịch bản…', 0.35);
      const cj = await gemini(S.textModel, {
        systemInstruction: { parts: [{ text: `Bạn là biên tập viên kiểm chứng (fact-check) video tin tức.
So từng câu trong kịch bản với bài gốc. Sửa mọi chỗ: sai số liệu, sai tên, sai ý, suy diễn quá bài, câu khó đọc thành tiếng, viết tắt.
Giữ nguyên số cảnh, giữ giọng kể, giữ trường image trừ khi ảnh rõ ràng không hợp. Headline 2–7 chữ.
Trả về JSON cùng cấu trúc, thêm "notes": danh sách ngắn các chỗ đã sửa (rỗng nếu không sửa gì).` }] },
        contents: [{ role: 'user', parts: [{ text: articleBlock() + '\n\nKỊCH BẢN CẦN KIỂM:\n' + JSON.stringify(sc) }] }],
        generationConfig: { temperature: 0.2, responseMimeType: 'application/json', responseSchema: {
          ...SCRIPT_SCHEMA, properties: { ...SCRIPT_SCHEMA.properties, notes: { type: 'ARRAY', items: { type: 'STRING' } } },
        } },
      });
      try {
        const fixed = parseJSONLoose(textOf(cj));
        if (fixed.scenes?.length) { sc = { ...sc, ...fixed }; sc.notes = fixed.notes || []; }
        log(`Fact-check: ${sc.notes.length} chỗ sửa.`, 'o');
      } catch (e) { log('Fact-check trả về lỗi định dạng, giữ bản gốc.', 'w'); }
      pipe('check', 'done');
    }
    const nImg = state.images.length;
    sc.scenes = sc.scenes.filter(s => s.text && s.text.trim()).map(s => ({
      text: s.text.trim(), headline: (s.headline || '').trim(), image: Number.isInteger(s.image) && s.image >= 0 && s.image < nImg ? s.image : -1,
    }));
    state.script = sc; state.voice = null;
    renderScenes();
    $('#step3').classList.remove('hidden');
    $('#step3').scrollIntoView({ behavior: 'smooth', block: 'start' });
    status('Kịch bản xong. Chỉnh nếu cần rồi bấm “Tạo giọng đọc & dựng video”.', 0.4);
    drawFrame(0.6, buildTimelineEstimate());
  } catch (e) {
    status('Lỗi khi viết kịch bản.', 0); log(e.message, 'e'); alert(e.message); resetPipe(['script', 'check']);
  } finally { busy(false); }
}

// ---------------------------------------------------------------- scene editor
function renderScenes() {
  const sc = state.script, box = $('#scenes'); box.innerHTML = '';
  const notes = $('#notes'); notes.innerHTML = '';
  if (sc.notes?.length) {
    const d = document.createElement('div'); d.className = 'notes';
    d.innerHTML = '<b>Đã tự sửa:</b>'; const ul = document.createElement('ul');
    sc.notes.forEach(n => { const li = document.createElement('li'); li.textContent = n; ul.appendChild(li); });
    d.appendChild(ul); notes.appendChild(d);
  }
  sc.scenes.forEach((s, i) => {
    const row = document.createElement('div'); row.className = 'scene';
    const th = document.createElement('div'); th.className = 'th'; th.title = 'Bấm để đổi ảnh';
    const setThumb = () => {
      th.innerHTML = '';
      const im = state.images[s.image];
      if (im) { const img = document.createElement('img'); img.src = proxied(im.src, 240); th.appendChild(img); }
      const sp = document.createElement('span'); sp.textContent = (i === 0 ? 'HOOK · ' : `Cảnh ${i + 1} · `) + (im ? 'ảnh #' + (s.image + 1) : 'không ảnh'); th.appendChild(sp);
    };
    th.onclick = () => {
      const ok = state.images.map((im, k) => (!im.bad ? k : null)).filter(k => k != null);
      if (!ok.length) return;
      const pos = ok.indexOf(s.image); s.image = pos === ok.length - 1 ? -1 : ok[(pos + 1) % ok.length];
      if (s.image >= 0) ensureImage(state.images[s.image]);
      setThumb(); state.voice && (state.voice.dirtyImages = true);
    };
    setThumb();
    const mid = document.createElement('div');
    const hl = document.createElement('input'); hl.value = s.headline; hl.placeholder = 'Chữ lớn trên màn hình';
    hl.oninput = () => { s.headline = hl.value; };
    const ta = document.createElement('textarea'); ta.value = s.text;
    ta.oninput = () => { s.text = ta.value; state.voice = null; updateCount(); };
    const meta = document.createElement('div'); meta.className = 'meta';
    meta.textContent = `${countWords(s.text)} chữ · ~${(countWords(s.text) / 3.4).toFixed(1)}s`;
    ta.addEventListener('input', () => meta.textContent = `${countWords(ta.value)} chữ · ~${(countWords(ta.value) / 3.4).toFixed(1)}s`);
    mid.append(hl, ta, meta);
    const act = document.createElement('div'); act.className = 'act';
    const up = btn('↑', () => { if (i > 0) { [sc.scenes[i - 1], sc.scenes[i]] = [sc.scenes[i], sc.scenes[i - 1]]; state.voice = null; renderScenes(); } });
    const del = btn('✕', () => { sc.scenes.splice(i, 1); state.voice = null; renderScenes(); });
    act.append(up, del);
    row.append(th, mid, act); box.appendChild(row);
  });
  updateCount();
  $('#btnRerender').classList.toggle('hidden', !state.voice);
}
function btn(t, fn) { const b = document.createElement('button'); b.className = 'sm ghost'; b.textContent = t; b.onclick = fn; return b; }
function countWords(t) { return (t.trim().match(/\S+/g) || []).length; }
function updateCount() {
  const n = state.script.scenes.reduce((a, s) => a + countWords(s.text), 0);
  $('#wordCount').textContent = `${state.script.scenes.length} cảnh · ${n} chữ · ước tính ${Math.round(n / 3.4 + OUTRO)} giây`;
}
$('#btnAddScene').onclick = () => { state.script.scenes.push({ text: '', headline: '', image: -1 }); state.voice = null; renderScenes(); };

// ---------------------------------------------------------------- TTS
let AC = null;
function audioCtx() { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); return AC; }
function b64ToBytes(b64) { const bin = atob(b64); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }

async function decodeAny(bytes, mime = '') {
  const head = String.fromCharCode(...bytes.slice(0, 4));
  if (/wav|mpeg|mp3|ogg|opus|webm|aac/i.test(mime) || head === 'RIFF' || head.startsWith('ID3') || head === 'OggS') {
    return await audioCtx().decodeAudioData(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  }
  // PCM 16-bit little endian (audio/L16;rate=24000)
  const rate = parseInt((mime.match(/rate=(\d+)/) || [])[1]) || 24000;
  const n = Math.floor(bytes.byteLength / 2);
  const buf = audioCtx().createBuffer(1, n, rate);
  const ch = buf.getChannelData(0), dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  for (let i = 0; i < n; i++) ch[i] = dv.getInt16(i * 2, true) / 32768;
  return buf;
}

async function geminiTTS(text) {
  const style = S.ttsStyle.trim();
  const prompt = style ? `Read aloud in Vietnamese with a ${S.accent} accent, as a ${style}:\n\n${text}` : text;
  const j = await gemini(S.ttsModel, {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: S.voice } } } },
  }, 4);
  const part = (j.candidates?.[0]?.content?.parts || []).find(p => p.inlineData?.data);
  if (!part) throw new Error('Gemini TTS không trả về âm thanh. ' + (j.candidates?.[0]?.finishReason || ''));
  return await decodeAny(b64ToBytes(part.inlineData.data), part.inlineData.mimeType || '');
}

async function elevenTTS(text) {
  if (!S.elevenKey || !S.elevenVoice) throw new Error('Cần ElevenLabs API key và Voice ID (⚙ Cài đặt).');
  const body = { text, model_id: S.elevenModel };
  if (/flash_v2_5|turbo_v2_5/.test(S.elevenModel)) body.language_code = 'vi';
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(S.elevenVoice)}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST', headers: { 'xi-api-key': S.elevenKey, 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error('ElevenLabs: ' + (j.detail?.message || j.detail || r.status));
  const buffer = await decodeAny(b64ToBytes(j.audio_base64), 'audio/mpeg');
  return { buffer, alignment: j.alignment || j.normalized_alignment };
}

async function fptTTS(text) {
  if (!S.fptKey) throw new Error('Cần FPT.AI API key (⚙ Cài đặt → Giọng đọc → FPT.AI). Lấy tại console.fpt.ai.');
  const r = await fetch('https://api.fpt.ai/hmi/tts/v5', {
    method: 'POST',
    headers: { api_key: S.fptKey, voice: S.fptVoice || 'leminh', speed: String(S.fptSpeed || 0), format: 'mp3' },
    body: text,
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error('FPT.AI: ' + (j.message || r.status));
  const link = j.async;
  // file được tạo bất đồng bộ (5 giây – 2 phút): hỏi lại đến khi có
  const tryGet = async u => { const x = await fetch(u, { cache: 'no-store' }); if (!x.ok) throw new Error(x.status); const b = new Uint8Array(await x.arrayBuffer()); if (b.length < 1000) throw new Error('chưa xong'); return b; };
  for (let i = 0; i < 40; i++) {
    await sleep(i < 3 ? 2000 : 3000);
    try { return await decodeAny(await tryGet(link), 'audio/mpeg'); }
    catch {
      try { return await decodeAny(await tryGet('https://corsproxy.io/?url=' + encodeURIComponent(link)), 'audio/mpeg'); } catch {}
    }
  }
  throw new Error('FPT.AI tạo giọng quá lâu, thử lại sau.');
}

// gọi giọng đọc cho 1 đoạn chữ theo nhà cung cấp đang chọn (Gemini / FPT)
function ttsOne(text) { return S.ttsProvider === 'fpt' ? fptTTS(text) : geminiTTS(text); }

function concatBuffers(bufs, gap = 0.22) {
  const rate = bufs[0].sampleRate, g = Math.round(gap * rate);
  const total = bufs.reduce((a, b) => a + b.length, 0) + g * (bufs.length - 1);
  const out = audioCtx().createBuffer(1, total, rate), o = out.getChannelData(0);
  const marks = []; let p = 0;
  bufs.forEach((b, i) => {
    const src = b.getChannelData(0); o.set(src, p);
    marks.push({ start: p / rate, end: (p + b.length) / rate }); p += b.length + (i < bufs.length - 1 ? g : 0);
  });
  return { buffer: out, marks };
}

// ---------------------------------------------------------------- timing / caption sync
function tokenize(scenes) {
  const words = []; let full = '';
  scenes.forEach((s, si) => {
    if (si) full += '\n\n';
    const re = /\S+/g; let m;
    while ((m = re.exec(s.text))) words.push({ w: m[0], scene: si, off: full.length + m.index });
    full += s.text;
  });
  return { words, full };
}
function wordWeight(w) {
  const core = w.replace(/[^\p{L}\p{N}]/gu, '');
  let x = 1;
  const digits = (core.match(/\d/g) || []).length;
  if (digits) x = Math.max(1, digits * 0.9);
  else if (core.length > 7) x = 1.2;
  if (/[,;:]$/.test(w)) x += 0.55;
  if (/[.!?…]$/.test(w)) x += 0.9;
  return x;
}
function rmsFrames(buf, hop = 0.02) {
  const d = buf.getChannelData(0), n = Math.round(buf.sampleRate * hop), out = [];
  for (let i = 0; i + n <= d.length; i += n) { let s = 0; for (let k = i; k < i + n; k++) s += d[k] * d[k]; out.push(Math.sqrt(s / n)); }
  return out;
}
function silences(buf) {
  const hop = 0.02, r = rmsFrames(buf, hop);
  const sorted = [...r].sort((a, b) => a - b), peak = sorted[Math.floor(sorted.length * 0.95)] || 0.1;
  const thr = Math.max(0.004, peak * 0.07);
  let first = r.findIndex(v => v > thr), last = r.length - 1; while (last > 0 && r[last] <= thr) last--;
  const runs = []; let st = -1;
  for (let i = Math.max(0, first); i <= last; i++) {
    if (r[i] <= thr) { if (st < 0) st = i; } else if (st >= 0) { if (i - st >= 4) runs.push({ a: st * hop, b: i * hop }); st = -1; }
  }
  return { start: Math.max(0, first) * hop, end: (last + 1) * hop, runs };
}

// Tính thời gian từng chữ + mốc cảnh
function computeTiming(scenes, buffer, opts = {}) {
  const { words, full } = tokenize(scenes);
  const nS = scenes.length;
  let sceneMarks = opts.marks || null;

  if (opts.alignment) {
    // ElevenLabs: thời gian chính xác theo ký tự
    const st = opts.alignment.character_start_times_seconds, en = opts.alignment.character_end_times_seconds;
    const chars = opts.alignment.characters || [];
    const ok = chars.join('') === full || chars.length === full.length;
    if (ok) {
      words.forEach(w => { w.start = st[w.off] ?? 0; w.end = en[Math.min(w.off + w.w.length - 1, en.length - 1)] ?? w.start + 0.3; });
      sceneMarks = scenes.map((_, si) => { const ws = words.filter(w => w.scene === si); return { start: ws[0]?.start ?? 0, end: ws.at(-1)?.end ?? 0 }; });
    }
  }
  if (!words.every(w => w.start != null)) {
    const sil = silences(buffer);
    if (!sceneMarks) {
      // ước lượng theo trọng số rồi bắt vào khoảng lặng gần nhất
      const sw = scenes.map((_, si) => words.filter(w => w.scene === si).reduce((a, w) => a + wordWeight(w.w), 0) + 1.2);
      const tot = sw.reduce((a, b) => a + b, 0), span = sil.end - sil.start;
      const bounds = [sil.start]; let acc = 0;
      for (let i = 0; i < nS - 1; i++) {
        acc += sw[i]; const est = sil.start + span * acc / tot;
        let best = null, bestScore = -1e9;
        for (const r of sil.runs) {
          const mid = (r.a + r.b) / 2, len = r.b - r.a, dt = Math.abs(mid - est);
          if (dt > 1.6 || mid <= bounds.at(-1) + 0.6) continue;
          const sc = len * 3 - dt; if (sc > bestScore) { bestScore = sc; best = r; }
        }
        bounds.push(best ? (best.a + best.b) / 2 : est);
      }
      bounds.push(sil.end);
      sceneMarks = scenes.map((_, i) => ({ start: bounds[i], end: bounds[i + 1] }));
    }
    scenes.forEach((_, si) => {
      const ws = words.filter(w => w.scene === si); if (!ws.length) return;
      const m = sceneMarks[si];
      // bỏ khoảng lặng đầu/cuối cảnh
      let a = m.start, b = m.end;
      for (const r of sil.runs) { if (r.a <= a + 0.05 && r.b > a && r.b < b) a = r.b; if (r.b >= b - 0.05 && r.a < b && r.a > a) b = r.a; }
      const tw = ws.reduce((x, w) => x + wordWeight(w.w), 0); let t = a;
      ws.forEach(w => { const d = (b - a) * wordWeight(w.w) / tw; w.start = t; w.end = t + d * 0.92; t += d; });
    });
  }
  // mốc hiển thị cảnh: liền nhau, cảnh đầu từ 0
  const vis = sceneMarks.map((m, i) => ({ start: i === 0 ? 0 : (sceneMarks[i - 1].end + m.start) / 2 }));
  vis.forEach((v, i) => v.end = i < nS - 1 ? vis[i + 1].start : buffer.duration + 0.4);
  const shift = x => x + VOICE_OFFSET;
  words.forEach(w => { w.start = shift(w.start); w.end = shift(w.end); });
  vis.forEach((v, i) => { v.start = i === 0 ? 0 : shift(v.start); v.end = shift(v.end); });
  return { words, scenes: vis, voiceEnd: shift(buffer.duration), duration: shift(buffer.duration) + 0.35 + OUTRO };
}

function buildTimelineEstimate() {
  // dùng cho xem trước trước khi có giọng
  const sc = state.script?.scenes || [];
  let t = 0; const words = [], scenes = [];
  sc.forEach((s, si) => {
    const st = t; (s.text.match(/\S+/g) || []).forEach(w => { const d = wordWeight(w) / 3.4; words.push({ w, scene: si, start: t, end: t + d * 0.92 }); t += d; });
    scenes.push({ start: st, end: t + 0.2 }); t += 0.2;
  });
  return { words, scenes, voiceEnd: t, duration: t + OUTRO };
}

// ---------------------------------------------------------------- render pipeline
$('#btnRender').onclick = () => produce(false);
$('#btnRerender').onclick = () => produce(true);

async function produce(keepVoice) {
  const sc = state.script; if (!sc?.scenes?.length) return;
  if (sc.scenes.some(s => !s.text.trim())) return alert('Có cảnh chưa có lời đọc.');
  busy(true); resetPipe(['tts', 'sync', 'mix', 'render']);
  $('#dl').classList.add('hidden'); $('#dlAudio').classList.add('hidden');
  $('#out').classList.add('hidden'); $('#stage').classList.remove('hidden');
  try {
    const key = JSON.stringify([sc.scenes.map(s => s.text), S.ttsProvider, S.ttsModel, S.voice, S.accent, S.ttsStyle, S.ttsMode, S.elevenVoice, S.elevenModel, S.fptVoice, S.fptSpeed]);
    if (!keepVoice || !state.voice || state.voice.key !== key) {
      pipe('tts', 'run'); status('Đang tạo giọng đọc AI…', 0.45);
      let buffer, timing;
      if (S.ttsProvider === 'eleven') {
        const { full } = tokenize(sc.scenes);
        const r = await elevenTTS(full); buffer = r.buffer;
        pipe('tts', 'done'); pipe('sync', 'run');
        timing = computeTiming(sc.scenes, buffer, { alignment: r.alignment });
      } else if (S.ttsMode === 'scene') {
        const bufs = [];
        for (let i = 0; i < sc.scenes.length; i++) {
          status(`Giọng đọc cảnh ${i + 1}/${sc.scenes.length}…`, 0.45 + 0.15 * i / sc.scenes.length);
          bufs.push(await ttsOne(sc.scenes[i].text));
        }
        const c = concatBuffers(bufs); buffer = c.buffer;
        pipe('tts', 'done'); pipe('sync', 'run');
        timing = computeTiming(sc.scenes, buffer, { marks: c.marks });
      } else {
        const { full } = tokenize(sc.scenes);
        buffer = await ttsOne(full);
        pipe('tts', 'done'); pipe('sync', 'run');
        timing = computeTiming(sc.scenes, buffer);
      }
      const expect = sc.scenes.reduce((a, s) => a + countWords(s.text), 0) / 3.4;
      log(`Giọng đọc: ${buffer.duration.toFixed(1)}s (dự kiến ~${expect.toFixed(0)}s).`, 'o');
      if (buffer.duration < expect * 0.5) log('Giọng đọc ngắn bất thường – có thể AI đọc thiếu. Thử chế độ “Từng cảnh”.', 'w');
      state.voice = { buffer, timing, key };
      pipe('sync', 'done');
      const wav = encodeWav(buffer); const a = $('#dlAudio'); a.href = URL.createObjectURL(wav); a.classList.remove('hidden');
    } else { pipe('tts', 'done'); pipe('sync', 'done'); log('Dùng lại giọng đọc cũ.'); }

    pipe('mix', 'run'); status('Trộn giọng đọc và nhạc nền…', 0.62);
    const tl = state.voice.timing;
    const mixed = await mixAudio(state.voice.buffer, tl.duration);
    pipe('mix', 'done');

    pipe('render', 'run'); status('Chuẩn bị ảnh…', 0.64);
    await Promise.all(sc.scenes.map(s => s.image >= 0 ? ensureImage(state.images[s.image]) : null));
    await document.fonts.load(`800 72px ${FONT}`); await document.fonts.load(`600 40px ${FONT}`);
    const blob = await renderMp4(tl, mixed, p => status(`Đang dựng video… ${Math.round(p * 100)}%`, 0.65 + 0.35 * p));
    pipe('render', 'done');
    const url = URL.createObjectURL(blob);
    const v = $('#out'); v.src = url; v.classList.remove('hidden'); $('#stage').classList.add('hidden');
    const dl = $('#dl'); dl.href = url; dl.download = slug(sc.title || state.article.title) + '.mp4'; dl.classList.remove('hidden');
    status(`Xong! Video ${tl.duration.toFixed(1)}s · ${(blob.size / 1e6).toFixed(1)} MB`, 1);
    log('Hoàn tất video.', 'o');
    showCaption();
    $('#btnRerender').classList.remove('hidden');
  } catch (e) {
    console.error(e); status('Lỗi: ' + e.message, 0); log(e.message, 'e'); alert(e.message);
    ['tts', 'sync', 'mix', 'render'].forEach(k => { if ($(`#pipe [data-k="${k}"]`).classList.contains('run')) pipe(k, ''); });
  } finally { busy(false); }
}

function slug(t) { return (t || 'video').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 60) || 'video'; }

function showCaption() {
  const sc = state.script;
  const txt = `${sc.title}\n\n${sc.caption || ''}\n\nNguồn: ${state.article.site}${state.article.url ? ' – ' + state.article.url : ''}\n\n${(sc.hashtags || []).join(' ')}`;
  $('#postCaption').textContent = txt; $('#step4').classList.remove('hidden');
  $('#btnCopyCap').onclick = () => navigator.clipboard.writeText(txt).then(() => log('Đã copy caption.', 'o'));
}

async function mixAudio(voice, duration) {
  const rate = 48000, len = Math.ceil(duration * rate);
  const oc = new OfflineAudioContext(2, len, rate);
  const v = oc.createBufferSource(); v.buffer = voice;
  const vg = oc.createGain(); vg.gain.value = 1.0; v.connect(vg).connect(oc.destination); v.start(VOICE_OFFSET);
  if (state.bgm && S.bgmVol > 0) {
    try {
      const mb = await oc.decodeAudioData(state.bgm.slice(0));
      const m = oc.createBufferSource(); m.buffer = mb; m.loop = true;
      const g = oc.createGain(); const vol = S.bgmVol;
      g.gain.setValueAtTime(0, 0); g.gain.linearRampToValueAtTime(vol, 0.6);
      g.gain.setValueAtTime(vol, Math.max(0.7, duration - OUTRO)); g.gain.linearRampToValueAtTime(vol * 2.2, duration - OUTRO + 0.4);
      g.gain.setValueAtTime(vol * 2.2, duration - 1); g.gain.linearRampToValueAtTime(0, duration);
      m.connect(g).connect(oc.destination); m.start(0);
    } catch { log('Không đọc được file nhạc nền, bỏ qua.', 'w'); }
  }
  return await oc.startRendering();
}

function encodeWav(buf) {
  const ch = buf.getChannelData(0), n = ch.length, rate = buf.sampleRate;
  const ab = new ArrayBuffer(44 + n * 2), dv = new DataView(ab);
  const ws = (o, s) => [...s].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
  ws(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); ws(8, 'WAVE'); ws(12, 'fmt '); dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, rate, true); dv.setUint32(28, rate * 2, true);
  dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, ch[i])) * 32767, true);
  return new Blob([ab], { type: 'audio/wav' });
}

let MB = null;
async function renderMp4(tl, audio, onProgress) {
  MB = MB || await import('./lib/mediabunny.min.mjs');
  if (!('VideoEncoder' in window)) throw new Error('Trình duyệt chưa hỗ trợ WebCodecs. Hãy dùng Chrome/Edge bản mới trên máy tính.');
  let format;
  try { format = new MB.Mp4OutputFormat({ fastStart: 'in-memory' }); } catch { format = new MB.Mp4OutputFormat(); }
  const vSup = format.getSupportedVideoCodecs(), aSup = format.getSupportedAudioCodecs();
  const vcodec = await MB.getFirstEncodableVideoCodec(['avc', 'hevc', 'vp9', 'av1'].filter(c => vSup.includes(c)), { width: W, height: H });
  const acodec = await MB.getFirstEncodableAudioCodec(['aac', 'opus'].filter(c => aSup.includes(c)));
  if (!vcodec) throw new Error('Máy không mã hoá được video 1080×1920.');
  if (!acodec) throw new Error('Trình duyệt không mã hoá được âm thanh (AAC/Opus).');
  log(`Mã hoá: video ${vcodec}, âm thanh ${acodec}.`);
  const output = new MB.Output({ format, target: new MB.BufferTarget() });
  const canvas = $('#stage');
  const vs = new MB.CanvasSource(canvas, { codec: vcodec, quality: MB.QUALITY_HIGH, keyFrameInterval: 2 });
  output.addVideoTrack(vs, { frameRate: FPS });
  const as = new MB.AudioBufferSource({ codec: acodec, quality: MB.QUALITY_HIGH });
  output.addAudioTrack(as);
  await output.start();
  await as.add(audio);
  const frames = Math.ceil(tl.duration * FPS);
  for (let f = 0; f < frames; f++) {
    drawFrame(f / FPS, tl);
    await vs.add(f / FPS, 1 / FPS);
    if (f % 10 === 0) { onProgress(f / frames); await sleep(0); }
  }
  await output.finalize();
  return new Blob([output.target.buffer], { type: 'video/mp4' });
}

// ---------------------------------------------------------------- drawing
const ctx = $('#stage').getContext('2d', { alpha: false });
const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

function coverDraw(c, img, x, y, w, h, zoom = 1, fx = 0.5, fy = 0.5) {
  const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
  const s = Math.max(w / iw, h / ih) * zoom, dw = iw * s, dh = ih * s;
  c.drawImage(img, x + (w - dw) * fx, y + (h - dh) * fy, dw, dh);
}
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); }
function wrap(c, text, maxW) {
  const words = text.split(/\s+/).filter(Boolean), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur); return lines;
}
function sceneImage(si) {
  const sc = state.script.scenes[si]; let im = state.images[sc?.image];
  if (!im?.el) {
    const ok = state.images.filter(x => x.el && x.on !== false); im = ok.length ? ok[si % ok.length] : null;
  }
  return im?.el ? im : null;
}

function drawSceneVisual(si, t, tl, alpha) {
  const sv = tl.scenes[si]; const im = sceneImage(si);
  const p = Math.min(1, Math.max(0, (t - sv.start) / Math.max(0.5, sv.end - sv.start)));
  const kind = si % 4;
  const zoom = kind === 0 ? 1 + 0.12 * p : kind === 1 ? 1.12 - 0.1 * p : 1.1;
  const fx = kind === 2 ? 0.2 + 0.6 * p : kind === 3 ? 0.8 - 0.6 * p : 0.5;
  ctx.save(); ctx.globalAlpha = alpha;
  if (!im) {
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, S.color); g.addColorStop(1, '#111');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  } else if (S.layout === 'full') {
    coverDraw(ctx, im.el, 0, 0, W, H, zoom, fx, 0.5);
  } else {
    ctx.drawImage(im.blur, 0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
    const bx = 40, by = 340, bw = W - 80, bh = 960;
    ctx.save(); rr(ctx, bx, by, bw, bh, 28); ctx.clip();
    coverDraw(ctx, im.el, bx, by, bw, bh, zoom, fx, 0.5);
    ctx.restore();
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.14)'; rr(ctx, bx, by, bw, bh, 28); ctx.stroke();
  }
  ctx.restore();
}

function drawFrame(t, tl) {
  if (!state.script || !tl.scenes.length) return;
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const n = tl.scenes.length;
  let si = tl.scenes.findIndex(s => t >= s.start && t < s.end); if (si < 0) si = t < tl.scenes[0].start ? 0 : n - 1;
  const outroStart = tl.voiceEnd + 0.35;

  // nền + ảnh, chuyển cảnh mờ dần
  const tin = t - tl.scenes[si].start, X = 0.35;
  if (si > 0 && tin < X) { drawSceneVisual(si - 1, t, tl, 1); drawSceneVisual(si, t, tl, ease(tin / X)); }
  else drawSceneVisual(si, t, tl, 1);

  // dải tối dưới cho phụ đề
  const g = ctx.createLinearGradient(0, H * 0.58, 0, H);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.85)');
  ctx.fillStyle = g; ctx.fillRect(0, H * 0.58, W, H * 0.42);
  const g2 = ctx.createLinearGradient(0, 0, 0, 360); g2.addColorStop(0, 'rgba(0,0,0,0.75)'); g2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 360);

  // thanh tiến độ
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(0, 0, W, 8);
  ctx.fillStyle = S.color; ctx.fillRect(0, 0, W * Math.min(1, t / tl.duration), 8);

  // badge kênh + nguồn
  ctx.font = `800 34px ${FONT}`; ctx.textBaseline = 'middle';
  const name = (S.channel || 'Tin nhanh').toUpperCase(); const nw = ctx.measureText(name).width;
  ctx.fillStyle = S.color; rr(ctx, 48, 52, nw + 48, 62, 14); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillText(name, 72, 84);
  ctx.font = `500 28px ${FONT}`; ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.textAlign = 'right';
  ctx.fillText('Nguồn: ' + (state.article?.site || ''), W - 48, 84); ctx.textAlign = 'left';

  // headline
  const sc = state.script.scenes[si];
  if (sc?.headline && t < outroStart) {
    const a = ease(tin / 0.4), dy = (1 - a) * 30;
    const big = si === 0;
    ctx.font = `900 ${big ? 76 : 64}px ${FONT}`;
    const lines = wrap(ctx, sc.headline.toUpperCase(), W - 140).slice(0, 2);
    const lh = big ? 90 : 78; let y = 150 + dy;
    ctx.globalAlpha = a;
    lines.forEach((ln, i) => {
      const lw = ctx.measureText(ln).width;
      if (big) { ctx.fillStyle = S.color; rr(ctx, 48, y + i * lh - 4, lw + 44, lh - 6, 12); ctx.fill(); }
      ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = big ? 0 : 14;
      ctx.fillText(ln, 70, y + i * lh + lh / 2 - 6);
      ctx.shadowBlur = 0;
    });
    ctx.globalAlpha = 1;
  }

  // phụ đề karaoke
  if (t < outroStart) drawCaptions(t, tl);

  // outro
  if (t >= outroStart) {
    const a = ease((t - outroStart) / 0.5);
    ctx.fillStyle = `rgba(0,0,0,${0.75 * a})`; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = a; ctx.textAlign = 'center';
    ctx.fillStyle = S.color; rr(ctx, W / 2 - 110, H / 2 - 260, 220, 220, 50); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = `900 120px ${FONT}`; ctx.fillText((S.channel || 'T')[0].toUpperCase(), W / 2, H / 2 - 145);
    ctx.font = `900 84px ${FONT}`; ctx.fillText(S.channel || '', W / 2, H / 2 + 40);
    ctx.font = `600 42px ${FONT}`; ctx.fillStyle = 'rgba(255,255,255,0.88)';
    wrap(ctx, S.outro || '', W - 200).slice(0, 3).forEach((ln, i) => ctx.fillText(ln, W / 2, H / 2 + 130 + i * 58));
    ctx.textAlign = 'left'; ctx.globalAlpha = 1;
  }
}

function drawCaptions(t, tl) {
  const words = tl.words; if (!words.length) return;
  let wi = words.findIndex(w => t < w.end); if (wi < 0) wi = words.length - 1;
  if (t < words[wi].start && wi > 0 && t - words[wi - 1].end < 0.6) wi--; // giữ chữ trước trong khoảng nghỉ ngắn
  if (t < words[0].start - 0.1) return;
  // gom cụm: tối đa 6 chữ, cắt ở dấu câu, không vượt cảnh
  const groups = []; let cur = [];
  words.forEach((w, i) => {
    if (cur.length && (cur.length >= 6 || words[cur.at(-1)].scene !== w.scene)) { groups.push(cur); cur = []; }
    cur.push(i);
    if (/[,.!?;:…]$/.test(w.w) && cur.length >= 2) { groups.push(cur); cur = []; }
  });
  if (cur.length) groups.push(cur);
  const grp = groups.find(gp => gp.includes(wi)); if (!grp) return;
  const lastEnd = words[grp.at(-1)].end; if (t > lastEnd + 0.8) return;

  ctx.font = `800 70px ${FONT}`; ctx.textBaseline = 'middle';
  const space = ctx.measureText(' ').width, maxW = W - 140;
  const items = grp.map(i => ({ i, ww: ctx.measureText(words[i].w).width }));
  const widthOf = arr => arr.reduce((a, x, k) => a + x.ww + (k ? space : 0), 0);
  let lines;
  if (widthOf(items) <= maxW) lines = [items];
  else {
    // chia 2 dòng cân nhau, tránh lẻ 1 chữ
    let best = null;
    for (let k = 1; k < items.length; k++) {
      const a = widthOf(items.slice(0, k)), b = widthOf(items.slice(k));
      if (a > maxW || b > maxW) continue;
      const sc = Math.max(a, b); if (!best || sc < best.sc) best = { k, sc };
    }
    if (best) lines = [items.slice(0, best.k), items.slice(best.k)];
    else { lines = []; let cur = []; items.forEach(it => { if (cur.length && widthOf([...cur, it]) > maxW) { lines.push(cur); cur = []; } cur.push(it); }); if (cur.length) lines.push(cur); }
  }
  lines = lines.map(line => ({ line, lw: widthOf(line) }));
  const lh = 92, baseY = 1470 - (lines.length - 1) * lh / 2;
  lines.forEach((L, li) => {
    let x = (W - L.lw) / 2; const y = baseY + li * lh;
    L.line.forEach(({ i, ww }) => {
      const w = words[i], active = i === wi && t >= w.start - 0.05;
      ctx.lineJoin = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(0,0,0,0.9)';
      if (active) {
        ctx.strokeText(w.w, x, y); ctx.fillStyle = S.hl; ctx.fillText(w.w, x, y);
      } else {
        ctx.strokeText(w.w, x, y); ctx.fillStyle = i < wi ? '#ffffff' : 'rgba(255,255,255,0.78)'; ctx.fillText(w.w, x, y);
      }
      x += ww + space;
    });
  });
}

// ---------------------------------------------------------------- init
(async function init() {
  checkKey();
  const b = await idbGet('bgm'); if (b?.data) { state.bgm = b.data; $('#bgmName').textContent = 'Nhạc nền: ' + b.name; }
  ctx.fillStyle = '#111'; ctx.fillRect(0, 0, W, H);
  await document.fonts.load(`800 72px ${FONT}`).catch(() => {});
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.font = `700 54px ${FONT}`; ctx.textAlign = 'center';
  ctx.fillText('Dán link bài báo', W / 2, H / 2 - 30); ctx.font = `500 40px ${FONT}`; ctx.fillText('để bắt đầu', W / 2, H / 2 + 40); ctx.textAlign = 'left';
  const q = new URLSearchParams(location.search).get('url'); if (q) { $('#url').value = q; }
  log('Sẵn sàng. Cần Chrome/Edge bản mới trên máy tính để dựng MP4.');
})();

// cho kiểm thử tự động
window.__tv = { state, S, computeTiming, renderMp4, drawFrame, mixAudio, buildTimelineEstimate, ensureImage, renderScenes, decodeAny };
