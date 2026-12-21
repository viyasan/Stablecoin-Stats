// useGeniusTracker — live supply and peg data for /genius.
//
// Where the data comes from, in order:
//   1. /api/genius: our serverless route, cached hourly at Vercel's CDN, with a
//      last-good fallback in Supabase. This is the normal path in production.
//   2. DefiLlama directly from the browser, computed with the same function.
//      This is used in local dev (Vite doesn't run /api routes) and as a backstop
//      if /api/genius itself is unreachable.
// If both fail, `error` is set and the page shows a retry button. It never
// shows invented numbers.

import { useCallback, useEffect, useState } from 'react';
import { computeTracker, type TrackerData } from '../data/genius';

const isDev = import.meta.env.DEV;
// In dev, Vite proxies /api/llama-stablecoins to DefiLlama (see vite.config.ts).
const LLAMA_URL = `${isDev ? '/api/llama-stablecoins' : 'https://stablecoins.llama.fi'}/stablecoins?includePrices=true`;

/** Data older than this shows the "Data delayed" banner (brief §6.4). */
export const DELAYED_AFTER_MS = 3 * 60 * 60 * 1000;

async function fromApi(): Promise<TrackerData> {
  const res = await fetch('/api/genius');
  if (!res.ok) throw new Error(`/api/genius returned ${res.status}`);
  const body = await res.json();
  if (!body?.rows || !body?.totals) throw new Error('/api/genius returned an unexpected payload');
  return body as TrackerData;
}

async function fromDefiLlama(): Promise<TrackerData> {
  const res = await fetch(LLAMA_URL);
  if (!res.ok) throw new Error(`DefiLlama returned ${res.status}`);
  const body = (await res.json()) as { peggedAssets?: unknown };
  return computeTracker(body.peggedAssets, new Date().toISOString());
}

export function useGeniusTracker() {
  const [data, setData] = useState<TrackerData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      let result: TrackerData;
      if (isDev) {
        result = await fromDefiLlama();
      } else {
        try {
          result = await fromApi();
        } catch (apiErr) {
          console.warn('[genius] /api/genius failed, trying DefiLlama directly', apiErr);
          result = await fromDefiLlama();
        }
      }
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load tracker data'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { data, isLoading, error, refetch: load };
}

/** True when the page should show "Data delayed. Last updated <time>". */
export function isDataDelayed(data: TrackerData, now: number = Date.now()): boolean {
  return data.stale || now - new Date(data.fetchedAt).getTime() > DELAYED_AFTER_MS;
}
