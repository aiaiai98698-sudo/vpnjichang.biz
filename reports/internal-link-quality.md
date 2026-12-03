# 站内链接质量与锚点审计报告（2026-12-03）

- **检查脚本**：`npm run audit:links` ([audit-site-content-links.mjs](file:///c:/Users/Pro%20User/Desktop/vpnjichang.biz/scripts/audit-site-content-links.mjs)) 与 `npm run links:audit` ([qa-suite.mjs](file:///c:/Users/Pro%20User/Desktop/vpnjichang.biz/scripts/qa-suite.mjs))。
- **全站静态 HTML 扫描范围**：91 个 `.html` 页面，`6,455` 条有效站内链接边，`75` 条商业推广链接（全部保留 `target="_blank" rel="nofollow sponsored noopener"`）。
- **失效目标（`broken-target`）**：`0` 条。
- **失效锚点（`broken-anchor`）**：`0` 条（全站目录与内文 `#id` 锚点经 `PillarProse.astro` `{#custom-id}` 解析与 `dist/` 核验 100% 匹配）。
- **规范化策略**：全站统一使用 `https://vpnjichang.biz` + 尾斜杠目录格式（仅 `/404.html` 例外）；外部推广链接原始 Hash、参数与大小写保持原样未修改。
