// /genius/changelog — every dated, sourced change behind the GENIUS Tracker.
// It's built from status.ts and issuers.ts by buildChangelog(), so it's never
// edited by hand and never disagrees with the tracker.

import { Link } from 'react-router-dom';
import { ExternalLink, History } from 'lucide-react';
import { PageContainer } from '../components/layout';
import { formatDate } from '../components/genius';
import { buildChangelog } from '../data/genius';
import { GENIUS_META } from '../data/genius/pageMeta';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const KIND_LABEL = { status: 'Status', charter: 'Charter', event: 'Event' } as const;

export function GeniusChangelogPage() {
  const meta = GENIUS_META['/genius/changelog'];
  useDocumentTitle(meta.title, meta.description);
  const entries = buildChangelog();

  return (
    <PageContainer>
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <History className="w-7 h-7 text-gold-500" aria-hidden />
          <h1 className="text-2xl sm:text-3xl font-bold text-chrome-900">GENIUS Tracker changelog</h1>
        </div>
        <p className="text-chrome-600">
          Charter decisions, GENIUS Act filings and other dated events, newest first. Each entry links to its source. Corrections
          are logged here too. <Link to="/genius" className="underline hover:text-gold-600">Back to the tracker</Link>
        </p>
      </header>

      <ol className="space-y-3">
        {entries.map((e) => (
          <li key={`${e.date}-${e.subject}-${e.text}`} className="rounded-xl border border-chrome-200 bg-white p-4">
            <p className="text-xs font-mono text-chrome-500">
              {formatDate(e.date)} · {KIND_LABEL[e.kind]} · {e.subject}
            </p>
            <p className="text-sm text-chrome-800 mt-1">
              {e.text}{' '}
              <a href={e.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-xs text-chrome-500 underline hover:text-gold-600">
                Source <ExternalLink className="w-3 h-3" aria-hidden />
              </a>
            </p>
          </li>
        ))}
      </ol>
    </PageContainer>
  );
}
