// GENIUS Tracker — builds the changelog feed.
//
// The changelog isn't written by hand. It's assembled from the sourced entries
// already in status.ts (status changes and coin events) and issuers.ts (charter
// milestones). Adding one dated entry there updates /genius/changelog and the
// "Recent changes" list on /genius.

import { COINS } from './coins';
import { ISSUERS } from './issuers';
import { STATUS } from './status';
import { APPLICATION_LABELS, ROUTE_LABELS, WAIVER_LABELS } from './vocabulary';

export interface ChangelogEntry {
  date: string;
  subject: string; // coin symbol(s) or issuer name
  text: string;
  source: string;
  kind: 'status' | 'charter' | 'event';
}

function statusText(field: string, value: string): string {
  if (field === 'route') return `GENIUS route: ${ROUTE_LABELS[value as keyof typeof ROUTE_LABELS]}`;
  if (field === 'genius_application') return `GENIUS application: ${APPLICATION_LABELS[value as keyof typeof APPLICATION_LABELS]}`;
  return `Waiver: ${WAIVER_LABELS[value as keyof typeof WAIVER_LABELS]}`;
}

export function buildChangelog(): ChangelogEntry[] {
  const entries: ChangelogEntry[] = [];

  for (const [symbol, status] of Object.entries(STATUS)) {
    for (const h of status.history) {
      entries.push({ date: h.date, subject: symbol, text: `${statusText(h.field, h.value)}. ${h.note}`, source: h.source, kind: 'status' });
    }
    for (const e of status.events) {
      entries.push({ date: e.date, subject: symbol, text: e.note, source: e.source, kind: 'event' });
    }
  }

  for (const issuer of ISSUERS) {
    const symbols = COINS.filter((c) => c.issuerSlug === issuer.slug).map((c) => c.symbol);
    for (const e of issuer.events) {
      entries.push({
        date: e.date,
        subject: symbols.length ? `${issuer.shortName} (${symbols.join(', ')})` : issuer.shortName,
        text: e.note,
        source: e.source,
        kind: 'charter',
      });
    }
  }

  // Newest first. Ties are ordered by subject so the order is stable.
  return entries.sort((a, b) => b.date.localeCompare(a.date) || a.subject.localeCompare(b.subject));
}
