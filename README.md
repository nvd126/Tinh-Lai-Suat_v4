# LS86 · Bảng tính lãi tiền gửi — Chi nhánh Thăng Long

## Sử dụng VIX Soft UI

Giải nén ZIP rồi mở `index.html` bằng trình duyệt hiện đại. Giữ nguyên thư mục `fonts/` và các tệp CSS, JS cùng cấp với `index.html`. Phần tính toán và tạo phiếu PNG dùng được khi máy không có mạng. Liên kết Bảng tính Excel cần Internet. Chia sẻ và sao chép tùy thuộc trình duyệt, quyền người dùng và kết nối HTTPS.

Trên điện thoại, chạm vào thanh **Lãi + quà ước tính** để xem kết quả. Thanh điều hướng dưới màn hình cho phép quay lại nhập liệu, xem từng sổ, chia sổ và so sánh. Chọn **Thêm** để xem biểu quà hoặc xuất phiếu. Chạm dòng ngày áp dụng để đọc điều kiện quà tặng.

## Cập nhật và khôi phục

1. Sao lưu nguyên thư mục web đang sử dụng. Nếu bản đang chạy đã được sửa sau ngày đóng gói bản gốc, đối chiếu các thay đổi trong `index.html` trước khi cập nhật.
2. Đưa `index.html`, `type.css`, `vix-soft.css`, `vix-ui.js` và toàn bộ `fonts/` vào cùng thư mục gốc của trang tĩnh. Không cần npm hay lệnh build. Có thể dùng bố cục thư mục này trên GitHub Pages hoặc Tenten.
3. Làm mới bộ nhớ đệm, thử một khoản gửi, đối chiếu kết quả và tải phiếu PNG. Để quay lại, khôi phục cả thư mục đã sao lưu hoặc giải nén ZIP LS86 gốc vào một thư mục riêng. Bản mới đã thay CSS cũ nên bỏ riêng liên kết CSS sẽ làm mất kiểu hiển thị.

Xem `VIX-HANDOFF.md` để tùy chỉnh và xem kết quả kiểm thử. Các thông số dưới đây được giữ theo tài liệu do chủ dự án cung cấp, phục vụ mô phỏng.

## Công thức và số liệu (giữ nguyên 100% theo quy tắc gốc)

- **Ngày gửi & kỳ hạn:** Ngày gửi lấy tự động theo múi giờ `Asia/Ho_Chi_Minh` (UTC+7). Các kỳ hạn gồm 6, 7, 11, 12 và 13 tháng; ngày tất toán cộng đúng số tháng theo lịch.
- **Lãi suất mô phỏng:** Mặc định 8,4%/năm; chọn nhanh từ 8,0% đến 8,8%/năm theo bước 0,1%.
- **Quy tắc tái gửi nhiều sổ:** Sổ tiếp theo chỉ được mở khi tiền lãi của sổ liền trước đạt từ **3.000.000 đồng**; nếu thấp hơn thì dừng. Công thức từng sổ: `vốn × lãi suất áp dụng × số ngày / 365`, làm tròn đến đồng theo từng kỳ. Ô **Số tiền chi thêm** mặc định bằng 0; khoản này cùng tiền thưởng đủ điều kiện được cộng vào vốn Sổ 2 cùng với lãi Sổ 1. Từ Sổ 3 trở đi, vốn là tiền lãi của sổ liền trước.
- **Biểu quà tặng tham khảo (áp dụng từ 26/11/2026):**
  - Kỳ hạn 6/7/11 tháng: từ 500 triệu: 1,2 triệu; từ 1 tỷ: 2,5 triệu; từ 3 tỷ: 9 triệu; từ 5 tỷ: 14 triệu; từ 6 tỷ: 18 triệu; từ 10 tỷ / 20 tỷ / 50 tỷ: 30 triệu.
  - Kỳ hạn 12/13 tháng: lần lượt 500 nghìn, 500 nghìn, 3 triệu, 3 triệu, 3 triệu, 3 triệu, 15 triệu và 15 triệu theo các ngưỡng trên.
  - Thưởng gửi thêm dành cho **Khách cũ gửi thêm**: lần lượt 100 nghìn, 200 nghìn, 600 nghìn, 600 nghìn, 1,2 triệu, 2 triệu, 2 triệu và 2 triệu (chỉ cộng khi bật công tắc **Khách cũ gửi thêm**). Dưới 500 triệu không có quà theo bảng.

## Cải tiến giao diện & tính năng thông minh

- **VIX Soft UI · Soft Sage** dùng chữ Inter tiếng Việt, bảng điều khiển nổi và ô nhập lõm. Phiếu PNG giữ mẫu Private Banking với Averta và Lora.
- **Nhập liệu thông minh 1 chạm:** Nút chọn nhanh mệnh giá (`500 tr` → `20 tỷ`), tự động đọc số tiền bằng chữ tiếng Việt tránh gõ nhầm số 0, chọn nhanh kỳ hạn bằng thẻ bấm, tăng/giảm lãi suất 0,1% bằng nút `−`/`+` hoặc thanh chọn nhanh.
- **Cố vấn tư vấn thông minh (Smart Insights):** Tự động nhận diện khi số tiền khách nhập sắp chạm bậc quà cao hơn (ví dụ chỉ cần thêm một khoản nhỏ để nâng mức quà) và tính ngay chênh lệch lợi ích khi chia nhỏ sổ cùng kỳ hạn.
- **Biểu đồ trực quan so sánh tất cả kỳ hạn:** So sánh ngay lãi suất quy đổi sau quà của cả 5 kỳ hạn (6, 7, 11, 12, 13 tháng) và cho phép bấm chọn áp dụng trực tiếp.
- **Bảng tra cứu biểu quà trực tiếp:** Tự động đánh dấu dòng bậc quà và cột kỳ hạn đang áp dụng theo số tiền khách nhập.
- **So sánh nhanh kịch bản:** Bổ sung nút **Lấy theo bảng chính**, hiển thị rõ trạng thái khách cũ và tô màu chênh lệch lãi suất tăng/giảm.
- **Xuất phiếu ảnh PNG & Sao chép tóm tắt Zalo:** Tạo ảnh phiếu tư vấn phong cách ngân hàng cao cấp (có kèm chi tiết công thức từng sổ), hỗ trợ **Chia sẻ ảnh**, **Sao chép ảnh**, **Tải ảnh PNG**, và nút **Sao chép tóm tắt Zalo** dạng văn bản gọn đẹp.
