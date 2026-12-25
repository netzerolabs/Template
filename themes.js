// slug | title | task | layer IDs | palette | layout
const themes = `giao-duc|Giáo dục|Tra cứu trường học theo cấp học|312 311 313 316 315|0|left
du-lich|Du lịch|Khám phá di tích, chùa và điểm văn hóa|344 337 341 350|1|right
cong-thuong|Công thương|Khảo sát mạng lưới chợ và phân phối|355 349 347 348|2|left
khu-cong-nghiep|Khu công nghiệp|Đối chiếu khu kinh tế và cơ sở công nghiệp|307 286 288|3|right
khoa-hoc|Khoa học|Tìm tổ chức nghiên cứu và đổi mới|308 369 315|4|left
cong-nghe|Công nghệ|Tra cứu doanh nghiệp số và hạ tầng 5G|369 179 308|0|right
nong-nghiep|Nông nghiệp|So sánh độ phủ dừa qua từng kỳ|0 267 268 303|1|left
moi-truong|Môi trường|Khảo sát vị trí sạt lở và tuyến kè|247 250 260|2|right
tai-chinh|Tài chính|Tra cứu tổ chức đấu giá và doanh nghiệp|335 288 336|3|left
xay-dung|Xây dựng|Tìm cơ sở vật liệu và hợp tác xã xây dựng|352 287 154|2|left
y-te|Y tế|Tìm cơ sở khám chữa bệnh và nhà thuốc|340 327|5|right
trong-trot|Trồng trọt|So sánh vùng trồng xuất khẩu và nội địa|268 267 303 290 291 289|1|left
thuy-san|Thủy sản|Tra cứu vùng nuôi và cơ sở giống|274 277 276 278 273 285|0|right
thu-y|Thú y|Khảo sát điểm giết mổ và thu gom động vật|31 298 219 86|5|left
thuy-loi|Thủy lợi|Theo dõi mạng kênh, cống và trạm bơm|249 261 248 253 252|0|right
nuoc-sach|Nước sạch|Tra cứu trạm cấp nước và công trình thu|243 245 254 257|3|left
giao-thong|Giao thông|Tìm bến xe, bến phà và tỉnh lộ|356 350 156|2|right
cau-duong|Cầu đường|Kiểm kê cầu trên đường tỉnh và đường xã|154 158 156|3|left
hanh-chinh|Hành chính công|Tìm trung tâm phục vụ hành chính công|342|0|right
tu-phap|Tư pháp|Tra cứu mạng lưới công chứng và đấu giá|336 335|4|left
ton-giao|Tôn giáo|Khám phá cơ sở tôn giáo theo địa bàn|358 360 337|2|right
van-hoa|Văn hóa|Tìm thiết chế văn hóa và di tích|341 344|5|left
khi-tuong|Khí tượng thủy văn|Định vị mạng trạm quan trắc|260 248|0|right
phong-chong-thien-tai|Phòng chống thiên tai|Rà soát đê, kè và điểm sạt lở|251 250 247|5|left
buu-chinh|Bưu chính|Khảo sát bưu cục và điểm phục vụ|368 167 371 7|2|right
an-toan-thuc-pham|An toàn thực phẩm|Tra cứu cơ sở thực phẩm và chợ|353 355 31|1|left
quy-hoach-giao-duc|Quy hoạch giáo dục|Đối chiếu trường quy hoạch và hiện hữu|318 321 312 316|4|right
nang-luong|Năng lượng|Tìm điểm kinh doanh xăng dầu và khí|347 348|2|left
chan-nuoi|Chăn nuôi|Khảo sát cơ sở nuôi bò, gà, vịt và dê|219 86 305 304|1|right
vat-tu|Vật tư nông nghiệp|Tìm cơ sở phân bón và bảo vệ thực vật|262 263 289 291|1|left`.split('\n').map(row=>{
 const [slug,title,task,ids,color,layout]=row.split('|')
 return {slug,title,task,ids:ids.split(' ').map(Number),color,layout}
})
