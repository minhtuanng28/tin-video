import test from 'node:test';
import assert from 'node:assert/strict';
import { photoRect, bestSource, sharpenEdges } from '../photo-fit.js';

test('Ảnh luôn nằm trọn trong khung, giữ tỷ lệ và vừa cạnh giới hạn', () => {
  for (const [iw, ih] of [[1920,1080],[1440,1440],[1080,1920],[320,180],[600,4000],[6000,500]]) {
    for (const [w,h] of [[1080,1920],[1080,1350],[1080,1080],[1920,1080],[1000.32,960]]) {
      for (const d of [-1,1]) for (let frame = 0; frame <= 120; frame++) {
        const r = photoRect(iw,ih,40,340,w,h,frame/120,d);
        assert.ok(r.x >= 40 && r.y >= 340);
        assert.ok(r.x+r.width <= 40+w+1e-6 && r.y+r.height <= 340+h+1e-6);
        assert.equal(r.width, iw*Math.min(w/iw,h/ih));
        assert.ok(Math.abs(r.width/r.height-iw/ih) < 1e-8);
      }
    }
  }
});

test('Chuyển động nhẹ, giữ kích thước và đứng yên khi đã khít khung', () => {
  const at = t => photoRect(1920,1080,0,0,1080,1920,t);
  assert.ok(at(0).y < at(1).y && at(1).y-at(0).y < 24);
  assert.equal(at(0).x,at(1).x);
  assert.deepEqual(photoRect(1080,1920,0,0,1080,1920,0),photoRect(1080,1920,0,0,1080,1920,1));
});

test('Ảnh nhỏ vẫn vừa chiều rộng khung dọc', () => {
  for (const [w,h] of [[192,108],[320,180],[240,240]]) {
    const r = photoRect(w,h,0,340,1080,961);
    assert.equal(r.width, w===h ? 961 : 1080);
    assert.equal(r.width/r.height,w/h);
  }
});

test('Ưu tiên ảnh lớn trong srcset, giữ đường dẫn cũ nếu không có', () => {
  assert.equal(bestSource('large.jpg 1600w, small.jpg 180w','thumb.jpg'),'large.jpg');
  assert.equal(bestSource('a.jpg 1x, b.jpg 2x','a.jpg'),'b.jpg');
  assert.equal(bestSource(null,'original.jpg'),'original.jpg');
});

test('Tăng nét giới hạn biên độ và giữ nguyên độ trong suốt', () => {
  const data = new Uint8ClampedArray(36).fill(255);
  data[16] = 150;
  sharpenEdges(data,3,3);
  assert.equal(data[16],136);
  assert.equal(data[19],255);
  assert.equal(data[0],255);
});
