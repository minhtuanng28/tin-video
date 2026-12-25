// Tách người khỏi nền ngay trong trình duyệt bằng MediaPipe Selfie Segmenter (Google, Apache 2.0). Không gửi hình đi đâu.
const LIB = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21', MODEL = 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite';
export async function createCutter() {
  const V = await import(`${LIB}/vision_bundle.mjs`), files = await V.FilesetResolver.forVisionTasks(`${LIB}/wasm`);
  const make = delegate => V.ImageSegmenter.createFromOptions(files, { baseOptions: { modelAssetPath: MODEL, delegate }, runningMode: 'VIDEO', outputConfidenceMasks: true, outputCategoryMask: false });
  let seg; try { seg = await make('GPU'); } catch { seg = await make('CPU'); }
  let clock = 0;
  return maskMaker((small) => { let out = null; clock += 33; seg.segmentForVideo(small, clock, r => { const m = r.confidenceMasks[0]; out = { data: Float32Array.from(m.getAsFloat32Array()), w: m.width, h: m.height }; }); return out; });
}
/** infer(canvas nhỏ) → {data, w, h}. Trả hàm tạo mặt nạ alpha, làm mượt theo thời gian khi các khung liền nhau. */
export function maskMaker(infer) {
  const small = document.createElement('canvas'), sc = small.getContext('2d', { willReadFrequently: true }), cv = document.createElement('canvas'), cc = cv.getContext('2d');
  let prev = null, lastT = -9;
  return (src, w, h, t) => {
    const k = 384 / Math.max(w, h), sw = Math.round(w * k), sh = Math.round(h * k); if (small.width !== sw || small.height !== sh) { small.width = sw; small.height = sh; } sc.drawImage(src, 0, 0, sw, sh);
    const m = infer(small, t); if (!m) return null; fillHoles(m);
    const keep = prev && prev.length === m.data.length && Math.abs(t - lastT) < 0.12 ? 0.35 : 0; if (cv.width !== m.w || cv.height !== m.h) { cv.width = m.w; cv.height = m.h; }
    const im = cc.createImageData(m.w, m.h); for (let i = 0; i < m.data.length; i++) { const v = m.data[i] * (1 - keep) + (keep ? prev[i] * keep : 0); m.data[i] = v; const a = Math.min(1, Math.max(0, (v - 0.35) / 0.4)); im.data[i * 4 + 3] = 255 * a * a * (3 - 2 * a); }
    cc.putImageData(im, 0, 0); prev = m.data; lastT = t; return { canvas: cv, data: m.data, w: m.w, h: m.h };
  };
}
/** Vá lỗ thủng bên trong người (cà vạt, chữ trên áo): vùng nền không nối được ra mép trên, trái, phải thì là người. */
export function fillHoles(m) {
  const { data: d, w, h } = m, seen = new Uint8Array(w * h), q = []; const add = i => { if (!seen[i] && d[i] < 0.5) { seen[i] = 1; q.push(i); } };
  for (let x = 0; x < w; x++) add(x); for (let y = 0; y < h * 0.7; y++) { add(y * w); add(y * w + w - 1); }
  while (q.length) { const i = q.pop(), x = i % w; if (x) add(i - 1); if (x < w - 1) add(i + 1); if (i >= w) add(i - w); if (i < w * (h - 1)) add(i + w); }
  for (let i = 0; i < d.length; i++) if (!seen[i] && d[i] < 0.5) d[i] = 1; return m;
}
/** Khung bao người, tính theo tỉ lệ 0–1 của hình. null nếu không thấy ai. */
export function boxOf(m) {
  const rows = new Float32Array(m.h), cols = new Float32Array(m.w); let n = 0;
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.data[y * m.w + x] > 0.5) { rows[y]++; cols[x]++; n++; }
  if (n < m.w * m.h * 0.03) return null;
  const range = (a, min) => { let i = 0, j = a.length - 1; while (i < j && a[i] < min) i++; while (j > i && a[j] < min) j--; return [i, j + 1]; };
  const [y0, y1] = range(rows, m.w * 0.04), [x0, x1] = range(cols, m.h * 0.06); return { x0: x0 / m.w, w: (x1 - x0) / m.w, y0: y0 / m.h, y1: y1 / m.h };
}
