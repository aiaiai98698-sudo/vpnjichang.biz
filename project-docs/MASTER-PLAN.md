# VPN机场 (vpnjichang.biz) — MASTER PLAN

## 1. Project Identity
- **Domain**: `https://vpnjichang.biz`
- **Brand**: VPN机场 / VPN Airport Atlas
- **Primary Commercial Brand**: 光速云 (`https://sahude.gsyvipaff.com/#/?code=keqgvT5Y`, Promo Code: `AMM`)
- **TG Contact**: `@XXFF555333`
- **Architecture**: Astro + TypeScript + Markdown/MDX + Vue (on-demand interactive tools) + Pagefind + Apache static deployment

## 2. Three Content Systems & Entity Separation
1. **机场与代理服务中心** (`/recommend/`, `/brands/`, `/pricing/`, `/routes/`, `/ai-streaming/`)
2. **网络技术与客户端知识中心** (`/clients/`, `/guides/`, `/knowledge/`)
3. **VPN与网络服务消费决策中心** (`/tools/`, `/reports/`, `/disclosure/`)

Strict entity distinction: Traditional Commercial VPN vs. Airport Subscription Service vs. Proxy Client Software vs. Network Protocol vs. Game Accelerator.

## 3. Data Integrity & Source Audit Findings
- **Total Brand Records**: 33 (Record IDs `01` through `33`)
- **Commercial Display List**: 14 brands (`displayOrder` 1–14, despite original heading saying "第一主推＋12家重点推荐"). Note: `小明 Cloud` is #14 in the top list and #11 in the detailed archive; `光年梯` is #11 in the top list and #19 in the detailed archive; `快狸` is #12 in the top list and #13 in the detailed archive (`recordId: 33`); `二猫云` is #13 in the top list and #12 in the detailed archive. We preserve `recordId`, `entityId`, `slug`, `displayOrder`, `editorialRank` (null/independent, never equated to commercial order), and `status` separately.
- **Historical Archives**: `宇宙云` (#16), `灵动云` (#31), `浪网` (#32), `边缘节点` (#33 in file order, record #33 is 快狸 in original numbering) — all marked `Historical` and excluded from current active price rankings.
- **Known Conflicts Recorded in `conflicts.json`**:
  - `光速云`: 7 plans in `推广机场品牌清单.txt` vs 4 plans highlighted in `主推光速云品牌信息.txt` (both sources preserved; `247GB` is one-time total, `69GB/月` is annual-paid monthly reset, custom plan `¥680/月` dedicated IP/bandwidth not applied to standard plans).
  - `微风网络`: Detailed table `137元/年 100GB/月` vs old summary `7元/月 50GB` (historical).
  - `隐形人`: Detailed table `24元/月 144GB` vs old summary `100GB/月`; promo codes `yxr888` & `moon80`.
  - `U1S1`: Old intro mentions `1000GB 一次性` not present in current plan table.
  - `无忧链接`: Old summary vs exclusive-client-only policy in detailed text.
  - `Firefly`: Two promo links (`2n7VURre` and `jTp9wSgZ`) + 2026-08-09 historical multi-cycle plans.
  - `灵猫网络`: Detailed table `25元/月 150GB` vs old summary `19元/月`; promo codes `lmao888` & `lingmao`.
  - `快狸`: Corrected duplicate `https://https://` prefix to `https://work.kuailicloud.cc/#/?code=AiqyM8oG`; annual `120元/30GB` reset cycle unspecified.
  - `云界线`: Two promo codes (`aycnwNUi` and `HBaZ91c6`), original URL without `#` preserved.
  - `环球梯`: Original URL without `#` preserved.
