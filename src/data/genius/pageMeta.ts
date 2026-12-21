// Titles and descriptions for the GENIUS pages, in one place.
// They're used by the pages (useDocumentTitle) and by
// scripts/prerender-meta.mjs, which writes them into static HTML so link
// previews on X and LinkedIn show the right card. Keep the two in step: the
// script reads this file's values from its own copy (see the comment there).

export const GENIUS_META = {
  '/genius': {
    title: 'US Stablecoin GENIUS Tracker: Supply, Peg & GENIUS Act Status | StablecoinStats',
    description:
      'Every US dollar stablecoin with its issuer of record, OCC charter, GENIUS Act application and waiver status, live supply and peg. Sourced and updated hourly.',
  },
  '/genius/changelog': {
    title: 'GENIUS Tracker Changelog: Stablecoin Charter & Status Changes | StablecoinStats',
    description:
      'Dated, sourced log of OCC charter decisions, GENIUS Act filings and other status changes for US dollar stablecoins.',
  },
  '/methodology': {
    title: 'Methodology: How the GENIUS Tracker Works | StablecoinStats',
    description:
      'How StablecoinStats defines US-issued stablecoins, where supply, peg and status data come from, how often it refreshes, and how corrections work.',
  },
} as const;
