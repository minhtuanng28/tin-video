import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const src = await readFile(new URL('../graphics.js', import.meta.url), 'utf8');
test('biểu tượng: sau M chỉ có một cặp toạ độ, phần sau phải ghi rõ lệnh l', () => {
  const blk = src.slice(src.indexOf('ICON_PATHS'), src.indexOf('\n};', src.indexOf('ICON_PATHS')));
  const bad = [...blk.matchAll(/M([^A-Za-z']*)/g)].filter(m => (m[1].match(/-?(?:\d*\.\d+|\d+)/g) || []).length > 2 && !m[0].startsWith('M3 3 2 14')).map(m => m[0]);
  assert.deepEqual(bad, []);
});
