const get=q=>document.querySelector(q)
const dialog=get('dialog'),area=get('textarea'),statusBox=get('#status')
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d')
const formats={
 html:['HTML','.html','Lưu cạnh index.html cùng với tệp CSS của mẫu. Giữ app.js, themes.js, vendor/ và data/.'],
 css:['CSS','.css','Lưu đúng tên tệp bên cạnh HTML của mẫu. Leaflet dùng thêm vendor/leaflet.css.'],
 combined:['HTML + CSS','.html','CSS đã gộp vào HTML. Lưu cạnh index.html và giữ app.js, themes.js, vendor/ cùng data/.'],
 prompt:['Prompt ChatGPT','-prompt.txt','Dán vào ChatGPT và điền yêu cầu bổ sung. Đính kèm ZIP của kho nếu ChatGPT không truy cập được mã nguồn.']
}
let selected,parts,kind
function choose(key){
 kind=key
 area.value=parts[key];area.scrollTop=0
 const [label,suffix,hint]=formats[key]
 get('#hint').textContent=selected.slug+suffix+' · '+hint
 get('#copy').textContent='Sao chép '+label
 statusBox.textContent=''
 for(const b of get('#formats').children)b.setAttribute('aria-pressed',String(b.dataset.key===key))
}
for(const [key,[label]] of Object.entries(formats)){
 const b=document.createElement('button')
 b.dataset.key=key;b.textContent=label;b.onclick=()=>choose(key)
 get('#formats').append(b)
}
function route(){
 const i=themes.findIndex(t=>t.slug===location.hash.slice(1))
 if(i<0){if(dialog.open)dialog.close();return}
 selected=themes[i];parts=snippets(selected)
 dialog.style.setProperty('--ink',source.colors[selected.color])
 get('#code').textContent='MẪU '+String(i+1).padStart(2,'0')+' / 30'
 get('#title').textContent=selected.title
 get('#desc').textContent=selected.task
 get('#open').href='index.html#'+selected.slug
 choose('combined')
 if(!dialog.open)dialog.showModal()
}
get('#close').onclick=()=>dialog.close()
dialog.onclose=()=>{if(location.hash)location.hash=''}
window.onhashchange=route
get('#copy').onclick=async()=>{
 const value=area.value
 let copied=false
 try{await navigator.clipboard.writeText(value);copied=true}
 catch{
  if(value!==area.value)return
  area.focus();area.select()
  try{copied=document.execCommand('copy')}catch{}
 }
 if(value===area.value)statusBox.textContent=copied?'Đã sao chép '+formats[kind][0]+'.':'Đã chọn nội dung. Nhấn Ctrl+C, ⌘C hoặc chọn Sao chép.'
}
get('#save').onclick=()=>{
 const a=document.createElement('a')
 a.download=selected.slug+formats[kind][1]
 a.href=URL.createObjectURL(new Blob([area.value],{type:'text/plain;charset=utf-8'}))
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
// Previews use the same projection, extent and source geometry for all sectors.
const xy=([lon,lat])=>[lon,Math.asinh(Math.tan(lat*Math.PI/180))*180/Math.PI]
const extent=[Infinity,Infinity,-Infinity,-Infinity]
function bounds(coords){
 if(Array.isArray(coords[0]))return coords.forEach(bounds)
 const [x,y]=xy(coords)
 extent[0]=Math.min(extent[0],x);extent[1]=Math.min(extent[1],y)
 extent[2]=Math.max(extent[2],x);extent[3]=Math.max(extent[3],y)
}
admin.features.forEach(f=>bounds(f.geometry.coordinates))
const scale=292/Math.max(extent[3]-extent[1],extent[2]-extent[0])
function project(p){
 const [x,y]=xy(p)
 return [200+(x-(extent[0]+extent[2])/2)*scale,166-(y-(extent[1]+extent[3])/2)*scale]
}
function trace(path,coords){
 if(Array.isArray(coords[0][0]))return coords.forEach(c=>trace(path,c))
 coords.forEach((p,i)=>path[i?'lineTo':'moveTo'](...project(p)))
}
const shapes=admin.features.map(f=>{
 const path=new Path2D()
 trace(path,f.geometry.coordinates)
 return [f.properties.id,path]
})
function preview(canvas,t){
 const ctx=canvas.getContext('2d'),id=t.ids[0],ink=source.colors[t.color]
 const last=Object.values(coconut).at(-1)
 ctx.strokeStyle='#c9dadf'
 for(let x=0;x<800;x+=54){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,332);ctx.stroke()}
 for(let y=0;y<332;y+=54){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(800,y);ctx.stroke()}
 ctx.translate(200,0)
 for(const [code,path] of shapes){
  ctx.fillStyle=id?'#fbfdfd':ink
  ctx.globalAlpha=id?1:0.08+last[code][0]/100
  ctx.fill(path,'evenodd');ctx.globalAlpha=1
  ctx.strokeStyle=id?'#a5bdc5':'#ffffff';ctx.stroke(path)
 }
 if(!id)return
 ctx.fillStyle=ctx.strokeStyle=ink;ctx.lineWidth=2.6;ctx.globalAlpha=.83
 for(const [type,coords] of layers[id].items){
  if(type==='Point'){
   ctx.beginPath();ctx.arc(...project(coords),layers[id].items.length>200?2.6:4.6,0,2*Math.PI);ctx.fill()
  }else{
   const path=new Path2D();trace(path,coords);ctx.stroke(path)
  }
 }
}
const cards=themes.map((t,i)=>{
 const card=document.createElement('article'),id=t.ids[0]
 const layerName=id?layers[id].name:'Độ phủ dừa · Tháng 12/2026'
 card.style.setProperty('--ink',source.colors[t.color])
 card.innerHTML='<canvas width="800" height="332" aria-hidden="true"></canvas><div class="meta"><small></small><h2></h2><p></p></div><div class="actions"><a>Mở bản đồ ↗</a><button>Mã &amp; prompt</button></div>'
 card.querySelector('small').textContent=String(i+1).padStart(2,'0')+'  /  '+t.ids.length+' LỚP'
 card.querySelector('h2').textContent=t.title
 card.querySelector('p').textContent=t.task+' · Xem trước: '+layerName
 card.querySelector('a').href='index.html#'+t.slug
 card.querySelector('button').onclick=()=>{location.hash='#'+t.slug}
 card.dataset.search=normalize([i+1,t.title,t.slug,t.task,...t.ids,...t.ids.map(n=>n?layers[n].name:'dừa')].join(' '))
 get('#cards').append(card)
 return card
})
function filter(){
 const q=normalize(get('#query').value.trim())
 let n=0
 cards.forEach(c=>{c.hidden=!c.dataset.search.includes(q);if(!c.hidden)n++})
 get('#results').textContent=n?n+' / 30 mẫu':'Không tìm thấy mẫu. Thử tên ngành hoặc mã lớp khác.'
}
get('#query').oninput=filter
filter();route()
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>{
   if(isIntersecting){preview(target.querySelector('canvas'),themes[cards.indexOf(target)]);observer.unobserve(target)}
  })
 },{rootMargin:'250px'})
 cards.forEach(c=>observer.observe(c))
}else cards.forEach((c,i)=>preview(c.querySelector('canvas'),themes[i]))
