// GENIUS Tracker — coin registry: which coins we track and how to fetch them.
//
// Coins are matched to DefiLlama by numeric id, NEVER by symbol. Symbols
// collide: DefiLlama id 19 is Gemini Dollar (GUSD) but id 306 is Gate USD,
// which also uses "GUSD". Ids were checked against
// https://stablecoins.llama.fi/stablecoins on Dec 21, 2026.
//
// Segments:
//   us_issued          — the issuer of record is a US-chartered or US-licensed
//                        entity. These count toward the "US-issued" totals.
//   offshore_reference — large dollar coins issued outside the US, shown for
//                        context and never counted in US totals.

export type Segment = 'us_issued' | 'offshore_reference';

export interface TrackedCoin {
  symbol: string; // unique within this registry; used as the key in status.ts
  name: string;
  brand: string; // the company whose name is on the token
  defillamaId: string; // DefiLlama returns ids as strings
  issuerSlug: string; // -> issuers.ts
  segment: Segment;
  /** The issuer's public reserve or attestation page, where one was verified. */
  reservesUrl?: string;
}

export const COINS: TrackedCoin[] = [
  { symbol: 'USDC', name: 'USD Coin', brand: 'Circle', defillamaId: '2', issuerSlug: 'circle', segment: 'us_issued', reservesUrl: 'https://www.circle.com/transparency' },
  { symbol: 'RLUSD', name: 'Ripple USD', brand: 'Ripple', defillamaId: '250', issuerSlug: 'standard-custody', segment: 'us_issued' },
  { symbol: 'PYUSD', name: 'PayPal USD', brand: 'PayPal', defillamaId: '120', issuerSlug: 'paxos', segment: 'us_issued', reservesUrl: 'https://www.paxos.com/transparency' },
  { symbol: 'USD1', name: 'World Liberty Financial USD', brand: 'World Liberty Financial', defillamaId: '262', issuerSlug: 'bitgo', segment: 'us_issued' },
  { symbol: 'OUSD', name: 'Open USD', brand: 'Open Standard', defillamaId: '443', issuerSlug: 'bridge', segment: 'us_issued', reservesUrl: 'https://reserves.bridge.xyz/ousd' },
  { symbol: 'USDGO', name: 'USDGO', brand: 'OSL', defillamaId: '347', issuerSlug: 'anchorage', segment: 'us_issued', reservesUrl: 'https://anchorage.com/platform/transparency-stablecoin-reserves' },
  { symbol: 'SOFID', name: 'SoFiUSD', brand: 'SoFi', defillamaId: '430', issuerSlug: 'sofi', segment: 'us_issued' },
  { symbol: 'USDTB', name: 'USDtb', brand: 'Ethena', defillamaId: '221', issuerSlug: 'anchorage', segment: 'us_issued', reservesUrl: 'https://anchorage.com/platform/transparency-stablecoin-reserves' },
  { symbol: 'USAT', name: 'USA₮', brand: 'Tether', defillamaId: '343', issuerSlug: 'anchorage', segment: 'us_issued', reservesUrl: 'https://anchorage.com/platform/transparency-stablecoin-reserves' },
  { symbol: 'CASH', name: 'CASH', brand: 'Phantom', defillamaId: '316', issuerSlug: 'bridge', segment: 'us_issued' },
  { symbol: 'FIDD', name: 'Fidelity Digital Dollar', brand: 'Fidelity', defillamaId: '348', issuerSlug: 'fidelity', segment: 'us_issued' },
  { symbol: 'MUSD', name: 'MetaMask USD', brand: 'MetaMask', defillamaId: '313', issuerSlug: 'bridge', segment: 'us_issued' },
  { symbol: 'GUSD', name: 'Gemini Dollar', brand: 'Gemini', defillamaId: '19', issuerSlug: 'gemini', segment: 'us_issued' },
  { symbol: 'USDP', name: 'Pax Dollar', brand: 'Paxos', defillamaId: '11', issuerSlug: 'paxos', segment: 'us_issued', reservesUrl: 'https://www.paxos.com/transparency' },
  { symbol: 'USDPT', name: 'USDPT', brand: 'Western Union', defillamaId: '386', issuerSlug: 'anchorage', segment: 'us_issued', reservesUrl: 'https://anchorage.com/platform/transparency-stablecoin-reserves' },

  // Offshore reference: shown for context, excluded from US totals.
  { symbol: 'USDT', name: 'Tether', brand: 'Tether', defillamaId: '1', issuerSlug: 'tether', segment: 'offshore_reference' },
  { symbol: 'USDG', name: 'Global Dollar', brand: 'Paxos', defillamaId: '286', issuerSlug: 'paxos-singapore', segment: 'offshore_reference', reservesUrl: 'https://www.paxos.com/transparency' },
];
