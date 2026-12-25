// Run with node check.cjs. DOM shim for exercising real Leaflet in Node without a browser.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
class Element {
 constructor(){this.style={setProperty(){},transform:''};this.children=[];this.clientWidth=960;this.clientHeight=730;this.className='';this.value='';this.ariaPressed='true'}
 get length(){return this.children.length}
 add(el){if(!this.length)this.value=String(el.value);this.appendChild(el)}
 set selectedIndex(n){this.value=this.children[n].value}
 appendChild(el){el.parentNode=this;this.children.push(el);return el}
 removeChild(el){this.children=this.children.filter(c=>c!==el)}
 append(...els){this.children.push(...els)}
 replaceChildren(...els){this.children=els}
 getContext(){return new Proxy({},{get:()=>()=>{}})}
 getBoundingClientRect(){return {left:0,top:0,width:960,height:730}}
 setAttribute(k,v){this[k]=v}
 getAttribute(k){return this[k]}
 removeAttribute(k){delete this[k]}
 insertBefore(el){this.appendChild(el)}
 addEventListener(){} removeEventListener(){} remove(){} focus(){} showModal(){}
}
const read=f=>fs.readFileSync(f+'.js','utf8')
const source=['vendor/leaflet','themes','data/admin','data/coconut','data/layers','app'].map(read).join(';\n')
const themes=vm.runInNewContext(read('themes')+';themes')
assert.equal(new Set(themes.map(t=>t.slug)).size,30)
const tested=new Set()
for(const t of themes){
 console.log(t.slug)
 const nodes={}
 const document={documentElement:new Element(),body:new Element(),createElement:()=>new Element(),querySelector:q=>nodes[q]??=new Element(),getElementById:id=>document.querySelector('#'+id),addEventListener(){},removeEventListener(){}}
 const ctx={Element,document,navigator:{userAgent:'test',platform:'Linux'},location:{hash:'#'+t.slug},screen:{},addEventListener(){},removeEventListener(){},getComputedStyle:el=>el.style,setTimeout(){},clearTimeout(){},ResizeObserver:class{observe(){}},Option:class{constructor(text,value){this.text=text;this.value=value}},assert,tested,console}
 ctx.window=ctx;ctx.self=ctx
 vm.runInNewContext(source+`
 assert.equal(theme.slug,location.hash.slice(1))
 assert.equal(byId.size,124)
 assert.equal(wards.filter(w=>w.name.startsWith('Phường')).length,35)
 assert.equal(wards.filter(w=>w.name2025.startsWith('Phường ')).length,19)
 assert.equal(wards.filter(w=>w.name2025.startsWith('Xã ')).length,105)
 assert.equal(wards.filter(w=>w.name.startsWith('Xã ')).length,89)
 assert.equal(wards.filter(w=>w.change2026==='promoted').length,15)
 assert.equal(wards.filter(w=>w.change2026==='renamed').length,1)
 for(const w of wards.filter(w=>w.change2026!=='unchanged')){
  $('#search').value=w.name2025;list();assert.equal(filtered[0].id,w.id)
 }
 for(const id of theme.ids){
  layer.value=String(id);load();tested.add(id)
  assert.equal(filtered.length,124)
  assert.equal(records.length,layers[id].items.length)
  if(!id){
   for(const k in coconut){period.value=k;load();assert(wards.every(w=>Number.isFinite(w.total)))}
  }else{
   assert(records.some(r=>r.ward))
   assert.equal(wards.reduce((sum,w)=>sum+w.total,0),records.filter(r=>r.ward).length)
   $('#mode').onclick()
  }
 }
 $('#search').value='29659';list();assert.equal(filtered[0].name,'Phường Vũng Liêm')
 $('#gallery').onclick()
 `,ctx)
}
assert.equal(tested.size,73)
console.log('OK · 30 templates, 72 GIS layers and coconut data')
