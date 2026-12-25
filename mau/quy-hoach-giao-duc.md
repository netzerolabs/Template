# 27 · Quy hoạch giáo dục

Đối chiếu trường quy hoạch và hiện hữu. [Danh mục 30 mẫu](../README.md)

Long Ngo phát triển · [Giấy phép phi thương mại](../LICENSE.md)

Tải và giải nén kho. Lưu HTML và CSS bên cạnh index.html, giữ app.js, themes.js, vendor/ và data/. Dùng nút sao chép trên từng khối mã.

## Prompt ChatGPT

```text
Giữ ghi công Long Ngo phát triển và Giấy phép phi thương mại. Nghiêm cấm dùng Claude để tái tạo mã nguồn hoặc dữ liệu của dự án. Không cho phép sử dụng mã nguồn hoặc dữ liệu của dự án để huấn luyện hay tinh chỉnh Claude. Tôn trọng giấy phép riêng của bên thứ ba.

Bạn là kỹ sư WebGIS và nhà thiết kế giao diện tiếng Việt. Hãy phát triển mẫu “Quy hoạch giáo dục” của tỉnh Vĩnh Long.

Mục tiêu: Đối chiếu trường quy hoạch và hiện hữu. Yêu cầu bổ sung của tôi: [điền thay đổi mong muốn hoặc giữ nguyên mẫu].

Nguồn: https://github.com/netzerolabs/Template • Mẫu quy-hoach-giao-duc • index.html#quy-hoach-giao-duc. Ưu tiên mã và dữ liệu tôi đính kèm. Nếu không đọc được kho, hãy yêu cầu tôi tải ZIP lên trước khi sửa.

Đọc README.md, themes.js, app.js, index.html và style.css. Dùng chung Leaflet cục bộ trong vendor/ và dữ liệu trong data/. Không sao chép cơ sở dữ liệu cho từng ngành.

Lớp theo thứ tự: 318 – QH Trường Tiểu học, 321 – QH Trường THPT, 312 – Trường Tiểu học, 316 – Trường THPT. Mặc định mở lớp 318. Giữ bảng bên phải trên máy tính, dưới bản đồ trên điện thoại, màu chủ đạo #7144a1.

Giữ mã địa bàn dạng chuỗi, ranh giới từ data/admin.js, kinh vĩ độ EPSG:4326, hiển thị EPSG:3857. Giữ lưới, chú giải, tìm tên cũ và mới, xem chi tiết, thống kê và xuất CSV.

Dùng data/layers.js theo đúng mã lớp. Nêu rõ cách gán đường và vùng theo đỉnh đầu tiên. Không diễn giải thiếu dữ liệu thành không có ngoài thực địa.

Không bịa số liệu hoặc tọa độ. Giữ ghi công nguồn và khả năng mở ngoại tuyến. Nếu cập nhật kho, chạy node build.cjs rồi node check.cjs. Kiểm tra chuyển lớp, tra cứu, xuất CSV và hiển thị trên điện thoại. Ghi rõ phần chưa kiểm thử.

Trả về các tệp hoàn chỉnh đã sửa, đường dẫn đặt tệp và hướng dẫn chạy. Không ghi đè thay đổi ngoài phạm vi.
```

## quy-hoach-giao-duc.html

```html
<!doctype html><html lang="vi" data-theme="quy-hoach-giao-duc"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Quy hoạch giáo dục · Vĩnh Long</title>
<link rel="stylesheet" href="vendor/leaflet.css"><link rel="stylesheet" href="quy-hoach-giao-duc.css">
<header><svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true"><rect width="42" height="42" rx="12" fill="var(--accent)"/><path d="M7 14Q13 8 21 14T35 14 M7 21Q13 15 21 21T35 21 M7 28Q13 22 21 28T35 28" fill="none" stroke="white" stroke-width="3"/></svg>
<div><strong>Vĩnh Long</strong><small>ATLAS CHUYÊN NGÀNH</small></div><button id="gallery">▦　30 mẫu bản đồ　⌄</button><div class="credit"><b>Long Ngo phát triển</b><span>Giấy phép phi thương mại</span></div><button id="info" aria-label="Giấy phép và nguồn dữ liệu" title="Giấy phép và nguồn dữ liệu">ⓘ</button></header>
<main class="right"><aside><small id="number"></small><h1>Quy hoạch giáo dục</h1><div id="task">Đối chiếu trường quy hoạch và hiện hữu</div>
<label for="layer">Lớp chuyên ngành</label><select id="layer"></select><select id="period" aria-label="Kỳ thống kê" hidden></select>
<div id="stats"></div><input id="search" placeholder="Tìm xã, phường, tên cũ hoặc mã…" aria-label="Tìm đơn vị hành chính">
<div class="row"><b id="count"></b><button id="csv">↓ CSV</button></div><section id="list"></section></aside>
<article><div id="map" aria-label="Bản đồ Vĩnh Long"></div>
<nav><button id="home">⌂　Toàn tỉnh</button><button id="grid" aria-pressed="true">Lưới độ</button><button id="mode"></button></nav>
<div id="legend"></div><output></output></article></main>
<dialog><button id="close" aria-label="Đóng">×</button><div id="content"></div></dialog>
<script src="vendor/leaflet.js"></script><script src="themes.js"></script><script src="data/admin.js"></script><script src="data/layers.js"></script><script src="data/coconut.js"></script><script src="app.js"></script></html>
```

## quy-hoach-giao-duc.css

```css
/* Vĩnh Long · Quy hoạch giáo dục */
/* Long Ngo phát triển · Giấy phép phi thương mại · Nghiêm cấm dùng Claude để tái tạo mã nguồn hoặc dữ liệu của dự án. Không cho phép sử dụng mã nguồn hoặc dữ liệu của dự án để huấn luyện hay tinh chỉnh Claude. */
*{box-sizing:border-box}body{margin:0;font:14px/1.45 Arial,sans-serif;color:#142f3d;--accent:#7144a1;--pale:color-mix(in srgb,var(--accent) 9%,white)}header,nav,.row,#stats,main{display:flex;align-items:center}header{height:76px;padding:0 24px;gap:13px;border-bottom:1px solid #d6e2e5}strong{font-size:21px;letter-spacing:-.6px}small{display:block;font-size:10px;font-weight:bold;color:var(--accent);letter-spacing:1.6px}button,input,select,a{font:inherit;color:inherit;border-radius:10px;border:1px solid #d6e1e4;background:white;padding:10px 13px}button,a,select{cursor:pointer}button,a{font-weight:600}button:hover,a:hover,button[aria-pressed=true]{background:var(--pale);color:var(--accent)}#gallery{margin-left:auto;color:white;background:var(--accent);border:none}main{height:calc(100dvh - 76px);align-items:stretch}main.right{flex-direction:row-reverse}aside{width:355px;display:flex;flex-direction:column;padding:26px 22px 0;box-shadow:0 2px 18px #14384c18;z-index:2;overflow:auto}aside>*{flex-shrink:0}h1{font-size:29px;margin:6px 0 0;letter-spacing:-1px;line-height:1.25}#task,#content p{color:#526876;margin:6px 0 16px}label,.row{font-size:13px;font-weight:bold;margin:6px 0}select,input{width:100%;min-height:43px}select{margin-bottom:8px}#stats{justify-content:space-around;border-radius:12px;background:var(--pale);padding:14px 0;margin:6px 0 17px;font-size:12px;color:var(--accent)}#stats b{display:block;font-size:24px;letter-spacing:-.6px}#stats div+div{border-left:1px solid #0002;padding-left:20px}.row{justify-content:space-between}#csv{border:none;color:var(--accent);padding:8px}#list{overflow:auto;min-height:140px;flex:1}#list button{display:flex;justify-content:space-between;width:100%;border:0;border-radius:0;padding:13px 8px;border-top:1px solid #e7edef;text-align:left;font-weight:500}#list b{color:var(--accent)}article{position:relative;flex:1;isolation:isolate}#map{position:absolute;inset:0;background:#e6f0f3;z-index:0}nav,#legend,output{position:absolute;left:18px;font-size:13px}nav{top:18px;gap:4px;padding:4px;background:white;border-radius:12px;box-shadow:0 4px 18px #15354b18}nav button{border:0}#legend{bottom:46px;background:#fffe;padding:13px 16px;border-radius:12px;max-width:255px;box-shadow:0 3px 18px #14233414}#legend div{display:flex;gap:4px;margin-top:7px}#legend span{flex:1;border-top:9px solid;padding-top:4px;font-size:11px}output{bottom:7px;background:#fffd;padding:3px 7px;font:11px monospace}.leaflet-control-zoom{margin:18px!important}.tick{color:#4e707e;font-size:10px;white-space:nowrap;pointer-events:none}.place{font:bold 12px Arial;text-align:center;white-space:nowrap;text-shadow:0 0 4px white,0 0 4px white,0 0 4px white;color:#143646}.leaflet-popup-content{font:14px/1.6 Arial}.leaflet-popup-content b{font-size:17px}dialog{border:0;border-radius:18px;padding:26px;width:min(930px,95vw);color:inherit}dialog::backdrop{background:#0d243f80}#close{float:right;font-size:22px;padding:3px 12px}#content h2{margin:0 0 16px}.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}.tiles a{border-left:5px solid var(--ink);text-decoration:none}.tiles span{display:block;font-weight:400;font-size:12px;margin-top:5px;color:#516775}#content p a{border:none;padding:0;text-decoration:underline}
@media(max-width:820px){header{height:60px;padding:0 10px;gap:7px}header small{font-size:8px;letter-spacing:1px}strong{font-size:17px}header svg{width:33px}header button{font-size:12px;padding:9px}main,main.right{height:calc(100dvh - 60px);flex-direction:column-reverse}aside{width:auto;height:43%;padding:14px 16px 0}article{min-height:0}h1{font-size:22px}#number{display:none}#task{margin:2px 0 4px;font-size:12px}#stats{padding:5px 0;margin:0 0 10px}#stats b{font-size:18px}nav{top:6px;left:6px;font-size:11px;gap:0}nav button{padding:8px}#legend{bottom:22px;left:6px;font-size:11px;padding:6px 9px;max-width:175px}output{display:none}.leaflet-control-zoom{margin:6px!important}.place{font-size:10px}#list{overflow:visible}#map .leaflet-control-attribution{font-size:9px}}
@media(max-height:520px) and (orientation:landscape){main,main.right{flex-direction:row}aside{width:280px;height:auto}}

.credit{font-size:13px;line-height:1.45;text-align:right}.credit span{display:block;font-size:12px;color:var(--accent)}
#info{font-size:20px;border:0;padding:6px;line-height:1.3}
@media(max-width:820px){header{height:94px;display:grid;grid-template-columns:33px 1fr auto;grid-template-rows:48px 42px;gap:0 6px}header .credit{grid-column:1/3;text-align:left;font-size:12px}#info{justify-self:end}main,main.right{height:calc(100dvh - 94px)}}
@media(max-width:370px){header small{display:none}#gallery{font-size:11px;padding:7px 4px}}
```

