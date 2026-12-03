import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');

const secondaryTargets = [
  { url: '/recommend/clash-compatible/', name: '支持Clash第三方订阅机场专题', parent: '/recommend/', priority: 'S', threshold: 10000 },
  { url: '/pricing/annual-budget/', name: '百元内年付轻量机场套餐专题', parent: '/pricing/', priority: 'S', threshold: 10000 },
  { url: '/pricing/onetime-traffic/', name: '一次性不限时流量包专题', parent: '/pricing/', priority: 'A', threshold: 10000 },
  { url: '/routes/iepl-iplc/', name: 'IEPL与IPLC国际专线专题', parent: '/routes/', priority: 'S', threshold: 10000 },
  { url: '/clients/openwrt-router/', name: 'OpenWrt软路由透明代理专题', parent: '/clients/', priority: 'A', threshold: 10000 },
  { url: '/ai-streaming/chatgpt-claude-gemini/', name: 'AI专用节点与防风控专题', parent: '/ai-streaming/', priority: 'A', threshold: 10000 },
  { url: '/guides/subscription-errors/', name: '订阅导入失败与断流排查专题', parent: '/guides/', priority: 'A', threshold: 10000 },
  { url: '/knowledge/vless-trojan-hysteria2/', name: 'VLESS与Hysteria2协议选型专题', parent: '/knowledge/', priority: 'A', threshold: 10000 }
];

function extractTopicHanzi(html) {
  const matches = [...html.matchAll(/<([a-z0-9]+)[^>]*data-topic-content[^>]*>([\s\S]*?)<\/\1>/gi)];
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

  // Paragraph-level deduplication check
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

for (const t of secondaryTargets) {
  const relHtml = path.join(distDir, t.url.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(relHtml)) {
    results.push({ url: t.url, name: t.name, priority: t.priority, hasMarker: false, hanzi: 0, dedupHanzi: 0, deficit: t.threshold, status: 'NOT_BUILT' });
    allPassed = false;
    continue;
  }
  const html = fs.readFileSync(relHtml, 'utf-8');
  const { hanzi, dedupHanzi, hasMarker, duplicateBlocks } = extractTopicHanzi(html);
  const passed = hasMarker && dedupHanzi >= t.threshold && duplicateBlocks === 0;
  if (!passed) allPassed = false;
  results.push({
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
fs.writeFileSync(path.join(process.cwd(), 'reports/secondary-content-count.json'), JSON.stringify(results, null, 2), 'utf-8');

if (!allPassed) {
  console.log('Secondary audit: some Topic Hubs are not yet built or below 10,000 deduplicated effective Hanzi.');
  process.exitCode = 1;
} else {
  console.log('Secondary audit: ALL 8 Level-2 Topic Hubs >= 10,000 effective Hanzi!');
}
