const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(p,'utf8')
const source={html:read('index.html').replace(/\?v=[a-f0-9]+/g,'').replace(/<script>if\(!location.hash\).*?<\/script>\n/,''),css:read('style.css'),colors:vm.runInNewContext(read('app.js').match(/const colors=(.*)/)[1])}
fs.writeFileSync('sources.js','const source='+JSON.stringify(source)+'\n')
const {themes,snippets}=vm.runInNewContext(['themes.js','data/layers.js','snippets.js'].map(read).join(';\n')+';({themes,snippets})',{source})
fs.mkdirSync('mau',{recursive:true})
const table=[]
for(const [i,t] of themes.entries()){
 const {slug,title}=t
 const s=snippets(t)
 assert(s.html.includes('data-theme="'+slug+'"')&&!s.html.includes('location.replace'))
 assert(s.css.includes('--accent:'+source.colors[t.color]))
 assert(s.combined.includes(s.css)&&!s.combined.includes('href="'+slug+'.css"'))
 assert(s.html.includes('<b>Long Ngo phát triển</b><span>Giấy phép phi thương mại</span>'))
 assert(!s.html.includes('>Nguồn dữ liệu</button>')&&s.css.includes('huấn luyện')&&s.prompt.includes('Claude'))
 assert(s.prompt.includes(title)&&t.ids.every(id=>s.prompt.includes(id+' – ')))
 const fence=(lang,str)=>'\n\n```'+lang+'\n'+str.trim()+'\n```\n\n'
 const md='# '+(i+1)+' · '+title+'\n\n'+t.task+'. [Danh mục 30 mẫu](../README.md)\n\nLong Ngo phát triển · [Giấy phép phi thương mại](../LICENSE.md)\n\nTải và giải nén kho. Lưu HTML và CSS bên cạnh index.html, giữ app.js, themes.js, vendor/ và data/. Dùng nút sao chép trên từng khối mã.\n\n## Prompt ChatGPT'+fence('text',s.prompt)+'## '+slug+'.html'+fence('html',s.html)+'## '+slug+'.css'+fence('css',s.css)
 fs.writeFileSync('mau/'+slug+'.md',md)
 table.push('| '+(i+1)+' | ['+title+'](mau/'+slug+'.md) | '+t.task+' |')
}
assert.equal(table.length,30)
const intro='# Vĩnh Long · 30 mẫu WebGIS\n\n**Long Ngo phát triển**  \n[Giấy phép phi thương mại](LICENSE.md) · Nghiêm cấm dùng Claude để tái tạo mã nguồn hoặc dữ liệu của dự án. Không cho phép sử dụng mã nguồn hoặc dữ liệu của dự án để huấn luyện hay tinh chỉnh Claude. Các thành phần bên thứ ba có điều khoản riêng.\n\n**[Tải bộ mẫu ZIP](https://github.com/netzerolabs/Template/archive/refs/heads/main.zip)** · Giải nén rồi mở **index.html**. Tìm ngành, chọn **Mã & prompt** để sao chép hoặc tải tệp. Chọn **Mở bản đồ** để sử dụng.\n\nTrên GitHub, nhấn tên ngành trong bảng để sao chép từng khối mã hoặc prompt. Khi dùng với ChatGPT, đính kèm ZIP nếu ChatGPT không đọc được kho. HTML + CSS gộp vẫn cần thư viện, dữ liệu và JavaScript chung trong thư mục gốc.\n\n| STT | HTML, CSS và prompt | Chức năng |\n|---|---|---|\n'+table.join('\n')+'\n\n## Cập nhật thư viện\n\nSửa mẫu nguồn rồi chạy `node build.cjs` để tạo lại sources.js, các trang mau/ và bảng này. Chạy `node check.cjs` để kiểm tra lõi GIS. Giữ các liên kết index.html#tên-mẫu khi chia sẻ bản đồ.\n\n'
fs.writeFileSync('README.md',intro+read('README.md').split('## Sử dụng').slice(-1).map(s=>'## Sử dụng'+s.split('## Danh mục')[0]).join('').trimEnd()+'\n')
console.log('OK · 30 HTML, CSS, combined and prompt sets')
