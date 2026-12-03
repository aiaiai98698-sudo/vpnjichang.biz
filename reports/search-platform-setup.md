# 搜索引擎平台接入与人工上线操作清单（vpnjichang.biz）

> 状态说明：本地静态构建与技术底座已全部就绪（`LOCAL_PASS`）；由于当前未提供线上服务器发布权限或各站长平台账户凭据，以下所有线上验证与提交动作标记为 **待人工执行**，不虚构任何验证码或已收录状态。

## 1. 生产环境部署与 HTTP 核验（上线第一步）

1. **构建并上传 `dist/` 目录**（包含 `dist/.htaccess`、`dist/robots.txt`、`dist/sitemap-index.xml`、`dist/sitemap-0.xml`、`dist/rss.xml`、`dist/pagefind/`）。
2. **线上 HTTP 状态与 301 重定向核验**（部署后在终端执行）：
   ```powershell
   curl -I http://vpnjichang.biz/
   curl -I https://www.vpnjichang.biz/
   curl -I https://vpnjichang.biz/
   curl -I https://vpnjichang.biz/robots.txt
   curl -I https://vpnjichang.biz/sitemap-index.xml
   curl -I https://vpnjichang.biz/non-existent-page-test/
   ```
   - 预期：`http://` 与 `https://www.` 返回 `301` 跳至 `https://vpnjichang.biz/`；`robots.txt` 与 `sitemap-index.xml` 返回 `200`；不存在路径返回 `404`（不返回首页 `200`）。

## 2. Google Search Console (GSC)

- **入口**：`https://search.google.com/search-console`
- **所有权验证**：推荐在域名 DNS 添加 Google 提供的 `TXT` 记录（域名资源 `vpnjichang.biz`），或将 Google 提供的 HTML 验证文件放入 `public/` 重新构建发布。
- **提交 Sitemap**：在左侧 `站点地图 (Sitemaps)` 输入 `https://vpnjichang.biz/sitemap-index.xml` 并提交。
- **重点 URL 检查**：提交后使用顶部“网址检查”抽检 `/`、`/brands/guangsuyun/`、`/compare/guangsuyun-vs-peers/` 与 `/clients/openwrt-2410-nikki-guide/`。

## 3. Bing Webmaster Tools（含可选 IndexNow）

- **入口**：`https://www.bing.com/webmasters`
- **所有权验证**：支持从 GSC 一键导入，或通过 DNS CNAME/TXT 及 `BingSiteAuth.xml` 文件验证。
- **提交 Sitemap**：提交 `https://vpnjichang.biz/sitemap-index.xml`。
- **IndexNow（可选）**：若需启用，请在 Bing 后台生成真实 key，将 `<key>.txt` 放入 `public/`，仅对后续实际变更的规范 URL 发起推送（勿对全站重复轰炸）。

## 4. 百度搜索资源平台 / 神马站长平台（按账号可用性核实）

- **百度搜索资源平台**（`https://ziyuan.baidu.com/`）：添加 `https://vpnjichang.biz`，按平台当下提供的文件验证 / Meta 标签 / CNAME 验证所有权后，检查可用的 Sitemap 或 API 提交配额。
- **神马站长平台**：仅在确认官方平台可用且取得真实 `shenma-site-verification` 验证信息时再填入 `BaseLayout.astro`；目前未填入任何假占位符。
