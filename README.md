# Review InterGreat — Hệ Sinh Thái IELTS Online, AI Test, LMS & Đối Tác

Trang Web Landing Page review thực chiến do **Phạm Đăng Khoa** xây dựng theo chuẩn `course-landing-page-khoa` (`edtech-navy` theme), tổng hợp:

- **Review 4 nhóm sản phẩm cốt lõi của tập đoàn InterGreat Education Group:**
  - **IELTS AI Test** (chấm 4 kỹ năng trong 5–30 phút, giao diện chuẩn 90% Hội đồng Anh, soi phát âm từng âm IPA, chữa Writing 4 tiêu chí)
  - **IELTSOnlineTests.com (IOT)** (35M+ người dùng tại 120+ quốc gia, 80M+ lượt test, ngân hàng 500.000+ đề luyện miễn phí)
  - **Hệ thống LMS `study.intergreat.com`** (10.000+ học viên/năm, mô phỏng thi máy tính, minh bạch tiến độ)
  - **Khóa học IELTS Online (MasterClass 2–7, Intensive S&W, Luyện đề), IELTS Hybrid & Tư vấn Du học**
- **Review học viên đạt thành tích nổi bật & hệ sinh thái đối tác:** Trần Ngọc Bình (8.0), Nguyễn Đức Tâm (7.5 + học bổng 40.000 USD), Mai Khôi (4.0 → 7.5 + học bổng 50% Anh), Tuấn Huy (0 → 7.0), Thế Anh (7.5), Anh Phạm Chí Giang (U50 – 6.5), Bé Thảo Chi (2014), AMA Buôn Ma Thuột, đội ngũ cô Hồng Phương, Hanoi Connection, CLB English with Tony.
- **Tin tức IELTS & Tiếng Anh 2026:** Báo cáo tổng kết 24/12/2026 của Bộ GD&ĐT (hơn 11.150 GV chưa đạt chuẩn B2/6.5 IELTS) và Kế hoạch 179/KH-BGDĐT (03/02/2026) khảo sát năng lực tiếng Anh giáo viên theo Đề án Ngôn ngữ thứ hai 2025–2035.
- **Kho YouTube Shorts 9:16 tương tác:** Phát trực tiếp trong khung điện thoại & modal xem nhanh.

## Cấu trúc dự án
- `public/index.html`, `public/styles.css`, `public/script.js`: Giao diện Responsive chuẩn Mobile (`360px+`) đến Desktop (`1440px+`).
- `public/assets/`: Hình ảnh thực tế (chân dung Khoa mặc áo InterGreat, ảnh khai trương InterGreat VN 2017, hệ sinh thái IEG, bảng học phí công khai IOT, poster YouTube Shorts đối tác & học viên, ảnh tư liệu tin tức Bộ GD&ĐT).
- `vercel.json`: Cấu hình triển khai tĩnh trên Vercel (`outputDirectory: "public"`).
- `server.py` & `start.bat`: Chạy xem thử cục bộ nhanh (`http://127.0.0.1:8791`).

## Tùy chỉnh link YouTube Shorts & Google Sheets
Mở `public/script.js` và chỉnh đối tượng `SITE_CONFIG`:
- `demoVideoEmbedUrl` & `demoVideoWatchUrl`: link YouTube Shorts chính.
- `shortsGallery`: dán `youtubeId` và `watchUrl` riêng của từng video Shorts (Bé Thảo Chi, AMA BMT, Hanoi Connection, CLB Tiếng Anh).
- `googleSheetWebhookUrl`: dán URL Google Apps Script để tự động đẩy lead về Google Sheets.

## Triển khai Online
- **Production URL (Vercel):** `https://review-intergreat.vercel.app`
- **GitHub Repository:** `https://github.com/khoachaybo-dev/review-intergreat`
- **Hotline / Zalo:** `0909.133.828`
