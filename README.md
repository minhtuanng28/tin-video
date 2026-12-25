# Tin → Video (bản cá nhân của Mintun)

Dán link bài báo → app tự **đọc bài, lấy ảnh, viết kịch bản, kiểm tra lại, lồng tiếng AI, khớp phụ đề từng chữ** và **dựng video dọc 9:16 (MP4 1080×1920)** ngay trong trình duyệt. Không cần server.

Web: https://minhtuanng28.github.io/tin-video/

## Tính năng

**Nguồn nội dung:** link bài báo · dán chữ · chủ đề (AI viết kiến thức phổ thông) · lời tự viết (AI giữ nguyên chữ, chỉ chia cảnh) · tin nóng hôm nay (VnExpress Kinh doanh/BĐS/Số hoá, CafeF BĐS, Social Media Today, Marketing Dive).

**Bàn duyệt (Học viện):** bài agent viết có nút 🎬 *Làm video* → app tự đọc báo, viết lời, đọc giọng, dựng (`?auto=full`) → video lên Drive, AI viết caption, thẻ video hiện trong Bàn duyệt → bạn sửa caption, Duyệt → agent đăng Reels lên Page đúng giờ. Bài chữ gốc tự chuyển sang Bỏ.

**Đồ hoạ động (kiểu ainius):** AI chọn đồ hoạ cho từng cảnh khi hợp: con số nổi bật (số chạy), biểu đồ cột / tròn / đường, danh sách kèm biểu tượng, dòng thời gian, sơ đồ nhân quả, so sánh hai phía, tô chữ trích nguyên văn trong bài. Từng ý hiện khớp lời đọc, có tiếng "tách". Số liệu phải có trong bài, không thì tự bỏ đồ hoạ. Sửa tay được trên thẻ cảnh. Bật/tắt từng loại ở phần Giọng đọc & phong cách.

**Hiệu ứng:** chuyển cảnh đa dạng (mờ, trượt, phóng, mở tròn), hoạ tiết động ở chân video (sóng, chấm, sọc, cột nhạc).

**Token:** ⚙ Cài đặt hiển thị số token Gemini đã dùng hôm nay / 7 / 30 ngày (đếm thật từ phản hồi), log báo token của từng video.

**Chọn ảnh bằng AI nhìn ảnh:** Gemini xem thật từng ảnh (không chỉ đọc chú thích), loại ảnh lạc đề (logo, banner, ảnh không liên quan), chấm điểm khớp với lời từng cảnh. Cảnh chưa có ảnh khớp thì AI đặt từ khoá tiếng Anh riêng cho cảnh đó, tìm ảnh kho rồi xem lại lần 2 (kiểu MoneyPrinterTurbo/ShortGPT sinh từ khoá theo cảnh). Nút "🖼 AI ghép lại ảnh" để chạy lại.

**Chỉ giọng đọc:** tab "🎙 Chỉ giọng đọc" dán kịch bản có sẵn → xuất WAV (tuỳ chọn kèm nhạc nền) + phụ đề SRT + mốc từng đoạn, để ghép bên CapCut. Ở bước kịch bản cũng có nút "🎙 Chỉ xuất giọng đọc".

**Clip động:** tải video của bạn lên (ô "+ Ảnh / clip của bạn") hoặc để app tự lấy clip kho Pixabay (hoặc Pexels) cho cảnh chung (cần key Pixabay miễn phí). Clip được giải mã bằng Mediabunny ngay trên trình duyệt, chạy theo từng khung khi dựng.

**Hiệu ứng ảnh, nhạc theo tông bài:** vệt sáng lướt, viền tối, ánh màu nhấn; AI chọn 1 trong 6 bản nhạc tự tạo hợp với giọng điệu tin.

**Bộ cấu hình có tên:** lưu giọng, giao diện, nhạc, đồ hoạ… thành bộ "Tin MKT", "Tin BĐS" và đổi qua lại 1 chạm.

**Sao lưu & khôi phục:** ⚙ Cài đặt → xuất toàn bộ dữ liệu (cài đặt, bộ cấu hình, lịch sử dự án, logo, giọng của tôi) ra 1 file JSON, có tuỳ chọn kèm hoặc không kèm API key.

## Tự vận hành, không cần Claude

App là trang tĩnh trên GitHub Pages, chạy hoàn toàn trên trình duyệt với key của bạn (Gemini, Pixabay, ElevenLabs…). Không phụ thuộc gói Claude: hết gói vẫn dùng bình thường.
- Trang không nhận bản mới: bấm Ctrl+Shift+R, hoặc bấm "Tải bản mới" khi thanh cam hiện ở cuối trang.
- Gemini báo 429: hết lượt miễn phí trong phút/ngày → chờ vài phút, hoặc bật thanh toán cho key ở aistudio.google.com.
- Gemini báo model không tồn tại: ⚙ Cài đặt → đổi tên model (xem danh sách model ở ai.google.dev).
- Đổi máy / xoá dữ liệu trình duyệt: dùng Sao lưu & khôi phục.
- Âm thanh khi đăng Facebook: dựng trên Chrome/Edge của Windows hoặc Mac để có AAC.

**Phụ đề:** khớp theo âm tiết (tìm đỉnh âm lượng từng tiếng + khoảng lặng sau dấu câu), thanh *Lệch phụ đề* ±0,6 giây để chỉnh tay.

**Kịch bản:** Gemini viết hook → thân → câu kết, chữ lớn từng cảnh, số liệu nổi bật, caption + hashtag; chế độ “Tự kiểm & sửa” fact-check với bài gốc; **Đạo diễn AI** sửa theo câu lệnh; video **tiếng Việt hoặc tiếng Anh (Mỹ)**.

**Ảnh:** ảnh trong bài + ảnh của bạn + tự tìm ảnh miễn phí bản quyền (Openverse, Wikimedia) khi bài ít ảnh.

**Giọng đọc (4 nguồn, lọc nam/nữ/trẻ, nghe thử):**
| Nguồn | Giọng | Cần |
|---|---|---|
| Gemini | Puck, Leda, Zephyr, Sadachbia, Charon… (đọc cả Việt & Anh, chọn chất Bắc/Nam, kiểu đọc trẻ/chững chạc) | key Gemini |
| ElevenLabs | top cộng đồng: Nhật Phong, Triệu Dương, Minh Sơn, Mai, Thắm, Giang… · Mark, Adam, Brittney, Hope… | key ElevenLabs |
| Azure | Nam Minh, Hoài My · Andrew, Ava, Emma, Brian, Jenny | key + vùng Azure Speech |
| FPT.AI | Lê Minh, Ban Mai, Thu Minh… | key FPT.AI |

**Dựng hình:** khổ 9:16 · 4:5 · 1:1 · 16:9 · 8 mẫu màu · 12 phông tiếng Việt · 5 kiểu phụ đề (karaoke, hộp nền, bật từng chữ, đơn giản, tắt) · intro thương hiệu · dải “TIN NÓNG” · logo + tên kênh · watermark @handle · thẻ số liệu đếm số · tiếng “vút” chuyển cảnh · **6 bản nhạc nền tự tạo** (Nhịp tin nóng, Công nghệ, Lofi chill, Tươi vui, Sang trọng/BĐS, Trầm lắng – không vướng bản quyền, nghe thử, chỉnh âm lượng, hoặc tắt nhạc / dùng nhạc của bạn) · **outro “Click follow”** (avatar, con trỏ bấm Follow → “Đã follow”) · logo Mintun mặc định · ảnh bìa JPEG · lịch sử video · luật phát âm.

**Giọng của tôi:**
- *Tự thu từng cảnh* – máy nhắc chữ hiện lời từng cảnh, phím cách để thu/dừng, tự cắt khoảng lặng, phụ đề khớp chính xác.
- *Nhập file giọng có sẵn* – tạo giọng (vd giọng nhân bản trên Vbee Studio) từ nút “Copy toàn bộ lời đọc”, tải MP3 về thả vào, app tự khớp phụ đề.
- *Phòng thu mẫu giọng* – đọc 6 đoạn mẫu, chấm chất lượng (thời lượng, độ ồn, rè, quá nhỏ), xuất gói WAV 44,1 kHz để nhân bản ở Vbee/ElevenLabs.
- *Nhân bản ElevenLabs* (Instant Voice Clone, cần gói từ Starter) ngay trong app. Giọng nhân bản trên Vbee: API của Vbee chặn web ngoài, nên dùng qua “Nhập file giọng có sẵn” (copy lời → tạo trên Vbee Studio → thả MP3 vào).

Mọi thứ chạy trong trình duyệt (Canvas + WebCodecs + [Mediabunny](https://mediabunny.dev)), không có server.

## Cách dùng

1. Mở web bằng **Chrome hoặc Edge bản mới trên máy tính**.
2. Bấm **⚙ Cài đặt** → dán Gemini API key (miễn phí tại https://aistudio.google.com/apikey). Chỉnh tên kênh, màu, giọng, nhạc nền nếu muốn.
3. Dán link bài báo → **Đọc bài** → chọn ảnh → **Viết kịch bản**.
4. Sửa lời đọc / chữ lớn / ảnh từng cảnh → **Tạo giọng đọc & dựng video** → tải MP4.
5. Copy caption + hashtag ở bước 4 để đăng.

Mẹo: thêm `?url=<link bài>` vào cuối địa chỉ web để điền sẵn link.

## Bảo mật

- API key chỉ lưu trong `localStorage` của trình duyệt bạn đang dùng, gọi thẳng tới Google/ElevenLabs. Không có trong code, không có server trung gian.
- Không commit key vào repo này.

## Giới hạn

- Trong ⚙ Cài đặt, mục Model giọng dự phòng nhận danh sách model TTS cách nhau bằng dấu phẩy. Khi hết lượt ngày hoặc model không khả dụng, app thử các model đó theo thứ tự. Nếu để trống, bạn có thể đổi nguồn giọng hoặc nhập file giọng để tiếp tục.
- Một số báo chặn đọc tự động → dùng “Hoặc dán chữ bài báo”.
- Bản quyền ảnh và nội dung thuộc tòa soạn gốc; video luôn ghi nguồn.

Giấy phép thư viện: `lib/mediabunny.min.mjs` theo MPL-2.0 (xem `lib/MEDIABUNNY-LICENSE`).

## Video repo GitHub

Tab **Repo GitHub**: dán link repo, hoặc chọn trong danh sách đang nổi; tích 2–5 repo để làm video Top. Dán link GitHub vào tab Link bài báo cũng nhận. Từ Học viện: `?url=<link repo>` hoặc `?repos=a/b,c/d`, thêm `auto=1` (viết kịch bản) hay `auto=full` (dựng và gửi Bàn duyệt).

- `github.js`: gọi API công khai của GitHub, không cần key (10 lượt tìm/phút, 60 lượt đọc/giờ mỗi mạng). Danh sách nhớ 3 giờ. Số sao mỗi ngày lưu trên máy (`tv_repo_stars`) để tính tăng thật; ngày đầu là số chia đều, có dấu ≈.
- Bỏ công cụ tấn công, bẻ khoá, nội dung người lớn; cảnh báo repo chưa rõ giấy phép hoặc sao tăng bất thường. Bộ lọc dựa vào từ khoá, vẫn cần tự xem repo trước khi đăng.
- Số sao, fork, giấy phép và lệnh cài lấy từ GitHub, AI không tự điền. Bỏ qua lệnh kiểu `curl | bash`.
- `skins.js`: ba mẫu Pixel đêm biển, Lưới neon, Thẻ công nghệ. Không ảnh hưởng mẫu tin thường.

## Video bất động sản

Mở `?mode=project`, nhập link công khai, góc và 60, 75 hoặc 90 giây. Tham số `site` chỉ điền sẵn đường dẫn. Bấm **Đọc trang & lấy ảnh** để gửi URL qua Jina hoặc AllOrigins. Ứng dụng đọc một trang, giới hạn 16.000 ký tự và tối đa 24 ảnh. Website chặn truy cập hoặc tải ảnh bằng JavaScript có thể thiếu dữ liệu.

Ở bước 2, mở hồ sơ để đối chiếu từng dòng với tài liệu chính thức. Phần trích tự động tìm dòng có nhãn quen thuộc và có thể bỏ sót. Lưu ý các bảng giá chỉ áp dụng cho phân khu hoặc đợt cụ thể. Có thể thêm CSV, TXT, Markdown hoặc PDF (PDF được gửi đến Gemini sau xác nhận). Không gửi dữ liệu khách hàng. Văn bản bổ sung, lời gốc và dữ liệu trang được gửi cho Gemini khi viết hoặc kiểm tra. Ghép ảnh bằng AI gửi ảnh thu nhỏ. Đối chiếu với nguồn không chứng minh nguồn là chính xác.

Ba cách viết gồm tự viết, viết theo định hướng và dùng lời gốc. Với giữ nguyên lời, xuống dòng để chia cảnh. Thời lượng là mục tiêu, phụ thuộc giọng và số chữ. Chọn **Từng cảnh** để tái sử dụng tối đa 32 đoạn âm thanh gần đây trên trình duyệt. Hãy kiểm tra ảnh, quyền sử dụng, thông tin và chính sách trước khi gửi duyệt. Video dự án không tự gửi duyệt.

**Lưu hồ sơ trên máy** cập nhật theo URL trong IndexedDB, lưu liên kết ảnh nguồn và tệp tự thêm. Mở lại trong Kho dự án. Lịch sử lưu riêng từng bản nháp. Khi làm nhiều video, tạo tối đa 5 bản mỗi đợt, kiểm tra và chỉnh từng bản trong Lịch sử, chọn lại bản muốn xuất. Chọn thư mục bằng Chrome hoặc Edge máy tính trong tab riêng. Tạo giọng có thể phát sinh chi phí. Đối với chiến dịch MKT, nhập một URL vào nguồn và lời đọc trong Phòng MKT, mở video rồi chọn đối chiếu lời chiến dịch ở bước 2. Luồng này giữ mã chiến dịch và không xuất hàng loạt.

Chạy kiểm thử bằng `node --test tests/realty.test.mjs` với Node 24.

### Giọng tiếng Việt trên máy

Chọn **Piper tiếng Việt · miễn phí** trong nguồn giọng video hoặc đánh dấu Piper khi chỉ xuất WAV và SRT. Lần đầu tải khoảng 93 MB, dùng trình duyệt hiện đại có WebAssembly SIMD. Trình duyệt có thể xóa bộ nhớ đệm khi thiếu chỗ. Mỗi tab giữ tối đa 48 đoạn âm thanh gần nhất trong RAM để tái sử dụng.

Piper chạy trên CPU và không gửi lời đọc tới dịch vụ TTS. Viết, kiểm chứng, tra cứu và ghép ảnh bằng AI vẫn có hạn mức riêng. Để tránh các lượt đó, dùng lời tự viết, chia cảnh trên máy và chọn ảnh thủ công. Chế độ xuất nhiều bản vẫn dành cho giọng AI qua API.

Nguồn giọng [Piper vi_VN-vais1000-medium](https://huggingface.co/rhasspy/piper-voices/blob/main/vi/vi_VN/vais1000/medium/MODEL_CARD), dữ liệu [VAIS 1000 Vietnamese Speech Synthesis Corpus](https://ieee-dataport.org/documents/vais-1000-vietnamese-speech-synthesis-corpus) theo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Khi đăng video nên ghi nguồn giọng và dữ liệu trong mô tả. Bộ chạy dùng ONNX Runtime Web 1.18.0 và @diffusionstudio/piper-wasm 1.0.0.

## Kịch bản do Claude viết

Tab **Kịch bản Claude** nhận JSON viết sẵn rồi dựng và gửi Bàn duyệt mà không gọi Gemini để viết chữ (giọng đọc vẫn theo nguồn giọng đang chọn; Piper thì không gọi Google). Từ console hoặc trình duyệt tự động: `await __tv.claudeScript({...}, true)`.

```json
{"repos":["chủ/repo"],"url":"","title":"…","caption":"…","hashtags":["#github"],"theme":"repo-pixel",
 "tuyen":"MKT","ngay":"2026-12-25","gio":"20:30",
 "scenes":[{"headline":"…","text":"lời đọc","image":0,"stat":"","viz":null}]}
```

## Mẫu hình riêng

`styles.js` có 5 mẫu dùng cho mọi loại tin: Tin chữ lớn, Giấy cắt, Số tối giản, Khối màu, Người que. Hình được vẽ mới bằng canvas; ý tưởng bố cục tham khảo từ [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), [claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) và [stickman-video-director](https://github.com/doorlessai/stickman-video-director), không chép mã hay ảnh của các bộ này. Chọn ở mục Mẫu giao diện, hoặc truyền `"theme": "tin-chu-lon" | "giay-cat" | "so-toi-gian" | "khoi-mau" | "nguoi-que"` trong kịch bản Claude.

## Nguồn AI dự phòng

⚙ Cài đặt → **Nguồn AI viết chữ**: Gemini và các cổng kiểu OpenAI (OpenRouter, Groq, OpenAI, cổng tự nhập) chạy theo thứ tự. Nguồn lỗi bị tạm bỏ qua (429: 10 phút, quá tải: 3 phút, sai key hoặc sai model: 6 giờ). Tra Google và đọc PDF chỉ dùng được Gemini. Key chỉ nằm trong trình duyệt.

## Dựng lời nói

`loi-noi/`: thả clip bạn nói trước camera, trang chép lời, cắt khoảng lặng, chia cảnh theo lời rồi dựng video chữ động 9:16. Mở từ Học viện → Quầy sáng tạo → **Dựng lời nói**.

- `ke-hoach.js` khớp chữ, cắt, chia cảnh (không cần AI, có kiểm thử); `canh.js` bố cục và chuyển cảnh; `vat.js` 18 vật minh hoạ; `tach-nen.js` tách người; `loi-noi.js` giao diện, xuất MP4, gửi Bàn duyệt.
- Gemini chép lời và chia cảnh, dùng key đã lưu trong ⚙ Cài đặt. Hết lượt thì dán lời hoặc SRT rồi bấm **Chia nhanh trên máy**.
- Hình không rời máy. Chỉ phần tiếng gửi tới Gemini khi bấm **Nghe và chép lời**. Bản chia cảnh của AI bị loại nếu đổi lời gốc.
- Tách nền dùng [MediaPipe Selfie Segmenter](https://ai.google.dev/edge/mediapipe/solutions/vision/image_segmenter) (Apache 2.0), tải từ CDN. Không tải được thì người nằm trong khung ảnh.
- Mã và hình viết mới. Không dùng mã của Hop Studio vì giấy phép PolyForm Noncommercial không cho dùng thương mại.
- Claude điều khiển qua `window.__ln`: `load(file)`, `hear()`, `own(lời)`, `plan({title,caption,hashtags,shots:[{text,key,layout,prop}]})`, `frame(giây)`, `render()`. Trang không tự gửi hay tự duyệt.
