# 全站关键词归属与内耗治理审计（2026-12-03）

- **数据源**：[longtail-master.csv](file:///c:/Users/Pro%20User/Desktop/vpnjichang.biz/data/keywords/longtail-master.csv)（19 条已交付核心三级/评测/对比归属）、9 个一级支柱页、8 个二级专题中心、33 个品牌档案与 22 个客户端档案。
- **外部搜索数据边界**：当前仓库未接入 GSC / Bing Webmaster Tools API 导出数据，因此不编造搜索量、曝光、点击或 CTR 数值；本审计基于站内规范 URL 职责边界、Title/H1、章节结构与重复内容检测执行编辑级与程序级联合判断。

## 重点交叉候选组审查结论（全部采用 A 类独立保留 + 清晰边界）

1. **光速云商业评测 vs 同行对比 vs 套餐精算**：
   - `/brands/guangsuyun/`（品牌全档案与评测主体）
   - `/compare/guangsuyun-vs-peers/`（与一翻云/二猫云/唯兔云/微风/星岛梦横向对比）
   - `/pricing/guangsuyun-vs-xingdaomeng-annual/`（99元 vs 96元单一价格账本对比）
   - `/pricing/guangsuyun-147-onetime-analysis/`（147元/247GB 单一永久包深度精算）
   - **判定**：搜索意图、用户任务与数据粒度明确区分，保留各自独立 URL，并通过 `TopicLinkStrip` 与 `PromoActionCard` 形成清晰转化闭环。
2. **年付计费与盈亏平衡系列**：
   - `/pricing/annual-budget/`（二级百元内年付选型总览）
   - `/pricing/yearly-total-vs-monthly-reset/`（年度总额 vs 按月重置机制对比）
   - `/pricing/onetime-traffic/`（二级一次性不过期流量总览）
   - `/pricing/monthly-vs-onetime-breakeven/`（月付 vs 100GB 不限时盈亏平衡模型）
   - **判定**：无互相替代内容，全部通过 `dedupHanzi >= 10000` 且 `duplicateBlocks === 0` 检测。
3. **品牌档案实体页（33 家） vs 深度评测（6 家）**：
   - `guangsuyun`、`yifanyun`、`ermaoyun`、`weituyun`、`weifeng`、`xingdaomeng` 已完成 `>= 10,000` 字深度评测与单页章节整合；其余 27 家保持独立实体档案页（`entity-profile-only`），未拆分薄内容子页。
