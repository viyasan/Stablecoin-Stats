// Post-build: write per-page HTML so link previews and search engines see the
// right title, description and image for each GENIUS page.
//
// Why: this site is a single-page app. Without this step every URL serves the
// same dist/index.html, so a shared /genius link on X or LinkedIn would show
// the homepage card. Crawlers don't run JavaScript, so they need the tags in the HTML.
//
// What: for each page below, copy dist/index.html to dist/<path>/index.html and
// swap the title, description, canonical URL, Open Graph and Twitter tags, and
// the JSON-LD. vercel.json routes each path to its file. The React app still
// loads and takes over as usual.
//
// Keep TITLES and DESCRIPTIONS in step with src/data/genius/pageMeta.ts.
// genius.test.ts checks that they match.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const SITE = 'https://www.stablecoinstats.xyz';
const DIST = 'dist';

export const PAGES = {
  '/genius': {
    title: 'US Stablecoin GENIUS Tracker: Supply, Peg & GENIUS Act Status | StablecoinStats',
    description:
      'Every US dollar stablecoin with its issuer of record, OCC charter, GENIUS Act application and waiver status, live supply and peg. Sourced and updated hourly.',
    image: `${SITE}/api/og?page=genius`,
    // Dataset markup helps search engines understand this is a sourced data table.
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: 'US Stablecoin GENIUS Tracker',
      description:
        'US dollar stablecoins with issuer of record, charter, GENIUS Act application and waiver status, circulating supply and peg deviation.',
      url: `${SITE}/genius`,
      creator: { '@type': 'Organization', name: 'StablecoinStats.xyz', url: SITE },
      isAccessibleForFree: true,
      keywords: ['GENIUS Act', 'stablecoins', 'OCC', 'USDC', 'PYUSD', 'RLUSD', 'stablecoin regulation'],
      isBasedOn: [
        'https://defillama.com/stablecoins',
        'https://www.occ.gov/topics/charters-and-licensing/genius-act/index-genius-act.html',
      ],
    },
  },
  '/genius/changelog': {
    title: 'GENIUS Tracker Changelog: Stablecoin Charter & Status Changes | StablecoinStats',
    description:
      'Dated, sourced log of OCC charter decisions, GENIUS Act filings and other status changes for US dollar stablecoins.',
    image: `${SITE}/api/og?page=genius`,
  },
  '/methodology': {
    title: 'Methodology: How the GENIUS Tracker Works | StablecoinStats',
    description:
      'How StablecoinStats defines US-issued stablecoins, where supply, peg and status data come from, how often it refreshes, and how corrections work.',
    image: `${SITE}/api/og?page=genius`,
  },
};

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Replace the content="" of one meta tag, failing loudly if the tag is missing,
 *  so a change to index.html can't silently break previews. */
function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender-meta: <meta ${attr}="${key}"> not found in index.html`);
  return html.replace(re, `$1${escapeAttr(value)}$2`);
}

export function renderPage(template, path, page) {
  const url = `${SITE}${path}`;
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(page.title)}</title>`);
  html = setMeta(html, 'name', 'title', page.title);
  html = setMeta(html, 'name', 'description', page.description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'property', 'og:title', page.title);
  html = setMeta(html, 'property', 'og:description', page.description);
  html = setMeta(html, 'property', 'og:image', page.image);
  html = setMeta(html, 'name', 'twitter:url', url);
  html = setMeta(html, 'name', 'twitter:title', page.title);
  html = setMeta(html, 'name', 'twitter:description', page.description);
  html = setMeta(html, 'name', 'twitter:image', page.image);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`);
  if (page.jsonLd) {
    html = html.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${JSON.stringify(page.jsonLd)}</script>`,
    );
  }
  return html;
}

// Run only when called as a script (the test imports PAGES without running this).
if (import.meta.url === `file://${process.argv[1]}`) {
  const template = readFileSync(join(DIST, 'index.html'), 'utf8');
  for (const [path, page] of Object.entries(PAGES)) {
    const out = join(DIST, path, 'index.html');
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, renderPage(template, path, page));
    console.log(`prerender-meta: wrote ${out}`);
  }
}
