# Vĩnh Long · Atlas 30 chuyên ngành

Giải nén và mở **index.html** bằng trình duyệt hiện đại. Chọn **30 mẫu bản đồ** để đổi ngành. Có thể chạy ngoại tuyến. Nếu đưa lên máy chủ tĩnh, giữ nguyên cấu trúc thư mục. Mỗi mẫu có một địa chỉ riêng, ví dụ `index.html#nong-nghiep`.

## Sử dụng

- Chọn lớp, tra theo tên cũ, tên mới hoặc mã đơn vị. Chọn hàng để phóng tới địa bàn và xem thông tin. Chọn đối tượng trong cửa sổ chi tiết để mở vị trí.
- Đổi giữa vị trí và thống kê theo xã. Màu đậm hơn biểu thị giá trị cao hơn. Ngưỡng tự đổi theo lớp, không so sánh màu giữa hai lớp khác nhau. Nút CSV tải các dòng khớp ô tìm kiếm.
- Lớp độ phủ dừa cho phép chọn một trong năm kỳ độc lập. Đơn vị là % diện tích tự nhiên. Cửa sổ chi tiết có số ha. Không cộng tháng 12 với cả năm.
- Dùng **Toàn tỉnh** để về phạm vi ban đầu. Tọa độ đầu vào WGS 84 EPSG:4326 theo thứ tự kinh độ, vĩ độ. Leaflet dùng EPSG:3857, lưới kinh vĩ tự đổi bước theo mức thu phóng. Không dùng đo đạc địa chính.

## Kiến trúc và phạm vi

30 cấu hình trong themes.js dùng chung index.html, style.css và app.js. Có hai bố cục, sáu bảng màu, chế độ mặc định tùy lớp và một bộ địa giới. Thêm mẫu bằng một dòng gồm slug, tên, mục tiêu, danh sách mã lớp, màu và vị trí bảng điều khiển. Mã 0 dành cho dừa. Không cần khóa API hoặc máy chủ cơ sở dữ liệu. Đây là bộ giao diện tra cứu chỉ đọc. Chưa có cập nhật trực tuyến, đăng nhập hay ghi hồ sơ.

- data/admin.js chứa GeoJSON MultiPolygon với mã, tên, diện tích, dân số và tên đơn vị trước sáp nhập. Trích ADMIN_GEOJSON của [Long Ngo](https://github.com/webgis-vinhlong/webgis-vinhlong.github.io/tree/c4c272c1dc68be369cb6fbebc42ff509b00d4a2c). Dùng thống nhất 35 phường, 89 xã theo bản này. Giữ mã dạng chuỗi.
- data/layers.js chứa 12.249 đối tượng thuộc 72 lớp chọn từ 103 lớp của [Layer Atlas](https://github.com/webgis-vinhlong/layer/tree/a93ebf004b04f79d90a199d22a139dab7479895c), bản trích ngày 20/07/2026 từ [cổng hạ tầng](https://hatang.vinhlong.gov.vn/map-vinh-long). Mỗi lớp có name và items, mỗi dòng gồm loại hình học, tọa độ GeoJSON và nhãn hoặc mã. Không nhập danh sách đồng hồ khách hàng. Đã bỏ các trường liên hệ. Một số nhãn gốc có thể có tên riêng. Xem data/NOTICE.md và rà soát điều kiện sử dụng trước khi triển khai.
- data/coconut.js lưu bảng kỳ → mã xã → [độ phủ, ha] từ [CocoMap](https://github.com/cryptofundsasia-code/cocomap/tree/27adbf98105534a84915be5ba40d0d4c9ef3f28f), bản ngày 24/12/2026. Đối chiếu 124 mã với wards.json. Chuẩn hóa Unicode, Lục Sỹ Thành → Lục Sĩ Thành và Trung Thành → Vũng Liêm (29659) theo tên trước 2026. Không sử dụng phân loại phường cũ của CocoMap.
- Thống kê đếm theo điểm nằm trong đa giác. Đường, vùng được gán theo đỉnh đầu, không tính chiều dài hay diện tích giao. Đối tượng chưa gán vẫn nằm trong tổng lớp nhưng không trong bảng xã. Số 0 không xác nhận ngoài thực địa không có đối tượng. Các lớp quy hoạch, thiệt hại và y tế chỉ mang tính tham khảo. Mẫu tài chính dùng dữ liệu đấu giá, doanh nghiệp và công chứng, không có số liệu ngân sách.
- Leaflet 1.9.4 đi kèm theo giấy phép trong vendor/LICENSE. Xem thêm data/LICENSE-admin và data/LICENSE-map.txt. Quyền sử dụng dữ liệu phải kiểm tra riêng.

## Kiểm tra

Chạy `node check.cjs` từ thư mục gốc với Node.js 22 trở lên. Kiểm tra Leaflet bằng DOM mô phỏng, cấu hình, gán địa bàn, kỳ dừa và tìm mã. Không kiểm tra hiển thị pixel.

## Danh mục

| STT | Mẫu | Đường dẫn | Mã lớp |
| --- | --- | --- | --- |
1 | Giáo dục | index.html#giao-duc | 312, 311, 313, 316, 315
2 | Du lịch | index.html#du-lich | 344, 337, 341, 350
3 | Công thương | index.html#cong-thuong | 355, 349, 347, 348
4 | Khu công nghiệp | index.html#khu-cong-nghiep | 307, 286, 288
5 | Khoa học | index.html#khoa-hoc | 308, 369, 315
6 | Công nghệ | index.html#cong-nghe | 369, 179, 308
7 | Nông nghiệp | index.html#nong-nghiep | 0, 267, 268, 303
8 | Môi trường | index.html#moi-truong | 247, 250, 260
9 | Tài chính | index.html#tai-chinh | 335, 288, 336
10 | Xây dựng | index.html#xay-dung | 352, 287, 154
11 | Y tế | index.html#y-te | 340, 327
12 | Trồng trọt | index.html#trong-trot | 268, 267, 303, 290, 291, 289
13 | Thủy sản | index.html#thuy-san | 274, 277, 276, 278, 273, 285
14 | Thú y | index.html#thu-y | 31, 298, 219, 86
15 | Thủy lợi | index.html#thuy-loi | 249, 261, 248, 253, 252
16 | Nước sạch | index.html#nuoc-sach | 243, 245, 254, 257
17 | Giao thông | index.html#giao-thong | 356, 350, 156
18 | Cầu đường | index.html#cau-duong | 154, 158, 156
19 | Hành chính công | index.html#hanh-chinh | 342
20 | Tư pháp | index.html#tu-phap | 336, 335
21 | Tôn giáo | index.html#ton-giao | 358, 360, 337
22 | Văn hóa | index.html#van-hoa | 341, 344
23 | Khí tượng thủy văn | index.html#khi-tuong | 260, 248
24 | Phòng chống thiên tai | index.html#phong-chong-thien-tai | 251, 250, 247
25 | Bưu chính | index.html#buu-chinh | 368, 167, 371, 7
26 | An toàn thực phẩm | index.html#an-toan-thuc-pham | 353, 355, 31
27 | Quy hoạch giáo dục | index.html#quy-hoach-giao-duc | 318, 321, 312, 316
28 | Năng lượng | index.html#nang-luong | 347, 348
29 | Chăn nuôi | index.html#chan-nuoi | 219, 86, 305, 304
30 | Vật tư nông nghiệp | index.html#vat-tu | 262, 263, 289, 291
