// GENIUS Tracker — status data validator.
//
// TypeScript already rejects values outside the vocabulary. This catches the
// rules TypeScript can't express: missing sources, a current value that
// disagrees with its own history, a history value that belongs to a different
// field, and coins or issuers that don't line up.
//
// It runs in validate.test.ts, and `npm run build` runs that test first, so any
// problem here stops a deploy with a readable error list.

import { COINS } from './coins';
import { ISSUERS } from './issuers';
import { STATUS } from './status';
import { APPLICATION_LABELS, ROUTE_LABELS, WAIVER_LABELS, type StatusField } from './vocabulary';
import { KEY_DATES, REGISTER_FILINGS, WATCHLIST } from './registry';

const DEFAULTS: Record<StatusField, string> = {
  route: 'unknown',
  genius_application: 'not_public',
  waiver: 'not_public',
};

const ALLOWED: Record<StatusField, string[]> = {
  route: Object.keys(ROUTE_LABELS),
  genius_application: Object.keys(APPLICATION_LABELS),
  waiver: Object.keys(WAIVER_LABELS),
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const isHttps = (url: string) => /^https:\/\/\S+$/.test(url);

/** Returns a list of human-readable problems. An empty list means the data is valid. */
export function validateGeniusData(): string[] {
  const problems: string[] = [];
  const symbols = new Set<string>();
  const ids = new Set<string>();

  for (const coin of COINS) {
    // Unique keys: a duplicate symbol or DefiLlama id would double-count supply.
    if (symbols.has(coin.symbol)) problems.push(`${coin.symbol}: duplicate symbol in coins.ts`);
    if (ids.has(coin.defillamaId)) problems.push(`${coin.symbol}: duplicate DefiLlama id ${coin.defillamaId}`);
    symbols.add(coin.symbol);
    ids.add(coin.defillamaId);

    if (!ISSUERS.some((i) => i.slug === coin.issuerSlug)) {
      problems.push(`${coin.symbol}: issuer "${coin.issuerSlug}" is not in issuers.ts`);
    }
    if (coin.reservesUrl && !isHttps(coin.reservesUrl)) problems.push(`${coin.symbol}: reservesUrl must be https`);

    const status = STATUS[coin.symbol];
    if (!status) {
      problems.push(`${coin.symbol}: no entry in status.ts`);
      continue;
    }

    // History entries: complete, sourced, and valid for their field.
    for (const h of status.history) {
      const where = `${coin.symbol} history ${h.date} ${h.field}`;
      if (!DATE_RE.test(h.date)) problems.push(`${where}: date must be YYYY-MM-DD`);
      if (!isHttps(h.source)) problems.push(`${where}: source must be an https URL`);
      if (!h.note.trim()) problems.push(`${where}: note is empty`);
      if (!ALLOWED[h.field].includes(h.value)) problems.push(`${where}: "${h.value}" is not a valid ${h.field} value`);
    }

    // Current value must match the latest history entry for that field.
    for (const field of Object.keys(DEFAULTS) as StatusField[]) {
      const entries = status.history.filter((h) => h.field === field).sort((a, b) => a.date.localeCompare(b.date));
      const expected = entries.length ? entries[entries.length - 1].value : DEFAULTS[field];
      if (status[field] !== expected) {
        problems.push(
          `${coin.symbol}: ${field} is "${status[field]}" but ${entries.length ? 'its latest history entry says' : 'with no history it must be'} "${expected}"`,
        );
      }
    }

    for (const e of status.events) {
      if (!DATE_RE.test(e.date) || !isHttps(e.source)) problems.push(`${coin.symbol} event ${e.date}: needs a YYYY-MM-DD date and https source`);
    }
  }

  // Every status entry should belong to a tracked coin (catches renamed symbols).
  for (const symbol of Object.keys(STATUS)) {
    if (!symbols.has(symbol)) problems.push(`status.ts has "${symbol}", which is not in coins.ts`);
  }

  for (const issuer of ISSUERS) {
    if (!isHttps(issuer.charterSource)) problems.push(`${issuer.slug}: charterSource must be https`);
    if (issuer.groupCharter && !isHttps(issuer.groupCharter.source)) problems.push(`${issuer.slug}: groupCharter source must be https`);
    for (const e of issuer.events) {
      if (!DATE_RE.test(e.date) || !isHttps(e.source)) problems.push(`${issuer.slug} event ${e.date}: needs a YYYY-MM-DD date and https source`);
    }
  }

  for (const item of [...REGISTER_FILINGS, ...WATCHLIST, ...KEY_DATES]) {
    if (!isHttps(item.source)) problems.push(`registry.ts: "${JSON.stringify(item).slice(0, 60)}…" needs an https source`);
  }

  return problems;
}
