// Mẫu giao diện, phông chữ, nguồn tin nóng

export const THEMES = {
  'toi-than-hong': { name: 'Tối – than hồng', dark: true, bg: '#0f0c0b', accent: '#ff5a1f', hl: '#ffd54a' },
  'toi-cong-nghe': { name: 'Tối – công nghệ', dark: true, bg: '#070d1a', accent: '#2f7bff', hl: '#7dd3fc' },
  'toi-tim-dien': { name: 'Tối – tím điện', dark: true, bg: '#0f0820', accent: '#a855f7', hl: '#f0abfc' },
  'toi-ngoc-luc': { name: 'Tối – ngọc lục', dark: true, bg: '#04120d', accent: '#10b981', hl: '#a7f3d0' },
  'bds-vang': { name: 'Tối – vàng BĐS', dark: true, bg: '#0d0b07', accent: '#c9a227', hl: '#f6dc8a' },
  'sang-bao-chi': { name: 'Sáng – báo chí', dark: false, bg: '#f5f1e8', accent: '#c8102e', hl: '#c8102e' },
  'sang-cong-so': { name: 'Sáng – công sở', dark: false, bg: '#eef2f8', accent: '#1d4ed8', hl: '#1d4ed8' },
  'sang-hoang-hon': { name: 'Sáng – hoàng hôn', dark: false, bg: '#fff3ea', accent: '#ea580c', hl: '#c2410c' },
  // Mẫu hình vẽ riêng, dùng cho mọi loại tin (styles.js)
  'tin-chu-lon': { name: 'Tin chữ lớn', skin: 'tin', font: 'Be Vietnam Pro', dark: true, bg: '#0c0c0e', accent: '#e5262b', hl: '#ffd400' },
  'giay-cat': { name: 'Giấy cắt', skin: 'giay', font: 'Lora', dark: false, bg: '#e6d8b8', accent: '#c8281f', hl: '#c8281f' },
  'so-toi-gian': { name: 'Số tối giản', skin: 'so', font: 'Inter', dark: false, bg: '#fafafa', accent: '#111113', hl: '#2563eb' },
  'khoi-mau': { name: 'Khối màu', skin: 'khoi', font: 'Lexend', dark: false, bg: '#f6f4ee', accent: '#2036c8', hl: '#2036c8' },
  'nguoi-que': { name: 'Người que', skin: 'que', font: 'Baloo 2', dark: false, bg: '#f3eee2', accent: '#d9432f', hl: '#d9432f' },
  // Kể chuyện cho người trung niên: tranh nét mực trên giấy dó, chữ to (ve.js)
  've-tay': { name: 'Vẽ tay giấy dó', skin: 've', font: 'Lexend', dark: false, bg: '#f1f1e4', accent: '#c2501c', hl: '#c2501c' },
  've-gom': { name: 'Men gốm lam', skin: 'gom', font: 'Lexend', dark: false, bg: '#fbfcfa', accent: '#21479b', hl: '#2f6bd8' },
  've-dong': { name: 'Tranh dân gian', skin: 'dong', font: 'Baloo 2', dark: false, bg: '#f8edd0', accent: '#b23a22', hl: '#b23a22' },
  've-sen': { name: 'Đêm sen (lời Phật dạy)', skin: 'sen', font: 'Lora', dark: true, bg: '#142a45', accent: '#a9782a', hl: '#ffd98a' },
  // Mẫu làm cho video repo GitHub, dùng được cả cho tin thường (skins.js)
  'repo-pixel': { name: 'Pixel đêm biển', skin: 'pixel', font: 'Handjet', dark: true, bg: '#160b33', accent: '#ff4f8b', hl: '#ffcf3f' },
  'repo-neon': { name: 'Lưới neon', skin: 'neon', font: 'Be Vietnam Pro', dark: true, bg: '#04101f', accent: '#2f8bff', hl: '#5fd4ff' },
  'repo-card': { name: 'Thẻ công nghệ', skin: 'card', font: 'Be Vietnam Pro', dark: true, bg: '#171720', accent: '#e8845c', hl: '#ffd84d' },
};

// [tên, trọng lượng cần tải] – đều hỗ trợ tiếng Việt
export const FONTS = [
  ['Be Vietnam Pro', '400;600;800;900', 'trung tính, dễ đọc'],
  ['Lexend', '400;600;800;900', 'hiện đại'],
  ['Montserrat', '400;600;800;900', 'mạnh, quảng cáo'],
  ['Inter', '400;600;800;900', 'gọn'],
  ['Oswald', '400;500;600;700', 'tin tức, đanh'],
  ['Space Grotesk', '400;600;700', 'công nghệ'],
  ['Nunito', '400;600;800;900', 'thân thiện'],
  ['Quicksand', '500;600;700', 'mềm, trẻ'],
  ['Baloo 2', '500;600;800', 'tròn, vui'],
  ['Chivo', '400;600;800;900', 'báo chí'],
  ['IBM Plex Sans', '400;600;700', 'chững chạc'],
  ['Lora', '500;600;700', 'thanh lịch, serif'],
  ['Handjet', '400;600;800;900', 'pixel'],
  ['JetBrains Mono', '500;600;800', 'chữ máy, code'],
];

export const SUB_STYLES = {
  karaoke: 'Karaoke – chữ đang đọc đổi màu',
  box: 'Hộp nền – dễ đọc trên ảnh sáng',
  pop: 'Bật từng chữ – kiểu TikTok',
  clean: 'Đơn giản – một màu',
  off: 'Không phụ đề',
};

// via: direct = gọi thẳng (có CORS), jina = qua r.jina.ai trả XML gốc
export const FEEDS = [
  { id: 'vne-kd', name: 'VnExpress · Kinh doanh', url: 'https://vnexpress.net/rss/kinh-doanh.rss', via: 'jina' },
  { id: 'vne-bds', name: 'VnExpress · Bất động sản', url: 'https://vnexpress.net/rss/bat-dong-san.rss', via: 'jina' },
  { id: 'cafef-bds', name: 'CafeF · Bất động sản', url: 'https://cafef.vn/bat-dong-san.rss', via: 'jina' },
  { id: 'vne-sohoa', name: 'VnExpress · Số hoá', url: 'https://vnexpress.net/rss/so-hoa.rss', via: 'jina' },
  { id: 'smt', name: 'Social Media Today (EN)', url: 'https://www.socialmediatoday.com/feeds/news/', via: 'direct' },
  { id: 'mdive', name: 'Marketing Dive (EN)', url: 'https://www.marketingdive.com/feeds/news/', via: 'direct' },
];

export const STYLE_PRESETS = {
  consulting: { name: 'Tư vấn chuyên nghiệp', vi: 'calm, experienced Vietnamese advisor, warm and clear delivery, measured pace', en: 'calm, experienced American advisor, warm and clear delivery, measured pace', zh: 'calm, experienced Mandarin-speaking advisor, warm and clear delivery, measured pace' },
  property: {name:'Chuyên gia bất động sản',vi:'calm authoritative property advisor, measured pace, precise numbers and place names',en:'confident property advisor'},
  luxury: {name:'Tư vấn cao cấp',vi:'warm refined luxury home advisor, clear unhurried articulation',en:'warm luxury home advisor'},
  cinema: {name:'Điện ảnh',vi:'cinematic documentary narrator with subtle dramatic pauses',en:'cinematic documentary narrator'},
  sale: {name:'Quảng cáo bán hàng',vi:'energetic presenter, highlight key benefits without shouting',en:'energetic sales presenter'},
  young: { name: 'Trẻ, năng động (tin MKT)', vi: 'young, energetic Vietnamese social-media presenter in their mid-20s, upbeat and natural, fairly fast pace', en: 'young, energetic American social-media creator in their mid-20s, upbeat and natural, fairly fast pace' },
  heart: { name: 'Truyền cảm, năng lượng (kể chuyện trẻ)', vi: 'young energetic Vietnamese storyteller, heartfelt and enthusiastic, vivid emotional range: curious hook, building excitement, warm sincere ending', en: 'young energetic American storyteller, heartfelt and enthusiastic, vivid emotional range: curious hook, building excitement, warm sincere ending' },
  news: { name: 'Chững chạc, đọc tin (~30 tuổi)', vi: 'mature, confident presenter in their early 30s, warm voice, natural and fairly brisk news-reading pace with short pauses', en: 'confident American news anchor in their early 30s, warm, clear, brisk pace' },
  cochu: { name: 'Ấm, chậm (kể cho cô chú)', vi: 'gentle warm Vietnamese storyteller in their late 40s talking to older relatives over tea, slow unhurried pace, very clear pronunciation, soft smile, a calm pause after each sentence', en: 'gentle warm storyteller in their late 40s, slow unhurried pace, very clear, calm pauses' },
  tinhtam: { name: 'Trầm, tĩnh (lời Phật dạy)', vi: 'soft, low, serene Vietnamese narrator in their fifties reading a reflection at night, very slow and calm, almost a whisper but clear, long restful pauses between sentences, no drama', en: 'soft, serene narrator, very slow and calm, long restful pauses' },
  friendly: { name: 'Gần gũi, kể chuyện', vi: 'friendly storyteller talking to a friend, relaxed and warm, natural pace', en: 'friendly storyteller talking to a friend, relaxed and warm, natural pace' },
};
