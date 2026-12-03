import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');

const pillarTargets = [
  { url: '/recommend/', name: '机场推荐中心', priority: 'S', threshold: 10000 },
  { url: '/brands/', name: '品牌数据库', priority: 'S', threshold: 10000 },
  { url: '/pricing/', name: '套餐价格对比', priority: 'S', threshold: 10000 },
  { url: '/routes/', name: '线路与节点专题', priority: 'A', threshold: 10000 },
  { url: '/clients/', name: '客户端中心', priority: 'A', threshold: 10000 },
  { url: '/ai-streaming/', name: 'AI与流媒体专题', priority: 'A', threshold: 10000 },
  { url: '/guides/', name: '教程与故障诊断', priority: 'A', threshold: 10000 },
  { url: '/knowledge/', name: 'VPN与网络知识百科', priority: 'A', threshold: 10000 },
  { url: '/reports/', name: '网络观测数据报告', priority: 'B', threshold: 10000 }
];

function extractPillarHanzi(html) {
  // Match all data-pillar-body sections or fallback to main if none
  const matches = [...html.matchAll(/<([a-z0-9]+)[^>]*data-pillar-body[^>]*>([\s\S]*?)<\/\1>/gi)];
  let textSource = '';
  if (matches.length > 0) {
    textSource = matches.map((m) => m[2]).join('\n');
  } else {
    return { hanzi: 0, hasPillarMarker: false };
  }

  // Strip non-prose blocks: scripts, styles, svg, tables, code, pre, disclosure-note, toc
  const cleaned = textSource
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<table[\s\S]*?<\/table>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<code[\s\S]*?<\/code>/gi, '')
    .replace(/<div[^>]*class="[^"]*(?:disclosure-note|toc-nav|no-count)[^"]*"[^>]*>[\s\S]*?<\/div>/gi, '')
    .replace(/<p[^>]*class="[^"]*disclosure-note[^"]*"[^>]*>[\s\S]*?<\/p>/gi, '')
    .replace(/<[^>]+>/g, ' ');

  const hanChars = cleaned.match(/\p{Script=Han}/gu);
  return { hanzi: hanChars ? hanChars.length : 0, hasPillarMarker: true };
}

const results = [];
let allPassed = true;

for (const t of pillarTargets) {
  const relHtml = path.join(distDir, t.url.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(relHtml)) {
    results.push({ ...t, status: 'MISSING_HTML', hanzi: 0, deficit: t.threshold });
    allPassed = false;
    continue;
  }
  const html = fs.readFileSync(relHtml, 'utf-8');
  const { hanzi, hasPillarMarker } = extractPillarHanzi(html);
  const passed = hasPillarMarker && hanzi >= t.threshold;
  if (!passed) allPassed = false;
  results.push({
    url: t.url,
    name: t.name,
    priority: t.priority,
    hasPillarMarker,
    hanzi,
    threshold: t.threshold,
    deficit: Math.max(0, t.threshold - hanzi),
    status: passed ? 'PASS' : 'NEEDS_EXPANSION'
  });
}

console.table(results);
if (!allPassed) {
  console.log('Pillar audit: some core pillar pages are below 10,000 effective Hanzi.');
  process.exitCode = 1;
} else {
  console.log('Pillar audit: ALL 9 core pillar pages >= 10,000 effective Hanzi!');
}
