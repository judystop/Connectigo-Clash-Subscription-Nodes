# 订阅节点使用指南｜Clash、FlClash、Stash 和小火箭

[中文文档站](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/) · [算需要多少流量](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/planner.html) · [对比两份套餐](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/compare.html) · [两步排查故障](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/diagnosis.html)

由 judystop 个人维护。这里整理订阅选择、个人配置导入和连接排障方法，计算器在浏览器本地运行。仓库不提供公共节点或私人订阅地址。

## 手里有什么，下一步做什么？

| 当前情况 | 建议 | 详细步骤 |
|---|---|---|
| 只装了客户端 | 先确认有没有自己的配置 | [查找来源](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/clash-start.html) |
| 正准备买订阅 | 先算月用量，再问能同时连几台 | [首次购买清单](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/buy.html) · [设备限制](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/devices.html) |
| 只有注册链接 | 登录后找适用配置 | [辨别两种地址](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/registration.html) |
| 下载报 401 或 403 | 记录时间，核对服务状态 | [更新错误表](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/update.html) |
| 导入报 YAML 或 HTML | 核对下载到的内容及格式 | [解析失败](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/yaml.html) |
| 已有节点却全超时 | 对照测速与真实连接记录 | [超时诊断](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/timeout.html) |

## 选择订阅前先核对这三项

- **客户端**　确认交付的是个人远程配置、单条服务器信息还是本地文件。
- **设备**　问清同时在线和换设备的限制，尤其是电脑连 Wi-Fi、手机用移动网络的情况。
- **周期**　分开记录到期日、流量重置日和下次实付金额。

如果你正在考虑 Connectigo，可先看[已经核实和仍待确认的信息](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/connectigo.html)、[套餐核对表](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/connectigo-plan.html)。已有账号直接查看个人配置。

[推荐机场 · Connectigo](https://vpn006.connectigo.net/#/register?code=pbYK3FM0) · [首次使用步骤](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/first-use.html)

## 选多大额度？一个可复算的例子

每天看 1 小时、平均码率 5 Mbps、每月看 30 天，按十进制估算约 67.5 GB。加上 15 GB 其他用量并预留 15%，目标约 95 GB。此例不代表在售方案。[修改示例数据](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/planner.html)

## 全部教程与工具

### 按设备找教程

- [Windows 11 如何用 Clash Verge Rev 导入订阅节点？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/windows.html)
- [macOS 安装 Clash Verge Rev 并手动导入订阅](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/mac.html)
- [安卓 FlClash 如何添加订阅和切换节点？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/android.html)
- [iPhone、iPad 如何给 Stash 导入远程订阅？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/ios.html)
- [Ubuntu 和 Fedora 安装 Clash Verge Rev 并导入订阅](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/linux.html)

### 先选订阅

- [付费机场订阅节点怎么买？从核对服务到首次连接](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/buy.html)
- [机场推荐怎么判断？用三次记录比较稳定性与费用](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/evaluate.html)
- [免费节点和付费订阅有什么区别？看来源、更新与退出](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/free-paid.html)
- [Clash 订阅节点在哪里买？先确认能交付哪种配置](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/clash-buy.html)
- [小火箭节点在哪里买？购买前先分清应用和订阅](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/rocket-buy.html)
- [安卓手机的订阅节点怎么选？先做三项兼容性检查](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/android-buy.html)
- [Connectigo 机场怎么样？注册前后能核对哪些信息](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/connectigo.html)
- [Connectigo 套餐怎么选？按用量、设备和重置日核对](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/connectigo-plan.html)
- [100、200、500 GB 怎么选？三个用量样本对照](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/quota.html)
- [机场月付还是年付划算？先算要用满几个月](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/billing.html)
- [机场订阅到期怎么换？保留旧配置再验证新服务](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/switch.html)
- [节点延迟很低，为什么实际下载还是慢？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/slow.html)

### 在线工具

- [订阅套餐选择助手：按月用量、设备和预算选档](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/planner.html)
- [套餐对比器：算一算按月使用谁更省](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/compare.html)
- [订阅故障诊断助手：从错误提示找到下一步](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/diagnosis.html)
- [100 GB 一个月够用吗？按视频码率估算流量](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/monthly.html)
- [机场套餐每 GB 多少钱？算出实际使用成本](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/cost.html)
- [剩余流量够用到下次重置吗？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/remaining.html)
- [怎么查实际用了多少流量？两次读数算差值](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/usage.html)
- [Mbps 怎么换算 MB/s？文件下载时间计算器](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/download.html)

### 新手入门

- [Clash 装好了没有节点，订阅从哪里来？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/clash-start.html)
- [Clash Verge Rev 订阅地址在哪里复制？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/verge-url.html)
- [Shadowrocket 小火箭怎么添加订阅链接？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/shadowrocket.html)
- [机场订阅怎么选？从设备限制到每月实际费用](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/choose.html)
- [Connectigo 注册后怎么获取订阅节点？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/first-use.html)

### 订阅专题

- [一份机场订阅能同时给手机和电脑用吗？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/devices.html)
- [机场流量什么时候重置？自然月和购买周期怎么算？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/cycle.html)
- [Clash 所有节点都 Timeout，怎么判断还能不能用？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/timeout.html)
- [Clash 导入订阅报 YAML 错误，先检查哪三处？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/yaml.html)

### 遇到问题

- [Connectigo 注册链接能导入 Clash 吗？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/registration.html)
- [订阅更新失败怎么办？401、403、超时与证书报错](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/update.html)
- [订阅更新成功却没有节点，怎么排查？](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/empty.html)
- [订阅导入失败怎么反馈？可复制的脱敏模板](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/feedback.html)

### 关于本站

- [judystop 网络笔记的资料来源与隐私说明](https://judystop.github.io/Connectigo-Clash-Subscription-Nodes/about.html)

## 更新记录

- 2026-12-30　新增 12 篇选购和使用指南、3 个工具与 9 张原创流程图。
- 2026-12-29　整理五大系统教程、订阅排障及流量计算。

反馈问题时请隐藏订单、账户、二维码与完整订阅链接。
