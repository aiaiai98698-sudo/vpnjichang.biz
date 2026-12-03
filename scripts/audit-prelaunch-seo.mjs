import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');
const reportsDir = path.join(process.cwd(), 'reports');
fs.mkdirSync(reportsDir, { recursive: true });

const SITE_URL = 'https://vpnjichang.biz';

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

const files = walkHtml(distDir);
const robotsPath = path.join(distDir, 'robots.txt');
const sitemapIndexPath = path.join(distDir, 'sitemap-index.xml');
const sitemap0Path = path.join(distDir, 'sitemap-0.xml');
const rssPath = path.join(distDir, 'rss.xml');
const htaccessPath = path.join(distDir, '.htaccess');

const sitemap0 = fs.existsSync(sitemap0Path) ? fs.readFileSync(sitemap0Path, 'utf8') : '';
const sitemapUrls = [...sitemap0.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const sitemapSet = new Set(sitemapUrls);

const errors = [];
const warnings = [];
const perUrl = [];

if (!fs.existsSync(robotsPath)) errors.push('Missing dist/robots.txt');
else {
  const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
  if (!robotsTxt.includes(`${SITE_URL}/sitemap-index.xml`)) errors.push('robots.txt missing canonical Sitemap URL');
  if (/Disallow:\s*\/\s*$/m.test(robotsTxt)) errors.push('robots.txt blocks entire site (Disallow: /)');
}
if (!fs.existsSync(sitemapIndexPath)) errors.push('Missing dist/sitemap-index.xml');
if (!fs.existsSync(sitemap0Path)) errors.push('Missing dist/sitemap-0.xml');
if (!fs.existsSync(rssPath)) warnings.push('Missing dist/rss.xml');
if (!fs.existsSync(htaccessPath)) warnings.push('Missing dist/.htaccess');

const seenTitles = new Map();
const seenDescs = new Map();

for (const file of files) {
  const url = fileToUrl(file);
  const html = fs.readFileSync(file, 'utf8');
  const expectedCanon = `${SITE_URL}${url}`;

  const titleMatches = [...html.matchAll(/<title>([\s\S]*?)<\/title>/gi)];
  const descMatches = [...html.matchAll(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/gi)];
  const canonMatches = [...html.matchAll(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/gi)];
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  const isNoindex = /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html);
  const hasOgTitle = /<meta[^>]+property=["']og:title["']/i.test(html);
  const hasPreviewLeak = /(href|content)=["']https?:\/\/(localhost|127\.0\.0\.1|[^"']*pages\.dev|[^"']*vercel\.app|jichangvpn\.club)/i.test(html);

  const urlErrors = [];
  if (titleMatches.length !== 1) urlErrors.push(`Expected 1 <title>, got ${titleMatches.length}`);
  if (descMatches.length !== 1) urlErrors.push(`Expected 1 description, got ${descMatches.length}`);
  if (canonMatches.length !== 1) urlErrors.push(`Expected 1 canonical, got ${canonMatches.length}`);
  else if (canonMatches[0][1] !== expectedCanon) {
    urlErrors.push(`Canonical mismatch: got ${canonMatches[0][1]}, expected ${expectedCanon}`);
  }
  if (h1Matches.length !== 1) urlErrors.push(`Expected 1 <h1>, got ${h1Matches.length}`);
  if (!hasOgTitle) urlErrors.push('Missing og:title');
  if (hasPreviewLeak) urlErrors.push('Contains preview/test domain reference');
  if (isNoindex && sitemapSet.has(expectedCanon)) urlErrors.push('noindex page included in sitemap-0.xml');
  if (!isNoindex && !sitemapSet.has(expectedCanon)) urlErrors.push('Indexable page missing from sitemap-0.xml');

  const jlds = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const j of jlds) {
    try {
      JSON.parse(j[1]);
    } catch (e) {
      urlErrors.push(`Invalid JSON-LD: ${e.message}`);
    }
  }

  const title = titleMatches[0]?.[1]?.trim() || '';
  const desc = descMatches[0]?.[1]?.trim() || '';
  if (title) {
    if (seenTitles.has(title)) urlErrors.push(`Duplicate title with ${seenTitles.get(title)}`);
    else seenTitles.set(title, url);
  }
  if (desc) {
    if (seenDescs.has(desc)) urlErrors.push(`Duplicate description with ${seenDescs.get(desc)}`);
    else seenDescs.set(desc, url);
  }

  if (urlErrors.length > 0) errors.push(`${url}: ${urlErrors.join('; ')}`);
  perUrl.push({
    url,
    canonical: canonMatches[0]?.[1] || '',
    noindex: isNoindex,
    inSitemap: sitemapSet.has(expectedCanon),
    jsonLdCount: jlds.length,
    status: urlErrors.length === 0 ? 'PASS' : 'FAIL',
    errors: urlErrors
  });
}

const report = {
  checkedAt: new Date().toISOString(),
  siteUrl: SITE_URL,
  totalHtmlPages: files.length,
  sitemapUrlCount: sitemapUrls.length,
  errorCount: errors.length,
  warningCount: warnings.length,
  status: errors.length === 0 ? 'LOCAL_PASS' : 'LOCAL_FAIL',
  errors,
  warnings,
  pages: perUrl
};

fs.writeFileSync(path.join(reportsDir, 'prelaunch-seo-validation.json'), JSON.stringify(report, null, 2), 'utf8');
console.log('=== PRELAUNCH SEO INFRASTRUCTURE AUDIT ===');
console.log({
  totalHtmlPages: report.totalHtmlPages,
  sitemapUrlCount: report.sitemapUrlCount,
  errorCount: report.errorCount,
  warningCount: report.warningCount,
  status: report.status
});
if (errors.length > 0) {
  console.error('Errors:', errors);
  process.exit(1);
}
