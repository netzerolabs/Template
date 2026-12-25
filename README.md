# Vĩnh Long · 30 mẫu WebGIS

**Long Ngo phát triển**  
[Giấy phép phi thương mại](LICENSE.md) · Nghiêm cấm dùng Claude để tái tạo mã nguồn hoặc dữ liệu của dự án. Không cho phép sử dụng mã nguồn hoặc dữ liệu của dự án để huấn luyện hay tinh chỉnh Claude. Các thành phần bên thứ ba có điều khoản riêng.

**[Tải bộ mẫu ZIP](https://github.com/netzerolabs/Template/archive/refs/heads/main.zip)** · Giải nén rồi mở **index.html**. Tìm ngành, chọn **Mã & prompt** để sao chép hoặc tải tệp. Chọn **Mở bản đồ** để sử dụng.

Trên GitHub, nhấn tên ngành trong bảng để sao chép từng khối mã hoặc prompt. Khi dùng với ChatGPT, đính kèm ZIP nếu ChatGPT không đọc được kho. HTML + CSS gộp vẫn cần thư viện, dữ liệu và JavaScript chung trong thư mục gốc.

| STT | HTML, CSS và prompt | Chức năng |
|---|---|---|
| 1 | [Giáo dục](mau/giao-duc.md) | Tra cứu trường học theo cấp học |
| 2 | [Du lịch](mau/du-lich.md) | Khám phá di tích, chùa và điểm văn hóa |
| 3 | [Công thương](mau/cong-thuong.md) | Khảo sát mạng lưới chợ và phân phối |
| 4 | [Khu công nghiệp](mau/khu-cong-nghiep.md) | Đối chiếu khu kinh tế và cơ sở công nghiệp |
| 5 | [Khoa học](mau/khoa-hoc.md) | Tìm tổ chức nghiên cứu và đổi mới |
| 6 | [Công nghệ](mau/cong-nghe.md) | Tra cứu doanh nghiệp số và hạ tầng 5G |
| 7 | [Nông nghiệp](mau/nong-nghiep.md) | So sánh độ phủ dừa qua từng kỳ |
| 8 | [Môi trường](mau/moi-truong.md) | Khảo sát vị trí sạt lở và tuyến kè |
| 9 | [Tài chính](mau/tai-chinh.md) | Tra cứu tổ chức đấu giá và doanh nghiệp |
| 10 | [Xây dựng](mau/xay-dung.md) | Tìm cơ sở vật liệu và hợp tác xã xây dựng |
| 11 | [Y tế](mau/y-te.md) | Tìm cơ sở khám chữa bệnh và nhà thuốc |
| 12 | [Trồng trọt](mau/trong-trot.md) | So sánh vùng trồng xuất khẩu và nội địa |
| 13 | [Thủy sản](mau/thuy-san.md) | Tra cứu vùng nuôi và cơ sở giống |
| 14 | [Thú y](mau/thu-y.md) | Khảo sát điểm giết mổ và thu gom động vật |
| 15 | [Thủy lợi](mau/thuy-loi.md) | Theo dõi mạng kênh, cống và trạm bơm |
| 16 | [Nước sạch](mau/nuoc-sach.md) | Tra cứu trạm cấp nước và công trình thu |
| 17 | [Giao thông](mau/giao-thong.md) | Tìm bến xe, bến phà và tỉnh lộ |
| 18 | [Cầu đường](mau/cau-duong.md) | Kiểm kê cầu trên đường tỉnh và đường xã |
| 19 | [Hành chính công](mau/hanh-chinh.md) | Tìm trung tâm phục vụ hành chính công |
| 20 | [Tư pháp](mau/tu-phap.md) | Tra cứu mạng lưới công chứng và đấu giá |
| 21 | [Tôn giáo](mau/ton-giao.md) | Khám phá cơ sở tôn giáo theo địa bàn |
| 22 | [Văn hóa](mau/van-hoa.md) | Tìm thiết chế văn hóa và di tích |
| 23 | [Khí tượng thủy văn](mau/khi-tuong.md) | Định vị mạng trạm quan trắc |
| 24 | [Phòng chống thiên tai](mau/phong-chong-thien-tai.md) | Rà soát đê, kè và điểm sạt lở |
| 25 | [Bưu chính](mau/buu-chinh.md) | Khảo sát bưu cục và điểm phục vụ |
| 26 | [An toàn thực phẩm](mau/an-toan-thuc-pham.md) | Tra cứu cơ sở thực phẩm và chợ |
| 27 | [Quy hoạch giáo dục](mau/quy-hoach-giao-duc.md) | Đối chiếu trường quy hoạch và hiện hữu |
| 28 | [Năng lượng](mau/nang-luong.md) | Tìm điểm kinh doanh xăng dầu và khí |
| 29 | [Chăn nuôi](mau/chan-nuoi.md) | Khảo sát cơ sở nuôi bò, gà, vịt và dê |
| 30 | [Vật tư nông nghiệp](mau/vat-tu.md) | Tìm cơ sở phân bón và bảo vệ thực vật |

## Cập nhật thư viện

Sửa mẫu nguồn rồi chạy `node build.cjs` để tạo lại sources.js, các trang mau/ và bảng này. Chạy `node check.cjs` để kiểm tra lõi GIS. Giữ các liên kết index.html#tên-mẫu khi chia sẻ bản đồ.

## Sử dụng

### Địa giới hành chính dùng chung

[Tải bảng đối chiếu 124 đơn vị 2025–2026](data/dvhc-2025-2026.csv). Trong ứng dụng, chọn **ⓘ** cạnh dòng **Long Ngo phát triển** để tải CSV. Cả 30 mẫu sử dụng cùng hình học và mã dự án.

| Phiên bản | Xã | Phường | Tổng |
|---|---:|---:|---:|
| 2025 · Nghị quyết 1687/NQ-UBTVQH15 | 105 | 19 | 124 |
| 2026 · Đề án 16 phường, mặc định trong dự án | 89 | 35 | 124 |

[Đợt sắp xếp 2025](https://portal.vinhlong.gov.vn/portal/wpskhcn/sokhcn/page/xemtin.cpx?item=6860eb841a3f9b12b72eb133) giảm 230 đơn vị, gồm 195 xã, 26 thị trấn và 9 phường. Bảng người dùng cung cấp lưu các đơn vị sau sắp xếp. Dân số và diện tích dùng chung cho hai mốc, không phải số đo dân số mới năm 2026. Đã giữ độ chính xác diện tích đến ba chữ số thập phân.

[Đề án 2026](https://suckhoedoisong.vn/chinh-phu-thong-qua-de-an-thanh-lap-16-phuong-thuoc-tinh-vinh-long-169261201171929742.htm) giữ nguyên địa giới và dân số của 16 xã. Trà Ôn, Long Hồ, Tân Quới, Tam Bình, Mỏ Cày, Bình Đại, Phú Túc, Tiên Thủy, Tân Thủy, Càng Long, Ba Tri, Tiểu Cần, Hùng Hòa, Tân Hòa và Tập Ngãi giữ tên. Xã Trung Thành thành phường Vũng Liêm, mã dự án 29659. Chưa xác minh ngày hiệu lực tại thời điểm đối chiếu 25/12/2026, nên trường effectiveDate để trống.

Trong data/admin.js, administrativeHistory lưu thông tin phiên bản. Mỗi đơn vị có id, name (mặc định 2026), name2025, sourceOrder, merger2025, change2026, area (km²) và pop (người). Dùng id để nối lớp, giữ nguyên tên theo từng mốc. Lục Sỹ Thành và Lục Sĩ Thành là biến thể chính tả cùng đơn vị. Khi cập nhật, giữ lịch sử và đối chiếu CSV trước khi chạy node check.cjs.

### Tra cứu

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
