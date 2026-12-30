(()=>{
const input=document.querySelector('#find'),result=document.querySelector('#hits'),list=document.querySelector('#results'),status=document.querySelector('#hitCount')
const norm=x=>x.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]/gu,'')
const cards=[...document.querySelectorAll('.group a')].map(a=>({a,title:norm(a.querySelector('b')?.textContent||a.textContent),terms:a.dataset.words.split(/\s+/).map(norm),all:norm(a.textContent+' '+a.dataset.words)}))
const aliases={'流量重置':'cycle','流量重置日':'cycle','节点订阅购买':'buy','机场推荐':'evaluate','推荐机场':'evaluate','机场购买':'buy','购买节点':'buy','付费节点':'buy','节点购买':'buy','订阅购买':'buy','订阅节点购买':'buy','购买订阅':'buy','connectigo套餐':'connectigo-plan','小火箭':'shadowrocket','clash订阅':'clash-buy','机场':'choose','订阅节点':'buy','403':'update','节点订阅':'clash-start','节点测速':'timeout','节点超时':'timeout','流量计算':'monthly','ios':'ios','安卓':'android','机场对比':'compare','clash节点':'clash-start','套餐推荐':'planner','connectigo':'connectigo'}
function search(){
 const value=input.value.trim(),q=norm(value),parts=value.split(/\s+/).map(norm).filter(Boolean)
 result.hidden=!value
 if(!value)return
 const hits=cards.map(({a,title,terms,all})=>{
 let score=aliases[q]+'.html'===a.getAttribute('href')?120:terms.includes(q)?100:title.includes(q)?75:terms.some(t=>t.includes(q))?55:all.includes(q)?40:parts.every(t=>all.includes(t))?30:0
 return {a,score:q?score:0}
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score)
 status.textContent=hits.length?'找到 '+hits.length+' 项 · 按相关度排序':'没找到匹配内容，可尝试「订阅」「403」或下方入口'
 list.replaceChildren()
 const show=hits.length?hits:cards.filter(x=>['diagnosis.html','buy.html','planner.html'].includes(x.a.getAttribute('href')))
 for(let {a} of show){
 const item=document.createElement('a');item.href=a.getAttribute('href')
 item.textContent=a.querySelector('b')?.textContent||a.textContent;list.append(item)
 }
}
input.addEventListener('input',search)
input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&input.value.trim()&&status.textContent.startsWith('找到'))list.querySelector('a')?.click();if(e.key==='Escape'){input.value='';search()}})
for(let b of document.querySelectorAll('[data-q]'))b.onclick=()=>{input.value=b.dataset.q;search();input.focus()}
search()
})()
