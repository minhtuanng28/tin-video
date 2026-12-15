import {test} from 'node:test';
import assert from 'node:assert/strict';
import {planTools, evidence, pairBoxes, matchWarning} from '../studio.js';

test('Tôn trọng công cụ tắt và nguồn BĐS',()=>{
  const settings={webImages:true,smartTools:true,visionMatch:true};
  assert.deepEqual(planTools(settings,[{}],[{on:true}],false),{vision:false,web:false,retry:false});
  assert.equal(planTools(settings,[{}],[],true).web,false);
  assert.equal(planTools({...settings,visionMatch:false},[{}],[],false).vision,false);
  assert.equal(planTools(settings,[{},{}],[],false).web,true);
});
test('Không ghép nguồn tùy ý cho câu không có dẫn chứng',()=>{
  const data={groundingChunks:[{web:{uri:'https://example.org',title:'A'}},{web:{uri:'javascript:alert(1)'}}],
    groundingSupports:[0,1,5,0].map(i=>({segment:{text:'Ý '+i},groundingChunkIndices:[i]}))};
  assert.deepEqual(evidence({groundingMetadata:data}),[{text:'Ý 0',title:'A',url:'https://example.org'}]);
  assert.deepEqual(evidence({}),[]);
});
test('Đổi lời, ảnh kho và thiếu bằng chứng đều phải duyệt',()=>{
  const scene={image:0,text:'A',match:{id:0,text:'A',score:9,supported:true}};
  assert.equal(matchWarning(scene,{on:true}),'');
  assert.ok(matchWarning(scene,{on:true,web:true}));
  assert.ok(matchWarning({...scene,text:'B'},{on:true}));
  assert.ok(matchWarning({...scene,image:1},{on:true}));
  scene.match.supported=false;
  assert.ok(matchWarning(scene,{on:true}));
});
test('Ảnh ngang xếp tầng, ảnh dọc đặt cạnh nhau',()=>{
  const a={width:1600,height:900},b={width:600,height:1200};
  assert.equal(pairBoxes(a,a,0,0,1080,960,12)[1].y,486);
  assert.equal(pairBoxes(b,b,0,0,1080,960,12)[1].x,546);
});
