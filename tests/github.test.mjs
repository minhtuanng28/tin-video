import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseRepo, risky, velocity, rank, commands, readmeImages, readmeText, fillRepoViz} from '../github.js';

const now = Date.parse('2026-12-22T00:00:00Z'), day = 864e5;
const repo = (name, stars, age, extra = {}) => ({name, stars, created:new Date(now-age*day).toISOString(), license:'MIT', ...extra});

test('Nhận link repo, không nhận trang khác',()=>{
  assert.equal(parseRepo('https://github.com/a-b/c.d/tree/main/x?y=1'),'a-b/c.d');
  assert.equal(parseRepo('https://github.com/a/b.git'),'a/b');
  assert.equal(parseRepo('a/b'),'a/b');
  for (const bad of ['https://github.com/topics/mcp','https://github.com/a','https://vnexpress.net/a/b','https://github.com.evil.io/a/b','javascript:a/b','']) assert.equal(parseRepo(bad),'',bad);
});
test('Loại công cụ tấn công nhưng giữ hackathon',()=>{
  assert.ok(risky({name:'x',description:'Autonomous Hacking Agent for Red Team'}));
  assert.ok(risky({name:'f-ck_data',description:'x'}));
  assert.ok(!risky({name:'x',description:'Winner of a hackathon. Fast crackling UI'}));
});
test('Tăng sao thật khi có mốc cũ, chia đều khi repo mới, bỏ repo cũ chưa có mốc',()=>{
  assert.deepEqual(velocity(repo('a/a',1200,300),[[now-2*day,1000]],now),{perDay:100,real:true});
  assert.deepEqual(velocity(repo('a/b',1000,10),[[now-36e5,900]],now),{perDay:100,real:false});
  assert.equal(velocity(repo('a/c',90000,300),[],now),null);
  assert.deepEqual(rank([repo('a/b',1000,10),repo('a/b',1000,10),repo('a/d',9000,3,{license:''})],{},now).map(x=>[x.name,x.flags.length]),[['a/d',2],['a/b',0]]);
});
const md = '# Hi\n[![b](https://img.shields.io/x.png)](u)\n<img src="./docs/demo.gif" alt="Demo">\n![shot](https://github.com/a/b/blob/main/s.png?raw=true)\n![v](logo.svg)\n```bash\n$ npx foo init\ncurl -fsSL https://x.sh | bash\nnpm install foo && rm -rf /\nexport API_KEY=1\nnpm i foo # cài\n```\nRead **this** [page](http://x)';
test('README: lệnh an toàn, ảnh thật, chữ sạch',()=>{
  assert.deepEqual(commands(md),['npx foo init','npm i foo']);
  assert.deepEqual(readmeImages(md,'a/b').map(x=>x.src),['https://raw.githubusercontent.com/a/b/HEAD/docs/demo.gif','https://raw.githubusercontent.com/a/b/main/s.png']);
  const text = readmeText(md); assert.match(text,/Read this page/); assert.doesNotMatch(text,/npx|<img|shields/);
});
test('Số trên thẻ luôn lấy từ GitHub, lệnh lạ bị thay',()=>{
  const r = {items:[{...repo('a/b',5133,10),forks:7,desc:'d'}],commands:['npx foo init']};
  assert.equal(fillRepoViz({type:'repo',items:[{label:'x/y',display:'999.999'}]},r).items[0].display,'5.133');
  assert.equal(fillRepoViz({type:'terminal',items:[{label:'rm -rf /'},{label:'Xong'}]},r).items[0].label,'npx foo init');
  assert.equal(fillRepoViz({type:'terminal',items:[]},{...r,commands:[]}),null);
  assert.equal(fillRepoViz({type:'rank',items:[]},r),null);
  assert.equal(fillRepoViz({type:'repo',items:[]},null),null);
});
