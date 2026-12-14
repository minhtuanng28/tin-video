import test from 'node:test';
import assert from 'node:assert/strict';
import {speechTokens, subtitleWords} from '../subtitles.js';
const words = ['A','B','C','D'].map((w,i)=>({scene:i===3?1:0,w,start:i,end:i+1}));
for(const subtitle of ['A X C','A B X C','A C','B C','A B','A B C D','X A B C','X']) {
  test('Sửa riêng phụ đề '+subtitle,()=>{
    const result=subtitleWords(words,[{subtitle},{}]);
    assert.equal(result.map(w=>w.w).join(' '),subtitle+' D');
    assert.equal(result.at(-1),words.at(-1));
    assert.equal(result[0].start,0);
    assert.equal(result.at(-2).end,3);
    assert.ok(result.every((w,i)=>w.end>w.start && (!i||w.start>=result[i-1].end)));
    assert.equal(words[1].w,'B');
  });
}

test('Tách tiếng Quan thoại theo chữ, giữ vị trí và dấu câu', () => {
  const tokens = speechTokens('今天，AI tools 很实用。', 'zh');
  assert.deepEqual(tokens.map(token => [token[0], token.index]), [
    ['今', 0], ['天，', 1], ['AI', 3], ['tools', 6], ['很', 12], ['实', 13], ['用。', 14],
  ]);
  const timed = tokens.map((token, i) => ({ w: token[0], scene: 0, start: i, end: i + 1 }));
  const corrected = subtitleWords(timed, [{ subtitle: '今天，AI tools 很好用。' }], 'zh');
  assert.equal(corrected.map((word, i) => (i && word.spaceBefore ? ' ' : '') + word.w).join(''), '今天，AI tools 很好用。');
  assert.equal(corrected.at(-1).end, timed.at(-1).end);
});
