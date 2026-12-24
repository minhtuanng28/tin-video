// Nhân vật nhận diện của Mintun: 6 biểu cảm dẫn chuyện trong video repo (ảnh trong assets/mat).
import { easeBack } from './graphics.js?v=6';
export const FACES = { cuoi: 'Cười', ranh: 'Ranh mãnh', ngan: 'Ngán ngẩm', thich: 'Cười to', 'bat-ngo': 'Bất ngờ', nghi: 'Nghi ngờ' };
const img = {}; let wait = null;
/** Tải cả bộ một lần; lỗi mạng thì video vẫn dựng, chỉ thiếu nhân vật. */
export function loadFaces(load) { return wait ||= Promise.all(Object.keys(FACES).map(async k => { try { img[k] = await load(`assets/mat/${k}.webp?v=1`); } catch { wait = null; } })); }
export const hasFaces = () => Object.keys(img).length === Object.keys(FACES).length;

const HAY = [
  // cảnh báo, hạn chế
  ['nghi', /lưu ý|cẩn thận|đừng |không thay (được|thế)|hạn chế|còn mới|rủi ro|kiểm tra lại|đọc kỹ|trả phí|mất phí|(^|[.!?…]\s*)nhưng |\b(careful|caveat|watch out|heads up|not a replacement|still new|risk|paid plan|double-check|don't)\b/i],
  // nỗi khổ trước khi có công cụ
  ['ngan', /mệt|chán|mất (cả )?(buổi|ngày|giờ|thời gian)|ngồi mò|mò mẫm|thủ công|đau đầu|lộn xộn|ngập trong|\b(tired|painful|by hand|manually|messy|boring|waste|stuck|drowning)\b/i],
  ['thich', /miễn phí|quá đã|tiết kiệm|chỉ cần một|xong ngay|\b(free|love|instantly|in seconds|for free)\b/i],
];
/** Biểu cảm của cảnh: kịch bản chọn sẵn (mat) thì theo, không thì suy từ vị trí và lời đọc. */
export function faceOf(sc, si, n) {
  if (sc?.mat in FACES) return sc.mat;
  if (si === 0) return 'bat-ngo';
  if (si === n - 1) return 'thich';
  for (const [k, re] of HAY) if (re.test(sc?.text || '')) return k;
  return sc?.viz?.type === 'terminal' ? 'ranh' : 'cuoi';
}
/** foot: mép dưới; nảy lên khi vào cảnh, nhún nhẹ theo giọng đọc. */
export function drawFace(c, name, x, foot, h, tin, t, talking, still = false) {
  const el = img[name]; if (!el) return;
  const p = still ? 1 : Math.min(1, Math.max(0, (tin - 0.12) / 0.45)); if (p <= 0) return;
  const k = still ? 1 : Math.max(0, easeBack(p)), bob = still ? 0 : (talking ? Math.sin(t * 9) * 0.012 : Math.sin(t * 2.2) * 0.006), w = h * el.naturalWidth / el.naturalHeight;
  c.save(); c.translate(x, foot); c.rotate(still ? 0 : Math.sin(t * 1.7) * 0.018); c.scale(k * (1 - bob), k * (1 + bob)); c.imageSmoothingQuality = 'high';
  c.shadowColor = 'rgba(0,0,0,0.28)'; c.shadowBlur = h * 0.05; c.shadowOffsetY = h * 0.015; c.drawImage(el, -w / 2, -h, w, h); c.restore();
}
