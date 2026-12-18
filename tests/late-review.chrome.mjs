import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createHash} from 'node:crypto';
import {EventEmitter, once} from 'node:events';
import {readFile, mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, extname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';

// Run with Node 24 and Chrome. CHROME_BIN overrides the Chrome executable.
const repo = dirname(dirname(fileURLToPath(import.meta.url)));
const root = new URL('https://tin-video.invalid/');
const html = await readFile(join(repo, 'index.html'));
const versionMatch = html.toString('utf8').match(/src="(app\.js\?v=\d+)"/);
assert.ok(versionMatch, 'index.html must load a versioned app.js');
const scriptUrl = new URL(versionMatch[1], root).href;
const asset = await readFile(join(repo, 'app.js'));
const hash = createHash('sha256').update(asset).digest('hex');
const lines = asset.toString('utf8').split('\n');
const openProjectLine = lines.findIndex(text => text.startsWith('function openProject('));
assert.ok(openProjectLine >= 0, 'openProject is required to prepare render fixtures');
const line = lines.findIndex((text, index) => index > openProjectLine && text.trimStart().startsWith('showScript();'));
assert.ok(line > openProjectLine, 'Cannot locate the end of openProject');

const chromeBin = process.env.CHROME_BIN || (process.platform === 'darwin'
  ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  : 'google-chrome');

const profile = await mkdtemp(join(tmpdir(), 'codex-tin-video-chrome-'));
const chrome = spawn(chromeBin, [
  '--headless=new', '--remote-debugging-pipe', '--user-data-dir=' + profile,
  '--no-first-run', '--no-default-browser-check', '--disable-background-networking',
  '--disable-component-update', '--disable-sync', '--disable-extensions',
  '--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND', 'about:blank',
], {stdio:['ignore', 'ignore', 'pipe', 'pipe', 'pipe']});
let logs = '';
chrome.stderr.setEncoding('utf8').on('data', part => { logs = (logs + part).slice(-3000); });
const closed = once(chrome, 'exit');
let launchError;
closed.catch(error => { launchError = error; });
const events = new EventEmitter();
const pending = new Map();
let id = 0, buffer = '';
chrome.stdio[4].setEncoding('utf8').on('data', part => {
  buffer += part;
  const frames = buffer.split('\0');
  buffer = frames.pop();
  for (const line of frames) {
    if (!line) continue;
    const msg = JSON.parse(line);
    if (msg.id !== undefined) pending.get(msg.id)?.(msg);
    else events.emit(msg.method, msg.params, msg.sessionId);
  }
});
chrome.stdio[3].on('error', () => {});
chrome.stdio[4].on('error', () => {});
function cdp(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    const messageId = ++id;
    // A cold Chrome startup on a hosted runner can take longer than later CDP calls.
    const timeoutMs = method === 'Browser.getVersion' ? 30_000 : 6_500;
    const timeout = setTimeout(() => {
      pending.delete(messageId);
      reject(launchError || new Error('CDP timeout: ' + method));
    }, timeoutMs);
    pending.set(messageId, msg => {
      clearTimeout(timeout);
      pending.delete(messageId);
      if (msg.error) reject(new Error(method + ': ' + JSON.stringify(msg.error)));
      else resolve(msg.result);
    });
    chrome.stdio[3].write(JSON.stringify({id:messageId, method, params, sessionId}) + '\0');
  });
}
async function until(test, label) {
  const deadline = Date.now() + 8500;
  while (Date.now() < deadline) {
    const value = await test();
    if (value) return value;
    await delay(40);
  }
  throw new Error('Timed out: ' + label);
}

try {
  const version = await cdp('Browser.getVersion');
  const {targetId} = await cdp('Target.createTarget', {url:'about:blank'});
  const {sessionId} = await cdp('Target.attachToTarget', {targetId, flatten:true});
  const command = (method, params) => cdp(method, params, sessionId);
  const loaded = new Set(), held = [], blockedPosts = [], errors = [], pauses = [];
  let fixtureSubmissions = 0;
  const blocked = new Set();
  const fixture = new URL('__codex_fixture__/desk', root).href;
  events.on('Runtime.exceptionThrown', ({exceptionDetails}) => {
    errors.push(exceptionDetails.exception?.description || exceptionDetails.text);
  });
  events.on('Debugger.paused', info => pauses.push(info));
  function fulfill(requestId, bytes, type) {
    return command('Fetch.fulfillRequest', {requestId, responseCode:200,
      responseHeaders:[{name:'Content-Type', value:type}, {name:'Cache-Control', value:'no-store'}],
      body:Buffer.from(bytes).toString('base64')});
  }
  async function intercept({requestId, request}) {
    const url = new URL(request.url);
    if (url.href === fixture && request.method === 'POST') {
      const body = JSON.parse(request.postData);
      assert.equal(body.key, 'fixture-key');
      if (body.action === 'tuyen') {
        await fulfill(requestId, JSON.stringify({ok:true,tuyen:[{tuyen_id:'mkt',ten_tuyen:'MKT mô phỏng',ten_page:'Trang thử'}]}), 'application/json');
      } else {
        assert.equal(body.action, 'them_video');
        fixtureSubmissions++;
        held.push({requestId, title:body.tieu_de});
      }
      return;
    }
    if (request.method !== 'GET') blockedPosts.push({method:request.method, origin:url.origin});
    if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname) || request.method !== 'GET') {
      blocked.add(url.origin);
      await command('Fetch.failRequest', {requestId, errorReason:'BlockedByClient'});
      return;
    }
    const relative = url.pathname.slice(root.pathname.length) || 'index.html';
    if (!relative.split('/').every(part => /^[\w-][\w.-]*$/.test(part))) {
      await command('Fetch.failRequest', {requestId, errorReason:'BlockedByClient'});
      return;
    }
    const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8',
      '.mjs':'text/javascript; charset=utf-8','.png':'image/png','.webp':'image/webp','.css':'text/css'};
    try {
      const bytes = relative === 'index.html' ? html : relative === 'app.js' ? asset : await readFile(join(repo, relative));
      if (relative === 'app.js') assert.equal(url.href, scriptUrl);
      await fulfill(requestId, bytes, mime[extname(relative)] || 'application/octet-stream');
      loaded.add(url.href);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      await command('Fetch.failRequest', {requestId,errorReason:'BlockedByClient'});
    }
  }
  events.on('Fetch.requestPaused', (params, sid) => {
    if (sid === sessionId) intercept(params).catch(error => errors.push(error.message));
  });
  await command('Page.enable');
  await command('Runtime.enable');
  await command('Debugger.enable');
  await command('Fetch.enable', {patterns:[{urlPattern:'*',requestStage:'Request'}]});
  const breakpoint = await command('Debugger.setBreakpointByUrl', {lineNumber:line, url:scriptUrl});
  assert.ok(breakpoint.breakpointId);
  const evalPage = async expression => {
    const response = await command('Runtime.evaluate', {expression, awaitPromise:true, returnByValue:true});
    if (response.exceptionDetails) throw new Error(response.exceptionDetails.exception?.description);
    return response.result.value;
  };
  await command('Page.addScriptToEvaluateOnNewDocument', {source:
    "localStorage.setItem('bdb_api_url'," + JSON.stringify(fixture) + "); localStorage.setItem('bdb_key','fixture-key');"});
  const nav = await command('Page.navigate', {url:root.href});
  assert.ok(!nav.errorText, nav.errorText);
  await until(() => evalPage("!!window.__tv && document.querySelector('#log').textContent.includes('Sẵn sàng')"), 'app initialized');
  assert.ok(loaded.has(scriptUrl), 'Chrome must request the app.js version from index.html');
  await evalPage(`new Promise((resolve,reject) => {
    const req = indexedDB.open('tinvideo', 1);
    req.onerror = () => reject(req.error);
    req.onsuccess = () => {
      const db = req.result;
      const tx = db.transaction('kv','readwrite');
      const drafts = ['A','B'].map(name => ({
        id:'mkt-browser-' + name.toLowerCase(), title:'Bản nháp ' + name, aspect:'9:16', images:[],
        article:{kind:'own',title:'Bản nháp ' + name,text:'Kịch bản mô phỏng.'},
        script:{title:'Bản nháp ' + name,scenes:[{text:'Cảnh mô phỏng.',headline:'Cảnh',image:-1}],caption:'Nội dung thử',hashtags:[]},
      }));
      tx.objectStore('kv').put(drafts,'projects');
      tx.oncomplete = () => { db.close(); resolve(true); };
      tx.onerror = () => reject(tx.error);
    };
  })`);
  async function openAndPrepare(name) {
    await evalPage("document.querySelector('#btnHistory').click(); true");
    const title = JSON.stringify('Bản nháp ' + name);
    await until(() => evalPage("document.querySelector('#dlgHist').open && [...document.querySelectorAll('#histList li')].some(li => li.firstElementChild?.textContent === " + title + ")"), 'history shows ' + name);
    await evalPage("void setTimeout(() => [...document.querySelectorAll('#histList li')].find(li => li.firstElementChild?.textContent === " + title + ").click(), 0)");
    const hit = await until(() => pauses.shift(), 'openProject breakpoint for ' + name);
    assert.ok(hit.hitBreakpoints.includes(breakpoint.breakpointId), 'opened draft via app code');
    // Prepare only the rendered video fixture. Use the app's own deskReady
    // to initialize the real send button and its review-queue selector.
    const response = await command('Debugger.evaluateOnCallFrame', {
      callFrameId:hit.callFrames[0].callFrameId, returnByValue:true,
      expression:`state.lastVideo = { project:state.projectId, script:JSON.stringify(state.script),
        blob:new Blob(['fixture-video'],{type:'video/mp4'}), duration:3, aspect:'9:16', sent:false };
        document.querySelector('#step4').classList.remove('hidden');
        deskReady(); state.projectId`,
    });
    await command('Debugger.resume');
    assert.ok(!response.exceptionDetails, JSON.stringify(response.exceptionDetails));
    assert.equal(response.result.value, 'mkt-browser-' + name.toLowerCase());
    await until(() => evalPage("document.querySelector('#deskTuyen').value === 'mkt'"), 'mock review queue');
  }
  const stateSnapshot = () => evalPage(`(() => {
    const {state} = window.__tv;
    const button = document.querySelector('#btnSendDesk');
    return {draft:state.projectId, label:button.textContent.trim(), disabled:button.disabled,
      status:document.querySelector('#deskMsg').textContent, receipt:state.mktReviewId,
      sent:state.lastVideo?.sent, visible:!!button.getClientRects().length};
  })()`);
  await openAndPrepare('A');
  await evalPage("window.testVideoA = window.__tv.state.lastVideo; document.querySelector('#btnSendDesk').click(); true");
  const request = await until(() => held[0], 'review submission for A is held');
  assert.equal(request.title, 'Bản nháp A');
  const a = await stateSnapshot();
  assert.equal(a.label, 'Đang gửi…');
  assert.equal(a.disabled, true);
  await openAndPrepare('B');
  const before = await stateSnapshot();
  assert.equal(before.label, '📤 Gửi duyệt');
  assert.equal(before.disabled, false);
  assert.equal(before.visible, true);
  assert.equal(before.sent, false);
  assert.equal(before.receipt, '');
  await fulfill(request.requestId, JSON.stringify({ok:true,id:'review-from-a',thong_bao:'Phản hồi muộn của A'}),'application/json');
  await until(() => evalPage("window.testVideoA.sent && !window.testVideoA.sending"), 'A response handled');
  const after = await stateSnapshot();
  assert.deepEqual(after, before, 'A late success must leave draft B’s send controls and receipt unchanged');
  assert.equal(fixtureSubmissions, 1, 'only draft A should be submitted to the mock');
  assert.deepEqual(blockedPosts, [], 'unexpected requests attempting to leave the mock');
  assert.deepEqual(errors, [], 'browser exceptions');
  assert.fail('Intentional smoke-test failure: verify main rejects a failed Late review response check.');
  console.log(JSON.stringify({
    browser: version.product,
    app: versionMatch[1],
    sha256: hash,
    aWhilePending: a,
    bBeforeAReply: before,
    bAfterAReply: after,
    simulatedSubmissions: fixtureSubmissions,
    blockedOrigins: [...blocked].sort(),
  }, null, 2));
} catch (error) {
  console.error(error.stack);
  if (logs && (chrome.exitCode !== null || /CDP timeout/.test(error.message))) console.error(logs);
  process.exitCode = 1;
} finally {
  try {
    await Promise.race([cdp('Browser.close'), delay(1200)]);
  } catch {}
  if (chrome.exitCode === null && chrome.signalCode === null) chrome.kill();
  await Promise.race([closed.catch(() => {}), delay(1200)]);
  await rm(profile,{recursive:true,force:true,maxRetries:3});
}
