import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const mode = process.argv[2] || 'all';
const root = process.cwd();
const distDir = path.join(root, 'dist');

function walkHtml(dir) {
  let out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(root, rel), 'utf-8'));
}

if (mode === 'data') {
  const brands = readJson('src/data/brands.json');
  const plans = readJson('src/data/plans.json');
  const clients = readJson('src/data/clients.json');
  const conflicts = readJson('src/data/conflicts.json');

  assert.equal(brands.length, 33, 'Expected 33 brands');
  assert.equal(new Set(brands.map((b) => b.slug)).size, 33, 'Duplicate brand slugs');
  assert.equal(new Set(brands.map((b) => b.recordId)).size, 33, 'Duplicate recordIds');

  const commercial = brands.filter((b) => b.displayOrder !== null);
  assert.equal(commercial.length, 14, 'Expected 14 commercial display brands');

  const gsy = brands.find((b) => b.slug === 'guangsuyun');
  assert.equal(gsy.promoUrl, 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y');
  assert.equal(gsy.promoCode, 'AMM');

  const kl = brands.find((b) => b.slug === 'kuaili');
  assert.equal(kl.promoUrl, 'https://work.kuailicloud.cc/#/?code=AiqyM8oG');

  for (const hSlug of ['yuzhouyun', 'lingdongyun', 'langwang', 'bianyuan']) {
    const hb = brands.find((b) => b.slug === hSlug);
    assert.equal(hb.status, 'Historical', `${hSlug} must be Historical`);
  }

  assert.ok(plans.length >= 100, 'Expected >= 100 active plans');
  assert.ok(clients.length >= 22, 'Expected >= 22 clients');
  assert.ok(conflicts.length >= 10, 'Expected >= 10 conflicts logged');
  console.log(`PASS [data:validate]: 33 brands, ${plans.length} plans, ${clients.length} clients, ${conflicts.length} conflicts verified.`);
}

if (mode === 'content') {
  const htmlFiles = walkHtml(distDir);
  assert.ok(htmlFiles.length >= 60, `Expected >= 60 built HTML pages, got ${htmlFiles.length}`);
  const brandFiles = htmlFiles.filter((f) => f.includes(`${path.sep}brands${path.sep}`) && !f.endsWith(`brands${path.sep}index.html`));
  assert.equal(brandFiles.length, 33, `Expected 33 brand pages, got ${brandFiles.length}`);

  for (const bf of brandFiles) {
    const html = fs.readFileSync(bf, 'utf-8');
    assert.ok(html.includes('Answer-First'), `Missing Answer-First in ${bf}`);
    assert.ok(html.includes('推广与来源披露'), `Missing disclosure in ${bf}`);
  }
  console.log(`PASS [content:audit]: ${htmlFiles.length} total HTML pages, 33 brand pages verified.`);
}

if (mode === 'seo') {
  const htmlFiles = walkHtml(distDir);
  const titles = new Set();
  const descs = new Set();
  for (const f of htmlFiles) {
    const html = fs.readFileSync(f, 'utf-8');
    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
    const h1Match = html.match(/<h1[^>]*>/);
    const canonMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
    assert.ok(titleMatch, `Missing <title> in ${f}`);
    assert.ok(descMatch, `Missing meta description in ${f}`);
    assert.ok(h1Match, `Missing <h1> in ${f}`);
    assert.ok(canonMatch, `Missing canonical in ${f}`);
    assert.ok(html.includes('application/ld+json'), `Missing JSON-LD in ${f}`);
    titles.add(titleMatch[1]);
    descs.add(descMatch[1]);
  }
  assert.equal(titles.size, htmlFiles.length, 'Duplicate <title> detected');
  assert.ok(fs.existsSync(path.join(distDir, 'sitemap-index.xml')), 'Missing sitemap-index.xml');
  assert.ok(fs.existsSync(path.join(distDir, 'robots.txt')), 'Missing robots.txt');
  assert.ok(fs.existsSync(path.join(distDir, 'rss.xml')), 'Missing rss.xml');
  assert.ok(fs.existsSync(path.join(distDir, '.htaccess')), 'Missing .htaccess');
  console.log(`PASS [seo:audit]: ${htmlFiles.length} unique titles, canonicals, JSON-LD, sitemap-index.xml, robots.txt, rss.xml, .htaccess verified.`);
}

if (mode === 'links') {
  const htmlFiles = walkHtml(distDir);
  let checkedInternal = 0;
  let checkedAff = 0;
  for (const f of htmlFiles) {
    const html = fs.readFileSync(f, 'utf-8');
    const hrefs = [...html.matchAll(/<a\s+[^>]*href="([^"]+)"[^>]*>/g)];
    for (const m of hrefs) {
      const tag = m[0];
      const href = m[1];
      if (href.startsWith('https://') && (href.includes('aff') || href.includes('code=') || href.includes('xiaomingtg'))) {
        assert.ok(tag.includes('nofollow') && tag.includes('sponsored'), `Affiliate link missing rel attributes in ${f}: ${href}`);
        checkedAff++;
      } else if (href.startsWith('/') && !href.startsWith('//') && !href.includes('#')) {
        const clean = href.split('?')[0];
        if (clean === '/rss.xml' || clean === '/favicon.svg') continue;
        const candidate1 = path.join(distDir, clean, 'index.html');
        const candidate2 = path.join(distDir, clean);
        assert.ok(fs.existsSync(candidate1) || fs.existsSync(candidate2), `Broken internal link in ${f}: ${href}`);
        checkedInternal++;
      }
    }
  }
  console.log(`PASS [links:audit]: ${checkedInternal} internal links & ${checkedAff} affiliate links verified.`);
}

if (mode === 'search') {
  const pfDir = path.join(distDir, 'pagefind');
  assert.ok(fs.existsSync(path.join(pfDir, 'pagefind.js')), 'Missing pagefind.js');
  assert.ok(fs.existsSync(path.join(pfDir, 'pagefind-ui.js')), 'Missing pagefind-ui.js');
  const pagefind = await import('file://' + path.join(pfDir, 'pagefind.js').replace(/\\/g, '/'));
  // Verify pagefind entry meta exists
  assert.ok(fs.existsSync(path.join(pfDir, 'pagefind-entry.json')), 'Missing pagefind-entry.json');
  const entry = JSON.parse(fs.readFileSync(path.join(pfDir, 'pagefind-entry.json'), 'utf-8'));
  assert.ok(entry.languages && entry.languages['zh-cn'], 'Missing zh-cn Pagefind index');
  console.log(`PASS [search:test]: Pagefind zh-cn index verified (${entry.languages['zh-cn'].page_count} pages indexed).`);
}

if (mode === 'tools') {
  const plans = readJson('src/data/plans.json');
  const gsyLight = plans.find((p) => p.brandSlug === 'guangsuyun' && p.planName.includes('轻量版'));
  assert.equal(gsyLight.priceCNY, 99);
  assert.equal(gsyLight.trafficGB, 69);
  assert.equal(gsyLight.monthlyEquivalentCNY, 8.25);

  const gsy147 = plans.find((p) => p.brandSlug === 'guangsuyun' && p.planName.includes('147'));
  assert.equal(gsy147.priceCNY, 147);
  assert.equal(gsy147.trafficGB, 247);
  assert.equal(gsy147.isOnetime, true);
  console.log('PASS [tools:test]: Plan calculation boundaries and real DB values verified.');
}

if (mode === 'responsive') {
  const globalCss = fs.readFileSync(path.join(root, 'src/styles/global.css'), 'utf-8');
  const headerAstro = fs.readFileSync(path.join(root, 'src/components/SiteHeader.astro'), 'utf-8');
  assert.ok(globalCss.includes('@media (max-width: 768px)'), 'Missing mobile breakpoint in global.css');
  assert.ok(headerAstro.includes('mobileMenuBtn') && headerAstro.includes('mobileDrawer'), 'Missing mobile menu drawer');
  console.log('PASS [responsive:test]: Responsive breakpoints and mobile navigation drawer verified.');
}
