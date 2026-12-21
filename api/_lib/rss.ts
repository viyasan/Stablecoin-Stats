// Shared handler for GET /api/rss/coindesk and /api/rss/cointelegraph.
// Each feed has its own file in api/rss/ (a plain file per route, because Vercel
// did not route the dynamic api/rss/[feed].ts behind vercel.json's /api rewrite).
//
// Fetches a news RSS feed server-side and returns the raw XML.
// Why: browsers can't read these feeds directly. CoinTelegraph sends no CORS
// header, and the public allorigins.win proxy CoinDesk used now times out. When
// both failed, the site fell back to made-up headlines (removed in newsApi.ts).
//
// Only the feeds named in FEEDS can be fetched, so this is not an open proxy.
// The CDN caches each feed for 10 minutes; src/api/newsApi.ts parses the XML.
// In dev, vite.config.ts proxies the same paths straight to the feeds.

const FEEDS = {
  coindesk: 'https://www.coindesk.com/arc/outboundfeeds/rss',
  cointelegraph: 'https://cointelegraph.com/rss',
} as const;

export async function serveFeed(feed: keyof typeof FEEDS): Promise<Response> {
  const url = FEEDS[feed];
  if (!url) {
    return new Response('Unknown feed', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  }

  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'StablecoinStats/1.0 (+https://www.stablecoinstats.xyz)' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`${feed} responded ${res.status}`);
    const xml = await res.text();
    return new Response(xml, {
      status: 200,
      headers: {
        'Content-Type': 'application/rss+xml; charset=utf-8',
        'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=3600',
      },
    });
  } catch (err) {
    console.error(`[api/rss] ${feed}:`, err);
    // Short cache so a brief outage at the source doesn't stick at the CDN.
    return new Response('Feed unavailable', { status: 502, headers: { 'Cache-Control': 's-maxage=60' } });
  }
}
