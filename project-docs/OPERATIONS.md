# OPERATIONS & QA WORKFLOW

## Automated Scripts (`package.json`)
- `npm run data:validate` — Validates JSON schemas, unique slugs, recordIds, displayOrder 1..14, and conflict logs.
- `npm run content:audit` — Audits brand/client/topic pages for required sections, disclosures, and no placeholder text.
- `npm run seo:audit` — Checks built HTML in `dist/` for unique titles, descriptions, H1s, canonicals, JSON-LD, and alt tags.
- `npm run links:audit` — Verifies internal links, affiliate link attributes (`nofollow sponsored noopener`), and zero broken routes.
- `npm run search:test` — Runs Pagefind indexing on `dist/` and tests Chinese search queries.
- `npm run tools:test` — Validates interactive calculator/matcher logic against `brands.json` and `plans.json`.
- `npm run responsive:test` — Verifies responsive CSS breakpoints and mobile navigation markup.
- `npm run build:test` — Runs full Astro build + Pagefind + sitemap/robots/RSS/htaccess checks.
