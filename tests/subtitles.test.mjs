import test from 'node:test';
import assert from 'node:assert/strict';
import {subtitleWords} from '../subtitles.js';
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
