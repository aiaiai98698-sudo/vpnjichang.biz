## 一、Clash 与第三方订阅机场的核心答案与适用边界 {#clash-answer}

如果您正在寻找“支持 Clash 订阅的机场”，核心判断标准并不是某家服务商的广告里有没有出现“Clash”三个字，而是**该服务商是否在用户后台真实下发兼容 Clash YAML（Mihomo）或通用 Base64 格式的第三方订阅链接（Subscription URL），且允许在 Clash Verge Rev、FlClash、Stash、Shadowrocket 或 OpenClash 等独立客户端中自由导入与更新**。

根据 VPN机场（vpnjichang.biz）对全库 33 家品牌的交叉审计，市面上的机场在第三方订阅政策上已经分化为四个明确阵营：第一阵营是**明确支持第三方订阅与自研客户端双模式**的活跃品牌（包括第一主推**光速云**、以及**大佬云、速界、小明 Cloud、极连云、光年梯、一翻云、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云**，此外暮光加速、星岛梦、唯兔云、二猫云等亦面向多平台用户提供丰富配置支持）；第二阵营是**仅限专属客户端、明确不提供第三方订阅链接**的品牌（包括**飞猫云、隐形人、Firefly、灵猫网络、SOGO 云、闪跃、全球云**）；第三阵营是**附带严格条件限制**的品牌（如**快狸**明确注明 Clash 与 Shadowrocket 仅限一次性订阅）；第四阵营是**存在订阅政策描述冲突**的品牌（如**无忧链接**旧汇总与新正文描述不一致，未核实前不自动归入 Clash 已确认兼容榜）。

## 二、为什么进阶用户与开发者强烈坚持使用第三方 Clash 订阅？ {#why-thirdparty}

许多刚入门的新手不理解：既然品牌自研客户端下载登录就能用，为什么程序员、科研人员和软路由玩家还要执着于寻找支持第三方订阅的 Clash 机场？从工程实用角度来看，第三方通用订阅带来了四项专属客户端永远无法替代的核心能力：

1. **规则分流（Rule）与隐私自主权**：第三方开源客户端（如 Clash Verge Rev、FlClash、Mihomo 系软件）允许用户完全掌控自己的流量走向——国内网站、网银、公司内网直连不绕路，海外 AI 域名（OpenAI / Claude / Gemini）强制绑定日本或美国节点，广告与遥测域名直接拦截。您不必担心闭源专属客户端在后台修改规则或夹带不明路由。
2. **多机场聚合与高可用容灾**：在第三方客户端中，您可以把主力机场（例如光速云极速版）的订阅和一份不限时备用流量包（例如光速云 147 套餐或一翻云不限时包）同时导入同一个配置文件或快速切换槽位，一旦主力线路遇到突发波动，两秒内即可完成平滑切换。
3. **OpenWrt 软路由与客厅大屏全屋覆盖**：Apple TV、PlayStation、Switch、Xbox 以及智能电视无法安装 Windows/Android 专属客户端，只有支持标准 Clash YAML 订阅的机场才能直接接入 OpenClash 或 Nikki 软路由插件，实现全屋设备免配置透明代理。
4. **跨设备统一体验与开源代码透明**：Windows、macOS、Linux、Android、iOS 五大平台均有活跃维护的开源或知名商业客户端承接 Clash YAML 格式，代码可审计、无广告弹窗、内存占用可控。

## 三、原版 Clash 停更后的 2026 年安全客户端承接矩阵 {#clash-ecosystem-2026}

在搜索“Clash 机场”时，很多新手依然在搜索引擎里寻找“Clash for Windows 下载”或“Clash for Android 下载”。这里必须郑重提醒：**原版 Clash 内核、Clash for Windows（CFW）以及原版 Clash for Android 早在数年前就已停止维护并删库！** 网络上目前打着“Clash 中文官网”“CFW 汉化破解版”旗号的网站，绝大多数属于第三方仿冒站或植入木马的高危渠道。

2026 年真正安全、活跃维护并完整承接 Clash YAML 订阅生态的是 **Mihomo（原 Clash.Meta）内核家族**与 **sing-box 兼容生态**：

- **Windows / macOS / Linux 桌面端首选**：**Clash Verge Rev**（基于 Tauri 与 Mihomo，现代轻量、支持脚本覆写与 TUN 模式）与 **FlClash**（基于 Flutter 与 Mihomo，跨平台 UI 统一）；备选多核心工具 **v2rayN**（支持切换 Mihomo/Xray/sing-box）、**Clash Nyanpasu** 与 **Clash Mi**；同时也可以选择支持多订阅格式自动识别的 **Hiddify** 与 **Karing**。注意 **Mihomo Party** 需单独核实项目维护状态，不宜未经核实列为首选。
- **Android 移动端首选**：**FlClash** 与 **Clash Meta for Android**（原生承接 Clash YAML 策略组）；若机场同时提供通用格式，亦可使用 **Hiddify**、**Karing** 或 **v2rayNG**；严禁使用 Google Play 上已被第三方控制的仿冒版 NekoBox。
- **iOS / iPadOS 苹果端首选**：**Stash**（完整兼容 Clash YAML 策略组与覆写）、**Shadowrocket（小火箭）**（支持通用订阅及部分 Clash 规则）、**Clash Mi** 与 **Karing / Hiddify**（注：Shadowrocket、Stash、Quantumult X 在美区 App Store 为付费应用，切勿使用陌生共享 Apple ID 登录 iCloud）。
- **OpenWrt 软路由端首选**：**OpenClash**（功能最全的 Mihomo 路由插件）与 **Nikki**（明确要求 OpenWrt 24.10 及以上 `fw4` 环境）。

## 四、已核实支持第三方订阅的代表品牌深度横向解析 {#verified-brands-deep}

结合本站品牌数据库的最新记录，以下重点拆解几家明确支持 Clash / Shadowrocket 第三方订阅的代表性品牌，按各自价格区间与技术侧重区分适用人群：

### 4.1 光速云（第一主推 · 综合全能与多周期覆盖）

**光速云（`guangsuyun`）**自 2020 年起运营，资料明确记载支持自研客户端及 Clash、Shadowrocket 第三方订阅导入，是兼顾入门灵活性与中高端稳定性的典型代表。其底层采用 IEPL 专线 + 企业级内网专线（部分套餐 IPLC）与 VLESS 协议，覆盖香港×20、日本×10、新加坡×10、美国×10、台湾×5、马来西亚×2 及欧美多国。在套餐上，极速版（¥25/月 168GB）、流光版（¥34/月 268GB）、量子版（¥68/月 568GB）与无界版（¥138/月 900GB）适合常规 Clash 桌面与软路由用户；轻量版（¥99/年，每月重置 69GB，折合 ¥8.25/月）适合轻度办公；致敬斯诺克 147 永久套餐（¥147 一次性 247GB 不过期）则是极佳的 Clash 备用订阅源。优惠码为 `AMM`（轻量版与 147 永久版不打折）。

### 4.2 速界、微风网络与一翻云（¥20–¥27 主力专线梯队）

- **速界（`sujie`）**：2024 年运营，IEPL + VLESS，自研与第三方订阅双支持，入门 ¥25/月 150GB（优惠码 `sss1111`），资料重点突出 ChatGPT、Claude、Gemini 等 AI 使用场景，适合程序员在 Clash Verge Rev 中配置 AI 独立策略组。
- **微风网络（`weifeng`）**：2023 年运营，IEPL + VLESS，详细套餐表月付乘风 ¥27/200GB 起，清风年付 ¥137/100GB 每月（优惠码 `flat888`），并有 270GB/570GB 不限时包，适合需要较大入门月流量的第三方客户端用户。
- **一翻云（`yifanyun`）**：2025 年运营，全节点 IEPL，同时支持 Hysteria 2、VLESS-Reality 与 Shadowsocks 三协议，月付轻享版 ¥20/150GB 起，年付 ¥98/60GB 每月（优惠码 `1FLYYUN` 9 折），在支持多协议内核的 Clash Verge Rev / Mihomo 客户端上具备较高的协议切换自由度。

### 4.3 大佬云、光年梯、极连云与小明 Cloud（低预算与特定限制梯队）

对于预算敏感的测试型或轻度用户，**光年梯**（¥18/月 110GB，IEPL+VLESS，优惠码 `gnt6666`）与**极连云**（¥18/月 100GB，优惠码 `ji8888`）提供了 ¥20 以内的专线第三方订阅入口；**梯子云**（年付折合约 ¥7.4/月 60GB，优惠码 `tiziyun`）强调自研客户端与通用订阅双支持；**大佬云**、**闪电鼠**、**云界线**、**榴莲云**、**环球梯**聚焦年付折合约 ¥5.6/月 60GB 档位（需注意完整付款总额与逐地区测速尚待补充）；**小明 Cloud**（优惠码 `xm688`）则以月付 ¥5/600GB 与 365 天 600GB/2000GB 年总流量包支持 Clash/Shadowrocket，适合低单价大流量测试。

## 五、四类“不能直接用”或“受限”品牌的避坑边界 {#incompatible-traps}

在购买标榜“全平台兼容”的机场前，如果您明确需要导入 Clash Verge Rev 或 OpenClash，以下三类情况必须提前避开：

1. **明确仅限专属客户端（不提供订阅链接）的品牌**：根据详细档案正文核实，**飞猫云、隐形人、Firefly、灵猫网络、SOGO 云、闪跃、全球云** 均采用品牌专属客户端登录即用模式，不提供第三方订阅链接。尽管其中飞猫云（#3）、隐形人（#8）位列商业重点展示名单，但它们无法导入 Clash 或软路由。
2. **仅限特定订阅条件的品牌**：**快狸（`kuaili`）**在档案中明确标注“支持自研客户端；Clash、Shadowrocket 仅限一次性订阅”，如果您购买的是常规月付或年付周期套餐并打算长期在 Clash 中自动更新订阅，务必先与客服核实当前面板规则。
3. **订阅政策存在历史冲突的品牌**：**无忧链接（`wuyou-link`）**因旧汇总记录与当前“专属客户端登录即用”正文存在冲突，本站已将其标为 `Conflicting`，在未获得确认前切勿默认其支持 Clash 订阅导入。

## 六、看懂 Clash YAML 订阅文件的五大核心结构 {#yaml-anatomy}

很多用户在把机场订阅导入 Clash Verge Rev 或 OpenClash 时，只知道点击“更新”，一旦报错就完全束手无策。其实，一份标准的 Clash / Mihomo YAML 配置文件结构非常清晰，由五个核心区块自上而下组成：

1. **基础端口与运行模式区（`mixed-port` / `mode` / `allow-lan`）**：定义了本地代理监听端口（通常为 `7890` 或 `7897`）、是否允许局域网共享以及默认运行模式（强烈建议保持 `rule` 规则模式）。
2. **DNS 解析与防泄漏区（`dns`）**：配置了 `enhanced-mode: fake-ip`、国内直连 DNS（`nameserver`）与海外远程解析 DNS（`fallback` / `proxy-server-nameserver`）。这是决定是否会发生 DNS 污染或 AI 地区检测泄漏的关键区块。
3. **节点列表区（`proxies`）**：包含了机场后台下发的全部具体服务器参数（节点名称、类型 `vless`/`trojan`/`ss`/`hysteria2`、服务器域名、端口、UUID 或密码、TLS SNI、UDP 开关等）。用户在订阅面板里看到的“香港 01”“日本 02”就存放在这里。
4. **策略组区（`proxy-groups`）**：把 `proxies` 里的零散节点按用途编排成逻辑分组。常见的类型有 `select`（手动点选）、`url-test`（按延迟测速自动择优）、`fallback`（故障转移，主节点挂了再切下一个）以及 `load-balance`（负载均衡，慎用于需要登录状态的网站）。
5. **分流规则区（`rules` 或 `rule-providers`）**：按从上到下的顺序决定每一条域名或 IP 流量究竟交给哪个策略组、走 `DIRECT` 直连还是 `REJECT` 拦截广告。

## 七、订阅拉取机制、User-Agent 校验与防盗刷安全常识 {#sub-fetch-security}

当您在客户端粘贴订阅 URL 并点击更新时，客户端实际上是向机场后台服务器发起了一次普通的 HTTPS `GET` 请求，并在请求头中附带了自己的 `User-Agent`（例如 `ClashVerge/v1.x` 或 `clash.meta`）。机场后端据此识别客户端类型并动态生成匹配的 YAML 文件，同时在 HTTP 响应头 `Subscription-Userinfo` 中返回已用流量、总流量和到期时间戳。

在日常使用中，请务必遵守三条订阅安全准则：**第一，绝对不要使用搜索引擎里来路不明的“公共在线订阅转换网站”**。一旦您将包含个人 Token 的光速云或微风网络订阅链接提交给陌生第三方转换站，对方服务器就会在日志中完整保存您的订阅 URL，相当于把家门钥匙交给了陌生人。**第二，不要随意把带有真实订阅链接的配置文件分享到公开论坛或 GitHub**。**第三，若更新订阅时遇到 403 或解析失败，先检查是否开启了旧代理导致死锁，或尝试在客户端订阅设置中将 User-Agent 调整为 `clash.meta`**。

## 八、Clash Verge Rev 订阅覆写（Override）三大实战场景 {#override-recipes}

之所以说支持第三方订阅的 Clash 机场比“专属客户端”好用得多，很大程度上归功于 Mihomo 内核强大的 **全局扩展覆写（Merge / Script）** 功能。每次机场更新节点时，覆写脚本都会自动在本地动态改造配置，既享受官方节点自动同步，又保留自己的定制规则：

- **实战场景一：自动剔除香港节点，为 ChatGPT / Claude / Gemini 锁定日美出口**。在桌面端编写几行简单的规则覆写逻辑，将 `DOMAIN-SUFFIX,openai.com`、`DOMAIN-SUFFIX,chatgpt.com`、`DOMAIN-SUFFIX,anthropic.com`、`DOMAIN-SUFFIX,claude.ai` 与 `DOMAIN-SUFFIX,gemini.google.com` 插入到原厂 `rules` 数组的最顶端，并指向您手动指定的日本或美国策略组。这样无论机场原厂规则是否及时更新，您的 AI 访问都不会误入香港节点。
- **实战场景二：保护公司内网与特定国内网盘走直连**。将公司内网域名、高校图书馆资源或特定国内同步盘域名以 `DIRECT` 规则置顶，防止开启 TUN 模式后办公内网请求绕道海外。
- **实战场景三：自动过滤高倍率（`2x`/`3x`）与过期维护节点**。通过客户端自带的节点正则过滤（Filter）功能，自动隐藏名称中包含“剩余流量”“到期时间”“官网”或“高倍率”的提示性节点，只保留 1x 高速可用节点参与 `url-test` 测速。

## 九、Fake-IP 模式 vs Redir-Host 模式深度对比 {#fakeip-vs-redir}

在 Clash 与 OpenClash 的设置面板中，许多用户会被“Fake-IP”和“Redir-Host”两个选项搞糊涂。从网络原理上看：**Redir-Host 模式**下，本地设备发出请求后先由代理内核向真实 DNS 查询目标 IP，拿到真实 IP 后再根据规则决定是否代理，兼容性较好但每次首次建连都需要等待一次远程 DNS 往返，且若配置不当容易引发本地 DNS 泄漏；而 **Fake-IP 模式**下，内核收到域名查询后立刻在本地毫秒级返回一个 `198.18.0.0/16` 网段的虚假内网 IP 给浏览器，同时在内存表中记下“这个假 IP 对应 `youtube.com`”，随后浏览器把流量发往该假 IP 时，内核直接把原始域名打包交给远端机场节点去解析。Fake-IP 的优势在于**零本地 DNS 泄漏、零 DNS 污染、首包响应极快**，是当前桌面端与软路由环境的绝对首选。仅当您使用某些极其特殊的内网联机软件（强依赖真实 IP 校验）时，才需要将对应软件域名加入 `fake-ip-filter` 跳过列表。

## 十、多机场订阅聚合与高可用容灾架构 {#multi-airport-failover}

对于依赖稳定跨境网络进行远程开发、外贸业务或学术研究的重度用户，单一机场永远存在单点故障概率。借助支持第三方订阅的 Clash 生态，您可以用极低成本搭建一套**“主力专线 + 不限时备用”双活容灾架构**：例如主力订阅采用光速云极速版（¥25/月 168GB）或轻量版（¥99/年 69GB/月），备用订阅采用光速云致敬斯诺克 147 永久套餐（¥147 一次性 247GB）或一翻云不限时包（¥100 一次性 100GB）。在 Clash Verge Rev 中通过 `proxy-providers`（外部节点集合）同时引用这两份订阅，并建立一个名为 `Failover-Backup` 的 `fallback` 故障转移组：平时 100% 流量走主力机场；一旦主力机场因线路割接或突发波动连续三次 URL Test 超时，客户端会在数秒内自动将流量无缝切换至不限时备用节点，待主力恢复后再自动切回。

## 十一、Clash 机场使用中的常见故障快速排查 {#clash-troubleshoot}

在日常使用支持 Clash 的机场时，如果遇到异常，请优先核对以下五项高频检查点：第一，**确认模式是否为 `Rule`**，切勿误选 `Direct`（直连导致无法访问海外）或 `Global`（全局导致国内软件变慢）；第二，**确认系统时间误差在 60 秒以内**，时间不准会导致所有 VLESS/Trojan 节点在 TLS 握手阶段直接失败；第三，**终端/命令行不走代理时请开启 `TUN 模式`**（Windows 需先启用 Service Mode 服务模式）；第四，**订阅更新失败时先关闭系统代理或切换手机热点重试**，排查本地死锁与运营商域名阻断；第五，**发现流量消耗飞快时检查节点是否带高倍率标记及电脑是否在 TUN 模式下跑了游戏/系统大更新**。更完整的排查流程可前往 [订阅故障诊断中心](/guides/)。

## 十二、Clash 兼容机场选型决策总结与延伸阅读 {#clash-summary}

综上所述，选择 Clash 兼容机场的正确路径是：**第一步，在品牌库排除飞猫云、隐形人、灵猫网络等专属客户端品牌及冲突待核实品牌；第二步，根据自身预算与流量周期，在光速云（第一主推 · 优惠码 `AMM`）、暮光加速、微风网络、一翻云、速界等支持第三方订阅的服务商中选定月付入门档实测；第三步，前往 [第三方代理客户端中心](/clients/) 从官方 GitHub 下载 Clash Verge Rev、FlClash 或 OpenClash；第四步，配合 [消费决策工具箱](/tools/) 计算真实单 GB 成本并定期优化您的分流规则。**

## 十三、支持第三方订阅品牌的协议栈、倍率与地区覆盖精细对比 {#clash-brands-detail}

在明确支持第三方订阅导入的品牌阵营中，各家在底层协议、流量倍率、节点地区与计费方式上依然存在显著差异。对于使用 Clash Verge Rev 或 OpenClash 的用户而言，选型时不能只看“能不能导进去”，还必须细看以下四组参数：

第一组是**综合老牌与多地区全覆盖梯队（光速云 · 星岛梦 · 暮光加速）**：**光速云**（2020 年运营，第一主推，优惠码 `AMM`）不仅支持 Clash 与 Shadowrocket 第三方订阅，还完整列出了香港×20、日本×10、新加坡×10、美国×10、台湾×5、马来西亚×2 及英法德土泰巴等多国节点，协议采用 VLESS，极速版明确标注 1x 流量倍率，这意味着导入 Clash 后无论是做亚太低延迟办公、日美 AI 分流还是冷门地区测试都有充足节点池可供 `proxy-groups` 编排；**星岛梦**（2020 年运营，优惠码 `nmw888`）强调 IEPL、1 倍流量与不限设备，覆盖港台日新美韩及东南亚；**暮光加速**（2023 年运营，优惠码 `muguang5555`）主打 BGP 智能调度与全平台多设备，月付 ¥20/120GB 起。

第二组是**多协议与 AI 细分专线梯队（一翻云 · 速界 · 微风网络）**：**一翻云**（2025 年运营，优惠码 `1FLYYUN`）在资料中明确支持 Hysteria 2、VLESS-Reality 与 Shadowsocks 三协议可选，对于使用支持多协议 Mihomo 内核的 Clash Verge Rev 用户非常友好，遇到移动或校园网对 UDP 限速时可在节点组内直接从 Hysteria 2 切至 VLESS-Reality；**速界**（2024 年运营，优惠码 `sss1111`）采用 IEPL + VLESS 且突出 ChatGPT/Claude/Gemini 场景，适合在 Clash 规则中单独设立 AI 策略组；**微风网络**（2023 年运营，优惠码 `flat888`）采用 IEPL + VLESS，月付 ¥27/200GB 起步流量充裕，适合常规规则分流。

第三组是**低预算入门与测试梯队（光年梯 · 极连云 · 梯子云 · 小明 Cloud · 大佬云集群）**：**光年梯**（¥18/月 110GB）与**极连云**（¥18/月 100GB）均为 ¥18 档位 IEPL 第三方订阅入口；**梯子云**（年付约 ¥7.4/月 60GB）强调新手自研端与通用订阅双支持；**小明 Cloud**（¥5/月 600GB 起，优惠码 `xm688`）支持 Clash/Shadowrocket，适合低成本大流量测试或折腾规则集；而**大佬云、闪电鼠、云界线、榴莲云、环球梯**（均标注年付折合 ¥5.6/月 60GB）虽均记载支持第三方订阅，但缺少完整付款表与逐地区测速，入库前应先确认官网实际结账条款。

## 十四、五大 Clash 系客户端横向对比：Clash Verge Rev vs FlClash vs v2rayN vs Stash vs OpenClash {#clash-clients-compare}

选定了支持第三方订阅的机场后，不同设备上的 Clash 系客户端在内核特性、内存开销与规则增强能力上也各有千秋：

- **Clash Verge Rev（桌面端综合旗舰）**：基于 Rust + Tauri 与 Mihomo 内核，支持 Windows、macOS（Intel/Apple Silicon 独立包）与 Linux（DEB/RPM/AppImage）。其核心优势在于内置了极其完善的「Merge（配置合并）」与「Script（JavaScript 覆写脚本）」引擎，且原生支持系统服务模式（Service Mode）下的稳定 TUN 虚拟网卡，日常内存占用通常在 70MB–130MB 之间。
- **FlClash（跨桌面与移动端一致体验）**：基于 Flutter 与 Mihomo 内核，覆盖 Windows、macOS、Linux 与 Android。界面采用现代 Material 设计风格，订阅管理与策略组切换直观流畅，特别适合希望在手机与电脑上保持完全一致视觉逻辑的轻量级用户。
- **v2rayN（多核心混合调度器）**：虽然早期以 Xray/V2Ray 闻名，但新版 v2rayN 已经支持在底层核心中切换 Mihomo 与 sing-box，适合同时手握 Clash YAML 机场订阅和原生 `vless://` 自建节点链接的技术用户。
- **Stash（iOS / macOS 苹果生态原生）**：在 iOS 端完整实现了 Clash YAML 策略组、规则集与 Script 覆写能力，且针对苹果 Network Extension 严格的 15MB–50MB 内存限制做了专门优化，避免规则过多导致后台扩展被系统强杀。
- **OpenClash（OpenWrt 软路由生态核心）**：运行在路由器端，支持透明代理、Fake-IP/Redir-Host 切换、自定义绕过规则与 DNS 劫持，是家庭全屋设备免配置接入 Clash 机场的终极枢纽。

## 十五、Proxy-Providers 与 Rule-Providers 高级配置逻辑 {#providers-deep}

当您的 Clash 配置文件不再满足于单份固定订阅，而是需要“把两家机场合并到一个界面里调度”或者“让国内直连与广告拦截规则每周自动保持最新”时，就必须掌握 Mihomo 内核的两大核心机制：**`proxy-providers`（外部节点集合）**与 **`rule-providers`（外部规则集合）**。

`proxy-providers` 允许您在本地主 YAML 文件中引用多个远程机场订阅 URL，并独立设置各自的更新间隔（例如 `interval: 86400` 表示每 24 小时更新一次）与健康检查参数（`health-check`）。通过为不同提供商加上节点名称前缀（`prefix`）或正则过滤（`filter`），您可以把光速云的节点与备用机场的节点干净地编排在同一个策略组中，互不覆盖。而 `rule-providers` 则把动辄数万行的域名/IP 规则从主配置文件中剥离出来，按需从远程托管仓库拉取并缓存为本地规则集，既让主配置文件保持几十行的清爽结构，又实现了规则库的独立自动更新。

## 十六、MRS 二进制规则集与 Mihomo 内核性能演进 {#mrs-rulesets}

在早期原版 Clash 时代，如果用户在配置中加载了包含五万条域名的传统 `.yaml` 或 `.txt` 文本规则集，每次启动软件或切换网络时，内核都需要耗费数秒钟解析文本并占用高达 80MB 至 150MB 的额外内存——这在电脑上或许感觉不明显，但在内存受限的路由器（如 256MB RAM 的硬路由）或 iOS 扩展进程（50MB 上限）上往往会导致直接崩溃闪退。

Mihomo（Clash.Meta）内核引入的 **`.mrs`（Mihomo Rule Set）二进制规则集格式**彻底解决了这一性能瓶颈。`.mrs` 格式预先将域名树（Trie）与 IP 前缀基数树（Radix Tree）编译为紧凑的二进制数据结构，客户端加载时无需重新解析文本语法，内存占用骤降 70% 以上，规则匹配耗时缩短至微秒级。当前活跃维护的 Clash Verge Rev、FlClash、OpenClash 与 Nikki 均已全面支持 `behavior: domain/ipcidr` 的 `.mrs` 规则集，这也是为什么我们强烈建议淘汰停更的旧版 Clash 客户端、升级至 Mihomo 生态的重要底层原因。

## 十七、Clash TUN 模式在 Windows / macOS / Linux 下的路由表原理 {#clash-tun-deep}

开启 Clash 的「系统代理（System Proxy）」后，浏览器虽然能翻墙，但终端里的 `git`、`npm`、`docker`、Python 脚本以及桌面端独立软件依然可能直连报错。原因在于系统代理只是在操作系统中写入一个 HTTP 端口地址，程序若不主动读取它就会直接走默认网卡。

而开启 **TUN 模式**后，Clash 内核会在操作系统网络层创建一张虚拟网卡（Windows 下通常基于 `Wintun` 驱动，macOS/Linux 下基于内核 `utun`/`tun` 接口），并在系统路由表中插入两条比默认网关 `0.0.0.0/0` 更精确的高优先级路由：`0.0.0.0/1` 与 `128.0.0.0/1`。根据“最长前缀匹配原则”，所有出站 IP 数据包都会优先被送入这张虚拟网卡，由 Mihomo 内核解包识别目标域名与端口，再按 `Rule` 规则分流决定是加密发往机场节点，还是直接放行至物理网卡。需要注意的是，由于创建虚拟网卡与修改系统路由表属于高权限内核操作，Windows 端必须在 Clash Verge Rev 设置中安装并开启「Service Mode（服务模式）」，Linux 端则需赋予核心二进制 `CAP_NET_ADMIN` 权限。

## 十八、iOS 端 Stash / Shadowrocket / Clash Mi 承接 Clash 订阅的差异 {#ios-clash-diff}

虽然 iOS 生态都能使用机场服务，但不同 App 对 Clash YAML 订阅的兼容程度存在明显差异：第一，**Stash** 与 **Clash Mi** 原生采用 Clash 规则语法，能够完整识别机场下发的 `proxy-groups`、嵌套策略组、Rule-Providers 与 Script 覆写，适合桌面端 Clash 重度用户实现规则无缝同步；第二，**Shadowrocket（小火箭）**虽然支持导入部分 Clash 配置文件与常规节点订阅，但其底层规则引擎采用的是独立语法（与 Surge 更为接近），复杂的 Mihomo 专属覆写脚本或 `.mrs` 规则无法直接在小火箭中生效，一般建议在小火箭中直接使用机场提供的通用 Base64/Shadowrocket 专属订阅链接；第三，**Karing** 与 **Hiddify** 基于 sing-box 内核，能够自动将导入的 Clash YAML 转换为内部配置运行，在美区 App Store 或 GitHub 均可免费获取，适合不打算付费购买 Stash/小火箭的苹果用户。

## 十九、Android 端 FlClash / Clash Meta for Android 与定制系统后台保活 {#android-clash-keepalive}

在安卓手机上运行 Clash 系客户端，软件本身的功能兼容性通常不是问题，最大的痛点在于**国产定制安卓系统（如 HyperOS / MIUI、ColorOS、OriginOS、MagicOS、HarmonyOS）为了延长续航而采取的激进后台冻结机制**。一旦手机息屏超过五分钟，系统可能会强制挂起 FlClash 或 Clash Meta for Android 的网络转发线程，导致切回浏览器或社交软件时需要等待数秒重连。

解决安卓端后台断流的三项标准设置是：1）在手机「设置 → 应用管理 → 电池优化」中，将代理客户端改为「无限制 / 允许后台高耗电」；2）打开系统「自启动管理」并允许其在后台弹出界面或关联启动；3）在近期任务多任务视图中下滑或点击锁头图标，将该客户端卡片**常驻锁定**，防止一键清理内存时误杀 VPN 服务进程。同时再次提醒：原版 Clash for Android 已停更，安卓端应仅从官方 GitHub Releases 下载 **FlClash** 或 **Clash Meta for Android**（或 sing-box 系的 Hiddify/Karing），并坚决远离 Google Play 商店中已被第三方控制的仿冒版 NekoBox。

## 二十、为什么“一键导入 Clash”按钮有时会失效？URL Scheme 原理解析 {#url-scheme-explained}

很多机场官网面板都提供了一个方便的「一键导入到 Clash」按钮，但用户点击后有时浏览器毫无反应，或者弹出“未找到可打开此链接的应用”。这背后的技术原理是浏览器的 **自定义 URL Scheme（如 `clash://install-config?url=...`）**：当您点击该按钮时，网页实际上是在尝试唤醒操作系统中注册了 `clash://` 协议头的桌面或手机软件，并把订阅链接作为参数传给它。

如果点击一键导入没反应，通常有三个原因：第一，您安装的客户端未在系统中成功注册 `clash://` 协议关联（例如绿色免安装压缩包解压版有时未写入注册表），或者同时安装了两款 Clash 系软件导致协议抢占；第二，部分浏览器安全策略会拦截从 HTTPS 网页直接跳转本地自定义协议；第三，机场官网的订阅域名在本地被干扰。此时**最稳妥的万能做法是点击「复制 Clash 订阅链接」**，然后手动打开 Clash Verge Rev 或 FlClash，进入「订阅 / Profiles」页面，把链接粘贴到输入框并点击导入，100% 不受浏览器唤醒限制。

## 二十一、看懂 `Subscription-Userinfo`：如何核对剩余流量、重置日与倍率？ {#sub-userinfo}

导入 Clash 订阅后，订阅卡片上通常会显示一根进度条，标明“已用 12.5GB / 总计 168GB · 距离重置还有 18 天”。这组数据并非客户端自己估算的，而是机场后台通过 HTTP 响应头中的 `Subscription-Userinfo: upload=...; download=...; total=...; expire=...` 实时下发给客户端的。

在日常使用中，有两项核对技巧能帮您避免流量争议：第一，每次切换高消耗任务后，点击一次客户端订阅卡片上的「刷新」按钮，即可从服务器拉取最新的已用字节数；如果发现下载了一个 2GB 的文件，面板上已用流量却增加了 4GB 或 6GB，说明您当前使用的节点大概率配置了 **2x 或 3x 流量倍率**（节点名称中通常会标明，而光速云极速版等 1x 节点则按实际流量 1:1 扣除）。第二，如果遇到“重置日到了但客户端进度条还没清零”，只需手动点击一次更新订阅即可同步最新周期配额。

## 二十二、无痛迁移指南：从停更的 Clash for Windows 迁移到 Clash Verge Rev {#cfw-migration}

如果您或身边的朋友至今还在电脑上使用早已停止维护的 Clash for Windows（CFW），强烈建议立刻花费五分钟完成向 **Clash Verge Rev** 的安全迁移，避免继续暴露在已知安全风险与旧内核协议不兼容的隐患中：

1. **导出保留资产**：打开旧版 CFW 的「Profiles」目录，记下您正在使用的机场订阅 URL（如果找不到原链接，直接登录机场官网后台重新复制最新的 Clash 订阅链接即可）；如果您曾写过 `Parsers` 预处理规则，将其文本备份至记事本。
2. **彻底关闭并卸载旧版 CFW**：先关闭 CFW 的 `System Proxy` 和 `Service Mode`，随后在系统托盘完全退出并卸载 CFW，确保本地 `7890` 端口与旧服务彻底释放。
3. **安装官方新版 Clash Verge Rev**：前往 Clash Verge Rev 官方 GitHub Releases 页面，根据系统下载最新安装包（Windows 选 `x64-setup.exe`，macOS 区分 `aarch64` 与 `x64`）。
4. **导入订阅并启用服务模式**：打开 Clash Verge Rev，在「订阅」页粘贴机场订阅链接并点击导入；如需终端或游戏代理，进入「设置 → 服务模式」点击安装启用后，即可在主页一键开启「TUN 模式」与「Rule 规则模式」，完成全部平滑迁移。

## 二十三、Clash 兼容机场深度延伸阅读与三级选题入口 {#clash-next-steps}

掌握了 Clash 第三方订阅的选型标准、YAML 结构、Override 覆写、Fake-IP 原理与多机场容灾配置后，您可以继续沿着以下路径深化实操：如果您希望把 Clash 订阅部署到家庭路由器上实现全屋设备透明代理，请前往同级专题 [OpenWrt 软路由透明代理专题](/clients/openwrt-router/)；如果您重点关注百元以内的年付 Clash 兼容套餐对比，请前往 [百元内年付轻量机场套餐专题](/pricing/annual-budget/)；如果您打算构建“主力专线 + 不限时备用包”的双活组合，请查看 [一次性不过期流量包专题](/pricing/onetime-traffic/) 与 [IEPL/IPLC 国际专线专题](/routes/iepl-iplc/)；而在日常导入订阅或开启 TUN 模式遇到任何报错时，请随时查阅 [订阅导入失败与断流排查专题](/guides/subscription-errors/) 或使用 [消费决策工具箱](/tools/) 自动匹配真实在档套餐。

## 二十四、Clash 规则关键字实战词典（从 `DOMAIN-SUFFIX` 到 `PROCESS-NAME`） {#clash-rule-keywords}

要真正驾驭支持第三方订阅的 Clash 机场，看懂配置文件里 `rules` 区块的常用规则关键字至关重要。以下梳理七类最核心的规则匹配语法及其执行优先级：

1. **`DOMAIN` 与 `DOMAIN-SUFFIX`（精确域名与后缀匹配）**：`DOMAIN,api.openai.com,AI-Node` 仅匹配完全一致的主机名；而 `DOMAIN-SUFFIX,openai.com,AI-Node` 则会匹配 `openai.com` 及其所有子域名（如 `chat.openai.com`、`auth.openai.com`），是日常编写分流规则使用率最高的关键字。
2. **`DOMAIN-KEYWORD`（域名关键词匹配）**：例如 `DOMAIN-KEYWORD,claude,AI-Node` 会命中所有 URL 域名中包含 `claude` 的站点。虽然书写方便，但容易误伤无关域名，建议仅在明确知道范围时使用。
3. **`GEOSITE` 与 `GEOIP`（社区分类规则库匹配）**：例如 `GEOSITE,cn,DIRECT` 与 `GEOIP,CN,DIRECT`。需要注意的是，`GEOIP` 规则在默认情况下会触发一次本地或远程 DNS 解析以获取目标域名的 IP 地址才能进行国家判断；为了避免不必要的 DNS 解析阻塞或泄漏，通常建议把 `GEOSITE` 与 `DOMAIN-SUFFIX` 规则放在 `GEOIP` 之前，并为不需要解析 IP 的规则加上 `no-resolve` 参数。
4. **`IP-CIDR` 与 `IP-CIDR6`（网段匹配）**：常用于精准放行公司内网网段、学校认证网关（如 `IP-CIDR,10.0.0.0/8,DIRECT,no-resolve`）或特定海外服务商的固定 IP 段。
5. **`PROCESS-NAME`（本地进程名称匹配）**：这是桌面端（Windows / macOS / Linux）与部分安卓端的杀手级特性。例如您可以直接指定 `PROCESS-NAME,cursor.exe,AI-Node` 或 `PROCESS-NAME,qbittorrent.exe,DIRECT`，强制让某一个软件进程的所有连接无视域名直接走指定策略，既能防止 P2P 下载软件偷跑机场流量，又能保证开发工具彻底受控。
6. **`MATCH`（兜底规则）**：位于整个 `rules` 列表的最后一行（如 `MATCH,Proxy`），所有前面未命中的海外冷门网站请求都会进入该兜底策略组。

## 二十五、Clash 自定义 DNS 区块深度解析：`nameserver` vs `fallback` vs `nameserver-policy` {#clash-dns-config}

除了分流规则外，Clash 配置文件中的 `dns` 区块往往是新手最不敢碰却又最影响打开速度的地方。在 Mihomo 内核中，三个核心 DNS 字段分工明确：`nameserver` 用于设置默认的基础 DNS 服务器（国内环境下通常填入阿里 `223.5.5.5` 或腾讯 `119.29.29.29` 的 DoH 地址，保证国内域名毫秒级解析）；`nameserver-policy` 允许按域名分类直接指定专用解析器（例如规定 `geosite:cn` 走国内 DNS，其余海外域名不经过国内 DNS）；而 `proxy-server-nameserver` 则专门负责解析机场节点服务器本身的域名（如果机场节点写的是域名而非纯 IP，必须靠这一项先解析出中转入口 IP 才能建立连接，切忌把 `proxy-server-nameserver` 设为必须翻墙才能连上的海外 DNS，否则会陷入“鸡生蛋、蛋生鸡”的死锁）。

## 二十六、Clash 兼容机场购买前必查的五项防踩坑清单 {#clash-prebuy-checklist}

在最终为支持第三方订阅的 Clash 机场付款前，建议按以下五点逐一核验：第一，确认目标品牌在 [品牌数据库](/brands/) 中的客户端模式为 `Both`，避开飞猫云、隐形人等仅专属客户端品牌；第二，留意快狸（仅限一次性订阅）与无忧链接（订阅政策存在历史冲突）的特殊边界条件；第三，核对套餐的流量重置周期，分清光速云轻量版（¥99/年 69GB/月）与小明 Cloud（365 天 600GB 年总量）的根本区别；第四，优先选择支持 1x 倍率且标注日本/新加坡/美国节点的品牌以便配置 AI 独立策略组；第五，首次购买一律从单月入门档起步实测两周，确认晚高峰表现符合预期后再考虑长周期升级。

## 二十七、Clash 第三方订阅高频问答（FAQ） {#clash-faq}

**1. 为什么同一个机场订阅，在 Clash Verge Rev 里能用，导入到老版 Clash for Windows 却报错？**
因为老版 Clash for Windows 内核停更已久，无法解析现代 VLESS-Reality、Hysteria 2 节点字段以及 Mihomo 专属的 `.mrs` 规则语法。请升级至活跃维护的 Clash Verge Rev 或 FlClash。

**2. 导入 Clash 订阅后，我应该把节点组选在“自动选择”还是“手动选择”？**
日常网页浏览与视频可使用 `url-test` 自动择优或 `fallback` 故障转移；但访问 ChatGPT、Claude、Gemini 等风控敏感的 AI 平台时，务必建立独立的 `AI` 策略组并设为 `select` 手动锁定单一日本或美国节点。

## 二十八、Clash 延迟测速参数（`url` / `interval` / `tolerance`）科学调优 {#clash-urltest-tuning}

在 Clash 的 `url-test` 自动选优策略组中，三个隐藏参数直接决定了您的日常切换手感与节点消耗：

- **测速目标地址（`url`）**：默认通常设置为 `https://www.gstatic.com/generate_204` 或 `http://cp.cloudflare.com/generate_204`。前者最贴近真实访问 Google/YouTube 的响应速度，后者则更适合验证 Cloudflare CDN 边缘响应。切忌把测速地址设为国内网站，否则测出的结果毫无参考价值。
- **测速间隔（`interval`）与延迟容差（`tolerance`）**：很多第三方规则模板喜欢把 `interval` 设为 `60` 秒、`tolerance` 设为 `10` 毫秒。这在真实使用中是非常糟糕的设定——这意味着每隔一分钟客户端就要向几十个节点同时发起一次 HTTPS 握手测速，只要香港 01 节点比香港 02 慢了 11 毫秒就会立刻强制断开现有长连接切换节点，导致正在下载的文件中断或网页突然刷新。科学的建议是将 `interval` 设为 **`300` 至 `600` 秒**，将 `tolerance` 放宽至 **`50` 至 `80` 毫秒**，让连接保持稳定不轻易抖动跳变。

## 二十九、Clash 域名嗅探（`sniffer`）与 IP 直连回退的救场作用 {#clash-sniffer}

在启用了 TUN 模式或透明代理时，部分桌面软件、游戏或手机 App 并非通过域名发起连接，而是直接向某个硬编码的海外 IP 地址发起 TCP/UDP 请求，或者由于应用内部缓存了旧 DNS 结果而跳过 Fake-IP 映射。此时如果没有开启域名嗅探，Clash 内核就只能看到一个孤立的 IP，无法命中 `DOMAIN-SUFFIX` 规则。Mihomo 内核的 **`sniffer`（流量嗅探）** 功能能够从建立连接瞬间的 TLS ClientHello（SNI 字段）或 HTTP Host 头中主动提取出真实的目标域名，随后重新交由规则引擎精准分流。同时，在 `sniffer` 中建议保留对 `skip-domain`（如 Apple 推送域名、常见国内直连加速域名）的豁免配置，避免对特殊证书校验应用造成干扰。

## 三十、Clash 兼容机场的长期订阅维护与跨站内链导航 {#clash-maintenance}

为了保持您的 Clash 客户端长期处于高效安全状态，建议养成每月一次的例行检查习惯：核对客户端（Clash Verge Rev / FlClash / Stash / OpenClash）是否为官方 GitHub 或 App Store 最新稳定版；清理冗余的测试配置档，避免残留未加密的订阅副本；定期回到 [33 家品牌数据库](/brands/) 与 [网络观测数据报告](/reports/) 核对所用服务商的档案状态与最新优惠条件，确保您的跨境网络配置始终清晰可控。

## 三十一、Clash 生态下的节点分组命名规范与负载均衡（`load-balance`）慎用原则 {#clash-load-balance}

许多初次编写 Clash 覆写脚本的进阶用户，喜欢把节点池放进 `load-balance`（负载均衡）策略组里，误以为“同时把五条香港节点并在一起用，下载速度就能叠加五倍”。实际上，这是一个极其危险的误区：首先，浏览器单次 TCP/HTTP 请求依然受限于单条连接的吞吐上限，轮询或散列负载均衡并不能把五条 100Mbps 的节点拼成一条 500Mbps 的超级通道；其次，当您使用需要登录鉴权的网站（例如银行后台、电商管理台、ChatGPT、Claude 或 GitHub 网页操作）时，`load-balance` 会导致您的每一次页面跳转甚至同一个网页里的不同 API 请求从完全不同的出口 IP 发出，瞬间触发目标站点的“IP 异常跳变风控”并强制踢出登录状态。因此，除了极少数纯静态资源并发爬虫或测试场景外，日常使用务必坚持使用 `select`（手动指定）、`url-test`（自动测速单选）或 `fallback`（故障转移单选）策略组。

## 三十二、Clash 第三方订阅与自建节点混合编排的最佳实践 {#clash-hybrid-nodes}

对于同时拥有少量自建海外 VPS 节点与商业机场订阅的技术人员而言，Clash YAML 的另一大魅力在于支持“自建落地 + 机场中转”或“商业订阅 + 自建原生节点”的混合编排。在本地主配置文件中，您可以把商业机场的专线节点作为主路由池放在 `proxies` 或 `proxy-providers` 中，再把自己手头仅有的 1 至 2 个纯净原生住宅 IP 节点单独定义为独立节点并放入 `AI-Native` 分组，甚至利用 Mihomo 内核支持的 **`dialer-proxy`（链式前置代理）** 参数，让您的本地设备先通过机场的高速 IEPL 专线抵达海外，再经由那台纯净原生 VPS 落地访问风控极其严苛的 AI 或金融平台。这种链式架构既克服了自建 VPS 公网直连晚高峰丢包的短板，又完美保留了独享原生 IP 的纯净声誉，堪称第三方订阅生态的最高阶玩法。

## 三十三、Clash 规则集性能监控、内存瘦身与路由器/手机端防崩溃技巧 {#clash-memory-tuning}

在配置完强大的规则分流后，许多用户往往忽视了客户端的长期内存占用监控。当您的 Clash Verge Rev 或 OpenClash 同时订阅了五六个包含数万条域名的外部规则集，又开启了详细的请求日志记录与持久化连接追踪时，内核的内存占用会持续攀升。对于 16GB 以上内存的桌面电脑这或许不是问题，但在仅有 256MB 至 512MB 内存的硬路由，或是内存上限被苹果系统死死卡在 50MB 以内的 iPhone 上，这就成了导致服务莫名中断的元凶。

要给 Clash 配置文件做一次彻底的内存瘦身，建议执行三项优化：第一，**优先选用 `.mrs` 二进制格式规则集**替代传统的 `.yaml` 文本列表；第二，**在 iOS 端（Stash / Clash Mi）与低配路由器上精简 GeoIP/GeoSite 体积**，或者开启 `geodata-mode: false` 配合精简版 `Country.mmdb` 数据库；第三，**定期关闭不必要的 `debug` 级别日志并限制并发测速线程数**。做到这三点，您的第三方 Clash 客户端就能在任何硬件平台上长期丝滑运行。

## 三十四、Clash 机场生态演进与第三方订阅长期使用守则 {#clash-longterm-rules}

最后总结三条 Clash 第三方订阅用户的长期守则：第一，永远把订阅链接视为高度敏感的个人凭据，不上传公共转换站、不发公开截图；第二，定期关注所用开源客户端（Clash Verge Rev、FlClash、OpenClash、Nikki）的官方 GitHub Releases，保持内核兼容最新 VLESS-Reality 与 Hysteria 2 特性；第三，定期回到 [品牌数据库](/brands/) 核对所用服务商的套餐变动与冲突状态，始终握有随时切换的自由。


## 三十五、Clash 订阅链接生命周期与长期运维 Checklist {#clash-lifecycle-checklist}

对于长期依赖 Clash / Mihomo 生态进行跨境办公、学术检索与 AI 协作的用户而言，把订阅导入客户端仅仅是起点，真正的稳定体验来自对订阅生命周期的规范化管理。我们建议每位用户建立一套季度级别的例行检查清单，涵盖安全、内核、规则与冗余四个维度。

1. **订阅链接凭据轮换与隔离**：永远不要在公共网页订阅转换器中输入您主力机场的原始订阅链接。如果因为调试或更换设备怀疑订阅链接可能发生泄露（例如在公共电脑、他人路由器或不明脚本中留存过配置），应立即登录服务商面板重置订阅 Token 或 UUID。重置后旧链接会即刻失效，您只需在自己的 Clash Verge Rev、FlClash 或 Shadowrocket 中更新一次新链接即可恢复服务，从而彻底阻断第三方盗用流量甚至触发账号风控的隐患。
2. **Mihomo 内核与 GeoIP/Rule-Set 数据库同步**：代理规则的精准度高度依赖 `geoip.dat`、`geosite.dat` 以及远程 `rule-provider` 的更新频率。建议在客户端设置中开启规则集每周自动更新，并在升级客户端版本后确认内核是否仍处于支持状态。对于 VLESS-Reality 与 Hysteria 2 节点，只有保持较新的 Mihomo 内核版本，才能完整继承拥塞控制优化与握手抗探测特性，避免因内核过旧导致新下发节点无法解析或直接报错跳过。
3. **多订阅聚合与故障转移组（Fallback / Load-Balance）实操**：不要把所有鸡蛋放在一个篮子里。最稳健的架构是在个人配置中保留“主力包月/包年订阅 + 备用不限时流量包”的双订阅结构。例如以光速云月付套餐（极速版或流光版）作为日常主线路池，同时在配置中挂载一档一次性不限时包（如致敬斯诺克 147 永久套餐或二猫云 100GB 不限时包）作为 `fallback` 兜底分组。当主线路在极端网络波动期间连续三次健康检查超时，客户端将在毫秒级自动把流量切换至备用节点，待主线路恢复后再无感切回，日常平时几乎不消耗备用包的珍贵流量。
4. **分流规则审计与直连兜底确认**：定期打开客户端的“连接（Connections）”实时监控面板，观察高频访问的国内网银、政务网站、微信与本地局域网地址是否准确命中 `DIRECT` 直连规则。如果发现国内应用误走代理节点，不仅会白白消耗您的计费流量，还会因为跨境回源延迟导致页面加载缓慢甚至触发银行 App 的异地风控拦截。同时，对于 ChatGPT、Claude 与 Gemini 等 AI 服务的域名，建议通过独立的策略组锁定为美国、新加坡或日本等纯净落地节点，禁止将其放入 `url-test` 自动测速切换组，以防 IP 频繁跳变引发账号封禁。
5. **跨平台配置备份与迁移规范**：在重装系统或更换手机之前，务必提前导出本地的 `Profiles` 配置文件、自定义覆写脚本（Script / Parser）以及规则集缓存。使用支持 WebDAV 同步的客户端（如 Clash Verge Rev 或 FlClash）时，请务必在第三方网盘中为同步目录启用独立密码或只读隔离，切勿将包含明文订阅 URL 的配置文件上传至公开 GitHub 仓库或公共 Gist。
