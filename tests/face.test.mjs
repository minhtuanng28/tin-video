import test from 'node:test';
import assert from 'node:assert/strict';
import { faceOf } from '../face.js';
test('chọn biểu cảm theo vị trí, lời đọc và lựa chọn trong kịch bản', () => {
  assert.equal(faceOf({ text: 'x' }, 0, 5), 'bat-ngo');
  assert.equal(faceOf({ text: 'x' }, 4, 5), 'thich');
  assert.equal(faceOf({ text: 'Nhưng công cụ còn mới, hãy đọc kỹ.' }, 2, 5), 'nghi');
  assert.equal(faceOf({ text: 'Watch out: it is still new.' }, 2, 5), 'nghi');
  assert.equal(faceOf({ text: 'Trước đây phải làm thủ công cả ngày.' }, 1, 5), 'ngan');
  assert.equal(faceOf({ text: 'Gõ lệnh.', viz: { type: 'terminal' } }, 1, 5), 'ranh');
  assert.equal(faceOf({ text: 'Nó vẽ bản đồ.' }, 1, 5), 'cuoi');
  assert.equal(faceOf({ text: 'x', mat: 'ngan' }, 0, 5), 'ngan');
  assert.equal(faceOf({ text: 'x', mat: 'sai' }, 0, 5), 'bat-ngo');
});
