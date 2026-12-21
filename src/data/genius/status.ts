// GENIUS Tracker — legal and regulatory status per coin. This file is HAND-MAINTAINED.
//
// Rules (enforced by validate.ts, which runs before every build):
//   1. Every `history` entry needs a date, field, value and an https source.
//   2. Each current value must equal the latest history entry for that field.
//      With no history for a field, the value must be the default
//      ("unknown" for route, "not_public" for application and waiver).
//   3. Values come only from the vocabulary in vocabulary.ts.
//
// How to update when the OCC register changes (check it on Jan 15 and Jan 18):
//   - Add a history entry {date, field, value, source, note}.
//   - Set the matching current field to the same value.
//   - Bump REGISTER_CHECKED in sources.ts.
//   - Commit. /genius/changelog updates itself from these entries.
//
// As of Dec 21, 2026 the OCC register lists only Anzens, Inc. and 1MONEY USA,
// Inc. (see filings.ts). No tracked issuer appears, so every application and
// waiver below is "not_public". We don't guess routes: a route stays "unknown"
// until the issuer or a regulator states it publicly.

import type { GeniusApplication, Route, StatusField, Waiver } from './vocabulary';
import { OCC_GENIUS_REGISTER } from './sources';

export interface StatusChange {
  date: string; // YYYY-MM-DD
  field: StatusField;
  value: Route | GeniusApplication | Waiver;
  source: string;
  note: string;
}

/** A dated, sourced fact about a coin that isn't a status change, such as a
 *  launch or a depeg. It shows on the changelog. */
export interface CoinEvent {
  date: string;
  note: string;
  source: string;
}

export interface CoinStatus {
  route: Route;
  genius_application: GeniusApplication;
  waiver: Waiver;
  /** Short sourced caveats shown on the coin's row (e.g. SoFiUSD's route). */
  notes: string[];
  history: StatusChange[];
  events: CoinEvent[];
}

// Starting point for every coin: nothing public yet.
function base(overrides: Partial<CoinStatus> = {}): CoinStatus {
  return {
    route: 'unknown',
    genius_application: 'not_public',
    waiver: 'not_public',
    notes: [],
    history: [],
    events: [],
    ...overrides,
  };
}

export const STATUS: Record<string, CoinStatus> = {
  USDC: base({
    notes: ['USDC issuance is reported to be moving to Circle New York Trust; not confirmed.'],
  }),
  RLUSD: base(),
  PYUSD: base(),
  USD1: base({
    notes: ['World Liberty Trust Company, N.A. (OCC conditional) plans to take over issuance from BitGo.'],
    events: [
      {
        date: '2026-11-28',
        note: 'USD1 traded as low as $0.94 on Binance before recovering to about $0.99.',
        source: 'https://cryptobriefing.com/world-liberty-financial-usd1-depeg-scrutiny/',
      },
      {
        date: '2026-12-02',
        note: 'OCC says it is looking into the USD1 depeg.',
        source: 'https://cointelegraph.com/news/occ-trump-usd1-world-liberty-scrutiny',
      },
    ],
  }),
  OUSD: base({
    notes: ['Bridge issues OUSD; Open Standard operates the network.'],
    events: [
      {
        date: '2026-09-30',
        note: 'Open USD (OUSD) launches. Bridge is the issuer of record.',
        source: 'https://apidocs.bridge.xyz/overview',
      },
    ],
  }),
  USDGO: base(),
  SOFID: base({
    notes: [
      'Issued directly by an insured national bank. GENIUS routes bank issuance through subsidiaries; the route is not public.',
    ],
  }),
  USDTB: base(),
  USAT: base(),
  CASH: base(),
  FIDD: base({
    events: [
      {
        date: '2026-02-04',
        note: 'Fidelity Digital Dollar (FIDD) launches, issued by Fidelity Digital Assets, N.A.',
        source: 'https://fortune.com/2026/01/28/fidelity-enters-crowded-stablecoin-field-with-new-fidd-token/',
      },
    ],
  }),
  MUSD: base(),
  GUSD: base(),
  USDP: base(),
  USDPT: base({
    events: [
      {
        date: '2026-05-04',
        note: 'Western Union launches USDPT on Solana, issued by Anchorage Digital Bank, N.A.',
        source:
          'https://www.theblock.co/news/markets/2026-05-04-western-union-launches-usdpt-stablecoin-anchorage-solana-399890',
      },
    ],
  }),

  // Offshore reference coins
  USDT: base({
    route: 'foreign_unregistered',
    notes: ['No Treasury comparability finding for any foreign regime has been published.'],
    history: [
      {
        date: '2026-12-21',
        field: 'route',
        value: 'foreign_unregistered',
        source: OCC_GENIUS_REGISTER,
        note: 'No foreign payment stablecoin issuer registration for Tether on the OCC register.',
      },
    ],
  }),
  USDG: base({
    notes: ['Issued by Paxos Digital Singapore under MAS supervision, not by the US Paxos entity.'],
  }),
};
