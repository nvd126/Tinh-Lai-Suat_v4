# Bảng tính lãi tiền gửi

Website tĩnh, gồm `index.html` và thư mục `fonts/` chứa font Lora cùng giấy phép. Không cần cài Node.js, cơ sở dữ liệu hoặc cấu hình biến môi trường.

## Đưa lên GitHub và Tenten

1. Giải nén file ZIP. Giữ `index.html` ở thư mục gốc của repository GitHub (không đặt trong thư mục con).
2. Tạo repository GitHub rồi tải `index.html`, `README.md` và cả thư mục `fonts/` lên.
3. Trong Tenten Vibe Code Hosting, mở **Tenten 1-Click Launch Website** → tạo dự án → chọn nguồn GitHub, dán liên kết repository, chọn tên miền và triển khai. Bạn cũng có thể tải trực tiếp file ZIP lên Tenten.

Ngày gửi trên trang lấy theo múi giờ `Asia/Ho_Chi_Minh` (UTC+7). Lãi suất mặc định là 8,4%/năm; người dùng có thể chọn các mức từ 8,0% đến 8,8% theo bước 0,1%. Các kỳ hạn hiện có là 6, 7, 11, 12 và 13 tháng; ngày tất toán được tính bằng cách cộng đúng số tháng theo lịch. Lãi được làm tròn đến đồng theo từng kỳ.

Sổ tiếp theo chỉ được đưa vào phép tính khi lãi của sổ liền trước đạt từ 3.000.000 đồng; nếu thấp hơn mức này thì dừng. Bảng chi tiết thể hiện nguồn vốn, vốn tính lãi, số ngày, lãi suất áp dụng, công thức `vốn × lãi suất áp dụng × số ngày / 365` và tiền lãi đã làm tròn đến đồng. Phần đầu bảng cho biết ngày gửi và ngày tất toán của kỳ hạn đang chọn. Ảnh chụp bảng tính cũng hiển thị công thức từng sổ. Ô **Số tiền chi thêm** mặc định bằng 0; khoản này và tiền thưởng đủ điều kiện được cộng vào vốn tái gửi của Sổ 2 cùng với lãi Sổ 1. Từ Sổ 3 trở đi, vốn mỗi sổ tiếp tục lấy từ tiền lãi sổ liền trước. Khi bật **Khách cũ gửi thêm**, website cộng thêm khoản thưởng ở cột gửi thêm mới; khoản này dựa theo bậc số tiền gửi. Kết quả vẫn là mô phỏng, không bảo đảm lãi suất hay việc được nhận quà; khách hàng cần đối chiếu thể lệ, điều kiện và lãi suất trực tiếp với tổ chức cung cấp.

Quà tặng tham khảo theo bảng kê áp dụng từ 26/11/2026. Các dòng số tiền trong ảnh được dùng làm ngưỡng đầu mỗi bậc. Kỳ hạn 6/7 tháng: từ 500 triệu: 1,2 triệu; từ 1 tỷ: 2,5 triệu; từ 3 tỷ: 9 triệu; từ 5 tỷ: 14 triệu; từ 6 tỷ: 18 triệu; từ 10 tỷ: 30 triệu; từ 20 tỷ và 50 tỷ: 30 triệu. Kỳ hạn 12/13 tháng: lần lượt là 500 nghìn, 500 nghìn, 3 triệu, 3 triệu, 3 triệu, 3 triệu, 15 triệu và 15 triệu theo các ngưỡng trên. Thưởng gửi thêm dành cho khách cũ lần lượt là 100 nghìn, 200 nghìn, 600 nghìn, 600 nghìn, 1,2 triệu, 2 triệu, 2 triệu và 2 triệu; chỉ cộng khi bật ô **Khách cũ gửi thêm**. Dưới 500 triệu không có quà theo bảng. Điều kiện, thời gian và khả năng nhận quà cần đối chiếu theo thể lệ chính thức.

Phần **So sánh nhanh** cho nhập độc lập số tiền, kỳ hạn và lãi suất. Nó hiển thị lãi + quà, lãi suất quy đổi sau quà, kết quả của bảng chính và chênh lệch lãi suất. Trạng thái khách cũ gửi thêm dùng chung với bảng chính.

Nút **Bảng tính Excel** mở bảng Google Sheets đã cung cấp trong tab mới.

Trang hiển thị thương hiệu **Chi nhánh Thăng Long**. Bố cục xếp thông tin nhập và kết quả thành các phần toàn chiều rộng; bảng công thức giữ đủ cột trên màn hình lớn và chuyển thành từng thẻ thông tin trên điện thoại, không cần kéo ngang. Khối thu thập số điện thoại và tích hợp EmailJS đã được gỡ bỏ theo yêu cầu.

Các phương án chia sổ được trình bày theo nhóm dễ đọc: các sổ có cùng số tiền và kỳ hạn sẽ được gom lại, ví dụ `3 sổ × 2 tỷ · 6 tháng + 600 triệu · 6 tháng`, nhưng số liệu tính toán gốc vẫn giữ nguyên.

Khu vực **Chụp và chia sẻ kết quả** có ba lựa chọn: chụp riêng mục bảng tính thông thường, chụp riêng các phương án tham khảo hoặc chụp tổng thể cả hai phần. Nút **Chia sẻ ảnh đã tạo** mở bảng chia sẻ của thiết bị; nếu trình duyệt không hỗ trợ chia sẻ tệp nhưng cho phép sao chép ảnh, ảnh sẽ được sao chép để dán vào ứng dụng nhắn tin.

Trang cũng có phần **Phương án tham khảo theo số tiền đang nhập**. Phần này lấy số tiền và kỳ hạn khách chọn làm phương án chính, trình bày cách phân bổ sổ và cho xem các kỳ hạn dài hơn đang có. Mỗi phương án hiển thị cách chia, tiền lãi, quà tham khảo, tổng lợi ích, số tiền cuối kỳ và **Lãi suất thực nhận + Quà quy đổi** theo năm để so sánh các kỳ hạn.
