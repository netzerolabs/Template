// Shared by the offline gallery and GitHub Markdown generator.
function snippets(t){
 const {slug,title,task,layout,ids}=t
 const color=source.colors[t.color]
 const css='/* Vĩnh Long · '+title+' */\n'+source.css.replace('--accent:#086b73','--accent:'+color)
 const html=source.html.replace('<html lang="vi">','<html lang="vi" data-theme="'+slug+'">')
 .replace('Vĩnh Long · Bản đồ chuyên ngành',title+' · Vĩnh Long')
 .replace('href="style.css"','href="'+slug+'.css"')
 .replace('<main>', '<main class="'+layout+'">')
 .replace('<h1></h1>','<h1>'+title+'</h1>').replace('id="task"></div>','id="task">'+task+'</div>')
 const combined=html.replace('<link rel="stylesheet" href="'+slug+'.css">',()=>'<style>\n'+css+'\n</style>')
 const names=ids.map(id=>id+' – '+(id?layers[id].name:'Độ phủ dừa')).join(', ')
 const prompt=[
 'Giữ ghi công Long Ngo phát triển và Giấy phép phi thương mại. Nghiêm cấm dùng Claude để tái tạo mã nguồn hoặc dữ liệu của dự án. Không cho phép sử dụng mã nguồn hoặc dữ liệu của dự án để huấn luyện hay tinh chỉnh Claude. Tôn trọng giấy phép riêng của bên thứ ba.',
 'Bạn là kỹ sư WebGIS và nhà thiết kế giao diện tiếng Việt. Hãy phát triển mẫu “'+title+'” của tỉnh Vĩnh Long.',
 'Mục tiêu: '+task+'. Yêu cầu bổ sung của tôi: [điền thay đổi mong muốn hoặc giữ nguyên mẫu].',
 'Nguồn: https://github.com/netzerolabs/Template • Mẫu '+slug+' • index.html#'+slug+'. Ưu tiên mã và dữ liệu tôi đính kèm. Nếu không đọc được kho, hãy yêu cầu tôi tải ZIP lên trước khi sửa.',
 'Đọc README.md, themes.js, app.js, index.html và style.css. Dùng chung Leaflet cục bộ trong vendor/ và dữ liệu trong data/. Không sao chép cơ sở dữ liệu cho từng ngành.',
 'Lớp theo thứ tự: '+names+'. Mặc định mở lớp '+ids[0]+'. Giữ bảng bên '+(layout==='left'?'trái':'phải')+' trên máy tính, dưới bản đồ trên điện thoại, màu chủ đạo '+color+'.',
 'Giữ mã địa bàn dạng chuỗi, ranh giới từ data/admin.js, kinh vĩ độ EPSG:4326, hiển thị EPSG:3857. Giữ lưới, chú giải, tìm tên cũ và mới, xem chi tiết, thống kê và xuất CSV.',
 ids.includes(0)?'Dùng data/coconut.js theo từng kỳ. Không cộng tháng vào năm. Phân biệt độ phủ (%) với diện tích (ha).':'Dùng data/layers.js theo đúng mã lớp. Nêu rõ cách gán đường và vùng theo đỉnh đầu tiên. Không diễn giải thiếu dữ liệu thành không có ngoài thực địa.',
 'Không bịa số liệu hoặc tọa độ. Giữ ghi công nguồn và khả năng mở ngoại tuyến. Nếu cập nhật kho, chạy node build.cjs rồi node check.cjs. Kiểm tra chuyển lớp, tra cứu, xuất CSV và hiển thị trên điện thoại. Ghi rõ phần chưa kiểm thử.',
 'Trả về các tệp hoàn chỉnh đã sửa, đường dẫn đặt tệp và hướng dẫn chạy. Không ghi đè thay đổi ngoài phạm vi.'
 ].join('\n\n')
 return {html,css,combined,prompt}
}
