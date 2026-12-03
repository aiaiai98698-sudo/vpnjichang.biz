# 孤立页与点击深度审计报告（2026-12-03）

- **审计来源**：[site-url-inventory.csv](file:///c:/Users/Pro%20User/Desktop/vpnjichang.biz/reports/site-url-inventory.csv) 与 [internal-link-edges.csv](file:///c:/Users/Pro%20User/Desktop/vpnjichang.biz/reports/internal-link-edges.csv)（由 `npm run audit:links` 从 `dist/` 全量 91 个静态 HTML 页面提取并执行从 `/` 出发的 BFS 最短点击深度计算）。

## 核心指标汇总

| 指标 | 升级前基线 | 升级后实测 | 结论 |
| :--- | :--- | :--- | :--- |
| 静态输出页面总数 | `91` | `91` | 一致 |
| 正式可索引候选页数 | `89` | `89` | 一致（排除 `/404.html` 及非索引功能边界） |
| 从首页不可达页面数 | `0` | `0` | PASS |
| 无正文/专题入链页面数（`inboundContent === 0`） | `0` | `0` | PASS |
| 点击深度 `>= 4` 页面数 | `0` | `0` | PASS（全站核心页 `crawlDepth <= 3`） |
| 站内链接总边数 | `6,413` | `6,455` (`+42`) | 双向集群入链增强 |

## 双向集群关联修复明细

- **基线发现问题**：全站 8 个二级 Topic Hub 在基线检查中均未向下直接输出对应 12 篇三级长尾子文章的卡片链接（12/12 `L2 -> L3` 为 `false`）；且 6 篇深度品牌评测页缺少指向横向对比及预算专题的直接延伸入口。
- **本轮修复动作**：在全部 8 个二级 Topic Hub 及 6 篇品牌深度评测页面（位于正文容器外）部署 [TopicLinkStrip.astro](file:///c:/Users/Pro%20User/Desktop/vpnjichang.biz/src/components/TopicLinkStrip.astro)。
- **复验结果**：全部 12 组 `L2 <-> L3` 父子专题双向关联核验为 `ALL_BIDIRECTIONAL: true`。
