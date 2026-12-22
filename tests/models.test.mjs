import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanChain, canServe, toOpenAI, fromOpenAI, callOpenAI, Rest, runChain, ready } from '../models.js';
const body = { systemInstruction: { parts: [{ text: 'S' }] }, contents: [{ role: 'user', parts: [{ text: 'A' }] }], generationConfig: { responseMimeType: 'application/json', responseSchema: { type: 'OBJECT' } } };
const P = { id: 'x', base: 'https://a.b/v1/', key: 'k', model: 'm' };
test('đổi yêu cầu sang kiểu OpenAI, kèm cấu trúc JSON', () => {
  const o = toOpenAI(body, 'm'); assert.equal(o.messages.length, 2); assert.match(o.messages[0].content, /OBJECT/); assert.equal(o.response_format.type, 'json_object'); assert.equal(o.messages[1].content, 'A');
});
test('bỏ phần suy nghĩ trong câu trả lời', () => assert.equal(fromOpenAI({ choices: [{ message: { content: '<think>x</think>{"a":1}' } }] }).candidates[0].content.parts[0].text, '{"a":1}'));
test('không gửi việc nguồn không làm được', () => {
  assert.equal(canServe(P, { tools: [{}] }), false); const img = m => ({ contents: [{ parts: [{ inlineData: { mimeType: m, data: '' } }] }] });
  assert.equal(canServe(P, img('image/png')), false); assert.equal(canServe({ ...P, vision: true }, img('image/png')), true); assert.equal(canServe({ ...P, vision: true }, img('application/pdf')), false);
});
test('chỉ nhận địa chỉ https và luôn có Gemini', () => { assert.equal(ready({ ...P, base: 'http://a.b' }), false); assert.equal(ready(P), true); assert.deepEqual(cleanChain([P, P]).map(x => x.id), ['gemini', 'x']); });
test('không nhận response_format thì gọi lại bản thường', async () => {
  const seen = []; const f = async (u, o) => { const b = JSON.parse(o.body); seen.push(!!b.response_format); return b.response_format ? { ok: false, status: 400, json: async () => ({ error: { message: 'response_format not supported' } }) } : { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: '{}' } }] }) }; };
  await callOpenAI(P, body, { fetchFn: f }); assert.deepEqual(seen, [true, false]);
});
test('chuyển nguồn khi lỗi và nhớ nguồn lỗi', async () => {
  let now = 0, a = 0; const rest = new Rest(() => now), links = [{ id: 'g', name: 'G', run: async () => { a++; throw Object.assign(new Error('bận'), { status: 503 }); } }, { id: 'x', name: 'X', run: async () => 'ok' }];
  assert.equal((await runChain(links, rest)).out, 'ok'); await runChain(links, rest); assert.equal(a, 1); now = 4 * 6e4; await runChain(links, rest); assert.equal(a, 2);
});
test('mọi nguồn hỏng thì báo đủ lý do', async () => { const bad = id => ({ id, name: id, run: async () => { throw new Error('hỏng ' + id); } }); await assert.rejects(runChain([bad('a'), bad('b')], new Rest()), /hỏng a.*hỏng b/); });

test('cổng trung gian không nhận nội dung riêng', () => { const c = { ...P, kind: 'custom' }; assert.equal(canServe(c, body, true), false); assert.equal(canServe(c, body, false), true); assert.equal(canServe({ ...c, publicOnly: false }, body, true), true); assert.equal(canServe({ ...P, kind: 'groq' }, body, true), true); });
