// GENIUS Tracker — OCC register filings, watchlist and key dates.
// Hand-maintained and sourced. Researched Dec 21, 2026.

import { OCC_GENIUS_REGISTER } from './sources';
import type { GeniusApplication, Waiver } from './vocabulary';

// ---------------------------------------------------------------------------
// Filings on the OCC GENIUS register by issuers we don't track as coins yet.
// Copied from the register tables on the OCC GENIUS Act page.
// ---------------------------------------------------------------------------
export interface RegisterFiling {
  received: string; // YYYY-MM-DD
  applicant: string;
  applicationType: 'License' | 'Registration';
  application: GeniusApplication;
  waiver: Waiver;
  source: string;
}

export const REGISTER_FILINGS: RegisterFiling[] = [
  { received: '2026-12-18', applicant: 'Anzens, Inc.', applicationType: 'License', application: 'pending', waiver: 'pending', source: OCC_GENIUS_REGISTER },
  { received: '2026-12-16', applicant: '1MONEY USA, Inc.', applicationType: 'License', application: 'pending', waiver: 'pending', source: OCC_GENIUS_REGISTER },
];

// ---------------------------------------------------------------------------
// Watchlist: announced or approved-to-build, not yet issuing. Never counted in totals.
// ---------------------------------------------------------------------------
export interface WatchItem {
  name: string;
  who: string;
  status: string;
  date: string; // YYYY-MM-DD of the latest milestone
  source: string;
}

export const WATCHLIST: WatchItem[] = [
  {
    name: 'PAYO-USD',
    who: 'Payoneer (PAYO Digital Bank)',
    status: 'OCC preliminary conditional approval for the trust bank; the coin has not launched.',
    date: '2026-11-20',
    source: 'https://www.payoneer.com/press/payoneer-receives-occ-conditional-approval-to-form-stablecoin-national-trust-bank/',
  },
  {
    name: 'Bank consortium dollar coin',
    who: '21 institutions incl. Goldman Sachs, Bank of America, Citi, Wells Fargo',
    status: 'Announced Sep 1, 2026; targets a first-half 2027 launch. JPMorgan is not a member.',
    date: '2026-09-01',
    source: 'https://www.bankingdive.com/news/bofa-wells-fargo-citi-back-upcoming-stablecoin-goldman-pnc-capital-one/829318/',
  },
  {
    name: 'USD1 issuer change',
    who: 'World Liberty Trust Company, N.A.',
    status: 'OCC conditional approval; plans to take over USD1 issuance from BitGo.',
    date: '2026-08-14',
    source: 'https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2026/cd1385.pdf',
  },
];

// ---------------------------------------------------------------------------
// Key dates. `approximate` marks dates that depend on regulator timing.
// ---------------------------------------------------------------------------
export interface KeyDate {
  date: string; // YYYY-MM-DD
  label: string;
  approximate?: boolean;
  source: string;
}

export const KEY_DATES: KeyDate[] = [
  { date: '2025-07-18', label: 'GENIUS Act signed into law', source: 'https://www.govinfo.gov/app/details/PLAW-119publ27' },
  { date: '2025-12-12', label: 'OCC conditionally approves five crypto national trust banks', source: 'https://www.occ.gov/news-issuances/news-releases/2025/nr-occ-2025-125.html' },
  { date: '2026-08-18', label: 'Treasury proposes rules on who may offer stablecoins in the US', source: 'https://www.federalregister.gov/documents/2026/08/18/2026-16796/genius-act-regulations-on-payment-stablecoin-issuance-offer-and-sale' },
  { date: '2026-09-24', label: 'Federal Reserve proposes its GENIUS rules (not yet final)', source: 'https://www.americanbanker.com/news/fed-proposes-stablecoin-rules-under-genius-act' },
  { date: '2026-10-21', label: 'OCC issues its final GENIUS rule', source: 'https://www.occ.treas.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html' },
  { date: '2026-12-10', label: 'FDIC approves its final GENIUS rule', source: 'https://theblock.co/news/regulation/2026-12-11-fdic-board-approves-final-rule-genius-act-454693' },
  { date: '2026-12-14', label: 'OCC opens GENIUS applications and waiver requests', source: 'https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-115.html' },
  { date: '2027-01-15', label: 'Practical waiver filing cutoff (Jan 18 is a federal holiday)', source: 'https://www.occ.treas.gov/news-issuances/bulletins/2026/bulletin-2026-51.html' },
  { date: '2027-01-18', label: 'GENIUS Act, OCC rule and FDIC rule take effect', source: 'https://www.occ.treas.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html' },
  { date: '2027-05-18', label: 'First 120-day OCC decisions due for applications complete on Jan 18', approximate: true, source: OCC_GENIUS_REGISTER },
  { date: '2028-07-18', label: 'Proposed date after which US platforms may not offer unpermitted stablecoins', source: 'https://www.federalregister.gov/documents/2026/08/18/2026-16796/genius-act-regulations-on-payment-stablecoin-issuance-offer-and-sale' },
];

/** GENIUS takes effect at midnight Eastern Time on Mon Jan 18, 2027.
 *  Eastern is UTC-5 in January (no daylight saving), so that is 05:00 UTC. */
export const GENIUS_EFFECTIVE_AT = '2027-01-18T05:00:00Z';
