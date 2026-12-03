<div align="center">

# VPN机场 · VPN Airport Atlas

**面向跨平台代理客户端、IEPL/IPLC 专线架构与机场套餐成本核验的静态知识图谱与决策站**

[![Astro](https://img.shields.io/badge/Astro-5.18-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vue](https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat-square&logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Pagefind](https://img.shields.io/badge/Pagefind-1.4-2563EB?style=flat-square)](https://pagefind.app/)
[![Canonical](https://img.shields.io/badge/Site-vpnjichang.biz-0F172A?style=flat-square)](https://vpnjichang.biz)

</div>

---

## 项目定位

`vpnjichang.biz` 基于 **Astro SSG + Vue + TypeScript + Pagefind** 构建，聚焦中文代理基础设施领域的透明信息整理、套餐单价核验、客户端选型与多设备工程化配置。

- **唯一规范主域**：`https://vpnjichang.biz`（`trailingSlash: 'always'`）
- **核心数据原则**：严格区分 `Vendor Data`（商家公开套餐表与价格）、`User Supplied Record`（用户非晚高峰文字记录，不作为独立实测排名依据）与 `Historical`（历史归档记录），不虚构测速排名与虚假评分。
- **全站内容规模**：共生成 **91 个静态页面**（含 9 个一级支柱页、8 个二级专题中心、12 篇三级长尾专题、6 篇核心品牌深度评测、1 篇横向对比专题、33 家品牌档案、22 款客户端档案与实用计算工具）。

---

## 内容与信息架构

```text
/ (首页)
├── /recommend/                         # 一级：机场推荐中心
│   ├── /recommend/clash-compatible/    # 二级：支持 Clash 第三方订阅专题
│   │   ├── /recommend/guangsuyun-clash-verge-guide/
│   │   ├── /recommend/proprietary-vs-clash-clients/
│   │   └── /recommend/multi-airport-fallback-rules/
├── /brands/                            # 一级：33 家品牌数据库（含 6 篇万字深度评测）
│   └── /compare/guangsuyun-vs-peers/   # 横向对比专题
├── /pricing/                           # 一级：套餐价格与成本比较
│   ├── /pricing/annual-budget/         # 二级：百元内年付轻量专题
│   │   ├── /pricing/guangsuyun-vs-xingdaomeng-annual/
│   │   └── /pricing/yearly-total-vs-monthly-reset/
│   └── /pricing/onetime-traffic/       # 二级：一次性不过期流量专题
│       ├── /pricing/guangsuyun-147-onetime-analysis/
│       └── /pricing/monthly-vs-onetime-breakeven/
├── /routes/                            # 一级：线路与节点专题
│   └── /routes/iepl-iplc/              # 二级：IEPL/IPLC 国际专线剖析
│       └── /routes/cn2-gia-as9929-cmin2-transit/
├── /clients/                           # 一级：22 款全平台客户端选型与安全中心
│   └── /clients/openwrt-router/        # 二级：OpenWrt 软路由透明代理部署
│       └── /clients/openwrt-2410-nikki-guide/
├── /ai-streaming/                      # 一级：AI 工具与流媒体防风控专题
│   └── /ai-streaming/chatgpt-claude-gemini/
│       └── /ai-streaming/cursor-cli-tun-proxy/
├── /guides/                            # 一级：教程与排障诊断中心
│   └── /guides/subscription-errors/
│       └── /guides/system-time-sync-timeout/
├── /knowledge/                         # 一级：VPN 与网络协议知识百科
│   └── /knowledge/vless-trojan-hysteria2/
│       └── /knowledge/hysteria2-udp-qos-mobile/
├── /tools/                             # 套餐单 GB 成本计算器与诊断工具
├── /search/                            # Pagefind 中文全站检索（noindex）
├── /sitemap/ & /disclosure/            # HTML 站点地图 & 商业披露与冲突记录
└── /rss.xml                            # RSS 订阅源
```

---

## 本地开发与常用命令

### 环境要求

- **Node.js** `>= 20`
- **npm** `>= 10`

### 安装与启动

```bash
npm install
npm run dev
```

### 生产构建与全量质检

```bash
# 生产构建（Astro SSG + Pagefind 中文索引）
npm run build

# 全量 QA 套件（构建 + 数据校验 + 内容/SEO/外链/搜索/工具/响应式）
npm run build:test

# 本地预览 dist/
npm run preview -- --port 4321 --host 127.0.0.1
```

### 自动化审计脚本

| 命令 | 说明 |
| :--- | :--- |
| `node scripts/audit-pillar-content.mjs` | 校验 9 个一级支柱页有效汉字（`>= 10,000`） |
| `node scripts/audit-secondary-content.mjs` | 校验 8 个二级专题页去重有效汉字（`>= 10,000`） |
| `node scripts/audit-third-level-content.mjs` | 校验 19 个三级长尾/对比/品牌深度评测去重有效汉字（`>= 10,000`） |
| `npm run audit:links` | 扫描 `dist/` 全部 91 页，验证内链图、可达性、点击深度与锚点有效性 |
| `npm run audit:prelaunch` | 上线前校验 Title/Description/H1/Canonical/Sitemap/Robots/JSON-LD |

---

## 目录结构

```text
.
├── astro.config.mjs          # Astro 5 配置（正式域名、尾斜杠、Sitemap 过滤）
├── public/                   # 静态资源、robots.txt、.htaccess、favicon
├── src/
│   ├── components/           # PillarProse（悬浮目录/回顶）、PromoActionCard、TopicLinkStrip 等
│   ├── content/              # 一/二/三级专题、品牌深度评测 Markdown 正文
│   ├── data/                 # brands.json / plans.json / clients.json / conflicts.json
│   ├── layouts/              # BaseLayout（统一 SEO Head、OG、JSON-LD）
│   ├── pages/                # 91 个静态路由页面入口
│   ├── styles/               # 设计令牌与全局样式（含移动端响应式防溢出）
│   └── utils/                # 数据读取与 SEO Schema 构建工具
├── scripts/                  # QA 套件与内容/内链/上线前审计脚本
├── data/keywords/            # 长尾关键词与归属映射表
└── reports/                  # 各类本地构建与审计报告输出
```

---

## 部署与搜索引擎接入

- 构建产物位于 `dist/`，随附 [public/.htaccess](public/.htaccess)（强制 HTTPS 与裸域 `301` 重定向、自定义 `404.html`、Pagefind WASM MIME 与缓存头）。
- 线上部署后的 `curl` 核验与 Google Search Console / Bing Webmaster Tools / 百度 / 神马接入清单详见 [reports/search-platform-setup.md](reports/search-platform-setup.md)。
