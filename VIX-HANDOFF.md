# LS86 · Bàn giao VIX Soft UI 1.0

**Phạm vi** — Chuyển giao diện bản LS86 đính kèm ngày 14/12/2026. ZIP gốc vẫn được giữ riêng. SHA-256 của ZIP đầu vào là `EED270FD14E14EA14CA5EF987698059CF5038864BFB318BBFC5288082A88982B`.

## Cấu trúc và cách chỉnh giao diện

Website tĩnh gốc đặt cả CSS, HTML, mã tính và vẽ phiếu trong một tệp. CSS cũ có nhiều quy tắc riêng cho desktop, điện thoại, màu vàng và xanh đậm. Bản mới thay khối CSS đó bằng hai tệp riêng để tránh xung đột. Giữ nguyên liên kết Google Sheets, tên trường, dữ liệu, lịch, công thức, thuật toán chia sổ, so sánh và mẫu vẽ ảnh. Dự án không có máy chủ API, cơ sở dữ liệu hoặc đăng nhập.

| Tệp | Thay đổi |
| --- | --- |
| index.html | Cập nhật bố cục, SVG, điều hướng, thông báo, nhãn, trạng thái chọn, focus, cách cuộn, lỗi sao chép và chờ font khi xuất PNG. Ẩn các chỉ số cũ khi số tiền không hợp lệ. |
| vix-soft.css | Bảng màu Soft Sage, bóng, bo góc, khoảng cách, chữ số thẳng cột, biểu đồ, bảng, thẻ, nút, biểu mẫu và trạng thái tương tác. |
| type.css, fonts/ | Inter biến thiên gồm Latin, Latin mở rộng và tiếng Việt kèm giấy phép. Giữ font gốc để vẽ phiếu. |
| vix-ui.js | Đồng bộ số tiền hiển thị nhanh, đánh dấu mục đang xem, đóng menu bằng Escape, thu nhỏ chữ khi nhập số dài. |
| README.md, VIX-SOFT-UI.md, VIX-HANDOFF.md | Hướng dẫn chạy và khôi phục, bản Master Theme đính kèm, thông tin bàn giao. |

Sửa các biến trong `:root` của `vix-soft.css` để thay màu nền, màu chữ, màu chính, bóng và bán kính. Đổi đồng bộ màu chữ trên nút, màu trạng thái và màu biểu đồ. Nếu đổi màu nền, cập nhật cả thẻ `theme-color` trong HTML và đo lại độ tương phản. CSS tự áp dụng khi mở trang. Xem README để quay lại giao diện gốc.

Từ 1024 px trở xuống có điều hướng dưới, vùng đệm an toàn và kết quả nhanh. Từ 760 px trở xuống các ô nhập xếp một cột. Khi vùng bảng chi tiết còn tối đa 710 px, mỗi sổ chuyển thành thẻ. Bảng quà cuộn trong vùng riêng. Chế độ giảm chuyển động tuân theo thiết lập hệ điều hành.

## Kiểm thử ngày 14/12/2026

- Mở trực tiếp bằng Edge 159 trên Windows và kiểm tra với phản hồi HTTP cục bộ mô phỏng từ chính tệp tĩnh. Không phát hiện lỗi JavaScript hoặc cảnh báo console trong các lượt kiểm tra cuối. Không có cấu hình build, lint hay test sẵn. Đã kiểm tra cú pháp hai phần JavaScript bằng Node.
- Không tràn ngang ở mức trang với chiều rộng 320, 360, 375, 390, 412, 430, 600, 768, 820, 1024, 1050, 1121, 1280, 1440, 1536 và 1920 px. Đã xem trực quan giao diện điện thoại, máy tính bảng và máy tính.
- 57 trường hợp hợp lệ, gồm đủ 5 kỳ hạn × 9 mức lãi và 12 trường hợp bổ sung. Kiểm tra cả tiền chi thêm, khách cũ, các mốc quà và khoản nhỏ. So sánh 21 vùng kết quả mỗi lần với mã gốc, gồm ngày, số sổ, lãi, quà, tổng nhận, chỉ số quy đổi, công thức, biểu đồ, gợi ý, phương án chia sổ, biểu quà và so sánh. Tất cả khớp. Đây là kiểm tra hồi quy, không xác minh chính sách ngân hàng.
- Kiểm tra nhập sai và nhập lại, nút nhanh, biên tăng giảm, công tắc, đồng bộ so sánh, áp dụng kỳ hạn, điều hướng, menu Thêm, Tab, Enter, Space, Escape và giảm chuyển động. Đã tạo và tải được cả 3 PNG rộng 1080 px. Kiểm tra nội dung tóm tắt và dữ liệu ảnh qua clipboard mô phỏng.
- axe-core không báo vi phạm tự động trong các lượt quét giao diện mặc định ở 390 và 1920 px cùng trạng thái lỗi số tiền ở 390 px. Đã đo thêm độ tương phản của các cặp màu bên dưới. Kết quả không phải chứng nhận WCAG.

| Màu chữ | Màu nền | Tỷ lệ so với 1 |
| --- | --- | --- |
| #263A32 | #E6EBE8 | 10.04 |
| #495E54 | #E6EBE8 | 5.78 |
| #52665B | #DCE3DF | 4.72 |
| #FFFFFF | #29454A | 10.27 |
| #D1E7DF | #29454A | 7.93 |
| #963A3A | #E6EBE8 | 5.88 |
| #286244 | #DCE3DF | 5.51 |
| #FFFFFF | #365F82 | 6.74 |

## Giới hạn

Chưa thử trực tiếp trên điện thoại, Safari, trình đọc màn hình, clipboard hệ thống, chia sẻ qua ứng dụng, quyền truy cập bảng tính bên ngoài hoặc môi trường hosting thật. Trình duyệt có thể yêu cầu HTTPS và quyền sao chép. Khi không chia sẻ được, dùng nút tải PNG. Chưa triển khai. 
