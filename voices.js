// Thư viện giọng đọc. rank = thứ hạng phổ biến trên thư viện cộng đồng (json2video tổng hợp từ ElevenLabs, 12/2026).
// p: gemini | eleven | azure | fpt   lang: vi | en | * (Gemini đọc được cả hai)   g: m | f   age: young | mid

export const PROVIDERS = {
  gemini: { name: 'Gemini', note: 'Gemini 3.8 Flash TTS có hạn mức miễn phí, cần API key' },
  eleven: { name: 'ElevenLabs', note: 'giọng cộng đồng, cần key ElevenLabs (free 10k ký tự/tháng)' },
  azure: { name: 'Azure', note: 'Azure Speech F0 miễn phí 500.000 ký tự Neural/tháng, cần key + vùng' },
  fpt: { name: 'FPT.AI', note: 'giọng Việt thu thật, cần key FPT.AI' },
};

export const VOICES = [
  // ---------- Gemini (đọc được tiếng Việt và tiếng Anh) ----------
  { p: 'gemini', id: 'Puck', name: 'Puck', lang: '*', g: 'm', age: 'young', desc: 'Sôi nổi, hợp tin MKT', star: 1 },
  { p: 'gemini', id: 'Sadachbia', name: 'Sadachbia', lang: '*', g: 'm', age: 'young', desc: 'Lanh lợi, nhiều năng lượng' },
  { p: 'gemini', id: 'Achird', name: 'Achird', lang: '*', g: 'm', age: 'young', consult: true, desc: 'Thân thiện, gần gũi' },
  { p: 'gemini', id: 'Fenrir', name: 'Fenrir', lang: '*', g: 'm', age: 'young', desc: 'Hào hứng' },
  { p: 'gemini', id: 'Zubenelgenubi', name: 'Zubenelgenubi', lang: '*', g: 'm', age: 'young', desc: 'Tự nhiên, kiểu nói chuyện' },
  { p: 'gemini', id: 'Umbriel', name: 'Umbriel', lang: '*', g: 'm', age: 'young', desc: 'Thoải mái, dễ nghe' },
  { p: 'gemini', id: 'Charon', name: 'Charon', lang: '*', g: 'm', age: 'mid', consult: true, desc: 'Kiểu bản tin, chững chạc', star: 1 },
  { p: 'gemini', id: 'Orus', name: 'Orus', lang: '*', g: 'm', age: 'mid', consult: true, desc: 'Chắc giọng, hợp trình bày phương án' },
  { p: 'gemini', id: 'Sadaltager', name: 'Sadaltager', lang: '*', g: 'm', age: 'mid', desc: 'Hiểu biết, chuyên gia' },
  { p: 'gemini', id: 'Iapetus', name: 'Iapetus', lang: '*', g: 'm', age: 'mid', desc: 'Rõ ràng' },
  { p: 'gemini', id: 'Algieba', name: 'Algieba', lang: '*', g: 'm', age: 'mid', desc: 'Mượt' },
  { p: 'gemini', id: 'Leda', name: 'Leda', lang: '*', g: 'f', age: 'young', consult: true, desc: 'Trẻ trung', star: 1 },
  { p: 'gemini', id: 'Zephyr', name: 'Zephyr', lang: '*', g: 'f', age: 'young', desc: 'Tươi sáng' },
  { p: 'gemini', id: 'Laomedeia', name: 'Laomedeia', lang: '*', g: 'f', age: 'young', desc: 'Sôi nổi' },
  { p: 'gemini', id: 'Autonoe', name: 'Autonoe', lang: '*', g: 'f', age: 'young', desc: 'Sáng, rõ' },
  { p: 'gemini', id: 'Aoede', name: 'Aoede', lang: '*', g: 'f', age: 'young', desc: 'Nhẹ nhàng, thoáng' },
  { p: 'gemini', id: 'Callirrhoe', name: 'Callirrhoe', lang: '*', g: 'f', age: 'young', desc: 'Thoải mái' },
  { p: 'gemini', id: 'Kore', name: 'Kore', lang: '*', g: 'f', age: 'mid', consult: true, desc: 'Chắc giọng, dứt khoát' },
  { p: 'gemini', id: 'Sulafat', name: 'Sulafat', lang: '*', g: 'f', age: 'mid', consult: true, desc: 'Ấm' },
  { p: 'gemini', id: 'Gacrux', name: 'Gacrux', lang: '*', g: 'f', age: 'mid', consult: true, desc: 'Chững chạc, hợp tư vấn chuyên sâu' },

  // ---------- ElevenLabs – tiếng Việt (top cộng đồng) ----------
  { p: 'eleven', id: 'UsgbMVmY3U59ijwK5mdh', name: 'Triệu Dương', lang: 'vi', g: 'm', age: 'young', accent: 'Nam', desc: 'Trầm, điềm tĩnh', rank: 4 },
  { p: 'eleven', id: '6adFm46eyy74snVn6YrT', name: 'Nhật Phong', lang: 'vi', g: 'm', age: 'young', accent: 'Bắc', desc: 'Kể chuyện cuốn hút', rank: 7 },
  { p: 'eleven', id: 'CxJbDdwqY48MY3gPVYwe', name: 'Đô Trịnh', lang: 'vi', g: 'm', age: 'young', accent: 'Bắc', desc: 'Dễ nghe', rank: 39 },
  { p: 'eleven', id: 'HG0MlJIknmaXREpTckfK', name: 'Tuấn Anh', lang: 'vi', g: 'm', age: 'young', accent: 'Bắc', desc: 'Trầm, kể chuyện', rank: 53 },
  { p: 'eleven', id: 'RxhjHDfpO54FYotYtKpw', name: 'Phong', lang: 'vi', g: 'm', age: 'young', accent: 'Bắc', desc: 'Ấm, rõ, biểu cảm', rank: 54 },
  { p: 'eleven', id: 'EcENCamMHdzIoMysqdsv', name: 'Ethan', lang: 'vi', g: 'm', age: 'young', accent: 'Trung', desc: 'Rõ, chắc', rank: 55 },
  { p: 'eleven', id: 'ObhtJZSfI8Ps4i8lwyVx', name: 'Minh Sơn', lang: 'vi', g: 'm', age: 'young', accent: 'Bắc', desc: 'Bình luận, review – hợp tin MKT', rank: 69 },
  { p: 'eleven', id: 'KVzG2JMdZJKi6y7cwERP', name: 'Quang Nguyễn', lang: 'vi', g: 'm', age: 'mid', accent: 'Bắc', desc: 'Ấm, năng động', rank: 14 },
  { p: 'eleven', id: 'Vr1jwoqy1MDvyAPwDY9C', name: 'Xuân Lượng', lang: 'vi', g: 'm', age: 'mid', accent: 'Bắc', desc: 'Chuyên nghiệp, đọc tin', rank: 23 },
  { p: 'eleven', id: '6DozafBK77YWCkMMr2Ok', name: 'Huỳnh Dương', lang: 'vi', g: 'm', age: 'mid', desc: 'Năng lượng, tự tin', rank: 45 },
  { p: 'eleven', id: 'd5HVupAWCwe4e6GvMCAL', name: 'Mai', lang: 'vi', g: 'f', age: 'young', desc: 'Tự nhiên, tươi sáng', rank: 12 },
  { p: 'eleven', id: '0ggMuQ1r9f9jqBu50nJn', name: 'Thắm', lang: 'vi', g: 'f', age: 'young', accent: 'Bắc', desc: 'Giọng Bắc, mạng xã hội', rank: 16 },
  { p: 'eleven', id: '5vqV9IG7sDpzgzKOIZAv', name: 'Kênh', lang: 'vi', g: 'f', age: 'young', desc: 'Trẻ, kể chuyện', rank: 18 },
  { p: 'eleven', id: 'HQZkBNMmZF5aISnrU842', name: 'Ly', lang: 'vi', g: 'f', age: 'young', desc: 'Rõ, bình tĩnh kiểu MC', rank: 24 },
  { p: 'eleven', id: 'f5q6kePPoQAjCPYG6moa', name: 'Giang', lang: 'vi', g: 'f', age: 'young', accent: 'Bắc', desc: 'Dẫn chuyện giọng Bắc', rank: 28 },
  { p: 'eleven', id: 'N0Z0aL8qHhzwUHwRBcVo', name: 'Thanh', lang: 'vi', g: 'f', age: 'young', accent: 'Nam', desc: 'Rõ, đều, thông tin', rank: 37 },
  { p: 'eleven', id: 'eMZSaad4tZC98eLRlyKT', name: 'Huyền', lang: 'vi', g: 'f', age: 'young', desc: 'Rõ, tự tin', rank: 40 },
  { p: 'eleven', id: 'DVQIYWzpAqd5qcoIlirg', name: 'Duyên', lang: 'vi', g: 'f', age: 'young', accent: 'Trung', desc: 'Sáng, cuốn hút', rank: 62 },
  { p: 'eleven', id: 'jdlxsPOZOHdGEfcItXVu', name: 'Hiền', lang: 'vi', g: 'f', age: 'mid', accent: 'Bắc', desc: 'Ấm, kiểu phát thanh', rank: 9 },

  // ---------- ElevenLabs – English (US) ----------
  { p: 'eleven', id: 'UgBBYS2sOqTuMpoF3BR0', name: 'Mark', lang: 'en', g: 'm', age: 'young', desc: 'Natural conversation', rank: 2 },
  { p: 'eleven', id: 's3TPKV1kjDlVtZbl4Ksh', name: 'Adam', lang: 'en', g: 'm', age: 'young', desc: 'Engaging, friendly, bright', rank: 22 },
  { p: 'eleven', id: 'yl2ZDV1MzN4HbQJbMihG', name: 'Alex', lang: 'en', g: 'm', age: 'young', desc: 'Upbeat, energetic, clear', rank: 26 },
  { p: 'eleven', id: '7EzWGsX10sAS4c9m9cPf', name: 'Jack John', lang: 'en', g: 'm', age: 'mid', desc: 'Conversational, upbeat', rank: 35 },
  { p: 'eleven', id: 'kPzsL2i3teMYv0FxEYQ6', name: 'Brittney', lang: 'en', g: 'f', age: 'young', desc: 'Fun, youthful – social media', rank: 3 },
  { p: 'eleven', id: 'tnSpp4vdxKPjI9w0GnoV', name: 'Hope', lang: 'en', g: 'f', age: 'young', desc: 'Upbeat and clear', rank: 4 },
  { p: 'eleven', id: 'jqcCZkN6Knx8BJ5TBdYR', name: 'Zara', lang: 'en', g: 'f', age: 'young', desc: 'Warm conversationalist', rank: 7 },
  { p: 'eleven', id: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', lang: 'en', g: 'f', age: 'young', desc: 'Matter-of-fact, personable', rank: 17 },
  { p: 'eleven', id: 'r1KmysJdVYZjJCm4mL3b', name: 'Jessica', lang: 'en', g: 'f', age: 'young', desc: 'Playful, bright, warm', rank: 30 },

  // ---------- Azure Neural ----------
  { p: 'azure', id: 'vi-VN-NamMinhNeural', name: 'Nam Minh', lang: 'vi', g: 'm', age: 'mid', accent: 'Bắc', consult: true, desc: 'Giọng nam chuẩn Microsoft' },
  { p: 'azure', id: 'vi-VN-HoaiMyNeural', name: 'Hoài My', lang: 'vi', g: 'f', age: 'mid', accent: 'Bắc', consult: true, desc: 'Giọng nữ chuẩn Microsoft' },
  { p: 'azure', id: 'en-US-AndrewMultilingualNeural', name: 'Andrew', lang: 'en', g: 'm', age: 'young', desc: 'Warm, confident, authentic', star: 1 },
  { p: 'azure', id: 'en-US-BrianMultilingualNeural', name: 'Brian', lang: 'en', g: 'm', age: 'young', desc: 'Casual, approachable' },
  { p: 'azure', id: 'en-US-AvaMultilingualNeural', name: 'Ava', lang: 'en', g: 'f', age: 'young', desc: 'Bright, expressive', star: 1 },
  { p: 'azure', id: 'en-US-EmmaMultilingualNeural', name: 'Emma', lang: 'en', g: 'f', age: 'young', desc: 'Cheerful, clear' },
  { p: 'azure', id: 'en-US-JennyNeural', name: 'Jenny', lang: 'en', g: 'f', age: 'young', consult: true, desc: 'Friendly assistant' },

  { p: 'azure', id: 'en-US-GuyNeural', name: 'Guy', lang: 'en', g: 'm', age: 'young', consult: true, desc: 'Năng động, dễ tiếp cận' },
  { p: 'azure', id: 'en-US-DavisNeural', name: 'Davis', lang: 'en', g: 'm', age: 'mid', consult: true, desc: 'Chững chạc, hợp tư vấn trực tiếp' },
  { p: 'azure', id: 'en-US-AriaNeural', name: 'Aria', lang: 'en', g: 'f', age: 'mid', consult: true, desc: 'Rõ ràng, hợp giới thiệu dịch vụ' },
  { p: 'azure', id: 'zh-CN-YunxiNeural', name: 'Yunxi (云希)', lang: 'zh', g: 'm', age: 'young', consult: true, style: 'assistant', role: 'YoungAdultMale', desc: 'Tư vấn hỏi đáp' },
  { p: 'azure', id: 'zh-CN-XiaoxiaoNeural', name: 'Xiaoxiao (晓晓)', lang: 'zh', g: 'f', age: 'young', consult: true, style: 'customerservice', desc: 'Tư vấn khách hàng' },
  { p: 'azure', id: 'zh-CN-YunyangNeural', name: 'Yunyang (云扬)', lang: 'zh', g: 'm', age: 'mid', consult: true, style: 'narration-professional', desc: 'Thuyết minh chuyên nghiệp' },
  { p: 'azure', id: 'zh-CN-XiaomoNeural', name: 'Xiaomo (晓墨)', lang: 'zh', g: 'f', age: 'mid', consult: true, style: 'calm', role: 'OlderAdultFemale', desc: 'Điềm đạm, hợp tư vấn chuyên sâu' },

  // ---------- FPT.AI ----------
  { p: 'fpt', id: 'leminh', name: 'Lê Minh', lang: 'vi', g: 'm', age: 'young', accent: 'Bắc', desc: 'Giọng Việt thu thật' },
  { p: 'fpt', id: 'giahuy', name: 'Gia Huy', lang: 'vi', g: 'm', age: 'young', accent: 'Trung', desc: 'Giọng Việt thu thật' },
  { p: 'fpt', id: 'banmai', name: 'Ban Mai', lang: 'vi', g: 'f', age: 'young', accent: 'Bắc', desc: 'Giọng Việt thu thật' },
  { p: 'fpt', id: 'thuminh', name: 'Thu Minh', lang: 'vi', g: 'f', age: 'young', accent: 'Bắc', desc: 'Giọng Việt thu thật' },
  { p: 'fpt', id: 'lannhi', name: 'Lan Nhi', lang: 'vi', g: 'f', age: 'young', accent: 'Nam', desc: 'Giọng Việt thu thật' },
  { p: 'fpt', id: 'linhsan', name: 'Linh San', lang: 'vi', g: 'f', age: 'young', accent: 'Nam', desc: 'Giọng Việt thu thật' },
];

export const voiceKey = v => v.p + ':' + v.id;
export const findVoice = key => VOICES.find(v => voiceKey(v) === key);

export const CONSULT_SAMPLE = {
  vi: 'Chào anh chị. Trước khi chọn, mình hãy xác định nhu cầu và ngân sách. Sau đó, tôi sẽ giải thích từng phương án để anh chị dễ so sánh.',
  en: 'Before you decide, let’s look at what you need and what fits your budget. I’ll walk you through each option so you can compare them.',
  zh: '您好。在做决定之前，我们先了解您的需求和预算。接下来，我会为您逐一介绍各个方案，方便您比较。',
};

export const SAMPLE = {
  vi: n => `Chào các bạn, mình là ${n}. Tin marketing nóng hôm nay: TikTok Shop vừa đạt doanh thu kỷ lục mùa mua sắm cuối năm. Cùng xem chuyện gì đang xảy ra nhé!`,
  en: n => `Hey everyone, this is ${n}. Today's hottest marketing news: TikTok Shop just hit a record in holiday sales. Let's break down what happened.`,
  zh: () => CONSULT_SAMPLE.zh,
};
