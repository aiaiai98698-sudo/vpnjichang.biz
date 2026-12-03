import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');
const reportsDir = path.join(process.cwd(), 'reports');
fs.mkdirSync(reportsDir, { recursive: true });

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function fileToUrl(filePath) {
  const rel = path.relative(distDir, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function classifyPage(url) {
  if (url === '/') return { pageType: 'home', parentPillar: '/', parentTopic: null };
  if (url === '/404.html') return { pageType: 'error-404', parentPillar: '/', parentTopic: null };
  if (['/search/', '/sitemap/', '/disclosure/', '/tools/', '/reports/'].includes(url)) {
    return { pageType: url === '/tools/' ? 'tool' : 'utility', parentPillar: '/', parentTopic: null };
  }
  if (url.startsWith('/compare/')) return { pageType: 'brand-comparison', parentPillar: '/brands/', parentTopic: '/brands/' };
  if (url.startsWith('/brands/')) {
    return url === '/brands/'
      ? { pageType: 'pillar', parentPillar: '/', parentTopic: null }
      : { pageType: 'brand-profile', parentPillar: '/brands/', parentTopic: '/brands/' };
  }
  if (url.startsWith('/clients/')) {
    if (url === '/clients/') return { pageType: 'pillar', parentPillar: '/', parentTopic: null };
    if (url === '/clients/openwrt-router/') return { pageType: 'topic-hub', parentPillar: '/clients/', parentTopic: '/clients/' };
    if (url === '/clients/openwrt-2410-nikki-guide/') return { pageType: 'longtail-article', parentPillar: '/clients/', parentTopic: '/clients/openwrt-router/' };
    return { pageType: 'client-profile', parentPillar: '/clients/', parentTopic: '/clients/' };
  }
  const parts = url.split('/').filter(Boolean);
  if (parts.length === 1) return { pageType: 'pillar', parentPillar: '/', parentTopic: null };
  const topicMap = {
    '/recommend/clash-compatible/': 'topic-hub',
    '/pricing/annual-budget/': 'topic-hub',
    '/pricing/onetime-traffic/': 'topic-hub',
    '/routes/iepl-iplc/': 'topic-hub',
    '/ai-streaming/chatgpt-claude-gemini/': 'topic-hub',
    '/guides/subscription-errors/': 'topic-hub',
    '/knowledge/vless-trojan-hysteria2/': 'topic-hub'
  };
  if (topicMap[url]) return { pageType: 'topic-hub', parentPillar: `/${parts[0]}/`, parentTopic: `/${parts[0]}/` };
  const parentTopicMap = {
    '/recommend/guangsuyun-clash-verge-guide/': '/recommend/clash-compatible/',
    '/recommend/proprietary-vs-clash-clients/': '/recommend/clash-compatible/',
    '/recommend/multi-airport-fallback-rules/': '/recommend/clash-compatible/',
    '/pricing/guangsuyun-vs-xingdaomeng-annual/': '/pricing/annual-budget/',
    '/pricing/yearly-total-vs-monthly-reset/': '/pricing/annual-budget/',
    '/pricing/guangsuyun-147-onetime-analysis/': '/pricing/onetime-traffic/',
    '/pricing/monthly-vs-onetime-breakeven/': '/pricing/onetime-traffic/',
    '/routes/cn2-gia-as9929-cmin2-transit/': '/routes/iepl-iplc/',
    '/ai-streaming/cursor-cli-tun-proxy/': '/ai-streaming/chatgpt-claude-gemini/',
    '/guides/system-time-sync-timeout/': '/guides/subscription-errors/',
    '/knowledge/hysteria2-udp-qos-mobile/': '/knowledge/vless-trojan-hysteria2/'
  };
  return {
    pageType: 'longtail-article',
    parentPillar: `/${parts[0]}/`,
    parentTopic: parentTopicMap[url] || `/${parts[0]}/`
  };
}

function normalizeInternalUrl(rawHref, sourceUrl) {
  if (!rawHref || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') || rawHref.startsWith('javascript:')) {
    return null;
  }
  if (/^https?:\/\//i.test(rawHref)) {
    if (!rawHref.startsWith('https://vpnjichang.biz')) return null;
    rawHref = rawHref.replace(/^https:\/\/vpnjichang\.biz/i, '') || '/';
  }
  const [pathAndQuery, fragment = ''] = rawHref.split('#');
  const cleanPath = (pathAndQuery.split('?')[0] || '').trim();
  if (!cleanPath) {
    return { resolvedUrl: sourceUrl, fragment, isAsset: false };
  }
  if (/\.(xml|txt|css|js|svg|png|jpg|jpeg|webp|ico|json)$/i.test(cleanPath)) {
    return { resolvedUrl: cleanPath, fragment, isAsset: true };
  }
  let resolved = cleanPath;
  if (!resolved.startsWith('/')) {
    resolved = path.posix.resolve(sourceUrl.endsWith('/') ? sourceUrl : path.posix.dirname(sourceUrl), resolved);
  }
  if (!resolved.endsWith('/') && resolved !== '/404.html') {
    resolved += '/';
  }
  return { resolvedUrl: resolved, fragment, isAsset: false };
}

function classifyPlacement(html, index) {
  const before = html.slice(Math.max(0, index - 1800), index);
  const lastHeader = before.lastIndexOf('<header');
  const lastHeaderClose = before.lastIndexOf('</header>');
  if (lastHeader > lastHeaderClose) return 'nav';
  const lastFooter = before.lastIndexOf('<footer');
  const lastFooterClose = before.lastIndexOf('</footer>');
  if (lastFooter > lastFooterClose) return 'footer';
  if (before.includes('class="breadcrumb"') || before.includes('aria-label="面包屑"')) {
    const lastNav = before.lastIndexOf('<nav');
    const lastNavClose = before.lastIndexOf('</nav>');
    if (lastNav > lastNavClose) return 'breadcrumb';
  }
  if (before.lastIndexOf('topic-link-strip') > before.lastIndexOf('</section>')) return 'topic-strip';
  if (before.lastIndexOf('related-links-box') > before.lastIndexOf('</section>')) return 'related';
  if (before.lastIndexOf('data-pillar-body') > -1 || before.lastIndexOf('data-topic-content') > -1 || before.lastIndexOf('data-content-body') > -1) {
    return 'prose-or-body';
  }
  return 'page-card';
}

function csvEscape(val) {
  const s = String(val ?? '');
  if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

const htmlFiles = walkHtml(distDir);
const pages = new Map();
const rawHtmlByUrl = new Map();

for (const file of htmlFiles) {
  const url = fileToUrl(file);
  const html = fs.readFileSync(file, 'utf8');
  rawHtmlByUrl.set(url, html);
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const canonMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
  const robotsMatch = html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i);
  const meta = classifyPage(url);
  pages.set(url, {
    pageId: `P-${String(pages.size + 1).padStart(3, '0')}`,
    actualUrl: url,
    canonicalUrl: canonMatch ? canonMatch[1] : '',
    pageType: meta.pageType,
    parentPillar: meta.parentPillar,
    parentTopic: meta.parentTopic,
    title: titleMatch ? stripTags(titleMatch[1]) : '',
    h1: h1Match ? stripTags(h1Match[1]) : '',
    indexPolicy: robotsMatch && robotsMatch[1].includes('noindex') ? 'noindex' : 'index,follow',
    inboundAll: 0,
    inboundContent: 0,
    outboundAll: 0,
    outboundContent: 0,
    crawlDepth: url === '/' ? 0 : null
  });
}

const edges = [];
const adj = new Map();
for (const url of pages.keys()) adj.set(url, new Set());

for (const [sourceUrl, html] of rawHtmlByUrl.entries()) {
  const sourcePage = pages.get(sourceUrl);
  const aRegex = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = aRegex.exec(html)) !== null) {
    const rawHref = m[1];
    const norm = normalizeInternalUrl(rawHref, sourceUrl);
    if (!norm || norm.isAsset) continue;
    const anchorText = stripTags(m[2]).slice(0, 80);
    const placement = classifyPlacement(html, m.index);
    const targetPage = pages.get(norm.resolvedUrl);
    let status = 'valid';
    if (!targetPage) {
      status = 'broken-target';
    } else if (norm.fragment && norm.fragment !== 'top') {
      const targetHtml = rawHtmlByUrl.get(norm.resolvedUrl);
      if (!targetHtml.includes(`id="${norm.fragment}"`) && !targetHtml.includes(`id='${norm.fragment}'`)) {
        status = 'broken-anchor';
      }
    }
    const isContentEdge = ['prose-or-body', 'topic-strip', 'related', 'page-card'].includes(placement);
    edges.push({
      sourcePageId: sourcePage.pageId,
      sourceUrl,
      targetPageId: targetPage ? targetPage.pageId : 'MISSING',
      targetUrl: norm.resolvedUrl,
      rawHref,
      fragment: norm.fragment,
      anchorText,
      placement,
      status
    });
    if (targetPage && norm.resolvedUrl !== sourceUrl) {
      sourcePage.outboundAll++;
      targetPage.inboundAll++;
      if (isContentEdge) {
        sourcePage.outboundContent++;
        targetPage.inboundContent++;
      }
      adj.get(sourceUrl).add(norm.resolvedUrl);
    }
  }
}

// BFS from /
const queue = ['/'];
while (queue.length > 0) {
  const cur = queue.shift();
  const d = pages.get(cur).crawlDepth;
  for (const nxt of adj.get(cur) || []) {
    const p = pages.get(nxt);
    if (p && p.crawlDepth === null) {
      p.crawlDepth = d + 1;
      queue.push(nxt);
    }
  }
}

// Write CSVs
const urlRows = ['pageId,actualUrl,canonicalUrl,pageType,parentPillar,parentTopic,indexPolicy,crawlDepth,inboundAll,inboundContent,outboundAll,outboundContent,title,h1'];
for (const p of pages.values()) {
  urlRows.push([
    p.pageId, p.actualUrl, p.canonicalUrl, p.pageType, p.parentPillar, p.parentTopic || '',
    p.indexPolicy, p.crawlDepth === null ? 'UNREACHABLE' : p.crawlDepth,
    p.inboundAll, p.inboundContent, p.outboundAll, p.outboundContent, p.title, p.h1
  ].map(csvEscape).join(','));
}
fs.writeFileSync(path.join(reportsDir, 'site-url-inventory.csv'), urlRows.join('\n') + '\n', 'utf8');

const edgeRows = ['sourcePageId,sourceUrl,targetPageId,targetUrl,rawHref,fragment,anchorText,placement,status'];
for (const e of edges) {
  edgeRows.push([
    e.sourcePageId, e.sourceUrl, e.targetPageId, e.targetUrl,
    e.rawHref, e.fragment, e.anchorText, e.placement, e.status
  ].map(csvEscape).join(','));
}
fs.writeFileSync(path.join(reportsDir, 'internal-link-edges.csv'), edgeRows.join('\n') + '\n', 'utf8');

const indexablePages = [...pages.values()].filter((p) => p.indexPolicy === 'index,follow' && p.actualUrl !== '/404.html');
const brokenEdges = edges.filter((e) => e.status !== 'valid');
const unreachable = indexablePages.filter((p) => p.crawlDepth === null);
const zeroContentInbound = indexablePages.filter((p) => p.actualUrl !== '/' && p.inboundContent === 0);
const depthGe4 = indexablePages.filter((p) => p.crawlDepth !== null && p.crawlDepth >= 4);

console.log('=== SITE CONTENT & INTERNAL LINK AUDIT ===');
console.log({
  totalHtmlPages: pages.size,
  indexableCandidates: indexablePages.length,
  totalInternalEdges: edges.length,
  brokenEdges: brokenEdges.length,
  unreachableFromHome: unreachable.length,
  zeroContentInbound: zeroContentInbound.length,
  depthGe4: depthGe4.length
});
if (brokenEdges.length > 0) console.log('Broken edges sample:', brokenEdges.slice(0, 10));
if (zeroContentInbound.length > 0) console.log('Zero content-inbound pages:', zeroContentInbound.map((p) => p.actualUrl));
if (depthGe4.length > 0) console.log('Depth >= 4 pages:', depthGe4.map((p) => `${p.actualUrl} (d=${p.crawlDepth})`));
