import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');

const thirdLevelTargets = [
  {
    id: 'REV-01',
    type: 'brand-review',
    url: '/brands/guangsuyun/',
    name: '光速云深度评测与套餐全解',
    parent: '/brands/',
    priority: 'S',
    threshold: 10000
  },
  {
    id: 'REV-02',
    type: 'brand-review',
    url: '/brands/yifanyun/',
    name: '一翻云深度评测与多协议消费决策指南',
    parent: '/brands/',
    priority: 'A',
    threshold: 10000
  },
  {
    id: 'REV-03',
    type: 'brand-review',
    url: '/brands/ermaoyun/',
    name: '二猫云深度评测与不限设备方案解析',
    parent: '/brands/',
    priority: 'A',
    threshold: 10000
  },
  {
    id: 'REV-04',
    type: 'brand-review',
    url: '/brands/weituyun/',
    name: '唯兔云深度评测与 IPLC 套餐拆解',
    parent: '/brands/',
    priority: 'A',
    threshold: 10000
  },
  {
    id: 'REV-05',
    type: 'brand-review',
    url: '/brands/weifeng/',
    name: '微风网络深度评测与价格口径核查指南',
    parent: '/brands/',
    priority: 'A',
    threshold: 10000
  },
  {
    id: 'REV-06',
    type: 'brand-review',
    url: '/brands/xingdaomeng/',
    name: '星岛梦深度评测与六年老牌方案拆解',
    parent: '/brands/',
    priority: 'A',
    threshold: 10000
  },
  {
    id: 'CMP-01',
    type: 'brand-comparison',
    url: '/compare/guangsuyun-vs-peers/',
    name: '光速云 vs 同价位第三方订阅专线品牌横向对比',
    parent: '/brands/',
    priority: 'S',
    threshold: 10000
  },
  {
    id: 'L3-01',
    type: 'longtail-article',
    url: '/recommend/guangsuyun-clash-verge-guide/',
    name: '光速云 Clash Verge Rev 一键导入与 AI 覆写规则实战',
    parent: '/recommend/clash-compatible/',
    priority: 'S',
    threshold: 10000
  },
  {
    id: 'L3-04',
    type: 'longtail-article',
    url: '/pricing/guangsuyun-vs-xingdaomeng-annual/',
    name: '光速云轻量版 ¥99/年 vs 星岛梦 ¥96/年深度账本对比',
    parent: '/pricing/annual-budget/',
    priority: 'S',
    threshold: 10000
  },
  {
    id: 'L3-07',
    type: 'longtail-article',
    url: '/pricing/guangsuyun-147-onetime-analysis/',
    name: '光速云致敬斯诺克 147 永久套餐（247GB）适用人群与单价测算',
    parent: '/pricing/onetime-traffic/',
    priority: 'A',
    threshold: 10000
  },
  {
    id: 'L3-13',
    type: 'longtail-article',
    url: '/ai-streaming/cursor-cli-tun-proxy/',
    name: 'Cursor IDE 与终端 CLI 走日本/新加坡/美国固定节点的 TUN 分流设置',
    parent: '/ai-streaming/chatgpt-claude-gemini/',
    priority: 'A',
    threshold: 10000
  },
  {
    id: 'L3-02',
    type: 'longtail-article',
    url: '/recommend/proprietary-vs-clash-clients/',
    name: '飞猫云、隐形人等专属客户端品牌为何无法导入 Clash？',
    parent: '/recommend/clash-compatible/',
    priority: 'B',
    threshold: 10000
  },
  {
    id: 'L3-03',
    type: 'longtail-article',
    url: '/recommend/multi-airport-fallback-rules/',
    name: '多机场订阅聚合与故障自动切换策略组编写指南',
    parent: '/recommend/clash-compatible/',
    priority: 'B',
    threshold: 10000
  },
  {
    id: 'L3-05',
    type: 'longtail-article',
    url: '/pricing/yearly-total-vs-monthly-reset/',
    name: '365天全年总流量 vs 每月重置年付的真实单价与风险差异',
    parent: '/pricing/annual-budget/',
    priority: 'B',
    threshold: 10000
  },
  {
    id: 'L3-08',
    type: 'longtail-article',
    url: '/pricing/monthly-vs-onetime-breakeven/',
    name: '低频用户买月付还是买 100GB 不限时包的年度盈亏平衡点',
    parent: '/pricing/onetime-traffic/',
    priority: 'B',
    threshold: 10000
  },
  {
    id: 'L3-09',
    type: 'longtail-article',
    url: '/routes/cn2-gia-as9929-cmin2-transit/',
    name: '电信 CN2 GIA、联通 AS9929 与移动 CMIN2 对机场中转的影响',
    parent: '/routes/iepl-iplc/',
    priority: 'B',
    threshold: 10000
  },
  {
    id: 'L3-11',
    type: 'longtail-article',
    url: '/clients/openwrt-2410-nikki-guide/',
    name: 'OpenWrt 24.10+ 安装 Nikki 透明代理完整前置条件检查',
    parent: '/clients/openwrt-router/',
    priority: 'B',
    threshold: 10000
  },
  {
    id: 'L3-15',
    type: 'longtail-article',
    url: '/guides/system-time-sync-timeout/',
    name: '系统时间偏差超过 60 秒导致全节点超时的原理与修复',
    parent: '/guides/subscription-errors/',
    priority: 'B',
    threshold: 10000
  },
  {
    id: 'L3-17',
    type: 'longtail-article',
    url: '/knowledge/hysteria2-udp-qos-mobile/',
    name: '移动宽带与校园网下 Hysteria 2 UDP 限速识别与切换指南',
    parent: '/knowledge/vless-trojan-hysteria2/',
    priority: 'B',
    threshold: 10000
  }
];

function extractArticleHanzi(html) {
  const matches = [...html.matchAll(/<([a-z0-9]+)[^>]*data-content-body[^>]*>([\s\S]*?)<\/\1>/gi)];
  if (matches.length === 0) {
    return { hanzi: 0, dedupHanzi: 0, hasMarker: false, duplicateBlocks: 0 };
  }
  const rawHtml = matches.map((m) => m[2]).join('\n');
  const cleaned = rawHtml
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<table[\s\S]*?<\/table>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<code[\s\S]*?<\/code>/gi, '')
    .replace(/<div[^>]*class="[^"]*(?:disclosure-note|toc-nav|no-count)[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '')
    .replace(/<p[^>]*class="[^"]*disclosure-note[^"]*"[^>]*>[\s\S]*?<\/p>/gi, '');

  const blocks = [...cleaned.matchAll(/<(p|li)[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map((b) => b[2].replace(/<[^>]+>/g, '').trim())
    .filter(Boolean);
  const seen = new Set();
  let duplicateBlocks = 0;
  const uniqueText = [];
  for (const blk of blocks) {
    if (blk.length > 30 && seen.has(blk)) {
      duplicateBlocks++;
    } else {
      seen.add(blk);
      uniqueText.push(blk);
    }
  }

  const allPlain = cleaned.replace(/<[^>]+>/g, ' ');
  const hanChars = allPlain.match(/\p{Script=Han}/gu);
  const dedupChars = uniqueText.join(' ').match(/\p{Script=Han}/gu);
  return {
    hanzi: hanChars ? hanChars.length : 0,
    dedupHanzi: dedupChars ? dedupChars.length : 0,
    hasMarker: true,
    duplicateBlocks
  };
}

const results = [];
let allPassed = true;

for (const t of thirdLevelTargets) {
  const relHtml = path.join(distDir, t.url.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(relHtml)) {
    results.push({
      id: t.id,
      type: t.type,
      url: t.url,
      name: t.name,
      priority: t.priority,
      hasMarker: false,
      hanzi: 0,
      dedupHanzi: 0,
      duplicateBlocks: 0,
      deficit: t.threshold,
      status: 'NOT_BUILT'
    });
    allPassed = false;
    continue;
  }
  const html = fs.readFileSync(relHtml, 'utf-8');
  const { hanzi, dedupHanzi, hasMarker, duplicateBlocks } = extractArticleHanzi(html);
  const passed = hasMarker && dedupHanzi >= t.threshold && duplicateBlocks === 0;
  if (!passed) allPassed = false;
  results.push({
    id: t.id,
    type: t.type,
    url: t.url,
    name: t.name,
    priority: t.priority,
    hasMarker,
    hanzi,
    dedupHanzi,
    duplicateBlocks,
    deficit: Math.max(0, t.threshold - dedupHanzi),
    status: passed ? 'PASS' : 'NEEDS_EXPANSION'
  });
}

console.table(results);
fs.mkdirSync(path.join(process.cwd(), 'reports'), { recursive: true });
fs.writeFileSync(
  path.join(process.cwd(), 'reports/third-level-content-audit.json'),
  JSON.stringify(results, null, 2),
  'utf-8'
);

const csvLines = [
  'id,type,url,priority,threshold,hanzi,dedupHanzi,duplicateBlocks,deficit,status',
  ...results.map((r) =>
    [r.id, r.type, r.url, r.priority, 10000, r.hanzi, r.dedupHanzi, r.duplicateBlocks, r.deficit, r.status].join(',')
  )
];
fs.writeFileSync(path.join(process.cwd(), 'reports/third-level-content-length.csv'), csvLines.join('\n') + '\n', 'utf-8');

if (!allPassed) {
  console.log('Third-level audit: some targets are not yet built or below 10,000 deduplicated effective Hanzi.');
  process.exitCode = 1;
} else {
  console.log('Third-level audit: ALL 6 Level-3 / Brand Review / Comparison targets >= 10,000 effective Hanzi!');
}
