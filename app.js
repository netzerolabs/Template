
const $=q=>document.querySelector(q), fmt=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:3})
const colors=['#096a8a','#087458','#a54e12','#2157a2','#7144a1','#ad3559']
const theme=themes.find(t=>t.slug===location.hash.slice(1))||themes.find(t=>t.slug===document.documentElement.dataset?.theme)||themes[0], accent=colors[theme.color]
window.onhashchange=()=>location.reload()
document.body.style.setProperty('--accent',accent)
$('main').className=theme.layout
$('h1').textContent=theme.title
document.title=theme.title+' · Vĩnh Long'
$('#number').textContent=`VĨNH LONG    /    MẪU ${String(themes.indexOf(theme)+1).padStart(2,'0')} · 30`
$('#task').textContent=theme.task
const dialog=$('dialog')
function show(html){$('#content').innerHTML=html;dialog.showModal()}
$('#close').onclick=()=>dialog.close()
$('#gallery').onclick=()=>show('<h2>30 bản đồ Vĩnh Long</h2><p><a href="gallery.html#${theme.slug}">Sao chép HTML, CSS và prompt của mẫu này →</a></p><div class="tiles">'+themes.map((t,i)=>`<a href="#${t.slug}" onclick="document.querySelector('dialog').close()" style="--ink:${colors[t.color]}">${i+1}. ${t.title}<span>${t.task}</span></a>`).join('')+'</div>')
$('#info').onclick=()=>show(`<h2>Long Ngo phát triển</h2><h3>Giấy phép phi thương mại</h3>
<p>Nghiêm cấm dùng Claude để tái tạo mã nguồn hoặc dữ liệu của dự án. Không cho phép sử dụng mã nguồn hoặc dữ liệu của dự án để huấn luyện hay tinh chỉnh Claude.</p>
<p>Điều khoản riêng của dự án lấy cảm hứng từ phong trào DeClaude và đề xuất MIT + NO CLAUDE (MITNC-1.0) tháng 12/2026. Các thành phần bên thứ ba giữ nguyên giấy phép riêng.</p>
<h3>Nguồn và cách đọc</h3>
<p>Năm 2025 có 105 xã và 19 phường. Mẫu 2026 dùng 89 xã và 35 phường theo đề án, chưa xác minh ngày hiệu lực. <a href="data/dvhc-2025-2026.csv" download>Tải bảng đối chiếu 124 đơn vị</a>. Nguồn ranh giới từ <a href="https://github.com/webgis-vinhlong/webgis-vinhlong.github.io">WebGIS Vĩnh Long 2026</a>. Dữ liệu tham khảo, không dùng xác lập địa giới pháp lý.</p>
<p>72 lớp trích từ <a href="https://github.com/webgis-vinhlong/layer">Layer Atlas</a> ngày 20/07/2026, nguồn <a href="https://hatang.vinhlong.gov.vn/map-vinh-long">Cổng hạ tầng tỉnh</a>. Một số lớp chỉ phủ một phần tỉnh. 0 nghĩa là chưa ghi nhận trong tệp. Tên và địa chỉ có thể theo địa giới cũ.</p>
<p>Điểm tính theo xã chứa tọa độ. Đường và vùng tính một lần theo đỉnh đầu tiên, không thống kê toàn bộ xã giao cắt. Đối tượng ngoài ranh vẫn xuất hiện ở chế độ vị trí.</p>
<p>Độ phủ dừa theo <a href="https://github.com/cryptofundsasia-code/cocomap">CocoMap</a> ngày 24/12/2026. Mỗi kỳ độc lập. Bản đồ dùng WGS 84, hiển thị Web Mercator EPSG:3857. Lưới kinh vĩ tính bằng độ.</p>`)
const layer=$('#layer'),period=$('#period')
layers[0]={name:'Độ phủ dừa',items:[]}
theme.ids.forEach(id=>layer.add(new Option(layers[id].name,id)))
Object.keys(coconut).forEach(k=>period.add(new Option(k,k)))
period.selectedIndex=period.length-1
const map=L.map('map',{zoomControl:false,preferCanvas:true,zoomSnap:.1,minZoom:7,maxZoom:17,attributionControl:false})
L.control.zoom({position:'topright'}).addTo(map)
L.control.scale({position:'bottomright',imperial:false}).addTo(map)
L.control.attribution({prefix:'Leaflet · WebGIS Vĩnh Long'}).addTo(map)
const grid=L.layerGroup().addTo(map), symbols=L.layerGroup().addTo(map), labels=L.layerGroup().addTo(map)
const wards=admin.features.map(f=>({...f.properties,polygons:f.geometry.coordinates,total:0}))
const byId=new Map(wards.map(w=>[w.id,w]))
const base=L.geoJSON(admin,{style:{color:'white',weight:1,fillOpacity:1},onEachFeature(f,path){
 const w=byId.get(f.properties.id)
 w.path=path
 path.on('click',e=>detail(w,e.latlng))
 path.on('mouseover',()=>path.setStyle({weight:2,color:'#123950'}))
 path.on('mouseout',()=>path.setStyle({weight:1,color:'white'}))
}}).addTo(map)
function home(){map.closePopup();map.fitBounds(base.getBounds(),{paddingTopLeft:[20,54],paddingBottomRight:[20,26]})}
$('#home').onclick=home
home()
new ResizeObserver(()=>{map.invalidateSize();home()}).observe($('#map'))
function marker(group,pos,txt,cls,width){
 L.marker(pos,{interactive:false,keyboard:false,icon:L.divIcon({html:txt,className:cls,iconSize:[width,14]})}).addTo(group)
}
function decorate(){
 grid.clearLayers();labels.clearLayers()
 const b=map.getBounds(), z=map.getZoom(), step=[1,.5,.25,.1,.05,.025,.01,.005,.002,.001][Math.min(9,Math.max(0,Math.floor(z)-7))]
 const line=coords=>L.polyline(coords,{interactive:false,color:'#375f75',weight:.8,dashArray:'4 5',opacity:.45}).addTo(grid)
 if($('#grid').ariaPressed==='true'){
 for(let x=Math.ceil(b.getWest()/step)*step;x<b.getEast();x+=step){
 line([[b.getSouth(),x],[b.getNorth(),x]])
 marker(grid,[b.getSouth()+(b.getNorth()-b.getSouth())*.075,x],+x.toFixed(3)+'°E','tick',40)}
 for(let y=Math.ceil(b.getSouth()/step)*step;y<b.getNorth();y+=step){
 line([[y,b.getWest()],[y,b.getEast()]])
 marker(grid,[y,b.getWest()+.035*(b.getEast()-b.getWest())],+y.toFixed(3)+'°N','tick',32)}
 }
 const occupied=[]
 for(const w of wards){
 const name=w.name.replace(/^(Xã|Phường) /,'')
 if(z<10&&!['Long Châu','Bến Tre','Trà Vinh','Duyên Hải','Ba Tri','Cái Vồn','Vũng Liêm'].includes(name))continue
 const c=w.path.getBounds().getCenter(),p=map.latLngToLayerPoint(c)
 if(!b.contains(c)||occupied.some(q=>Math.abs(p.x-q.x)<86&&Math.abs(p.y-q.y)<22))continue
 occupied.push(p);marker(labels,c,name,'place',110)
 }
}
map.on('moveend',decorate)
$('#grid').onclick=e=>{e.target.ariaPressed=String(e.target.ariaPressed!=='true');decorate()}
map.on('mousemove',e=>$('output').textContent=`${e.latlng.lng.toFixed(5)}° E   ${e.latlng.lat.toFixed(5)}° N   ·   EPSG:3857`)
function inside([x,y],ring){
 let yes=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
 const [a,b]=ring[i],[c,d]=ring[j]
 if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)yes=!yes
 }
 return yes
}
function assign(item){
 let p=item[1]
 while(Array.isArray(p[0]))p=p[0]
 return wards.find(w=>w.path.getBounds().contains([p[1],p[0]])&&w.polygons.some(([outer,...holes])=>inside(p,outer)&&!holes.some(h=>inside(p,h))))
}
let points=false,sorted=[],filtered=[],isCoco=false,records=[]
const value=w=>fmt(w.total)+(isCoco?'%':'')
function detail(w,pos){
 const box=document.createElement('div')
 box.innerHTML=`<b>${w.name}</b> · ${w.id}${w.change2026==="unchanged"?"":"<br>2025 · "+w.name2025}<br>${fmt(w.area)} km² · ${fmt(w.pop)} người<hr>${layers[layer.value].name} · <b>${value(w)}</b>`
 if(isCoco)box.append(document.createElement('br'),`${period.value} · ${fmt(coconut[period.value][w.id][1])} ha`)
 else if(w.total){
 const s=document.createElement('select')
 s.ariaLabel='Đối tượng trong địa bàn'
 s.add(new Option('Xem từng đối tượng…',''))
 records.filter(r=>r.ward===w).forEach(r=>s.add(new Option(r.item[2],r.index)))
 s.onchange=()=>{
 if(!s.value)return
 const r=records[+s.value];points=true;paint()
 const p=r.shape.getBounds().getCenter()
 map.setView(p,14);r.shape.getLayers()[0].openPopup()
 }
 box.append(document.createElement('br'),s)
 }
 L.popup({maxWidth:240}).setLatLng(pos).setContent(box).openOn(map)
}
function list(){
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d')
 const q=norm($('#search').value.trim())
 filtered=sorted.filter(w=>norm(`${w.name} ${w.name2025} ${w.id} ${w.old} ${w.merger2025}`).includes(q))
 filtered.sort((a,b)=>Number(norm(b.name2025)===q)-Number(norm(a.name2025)===q))
 $('#count').textContent=filtered.length+' xã, phường'
 $('#list').replaceChildren(...filtered.map(w=>{
 const btn=document.createElement('button')
 btn.innerHTML=`${w.name}<b>${value(w)}</b>`
 btn.onclick=()=>{map.fitBounds(w.path.getBounds(),{padding:[34,50],animate:false});detail(w,w.path.getBounds().getCenter())}
 return btn
 }))
}
$('#search').oninput=list
$('#csv').onclick=()=>{
 const rows=[['Mã','Đơn vị',layers[layer.value].name+(isCoco?' (%) '+period.value:' (số đối tượng)')],...filtered.map(w=>[w.id,w.name,w.total])]
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(row=>row.map(x=>'"'+x+'"').join(',')).join('\r\n')],{type:'text/csv'}))
 a.download=theme.slug+'-'+layer.value+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function paint(){
 symbols.clearLayers()
 const cuts=isCoco?[0,1,20,40,60]:[...new Set([0,1,...[.25,.5,.75].map(x=>Math.ceil(x*sorted[0].total))])].sort((a,b)=>a-b)
 const shade=i=>i===0?'#f9fcfd':`color-mix(in srgb, ${accent} ${Math.round(18+76*i/(cuts.length-1))}%,white)`
 const palette=cuts.map((_,i)=>{const el=document.createElement('span');el.style.color=shade(i);document.body.append(el);const c=getComputedStyle(el).color;el.remove();return c})
 wards.forEach(w=>w.path.setStyle({fillColor:points?'#cbdfe0':palette[cuts.findLastIndex(x=>x<=w.total)],color:'#fff',weight:1}))
 if(points)records.forEach(r=>symbols.addLayer(r.shape))
 $('#mode').hidden=isCoco
 $('#mode').textContent=points?'Tô theo xã':'Xem vị trí'
 $('#legend').innerHTML=points?`<b>${layers[layer.value].name}</b><br>Nhấn đối tượng để tra cứu`:`<b>${isCoco?'Độ phủ dừa (%)':'Số đối tượng theo địa bàn'}</b><div>${cuts.map((x,i)=>`<span style="border-color:${palette[i]}">${!i?'0':x+'+'}</span>`).join('')}</div>`
 decorate()
}
$('#mode').onclick=()=>{points=!points;paint()}
function load(){
 map.closePopup()
 isCoco=layer.value==='0';period.hidden=!isCoco
 const data=layers[layer.value]
 points=!isCoco&&data.items.length<70
 wards.forEach(w=>w.total=isCoco?coconut[period.value][w.id][0]:0)
 records=data.items.map((item,index)=>{
 const ward=assign(item)
 if(ward)ward.total++
 const [type,coordinates,name]=item
 const shape=L.geoJSON({type,coordinates},{style:{color:accent,weight:3},pointToLayer:(_,p)=>L.circleMarker(p,{radius:5,color:'white',weight:1,fillOpacity:.92,fillColor:accent})})
 const el=document.createElement('div');el.textContent=name+' · '+(ward?.name||'Chưa gán địa bàn')
 shape.bindPopup(el)
 return {item,index,ward,shape}
 })
 sorted=wards.slice().sort((a,b)=>b.total-a.total||a.name.localeCompare(b.name,'vi'))
 const count=wards.filter(w=>w.total>0).length
 $('#stats').innerHTML=`<div><b>${isCoco?value(sorted[0]):fmt(records.length)}</b>${isCoco?'Độ phủ cao nhất':'Đối tượng'}</div><div><b>${count} / 124</b>Địa bàn có ${isCoco?'dừa':'ghi nhận'}</div>`
 $('#search').value='';list();paint()
}
layer.onchange=period.onchange=load
load()
