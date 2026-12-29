const q=s=>document.querySelector(s)
if(q('section input'))q('section input').oninput=e=>{
let n=0
for(const el of document.querySelectorAll('.grid a')){
el.hidden=!(el.textContent+' '+(el.dataset.alias||'')).toLowerCase().includes(e.target.value.trim().toLowerCase())
if(!el.hidden)n++
}
q('#none').hidden=n>0
}
if(q('output')){
function update(){
let a=q('#a').valueAsNumber,b=q('#b').valueAsNumber,s=Math.ceil(a*8/b)
q('output').textContent=![a,b].every(x=>Number.isFinite(x)&&x>=0)?'请输入两个非负数':q('#reset')?q('#reset').checked||b<a?'无法直接相减，请核对周期并分段计算':'区间用量约 '+Number((b-a).toFixed(6))+' GB':!b||!Number.isSafeInteger(s)?'无法估算，请检查速率及文件大小':'预计 '+Math.floor(s/60)+' 分 '+s%60+' 秒'
}
document.addEventListener('input',update);update()
}
