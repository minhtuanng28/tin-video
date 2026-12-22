// Dây chuyền model viết chữ: Gemini trước, bí thì chuyển sang nguồn dự phòng kiểu OpenAI (OpenRouter, Groq, OpenAI hoặc cổng tự nhập).
export const PRESETS = {
  openrouter: { name: 'OpenRouter', base: 'https://openrouter.ai/api/v1', model: 'openrouter/free', page: 'https://openrouter.ai/keys', note: 'Nhiều model miễn phí trong một key.' },
  groq: { name: 'Groq', base: 'https://api.groq.com/openai/v1', model: 'openai/gpt-oss-120b', page: 'https://console.groq.com/keys', note: 'Nhanh, miễn phí mỗi ngày. Bài quá dài có thể vượt hạn mức mỗi phút.' },
  openai: { name: 'OpenAI', base: 'https://api.openai.com/v1', model: 'gpt-6.2-sol', page: 'https://platform.openai.com/api-keys', note: 'Trả phí theo token.' },
  custom: { name: 'Cổng khác', base: '', model: '', page: '', note: 'Dán địa chỉ gốc (kết thúc bằng /v1). Cổng trung gian đọc được mọi nội dung bạn gửi và có thể trả model khác với tên ghi. Nên xếp cuối.' },
};
export const GEMINI = { id: 'gemini', name: 'Gemini', on: true };

/** Dây chuyền luôn có đúng một mục Gemini; bỏ mục trùng hoặc hỏng. */
export function cleanChain(list) {
  const seen = new Set(), out = (Array.isArray(list) ? list : []).filter(x => x?.id && !seen.has(x.id) && seen.add(x.id));
  return seen.has('gemini') ? out : [{ ...GEMINI }, ...out];
}
export const ready = p => p.id === 'gemini' || (/^https:\/\/[^\s?#]+$/.test(p.base || '') && !!p.key && !!p.model);
export const hasImages = body => (body.contents || []).some(c => (c.parts || []).some(p => p.inlineData));
/** Cổng trung gian: mặc định chỉ được nhận tin công khai, trừ khi người dùng tự tắt. */
export const publicOnly = p => p.kind === 'custom' && p.publicOnly !== false;
/** Nguồn này làm được yêu cầu này không? Tra Google và đọc PDF chỉ Gemini làm được. */
export function canServe(p, body, isPrivate = false) {
  if (p.id === 'gemini') return true;
  if (isPrivate && publicOnly(p)) return false;
  if (body.tools?.length) return false;
  const files = (body.contents || []).flatMap(c => c.parts || []).filter(x => x.inlineData);
  return files.every(f => /^image\//.test(f.inlineData.mimeType || '')) && (!files.length || !!p.vision);
}

/** Đổi yêu cầu kiểu Gemini sang kiểu OpenAI. */
export function toOpenAI(body, model, json = true) {
  const g = body.generationConfig || {}, wantJson = g.responseMimeType === 'application/json', sys = (body.systemInstruction?.parts || []).map(p => p.text).join('\n');
  const rule = wantJson ? '\n\nCHỈ trả về một đối tượng JSON hợp lệ, không thêm chữ nào bên ngoài.' + (g.responseSchema ? ' Cấu trúc JSON (kiểu OpenAPI):\n' + JSON.stringify(g.responseSchema) : '') : '';
  const messages = sys || rule ? [{ role: 'system', content: (sys + rule).trim() }] : [];
  for (const c of body.contents || []) {
    const parts = (c.parts || []).map(p => p.inlineData ? { type: 'image_url', image_url: { url: `data:${p.inlineData.mimeType};base64,${p.inlineData.data}` } } : { type: 'text', text: p.text || '' });
    messages.push({ role: c.role === 'model' ? 'assistant' : 'user', content: parts.some(p => p.type === 'image_url') ? parts : parts.map(p => p.text).join('\n') });
  }
  return { model, messages, ...(wantJson && json ? { response_format: { type: 'json_object' } } : {}) };
}
/** Đổi câu trả lời kiểu OpenAI về kiểu Gemini để phần còn lại của app không phải sửa. */
export function fromOpenAI(j) {
  const m = j?.choices?.[0], raw = m?.message?.content, text = Array.isArray(raw) ? raw.map(x => x.text || '').join('') : String(raw || '');
  return { candidates: [{ content: { parts: [{ text: text.replace(/<think>[\s\S]*?<\/think>/g, '').trim() }] }, finishReason: m?.finish_reason || '' }] };
}
export class AiError extends Error { constructor(msg, status = 0) { super(msg); this.status = status; } }

export async function callOpenAI(p, body, { fetchFn = fetch, ms = 120000 } = {}) {
  const send = async json => {
    const ac = new AbortController(), timer = setTimeout(() => ac.abort(), ms);
    try {
      const r = await fetchFn(p.base.replace(/\/+$/, '') + '/chat/completions', { method: 'POST', signal: ac.signal, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + p.key }, body: JSON.stringify(toOpenAI(body, p.model, json)) });
      return { r, j: await r.json().catch(() => ({})) };
    } catch (e) { throw new AiError(e.name === 'AbortError' ? 'trả lời quá lâu' : 'không gọi được từ trình duyệt (cổng có thể chặn web)', 0); }
    finally { clearTimeout(timer); }
  };
  let { r, j } = await send(true);
  if (r.status === 400 && /response_format|json/i.test(JSON.stringify(j))) ({ r, j } = await send(false));
  if (!r.ok || j.error) throw new AiError(String(j.error?.message || j.error || j.message || 'HTTP ' + r.status).slice(0, 220), r.ok ? 502 : r.status);
  const out = fromOpenAI(j); if (!out.candidates[0].content.parts[0].text) throw new AiError('trả lời rỗng', 502);
  return out;
}
export async function listModels(p, fetchFn = fetch) {
  const r = await fetchFn(p.base.replace(/\/+$/, '') + '/models', { headers: p.key ? { Authorization: 'Bearer ' + p.key } : {} });
  if (!r.ok) throw new AiError('HTTP ' + r.status, r.status);
  const ids = ((await r.json()).data || []).map(m => m.id).filter(Boolean);
  return ids.sort((a, b) => /free/.test(b) - /free/.test(a) || a.localeCompare(b));
}

/** Nhớ nguồn nào vừa lỗi để lượt sau bỏ qua ngay, không chờ lại từ đầu. */
export class Rest {
  constructor(now = () => Date.now()) { this.map = new Map(); this.now = now; }
  put(id, status) { this.map.set(id, this.now() + ([401, 402, 403, 404].includes(status) ? 6 * 36e5 : status === 429 ? 10 * 6e4 : 3 * 6e4)); }
  off(id) { return (this.map.get(id) || 0) > this.now(); }
  clear(id) { id ? this.map.delete(id) : this.map.clear(); }
  /** Nguồn khoẻ đứng trước, nguồn đang nghỉ vẫn được thử sau cùng. */
  sort(ids) { return [...ids].sort((a, b) => this.off(a) - this.off(b)); }
}
/** Chạy lần lượt tới khi có nguồn trả lời. links: [{ id, name, run }] */
export async function runChain(links, rest, onSwitch = () => {}) {
  const errs = [], order = rest.sort(links.map(l => l.id)).map(id => links.find(l => l.id === id));
  for (const [i, l] of order.entries()) {
    try { const out = await l.run(); rest.clear(l.id); return { out, by: l }; }
    catch (e) { if (order.length === 1) throw e; rest.put(l.id, e.status || 0); errs.push(`${l.name}: ${e.message}`); if (order[i + 1]) onSwitch(l, order[i + 1], e); }
  }
  throw new Error('Tất cả nguồn AI đều không dùng được. ' + errs.join(' · '));
}
