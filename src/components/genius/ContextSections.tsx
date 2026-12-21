// Supporting sections under the GENIUS Tracker table:
//   FilingsStrip      — who has filed on the OCC GENIUS register
//   WatchStrip        — coming soon; never counted in totals
//   RecentChanges     — the latest changelog entries
//   KeyDates          — the regulatory timeline, past and upcoming
//   GeniusExplainer   — what the law requires, in plain language
// All the content comes from src/data/genius and carries its source.

import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import {
  APPLICATION_LABELS,
  APPLICATION_TONE,
  GENIUS_ACT_TEXT,
  KEY_DATES,
  OCC_GENIUS_REGISTER,
  REGISTER_CHECKED,
  REGISTER_FILINGS,
  WAIVER_LABELS,
  WAIVER_TONE,
  WATCHLIST,
  buildChangelog,
} from '../../data/genius';
import { StatusBadge } from './StatusBadge';
import { formatDate } from './format';

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-semibold text-chrome-900 mb-3">{children}</h2>;
}

function SourceLink({ href, children = 'Source' }: { href: string; children?: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-xs text-chrome-500 underline hover:text-gold-600">
      {children}
      <ExternalLink className="w-3 h-3" aria-hidden />
    </a>
  );
}

export function FilingsStrip() {
  return (
    <section className="rounded-xl border border-chrome-200 bg-white p-5">
      <SectionTitle>Filed with the OCC</SectionTitle>
      <p className="text-sm text-chrome-600 mb-3">
        Applications and waiver requests on the{' '}
        <a href={OCC_GENIUS_REGISTER} target="_blank" rel="noopener noreferrer" className="underline hover:text-gold-600">
          OCC GENIUS register
        </a>{' '}
        as of {formatDate(REGISTER_CHECKED)}. None of the coins in the table above has a public entry yet.
      </p>
      <ul className="divide-y divide-chrome-100">
        {REGISTER_FILINGS.map((f) => (
          <li key={f.applicant} className="py-2 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-medium text-chrome-900">{f.applicant}</p>
              <p className="text-xs text-chrome-500">{f.applicationType} application · received {formatDate(f.received)}</p>
            </div>
            <div className="flex gap-1.5">
              <StatusBadge label={`Application: ${APPLICATION_LABELS[f.application]}`} tone={APPLICATION_TONE[f.application]} source={f.source} detail="OCC GENIUS register" />
              <StatusBadge label={`Waiver: ${WAIVER_LABELS[f.waiver]}`} tone={WAIVER_TONE[f.waiver]} source={f.source} detail="OCC GENIUS register" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function WatchStrip() {
  return (
    <section className="rounded-xl border border-chrome-200 bg-white p-5">
      <SectionTitle>Coming</SectionTitle>
      <p className="text-sm text-chrome-600 mb-3">Announced or approved to build, not yet issuing. Not counted in totals.</p>
      <ul className="space-y-3">
        {WATCHLIST.map((w) => (
          <li key={w.name}>
            <p className="text-sm font-medium text-chrome-900">
              {w.name} <span className="font-normal text-chrome-500">· {w.who}</span>
            </p>
            <p className="text-xs text-chrome-600">
              {w.status} <span className="text-chrome-400">({formatDate(w.date)})</span> <SourceLink href={w.source} />
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RecentChanges({ limit = 6 }: { limit?: number }) {
  const entries = buildChangelog().slice(0, limit);
  return (
    <section className="rounded-xl border border-chrome-200 bg-white p-5">
      <SectionTitle>Recent status changes</SectionTitle>
      <ul className="space-y-3">
        {entries.map((e) => (
          <li key={`${e.date}-${e.subject}-${e.text}`} className="text-sm">
            <p className="text-xs font-mono text-chrome-500">{formatDate(e.date)} · {e.subject}</p>
            <p className="text-chrome-700">
              {e.text} <SourceLink href={e.source} />
            </p>
          </li>
        ))}
      </ul>
      <Link to="/genius/changelog" className="inline-block mt-4 text-sm font-medium text-gold-600 hover:text-gold-500">
        Full changelog →
      </Link>
    </section>
  );
}

export function KeyDates() {
  // Compare calendar dates in Eastern Time so "upcoming" flips on the right US day.
  const todayET = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  return (
    <section className="rounded-xl border border-chrome-200 bg-white p-5">
      <SectionTitle>Key dates</SectionTitle>
      <ol className="relative border-l border-chrome-200 ml-1.5 space-y-3">
        {KEY_DATES.map((d) => {
          const upcoming = d.date >= todayET;
          return (
            <li key={d.date + d.label} className="pl-4">
              <span
                className={`absolute -left-[5px] mt-1.5 h-2.5 w-2.5 rounded-full ${upcoming ? 'bg-gold-500' : 'bg-chrome-300'}`}
                aria-hidden
              />
              <p className={`text-xs font-mono ${upcoming ? 'text-gold-600' : 'text-chrome-500'}`}>
                {d.approximate ? '~' : ''}
                {formatDate(d.date)}
                {upcoming ? ' · upcoming' : ''}
              </p>
              <p className="text-sm text-chrome-700">
                {d.label} <SourceLink href={d.source} />
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function GeniusExplainer() {
  return (
    <section className="rounded-xl border border-chrome-200 bg-white p-5">
      <SectionTitle>What the GENIUS Act requires</SectionTitle>
      <ul className="list-disc pl-5 space-y-2 text-sm text-chrome-700">
        <li>
          <strong>Only permitted issuers.</strong> From Jan 18, 2027, a payment stablecoin may be issued in the US only by a permitted
          payment stablecoin issuer. Existing issuers can ask the OCC for a temporary waiver while their application is pending.
        </li>
        <li>
          <strong>1:1 reserves</strong> in cash, deposits, short-dated Treasury bills, Treasury repos and government money market
          funds, with monthly public reserve reports examined by an accounting firm.
        </li>
        <li>
          <strong>Redemption at par.</strong> Holders can redeem for dollars; the OCC and FDIC rules set the timing.
        </li>
        <li>
          <strong>No yield to holders.</strong> Issuers may not pay interest or yield just for holding the coin.
        </li>
        <li>
          <strong>Three US routes.</strong> A subsidiary of an insured bank, a federal qualified issuer supervised by the OCC, or a
          state qualified issuer (up to $10B, under a certified state regime). Foreign issuers can register with the OCC if Treasury
          finds their home regime comparable. No such finding has been published.
        </li>
      </ul>
      <p className="mt-3 flex flex-wrap gap-3">
        <SourceLink href={GENIUS_ACT_TEXT}>Law text (Public Law 119-27)</SourceLink>
        <SourceLink href="https://www.occ.treas.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html">OCC final rule</SourceLink>
        <SourceLink href={OCC_GENIUS_REGISTER}>OCC GENIUS page</SourceLink>
      </p>
    </section>
  );
}
