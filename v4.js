const field=document.querySelector('#find')
if(field)field.oninput=()=>{
const terms=field.value.trim().toLowerCase().split(/\s+/)
let total=0
for(const g of document.querySelectorAll('.group')){
let count=0
for(const a of g.querySelectorAll('a')){
let x=(a.textContent+' '+a.dataset.words).toLowerCase()
a.hidden=!terms.every(w=>x.includes(w))
if(!a.hidden)count++
}
g.hidden=!count;total+=count
}
document.querySelector('#miss').hidden=!!total
}
const tool=document.querySelector('[data-tool]')
if(tool){
const num=x=>Number(x.toFixed(4)).toLocaleString('zh-CN',{maximumFractionDigits:4})
function compute(){
const v=Array.from(tool.querySelectorAll('input'),i=>i.valueAsNumber),[a,b,c,d]=v,k=tool.dataset.tool
let text
if(Array.from(tool.querySelectorAll('input')).some(i=>!i.validity.valid)||!v.every(Number.isFinite))text='请在各栏输入有效数值，天数请填正整数。'
else if(k==='monthly')text='视频约 '+num(a*b*c*.45)+' GB，含其他用量共 '+num(a*b*c*.45+d)+' GB'
else if(k==='cost')text='标称每 GB '+num(a/b)+(c>b?'。预计超出 '+num(c-b)+' GB，请核对超额费用。':c?'，实际每 GB '+num(a/c):'。用量为零时实际成本无法计算。')
else text=(b?'约可用 '+num(a/b)+' 天':'无法估计耗尽日期')+'；至重置日平均每天可用 '+num(a/c)+' GB'
tool.querySelector('output').textContent=text
}
tool.oninput=compute;compute()
}
