import test from 'node:test';
import assert from 'node:assert/strict';
import { TRANH, TEN_TRANH, VE } from '../ve.js';
import { cleanViz, revealTimes } from '../graphics.js';

test('mỗi tranh có nét vẽ hợp lệ', () => {
  assert.ok(TEN_TRANH.length >= 60);
  for (const id of TEN_TRANH) for (const o of TRANH[id]) {
    assert.ok(o.d || o.text || o.steam || o.ring || o.knob, id);
    if (o.d) { assert.match(o.d, /^M/, id); assert.doesNotMatch(o.d, /NaN|undefined/, id); }
  }
});
test('cảnh tranh chỉ bật khi mẫu cho phép và hiện ngay đầu cảnh', () => {
  const v = { type: 've', items: [{ label: 'am-tra' }] };
  assert.equal(cleanViz(v, ['list']), null);
  assert.equal(cleanViz(v, ['ve']).items[0].label, 'am-tra');
  assert.deepEqual(revealTimes(v, [], { start: 2, end: 8 }), [2.35]);
});
test('bốn mẫu đổi màu không làm hỏng mã màu', () => {
  for (const id of TEN_TRANH) for (const o of TRANH[id]) for (const k in VE) for (const x of [o.fill, o.col]) if (/^#/.test(x || '')) { assert.match(VE[k].mau(x), /^#[\da-f]{6}$|^rgba/, id + ' ' + x); assert.match(VE[k].muc(x), /^#[\da-f]{6}$/, id + ' ' + x); }
});
