// Exercise the gallery and both copy paths without OS clipboard access.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
class NodeStub{
 constructor(){this.value='';this.children=[];this.nodes={};this.dataset={};this.style={setProperty(){}}}
 querySelector(k){return this.nodes[k]??=new NodeStub()}
 append(c){this.children.push(c)}
 showModal(){this.open=true}
 setAttribute(){}
 focus(){}
 select(){}
 getContext(){return new Proxy({},{get:()=>()=>{}})}
}
const document=new NodeStub()
document.createElement=()=>new NodeStub()
const scope={document,location:{hash:''},window:{},navigator:{},assert,Path2D:class{moveTo(){}lineTo(){}}}
const code=['themes','data/admin','data/layers','data/coconut','sources','snippets','gallery'].map(name=>fs.readFileSync(name+'.js','utf8')).join(';\n')
vm.runInNewContext(code+`
;(async()=>{
 assert.equal(cards.length,30)
 let clipboard
 navigator.clipboard={writeText:async v=>{clipboard=v}}
 for(const [i,card] of cards.entries()){
  card.querySelector('button').onclick();route()
  assert.equal(selected.slug,themes[i].slug)
  for(const k of Object.keys(formats)){
   choose(k);await get('#copy').onclick()
   assert.equal(clipboard,snippets(themes[i])[k])
  }
 }
 get('#query').value='dua';filter();assert(cards.some(c=>!c.hidden))
 get('#query').value='312';filter();assert(!cards[0].hidden)
 navigator.clipboard=null;document.execCommand=()=>true;await get('#copy').onclick()
 assert(statusBox.textContent.startsWith('Đã sao chép'))
 document.execCommand=()=>false;await get('#copy').onclick()
 assert(statusBox.textContent.includes('Ctrl+C'))
})()`,scope).then(()=>console.log('OK · 30 previews, 120 copy selections, filters and fallback')).catch(e=>{console.error(e);process.exitCode=1})
