// GENIUS Tracker — issuers of record.
//
// The "issuer of record" is the legal entity that mints and redeems the coin,
// which is often NOT the brand on the token. Example: Tether's USAT is issued
// by Anchorage Digital Bank, N.A.; PayPal's PYUSD by Paxos Trust Company, N.A.
//
// `charter` describes the issuing entity itself. `groupCharter` records a
// separate federal charter held by a sister company (e.g. Circle's national
// trust bank holds reserves, but USDC is still issued by Circle Internet
// Financial, LLC). Both are sourced. Researched Dec 21, 2026.

import type { Charter } from './vocabulary';
import { OCC_ACTIVE_BANKS_LIST } from './sources';

export interface GroupCharter {
  entity: string;
  charter: Charter;
  note: string;
  source: string;
}

export interface IssuerEvent {
  date: string; // YYYY-MM-DD
  note: string;
  source: string;
}

export interface Issuer {
  slug: string;
  legalName: string;
  shortName: string;
  charter: Charter;
  charterNote: string;
  charterSource: string;
  groupCharter?: GroupCharter;
  /** Dated charter milestones. They feed /genius/changelog. */
  events: IssuerEvent[];
}

const OCC_CONDITIONALS_DEC_2025 =
  'https://www.occ.gov/news-issuances/news-releases/2025/nr-occ-2025-125.html';

export const ISSUERS: Issuer[] = [
  {
    slug: 'circle',
    legalName: 'Circle Internet Financial, LLC',
    shortName: 'Circle',
    charter: 'state_licensed',
    charterNote: 'USDC Terms name Circle Internet Financial, LLC as the US issuer.',
    charterSource: 'https://www.circle.com/legal/usdc-terms',
    groupCharter: {
      entity: 'First National Digital Currency Bank, N.A. (Circle National Trust)',
      charter: 'occ_active',
      note:
        'Final OCC approval Jul 10, 2026. Circle New York Trust (NYDFS trust charter, Jul 31, 2026) is reported as the future USDC issuer; that move is not confirmed.',
      source: OCC_ACTIVE_BANKS_LIST,
    },
    events: [
      { date: '2025-12-12', note: 'OCC conditional approval for First National Digital Currency Bank, N.A.', source: OCC_CONDITIONALS_DEC_2025 },
      {
        date: '2026-07-10',
        note: 'OCC final approval for Circle National Trust (First National Digital Currency Bank, N.A.)',
        source:
          'https://www.businesswire.com/news/home/20260710400969/en/Circle-Receives-Final-OCC-Approval-to-Establish-National-Trust-Bank',
      },
      {
        date: '2026-07-31',
        note: 'NYDFS limited purpose trust charter for Circle New York Trust',
        source: 'https://genfinity.io/2026/07/31/circle-new-york-trust-charter-nydfs-fiduciary-custody/',
      },
    ],
  },
  {
    slug: 'standard-custody',
    legalName: 'Standard Custody & Trust Company, LLC',
    shortName: 'Standard Custody & Trust (Ripple)',
    charter: 'state_trust',
    charterNote: 'NYDFS limited purpose trust company. Continues to issue RLUSD.',
    charterSource: 'https://theblock.co/news/regulation/2026-10-26-ripple-gains-final-occ-approval-rlusd-431810',
    groupCharter: {
      entity: 'Ripple National Trust Bank',
      charter: 'occ_active',
      note: 'Final OCC approval Oct 26, 2026. Manages RLUSD reserves and acts as collateral trustee.',
      source: OCC_ACTIVE_BANKS_LIST,
    },
    events: [
      { date: '2025-12-12', note: 'OCC conditional approval for Ripple National Trust Bank', source: OCC_CONDITIONALS_DEC_2025 },
      {
        date: '2026-10-26',
        note: 'OCC final approval for Ripple National Trust Bank',
        source: 'https://ripple.com/ripple-press/ripple-secures-federal-approval-to-establish-national-trust-bank/',
      },
    ],
  },
  {
    slug: 'paxos',
    legalName: 'Paxos Trust Company, N.A.',
    shortName: 'Paxos',
    charter: 'occ_active',
    charterNote: 'Converted from a NYDFS trust company to a national trust bank.',
    charterSource: OCC_ACTIVE_BANKS_LIST,
    events: [
      { date: '2025-12-12', note: 'OCC conditional approval for conversion to Paxos Trust Company, N.A.', source: OCC_CONDITIONALS_DEC_2025 },
    ],
  },
  {
    slug: 'paxos-singapore',
    legalName: 'Paxos Digital Singapore Pte. Ltd.',
    shortName: 'Paxos Digital Singapore',
    charter: 'foreign_licensed',
    charterNote: 'Major Payment Institution supervised by the Monetary Authority of Singapore.',
    charterSource: 'https://www.paxos.com/regulatory-record',
    events: [],
  },
  {
    slug: 'bitgo',
    legalName: 'BitGo Bank & Trust, N.A.',
    shortName: 'BitGo',
    charter: 'occ_active',
    charterNote: 'Issues and redeems USD1 for World Liberty Financial.',
    charterSource: OCC_ACTIVE_BANKS_LIST,
    groupCharter: {
      entity: 'World Liberty Trust Company, N.A. (planned USD1 issuer)',
      charter: 'occ_conditional',
      note: 'OCC preliminary conditional approval Aug 14, 2026. Intends to take over USD1 issuance from BitGo.',
      source: 'https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2026/cd1385.pdf',
    },
    events: [
      { date: '2025-12-12', note: 'OCC conditional approval for conversion to BitGo Bank & Trust, N.A.', source: OCC_CONDITIONALS_DEC_2025 },
      {
        date: '2026-08-14',
        note: 'OCC conditional approval for World Liberty Trust Company, N.A., which plans to take over USD1 issuance',
        source: 'https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2026/cd1385.pdf',
      },
    ],
  },
  {
    slug: 'bridge',
    legalName: 'Bridge (a Stripe company)',
    shortName: 'Bridge (Stripe)',
    charter: 'unknown',
    charterNote: "Bridge's documentation names Bridge as the issuer of OUSD. Its current licence type is not stated publicly.",
    charterSource: 'https://apidocs.bridge.xyz/overview',
    groupCharter: {
      entity: 'Bridge National Trust Bank',
      charter: 'occ_conditional',
      note: 'OCC preliminary conditional approval Feb 12, 2026. Not on the OCC active banks list as of Nov 30, 2026.',
      source: 'https://www.occ.treas.gov/topics/charters-and-licensing/interpretations-and-actions/2026/cd1365.pdf',
    },
    events: [
      {
        date: '2026-02-12',
        note: 'OCC conditional approval for Bridge National Trust Bank',
        source: 'https://www.occ.treas.gov/topics/charters-and-licensing/interpretations-and-actions/2026/cd1365.pdf',
      },
    ],
  },
  {
    slug: 'anchorage',
    legalName: 'Anchorage Digital Bank, N.A.',
    shortName: 'Anchorage Digital',
    charter: 'occ_active',
    charterNote: 'Federally chartered digital asset bank. Issues coins for Tether, OSL, Ethena and Western Union.',
    charterSource: OCC_ACTIVE_BANKS_LIST,
    events: [],
  },
  {
    slug: 'sofi',
    legalName: 'SoFi Bank, N.A.',
    shortName: 'SoFi Bank',
    charter: 'occ_active',
    charterNote:
      'Insured national bank that issues SoFiUSD directly. GENIUS routes bank issuance through subsidiaries; how SoFiUSD will be treated is not public.',
    charterSource: OCC_ACTIVE_BANKS_LIST,
    events: [],
  },
  {
    slug: 'fidelity',
    legalName: 'Fidelity Digital Assets, N.A.',
    shortName: 'Fidelity Digital Assets',
    charter: 'occ_active',
    charterNote: 'Converted from a New York trust company to a national trust bank (Boston).',
    charterSource: OCC_ACTIVE_BANKS_LIST,
    events: [
      { date: '2025-12-12', note: 'OCC conditional approval for conversion to Fidelity Digital Assets, N.A.', source: OCC_CONDITIONALS_DEC_2025 },
    ],
  },
  {
    slug: 'gemini',
    legalName: 'Gemini Trust Company, LLC',
    shortName: 'Gemini',
    charter: 'state_trust',
    charterNote: 'New York limited purpose trust company supervised by NYDFS.',
    charterSource: 'https://www.gemini.com/en-SG/prices/gusd',
    events: [],
  },
  {
    slug: 'tether',
    legalName: 'Tether (El Salvador)',
    shortName: 'Tether',
    charter: 'foreign_licensed',
    charterNote: 'Digital asset service provider and stablecoin issuer licence in El Salvador (Jan 2025).',
    charterSource: 'https://www.theblock.co/post/334283/tether-poised-to-relocate-to-el-salvador-after-securing-dasp-license',
    events: [],
  },
];

/** Look up an issuer by slug. Throws so a typo in coins.ts can't silently
 *  render a blank issuer. */
export function getIssuer(slug: string): Issuer {
  const issuer = ISSUERS.find((i) => i.slug === slug);
  if (!issuer) throw new Error(`Unknown issuer slug: ${slug}`);
  return issuer;
}
