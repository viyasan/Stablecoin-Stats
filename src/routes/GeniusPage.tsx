// /genius — the US Stablecoin GENIUS Tracker.
//
// Layout, top to bottom:
//   header → delayed banner (when needed) → headline figures → status table →
//   OCC filings + "Coming" → recent changes + key dates → what the law requires →
//   newsletter signup → disclaimer and credits.

import { AlertCircle, Landmark, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageContainer } from '../components/layout';
import { Skeleton } from '../components/common';
import {
  FilingsStrip,
  GeniusExplainer,
  HeadlineStrip,
  KeyDates,
  RecentChanges,
  SignupCard,
  TrackerTable,
  WatchStrip,
  formatTimestamp,
} from '../components/genius';
import { useGeniusTracker, isDataDelayed } from '../api';
import { DEFILLAMA_STABLECOINS } from '../data/genius';
import { GENIUS_META } from '../data/genius/pageMeta';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function GeniusPage() {
  const meta = GENIUS_META['/genius'];
  useDocumentTitle(meta.title, meta.description);
  const { data, isLoading, error, refetch } = useGeniusTracker();

  return (
    <PageContainer>
      {/* Header */}
      <header className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <Landmark className="w-7 h-7 text-gold-500" aria-hidden />
          <h1 className="text-2xl sm:text-3xl font-bold text-chrome-900">US Stablecoin GENIUS Tracker</h1>
        </div>
        <p className="text-chrome-600 text-base sm:text-lg">
          Every US dollar stablecoin: supply, peg and legal status. Sourced.
        </p>
      </header>

      {/* Live data: loading, error, or the figures and table */}
      {isLoading && !data && (
        <div className="space-y-4 mb-10" aria-busy="true" aria-label="Loading tracker data">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-96 rounded-xl" />
        </div>
      )}

      {error && !data && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 mb-10 text-center" role="alert">
          <p className="text-red-800 font-medium mb-1">Live supply data is unavailable right now.</p>
          <p className="text-sm text-red-700 mb-4">We don't show figures we can't verify. Status information is below.</p>
          <button onClick={refetch} className="inline-flex items-center gap-2 rounded-lg bg-white border border-red-200 px-4 py-2 text-sm font-medium text-red-800 hover:bg-red-100">
            <RefreshCw className="w-4 h-4" /> Try again
          </button>
        </div>
      )}

      {data && (
        <>
          {isDataDelayed(data) && (
            <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 mb-4 text-sm text-amber-900" role="status">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden />
              Data delayed. Last updated {formatTimestamp(data.fetchedAt)}.
            </div>
          )}
          <HeadlineStrip totals={data.totals} fetchedAt={data.fetchedAt} />
          <TrackerTable rows={data.rows} />
        </>
      )}

      {/* Context */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <FilingsStrip />
        <WatchStrip />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <RecentChanges />
        <KeyDates />
      </div>
      <div className="mb-10">
        <GeniusExplainer />
      </div>

      <SignupCard />

      <p className="text-xs text-chrome-500 border-t border-chrome-200 pt-4">
        Informational only. Not investment or legal advice. Supply and price data from{' '}
        <a href={DEFILLAMA_STABLECOINS} target="_blank" rel="noopener noreferrer" className="underline hover:text-gold-600">
          DefiLlama
        </a>
        . Status data is collected by hand from regulator and issuer sources. See the{' '}
        <Link to="/methodology" className="underline hover:text-gold-600">methodology</Link> and{' '}
        <Link to="/genius/changelog" className="underline hover:text-gold-600">changelog</Link>.
      </p>
    </PageContainer>
  );
}
