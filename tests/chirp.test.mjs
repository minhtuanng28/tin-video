import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chunks,chirpAudio,voices} from '../chirp.js';
test('Google TTS giới hạn byte UTF-8 và giữ đủ chữ',()=>{
 const line='Thị trường bất động sản hôm nay. '.repeat(600).trim();
 const parts=chunks(line);
 assert.equal(parts.join(' '),line);
 assert.ok(parts.every(x=>Buffer.byteLength(x)<=4800));
});
test('Khóa riêng chỉ gửi trong header đến Google Cloud',async t=>{
 t.mock.method(globalThis,'fetch',async (url,opt)=>{
  assert.equal(url,'https://texttospeech.googleapis.com/v1/text:synthesize');
  assert.equal(opt.headers['X-Goog-Api-Key'],'fake-secret');
  assert.ok(!opt.body.includes('fake-secret'));
  assert.equal(JSON.parse(opt.body).voice.languageCode,'vi-VN');
  return Response.json({audioContent:'YWJj'});
 });
 await assert.rejects(chirpAudio('',voices[0].id,'Xin chào'));
 assert.equal(await chirpAudio('fake-secret',voices[0].id,'Xin chào'),'YWJj');
});
