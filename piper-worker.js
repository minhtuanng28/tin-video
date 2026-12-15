// Piper VAIS1000 Vietnamese. Only fetch fixed assets, never send narration.
const base = 'https://cdn.jsdelivr.net/npm/';
const ortBase = base+'onnxruntime-web@1.18.0/dist/';
const piperBase = base+'@diffusionstudio/piper-wasm@1.0.0/build/';
const model = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/vi/vi_VN/vais1000/medium/vi_VN-vais1000-medium.onnx';
async function asset(url, hash) {
  const cache = await caches.open('tin-video-vais1000-v1').catch(()=>null);
  const old = await cache?.match(url);
  const response = old || await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer'});
  if (!response.ok) throw Error('Không tải được '+url.split('/').pop());
  const bytes = await response.arrayBuffer();
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
  if (Array.from(digest,x=>x.toString(16).padStart(2,'0')).join('')!==hash) {
    await cache?.delete(url);
    throw Error('Tệp giọng không toàn vẹn. Vui lòng thử lại.');
  }
  if (!old && cache) await cache.put(url,new Response(bytes)).catch(()=>{});
  return bytes;
}
const blobURL = (data,type='text/javascript')=>URL.createObjectURL(new Blob([data],{type}));
let session, phon, ids;
async function init() {
  const [runtime, wasm, script, engine, data, weights] = await Promise.all([
    asset(ortBase+'ort.min.js','74945866728300a05746a37387ac48863a8be5cdc3760304b47d0136d7d0dc5b'),
    asset(ortBase+'ort-wasm-simd.wasm','f533b5f21790563d7556c611c3835ac65848ee326da2689aac54ed7d9cc8c6a4'),
    asset(piperBase+'piper_phonemize.js','fef0c2fc442d24fdef5c7c7cc37d5da2314407640fe11ab1bfe347c723dff19b'),
    asset(piperBase+'piper_phonemize.wasm','b777cd107a91d2bcc6a1ea46f2c26a662a7407394fe84589198aeaa83dd7a9d6'),
    asset(piperBase+'piper_phonemize.data','29f1025eb23a5b5c192cd14a6efbce4509402ff265405072ee6f7d1a09b78f8c'),
    asset(model,'0567643f67b8329a46b3f0b549befc58e1e7e21ef558677768068d23a41d8471')
  ]);
  importScripts(blobURL(runtime),blobURL(script));
  ort.env.wasm.numThreads=1;
  ort.env.wasm.wasmPaths={'ort-wasm-simd.wasm':blobURL(wasm,'application/wasm')};
  session=await ort.InferenceSession.create(weights,{executionProviders:['wasm']});
  phon=await createPiperPhonemize({wasmBinary:engine,getPreloadedPackage:()=>data,
    print:line=>ids.push(...JSON.parse(line).phoneme_ids)});
}
self.onmessage=async ({data:text})=>{
  try {
    if (!session) await init();
    ids=[];
    phon.callMain(['-l','vi','--input',JSON.stringify([{text}]),'--espeak_data','/espeak-ng-data']);
    if (!ids.length) throw Error('Không đọc được câu này.');
    const {output}=await session.run({
      input:new ort.Tensor('int64',BigInt64Array.from(ids,BigInt),[1,ids.length]),
      input_lengths:new ort.Tensor('int64',BigInt64Array.of(BigInt(ids.length)),[1]),
      scales:new ort.Tensor('float32',Float32Array.of(.5,1,.333),[3])
    });
    const pcm=output.data.slice();
    self.postMessage({pcm},[pcm.buffer]);
  } catch(e) {self.postMessage({error:e.message || String(e)});}
};
