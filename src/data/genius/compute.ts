// GENIUS Tracker — turns DefiLlama's stablecoin list into tracker rows and totals.
//
// This is a pure function (no fetching, no React), so the same code runs in
// three places: the /api/genius serverless function, the browser fallback in
// src/api/geniusApi.ts, and the unit tests. One implementation means the
// numbers can't drift between them.

import { COINS, type Segment } from './coins';

/** The subset of a DefiLlama `peggedAssets` entry that we read. */
export interface LlamaAsset {
  id: string;
  symbol: string;
  pegType: string;
  price?: number | null;
  circulating?: { peggedUSD?: number };
  circulatingPrevWeek?: { peggedUSD?: number };
  circulatingPrevMonth?: { peggedUSD?: number };
}

export interface TrackerRow {
  symbol: string;
  segment: Segment;
  /** null when DefiLlama didn't return this coin. The UI shows "—", never 0. */
  supply: number | null;
  change7d: number | null; // percent
  change30d: number | null; // percent
  price: number | null;
  /** Distance from $1 in basis points (1 bp = $0.0001). Negative = below $1. */
  pegBps: number | null;
  /** More than 50 bps from $1: shown with a warning flag. */
  pegFlag: boolean;
  /** More than 5% from $1 on a fiat-backed coin. We keep the value but label it
   *  "Unverified" until a second source confirms it (bad prices happen). */
  pegUnverified: boolean;
}

export interface TrackerTotals {
  usIssuedSupply: number;
  usIssuedPrevMonth: number;
  usIssuedChange30d: number | null;
  allUsdSupply: number;
  usIssuedShare: number | null; // percent of all USD-pegged supply
  usIssuedCount: number;
}

export interface TrackerData {
  rows: TrackerRow[];
  totals: TrackerTotals;
  /** Coins in our registry that DefiLlama didn't return this time. */
  missing: string[];
  fetchedAt: string; // ISO timestamp of the DefiLlama read
  stale: boolean; // true when served from the last-good cache after a failure
}

const PEG_FLAG_BPS = 50;
const PEG_UNVERIFIED = 0.05;

function pct(current: number, previous: number | undefined): number | null {
  if (!previous || previous <= 0) return null;
  return ((current - previous) / previous) * 100;
}

/**
 * Build tracker rows and totals from DefiLlama's `peggedAssets` array.
 * Throws if the payload is not the shape we expect (a schema change). The
 * caller then keeps serving the last good data instead of rendering nonsense.
 */
export function computeTracker(assets: unknown, fetchedAt: string): TrackerData {
  if (!Array.isArray(assets) || assets.length === 0) {
    throw new Error('DefiLlama response has no peggedAssets array');
  }
  const list = assets as LlamaAsset[];
  if (typeof list[0].id !== 'string' || !('circulating' in list[0])) {
    throw new Error('DefiLlama peggedAssets entries are missing expected keys (id, circulating)');
  }

  const byId = new Map(list.map((a) => [String(a.id), a]));

  // Denominator for "share": every USD-pegged coin DefiLlama tracks.
  let allUsdSupply = 0;
  for (const a of list) {
    if (a.pegType === 'peggedUSD') allUsdSupply += a.circulating?.peggedUSD ?? 0;
  }

  const missing: string[] = [];
  const rows: TrackerRow[] = COINS.map((coin) => {
    const a = byId.get(coin.defillamaId);
    const supply = a?.circulating?.peggedUSD;
    if (!a || typeof supply !== 'number') {
      // Keep the row (with blanks) rather than silently dropping a coin.
      missing.push(coin.symbol);
      return {
        symbol: coin.symbol,
        segment: coin.segment,
        supply: null,
        change7d: null,
        change30d: null,
        price: null,
        pegBps: null,
        pegFlag: false,
        pegUnverified: false,
      };
    }
    const price = typeof a.price === 'number' ? a.price : null;
    const pegBps = price === null ? null : Math.round((price - 1) * 10_000);
    return {
      symbol: coin.symbol,
      segment: coin.segment,
      supply,
      change7d: pct(supply, a.circulatingPrevWeek?.peggedUSD),
      change30d: pct(supply, a.circulatingPrevMonth?.peggedUSD),
      price,
      pegBps,
      pegFlag: pegBps !== null && Math.abs(pegBps) > PEG_FLAG_BPS,
      pegUnverified: price !== null && Math.abs(price - 1) > PEG_UNVERIFIED,
    };
  });

  // US-issued totals. 30-day change is computed on the coins that have a prior
  // month figure, so a newly launched coin doesn't inflate growth.
  let usIssuedSupply = 0;
  let usNow = 0;
  let usPrev = 0;
  let usIssuedCount = 0;
  for (const coin of COINS) {
    if (coin.segment !== 'us_issued') continue;
    usIssuedCount += 1;
    const a = byId.get(coin.defillamaId);
    const now = a?.circulating?.peggedUSD ?? 0;
    usIssuedSupply += now;
    const prev = a?.circulatingPrevMonth?.peggedUSD ?? 0;
    if (prev > 0) {
      usNow += now;
      usPrev += prev;
    }
  }

  return {
    rows,
    totals: {
      usIssuedSupply,
      usIssuedPrevMonth: usPrev,
      usIssuedChange30d: pct(usNow, usPrev),
      allUsdSupply,
      usIssuedShare: allUsdSupply > 0 ? (usIssuedSupply / allUsdSupply) * 100 : null,
      usIssuedCount,
    },
    missing,
    fetchedAt,
    stale: false,
  };
}
