# Tin → Video (bản cá nhân của Mintun)

Dán link bài báo → app tự **đọc bài, lấy ảnh, viết kịch bản, kiểm tra lại, lồng tiếng AI, khớp phụ đề từng chữ** và **dựng video dọc 9:16 (MP4 1080×1920)** ngay trong trình duyệt. Không cần server.

Web: https://minhtuanng28.github.io/tin-video/

## Quy trình

| Bước | Làm gì | Dùng gì |
|---|---|---|
| Đọc bài | Lấy tiêu đề, nội dung, ảnh trong bài | r.jina.ai (dự phòng: proxy CORS + đọc HTML) |
| Ảnh | Lọc logo/icon, tải ảnh qua proxy để vẽ lên canvas | wsrv.nl |
| Kịch bản | Hook → thân → câu kết, mỗi cảnh có chữ lớn + chọn ảnh | Gemini (mặc định `gemini-3.6-flash`) |
| Fact-check | So từng câu với bài gốc, sửa sai số liệu/tên/ý | Gemini (chế độ “Tự kiểm & sửa”) |
| Giọng đọc | Đọc cả bài hoặc từng cảnh. Preset mặc định: nam miền Bắc ~30 tuổi, chững chạc | Gemini TTS (`gemini-3.8-flash-tts`, giọng Charon), FPT.AI (Lê Minh – nam Bắc) hoặc ElevenLabs |
| Khớp phụ đề | ElevenLabs: thời gian chính xác từng ký tự. Gemini: chia theo nhịp đọc rồi bắt vào khoảng lặng | Web Audio |
| Nhạc nền | Trộn nhạc của bạn, tự nhỏ dần cuối video | OfflineAudioContext |
| Dựng MP4 | Ảnh Ken Burns, chuyển cảnh mờ, phụ đề karaoke, badge kênh, outro | Canvas + WebCodecs + [Mediabunny](https://mediabunny.dev) |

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

- Gói miễn phí Gemini TTS giới hạn số lượt/ngày; gặp lỗi 429 thì đợi hoặc đổi model TTS.
- Một số báo chặn đọc tự động → dùng “Hoặc dán chữ bài báo”.
- Bản quyền ảnh và nội dung thuộc tòa soạn gốc; video luôn ghi nguồn.

Giấy phép thư viện: `lib/mediabunny.min.mjs` theo MPL-2.0 (xem `lib/MEDIABUNNY-LICENSE`).
