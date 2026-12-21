// The four headline figures at the top of /genius, plus the as-of stamp.

import type { TrackerTotals } from '../../data/genius';
import { DEFILLAMA_STABLECOINS, OCC_GENIUS_REGISTER } from '../../data/genius';
import { Countdown } from './Countdown';
import { changeColour, formatChange, formatSupply, formatTimestamp } from './format';

function Tile({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-chrome-200 p-4 sm:p-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-chrome-500 mb-2">{label}</p>
      {children}
    </div>
  );
}

export function HeadlineStrip({ totals, fetchedAt }: { totals: TrackerTotals; fetchedAt: string }) {
  return (
    <section aria-label="Headline figures" className="mb-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Tile label="US-issued supply">
          <p className="text-2xl sm:text-3xl font-bold text-chrome-900">{formatSupply(totals.usIssuedSupply)}</p>
          <p className="text-xs text-chrome-500 mt-1">{totals.usIssuedCount} coins</p>
        </Tile>
        <Tile label="Share of all USD stablecoins">
          <p className="text-2xl sm:text-3xl font-bold text-chrome-900">
            {totals.usIssuedShare === null ? '—' : `${totals.usIssuedShare.toFixed(1)}%`}
          </p>
          <p className="text-xs text-chrome-500 mt-1">of {formatSupply(totals.allUsdSupply)}</p>
        </Tile>
        <Tile label="30-day change">
          <p className={`text-2xl sm:text-3xl font-bold ${changeColour(totals.usIssuedChange30d)}`}>
            {formatChange(totals.usIssuedChange30d)}
          </p>
          <p className="text-xs text-chrome-500 mt-1">US-issued supply</p>
        </Tile>
        <Tile label="GENIUS takes effect">
          <Countdown />
        </Tile>
      </div>
      <p className="text-xs text-chrome-500 mt-3">
        Data as of {formatTimestamp(fetchedAt)} · Sources:{' '}
        <a href={DEFILLAMA_STABLECOINS} target="_blank" rel="noopener noreferrer" className="underline hover:text-gold-600">
          DefiLlama
        </a>{' '}
        (supply, price),{' '}
        <a href={OCC_GENIUS_REGISTER} target="_blank" rel="noopener noreferrer" className="underline hover:text-gold-600">
          OCC
        </a>{' '}
        and issuers (status)
      </p>
    </section>
  );
}
