// GENIUS Tracker — shared source links.
//
// Every status, charter and date on /genius links back to one of these (or to a
// source written next to the value itself). Keeping the most-used ones here
// means a moved URL is fixed in one place.

/** The OCC's public GENIUS Act page, which carries the official register of
 *  payment stablecoin license applications and waiver requests. */
export const OCC_GENIUS_REGISTER =
  'https://www.occ.gov/topics/charters-and-licensing/genius-act/index-genius-act.html';

/** The OCC's list of national banks that are open and operating. Being on this
 *  list is what we mean by "OCC charter: active". */
export const OCC_ACTIVE_BANKS_LIST =
  'https://www.occ.gov/topics/charters-and-licensing/financial-institution-lists/national-by-name.pdf';

/** Date of the OCC active-banks list we checked against ("As of 11/30/2026"). */
export const OCC_ACTIVE_BANKS_AS_OF = '2026-11-30';

/** The date we last read the OCC GENIUS register. Every "Not public" GENIUS
 *  application or waiver value means "no entry on the register as of this
 *  date". Update this whenever the register is re-checked. */
export const REGISTER_CHECKED = '2026-12-21';

export const GENIUS_ACT_TEXT = 'https://www.govinfo.gov/app/details/PLAW-119publ27';
export const DEFILLAMA_STABLECOINS = 'https://defillama.com/stablecoins';
