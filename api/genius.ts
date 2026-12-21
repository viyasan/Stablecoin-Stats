// GET /api/genius — live supply and peg data for the GENIUS Tracker (/genius).
//
// How freshness works:
//   - The response carries `Cache-Control: s-maxage=3600`, so Vercel's CDN
//     serves one cached copy to everyone and calls this function at most about
//     once an hour. That gives an hourly refresh on any Vercel plan, without a cron.
//   - Each successful DefiLlama read is saved to Supabase (genius_cache) as the
//     "last good" copy.
//   - If DefiLlama fails, times out (10 s) or changes shape, we serve that last
//     good copy with `stale: true`. The page then shows "Data delayed. Last
//     updated <time>." We never send zeros or blanks as if they were real values.
//
// The math lives in src/data/genius/compute.ts and is shared with the browser
// fallback and the tests.

// Edge runtime, like api/og.tsx: Vercel bundles its imports. Node functions in this
// "type": "module" package load extensionless relative imports at runtime and crash
// (FUNCTION_INVOCATION_FAILED), which is what happened on first deploy.
export const config = { runtime: 'edge' };

import type { SupabaseClient } from '@supabase/supabase-js';
import { computeTracker, type TrackerData } from '../src/data/genius/compute';

// Supabase is optional here. It only holds the "last good" copy, so the tracker must
// work without it. supabase-server.ts creates its clients when it loads, and
// createClient throws if SUPABASE_URL is missing; a static import would crash this
// whole function. So load it lazily and treat any failure as "no cache".
async function getCache(): Promise<SupabaseClient | null> {
  try {
    const { supabaseAdmin } = await import('./_lib/supabase-server');
    return supabaseAdmin;
  } catch (err) {
    console.error('[genius] Supabase unavailable, running without the last-good cache:', err instanceof Error ? err.message : err);
    return null;
  }
}

// Set GENIUS_LLAMA_URL to a bad URL locally to test the outage path.
const DEFILLAMA_URL = process.env.GENIUS_LLAMA_URL || 'https://stablecoins.llama.fi/stablecoins?includePrices=true';
const TIMEOUT_MS = 10_000;

const FRESH_HEADERS = {
  'Content-Type': 'application/json',
  'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600',
};
// When serving stale data, cache only briefly so recovery shows up quickly.
const STALE_HEADERS = {
  'Content-Type': 'application/json',
  'Cache-Control': 'public, s-maxage=300',
};

async function fetchLive(): Promise<TrackerData> {
  const res = await fetch(DEFILLAMA_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`DefiLlama returned ${res.status}`);
  const body = (await res.json()) as { peggedAssets?: unknown };
  // computeTracker throws if the payload shape changed.
  return computeTracker(body.peggedAssets, new Date().toISOString());
}

export default async function handler(): Promise<Response> {
  try {
    const data = await fetchLive();
    if (data.missing.length) console.warn('[genius] coins missing from DefiLlama:', data.missing.join(', '));

    // Save the last good copy. A failed save must not break the response.
    const cache = await getCache();
    if (cache) {
      const { error } = await cache
        .from('genius_cache')
        .upsert({ id: 1, payload: data, fetched_at: data.fetchedAt });
      if (error) console.error('[genius] cache save failed:', error.message);
    }

    return new Response(JSON.stringify(data), { status: 200, headers: FRESH_HEADERS });
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Unknown error';
    console.error('[genius] live fetch failed, serving last good copy:', reason);

    const cache = await getCache();
    const row = cache
      ? (await cache.from('genius_cache').select('payload').eq('id', 1).maybeSingle()).data
      : null;
    if (row?.payload) {
      const stale: TrackerData = { ...(row.payload as TrackerData), stale: true };
      return new Response(JSON.stringify(stale), { status: 200, headers: STALE_HEADERS });
    }

    // No live data and no cache: say so plainly. The browser then tries
    // DefiLlama directly (see src/api/geniusApi.ts).
    return new Response(JSON.stringify({ error: reason }), {
      status: 503,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  }
}
