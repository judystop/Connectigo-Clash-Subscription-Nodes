{
const pick=document.querySelector('#symptom'), out=document.querySelector('#triAnswer')
const answers={"clash-start": "刚安装时先打开配置列表。没有配置就找服务方提供的地址或文件；有配置再检查是否已选中。", "choose": "先排除格式不兼容或不允许同时连接的方案，再按一个计费周期比较实际支出。", "registration": "不能。注册页用于创建账户。导入客户端需要服务方为个人提供的兼容配置，复制错链接常会看到网页内容或解析错误。", "update": "先记下具体提示和最后成功时间。收到 HTTP 拒绝、等待超时、下载后解析失败，三者要检查的环节不同。", "empty": "先核对更新成功的是哪一份配置，再查看当前分组、筛选条件和节点来源。列表为空与列表里所有节点超时应分开处理。", "yaml": "先区分下载失败和下载后无法解析。出现 HTML、登录提示或格式错误时，检查复制来源、服务状态和客户端格式。", "timeout": "先看哪个动作超时。订阅更新、分组测速和真实网页访问分别对应三类请求，一次测速结果无法替代另外两项。", "devices": "取决于服务条款如何计算设备、并发连接和在线 IP。即使两台设备都能成功导入，也不能据此认定允许同时使用。", "cycle": "先分别记录服务到期时间、下一次流量重置时间和计量时区。三个信息放在一起，才能判断续费和流量恢复是否发生在同一天。"}
function guide(){
 const a=document.createElement('a')
 a.textContent='查看步骤 →'
 a.href=pick.value+'.html'
 out.replaceChildren(answers[pick.value]+' ',a)
}
pick.addEventListener('change',guide)
guide()
}
