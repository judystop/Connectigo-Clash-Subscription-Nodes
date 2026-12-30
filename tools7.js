(()=>{
const form=document.querySelector('#work7'), out=form.querySelector('output'),kind=form.dataset.kind
const data={
'订阅更新失败':[
 ['401 或 403','先核对账户有效期和地址是否已重置。403 时请服务方检查权限。','手动更新后最近成功时间刷新。','update'],
 ['返回 HTML 或 YAML 错误','确认拿到的是个人配置，核对客户端格式。','新配置能解析并显示分组。','yaml'],
 ['证书警告','停止操作，核对系统时间和来源。不要关闭证书检查。','警告消失且来源已核实后再更新。','update'],
 ['请求超时','固定设备，在另一条可信网络重试一次，记录两次时间。','比较不同网络的结果和最后更新时间。','update']],
'列表里没有节点':[
 ['还没有配置','先查看原服务是否提供适用的个人配置。','配置列表出现一个可选项目。','clash-start'],
 ['有配置但列表空白','选中刚更新的配置，清除收藏与关键词筛选。','展开分组后可以看到条目。','empty']],
'网页打不开或测速超时':[
 ['只有测速失败','核对真实请求是否经过所选分组，排除直连结果。','新请求有记录且可以完成。','timeout'],
 ['只有一个应用失败','先看应用范围、独立代理设置以及该应用的连接记录。','目标应用发出请求且有对应记录。','feedback'],
 ['有连接但下载慢','固定文件与网络，取相隔 30 秒的两次进度。','用进度差除以秒数，比较实际平均速度。','slow'],
 ['所有请求都失败','查看启用配置、服务状态和是否还有剩余额度。','修正一项后，用同一目标复测。','timeout']],
'服务或流量异常':[
 ['续费后额度没变','分别记录服务到期日和流量重置时间。','核对账单中的生效时间与下一重置日。','cycle'],
 ['已支付却没有服务','核对登录账户和订单状态，联系私密支持渠道，避免重复付款。','账户内出现对应有效服务。','first-use'],
 ['确认服务到期','先核对原服务是否还会自动续费，再决定续订或更换。','新旧服务的订单和配置能够分别对应。','switch']]}
const [s1,s2]=form.querySelectorAll('select')
const setOptions=(s,items)=>s.replaceChildren(...items.map((v,i)=>new Option(v,i)))
function branch(){setOptions(s2,Object.values(data)[s1.selectedIndex].map(x=>x[0]))}
if(s1){setOptions(s1,Object.keys(data));branch()}
function calc(){
 if(s1){
 const [,step,verify,path]=Object.values(data)[s1.selectedIndex][s2.selectedIndex]
 const a=document.createElement('a');a.href=path+'.html';a.textContent='查看对应步骤 →'
 out.replaceChildren('先做这一步　'+step,document.createElement('br'),'验证方法　'+verify,document.createElement('br'),a);return
 }
 const inputs=[...form.querySelectorAll('input')],bad=inputs.find(i=>!i.validity.valid||!Number.isFinite(i.valueAsNumber))
 if(bad){out.textContent='请检查「'+bad.labels[0].textContent.trim()+'」，填写 '+bad.min+' 至 '+bad.max+' 之间的'+(bad.step==='1'?'整数。':'数字。');return}
 const v=inputs.map(i=>i.valueAsNumber)
 if(kind==='planner'){
 const [h,d,r,x,p,n,b]=v,video=h*d*r*.45,total=video+x,target=Math.ceil(Number((total*(1+p/100)).toFixed(7)))
 out.innerText='目标额度约 '+target+' GB / 月\n视频 '+(+video.toFixed(2))+' GB，合计 '+(+total.toFixed(2))+' GB，预留 '+p+'%。\n核对至少 '+n+' 台同时在线，月预算 '+b+' 元。'+(!b?'当前预算未留付费空间。':'')+(!total?'请补充实际用量再选档。':'')
 }else{
 const [gb,n,m]=v
 const plans=['A','B'].map((name,i)=>{const [fee,term,cap,limit]=v.slice(3+i*4,7+i*4),cycles=Math.ceil(m/term),sum=Math.round(fee*100)*cycles,why=[]
 if(cap<gb)why.push('每月缺 '+(+(gb-cap).toFixed(2))+' GB')
 if(limit<n)why.push('少 '+(n-limit)+' 个同时在线名额')
 return {name,sum,ok:!why.length,line:name+'　'+(why.join('，')||'满足输入条件')+' · 月均 '+(fee/term).toFixed(2)+' 元，需买 '+cycles+' 期，共 '+(sum/100).toFixed(2)+' 元'}})
 const ok=plans.filter(x=>x.ok).sort((a,b)=>a.sum-b.sum)
 out.innerText=(!ok.length?'两项均有缺口':ok.length===1?'仅 '+ok[0].name+' 满足输入条件':ok[0].sum===ok[1].sum?'两项总支出相同':ok[0].name+' 少付 '+((ok[1].sum-ok[0].sum)/100).toFixed(2)+' 元')+'\n'+plans.map(x=>x.line).join('\n')
 }
}
form.oninput=e=>{if(e.target===s1)branch();calc()}
form.onchange=form.oninput
form.onsubmit=e=>{e.preventDefault();calc()}
form.onreset=()=>requestAnimationFrame(()=>{if(s1)branch();calc()})
calc()
})()
