// The main GENIUS Tracker table: one row per coin, joining
//   - live numbers (supply, change, peg) from /api/genius, and
//   - hand-maintained, sourced status from src/data/genius.
//
// Layout: a full table from the md breakpoint up, stacked cards on phones.
// US-issued coins come first, then an "Offshore reference" group, so a $170B
// offshore coin doesn't push the US coins down the page.

import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, AlertTriangle } from 'lucide-react';
import {
  APPLICATION_LABELS,
  APPLICATION_TONE,
  CHARTER_LABELS,
  CHARTER_TONE,
  COINS,
  OCC_GENIUS_REGISTER,
  REGISTER_CHECKED,
  STATUS,
  WAIVER_LABELS,
  WAIVER_TONE,
  getIssuer,
  type Segment,
  type TrackerRow,
} from '../../data/genius';
import { StatusBadge } from './StatusBadge';
import { changeColour, formatBps, formatChange, formatDate, formatSupply } from './format';

type Filter = 'all' | Segment;
type SortKey = 'supply' | 'change30d' | 'pegBps';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'us_issued', label: 'US-issued' },
  { key: 'offshore_reference', label: 'Offshore reference' },
];

const registerDetail = `OCC GENIUS register, checked ${formatDate(REGISTER_CHECKED)}`;

/** Everything one row needs, joined once. */
function useJoinedRows(rows: TrackerRow[]) {
  return useMemo(
    () =>
      rows.map((row) => {
        const coin = COINS.find((c) => c.symbol === row.symbol)!;
        return { row, coin, issuer: getIssuer(coin.issuerSlug), status: STATUS[coin.symbol] };
      }),
    [rows],
  );
}

type Joined = ReturnType<typeof useJoinedRows>[number];

// ---- Cells shared by the table and the cards --------------------------------

function CharterBadges({ issuer }: { issuer: Joined['issuer'] }) {
  return (
    <div className="flex flex-col items-start gap-1">
      <StatusBadge
        label={CHARTER_LABELS[issuer.charter]}
        tone={CHARTER_TONE[issuer.charter]}
        source={issuer.charterSource}
        detail={issuer.charterNote}
      />
      {issuer.groupCharter && (
        <StatusBadge
          label={`Affiliate: ${CHARTER_LABELS[issuer.groupCharter.charter].replace('OCC charter: ', 'OCC ')}`}
          tone={CHARTER_TONE[issuer.groupCharter.charter]}
          source={issuer.groupCharter.source}
          detail={`${issuer.groupCharter.entity}. ${issuer.groupCharter.note}`}
        />
      )}
    </div>
  );
}

function ApplicationBadge({ status }: { status: Joined['status'] }) {
  return (
    <StatusBadge
      label={APPLICATION_LABELS[status.genius_application]}
      tone={APPLICATION_TONE[status.genius_application]}
      source={status.history.find((h) => h.field === 'genius_application')?.source ?? OCC_GENIUS_REGISTER}
      detail={registerDetail}
    />
  );
}

function WaiverBadge({ status }: { status: Joined['status'] }) {
  return (
    <StatusBadge
      label={WAIVER_LABELS[status.waiver]}
      tone={WAIVER_TONE[status.waiver]}
      source={status.history.find((h) => h.field === 'waiver')?.source ?? OCC_GENIUS_REGISTER}
      detail={registerDetail}
    />
  );
}

function Peg({ row }: { row: TrackerRow }) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap">
      {row.pegFlag && <AlertTriangle className="w-3.5 h-3.5 text-status-negative" aria-label="More than 50 bps from $1" />}
      <span className={row.pegFlag ? 'text-status-negative font-semibold' : 'text-chrome-700'}>{formatBps(row.pegBps)}</span>
      {row.pegUnverified && (
        <span className="rounded bg-amber-50 border border-amber-200 px-1 text-[10px] font-medium text-amber-800" title="Price is more than 5% from $1. Not yet confirmed by a second source.">
          Unverified
        </span>
      )}
    </span>
  );
}

function CoinName({ j }: { j: Joined }) {
  return (
    <div>
      <p className="font-semibold text-chrome-900">{j.coin.symbol}</p>
      <p className="text-xs text-chrome-500">{j.coin.name}</p>
    </div>
  );
}

function Notes({ j }: { j: Joined }) {
  if (!j.status.notes.length) return null;
  return (
    <ul className="mt-1 space-y-0.5">
      {j.status.notes.map((n) => (
        <li key={n} className="text-[11px] leading-snug text-chrome-500 max-w-xs">
          {n}
        </li>
      ))}
    </ul>
  );
}

interface SortHeaderProps {
  k: SortKey;
  label: string;
  sortKey: SortKey;
  sortDesc: boolean;
  onSort: (key: SortKey) => void;
}

/** A sortable numeric column header. aria-sort tells screen readers the current order. */
function SortHeader({ k, label, sortKey, sortDesc, onSort }: SortHeaderProps) {
  return (
    <th scope="col" className="px-3 py-3 text-right" aria-sort={sortKey === k ? (sortDesc ? 'descending' : 'ascending') : 'none'}>
      <button onClick={() => onSort(k)} className="inline-flex items-center gap-1 uppercase tracking-[0.06em] hover:text-gold-600">
        {label}
        {sortKey === k && (sortDesc ? <ArrowDown className="w-3 h-3" /> : <ArrowUp className="w-3 h-3" />)}
      </button>
    </th>
  );
}

// ---- Main component ---------------------------------------------------------

export function TrackerTable({ rows }: { rows: TrackerRow[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [sortKey, setSortKey] = useState<SortKey>('supply');
  const [sortDesc, setSortDesc] = useState(true);
  const joined = useJoinedRows(rows);

  // Sort within each group. Blanks (null) always go last, whichever direction.
  const groups = useMemo(() => {
    const sorted = [...joined].sort((a, b) => {
      const av = a.row[sortKey];
      const bv = b.row[sortKey];
      if (av === null && bv === null) return 0;
      if (av === null) return 1;
      if (bv === null) return -1;
      return sortDesc ? bv - av : av - bv;
    });
    return (['us_issued', 'offshore_reference'] as Segment[])
      .filter((seg) => filter === 'all' || filter === seg)
      .map((seg) => ({ seg, items: sorted.filter((j) => j.coin.segment === seg) }));
  }, [joined, filter, sortKey, sortDesc]);

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) setSortDesc(!sortDesc);
    else {
      setSortKey(key);
      setSortDesc(true);
    }
  };

  const groupTitle = (seg: Segment) =>
    seg === 'us_issued' ? 'US-issued' : 'Offshore reference (not counted in US totals)';

  return (
    <section aria-label="Stablecoin status table" className="mb-10">
      {/* Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-4" role="group" aria-label="Filter coins">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
            className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
              filter === f.key ? 'bg-chrome-800 text-white border-chrome-800' : 'bg-white text-chrome-600 border-chrome-200 hover:border-chrome-400'
            }`}
          >
            {f.label}
          </button>
        ))}
        {/* Sort control for phones, where there are no column headers. */}
        <label className="md:hidden ml-auto text-sm text-chrome-600">
          Sort{' '}
          <select
            value={sortKey}
            onChange={(e) => {
              setSortKey(e.target.value as SortKey);
              setSortDesc(true);
            }}
            className="ml-1 rounded border border-chrome-200 bg-white px-2 py-1"
          >
            <option value="supply">Supply</option>
            <option value="change30d">30-day change</option>
            <option value="pegBps">Peg</option>
          </select>
        </label>
      </div>

      {/* Desktop and tablet: table */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-chrome-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-chrome-50 text-left font-mono text-[11px] uppercase tracking-[0.06em] text-chrome-500">
            <tr>
              <th scope="col" className="px-3 py-3">Coin</th>
              <th scope="col" className="px-3 py-3">Brand</th>
              <th scope="col" className="px-3 py-3">Issuer of record</th>
              <th scope="col" className="px-3 py-3">Issuer charter</th>
              <th scope="col" className="px-3 py-3">GENIUS application</th>
              <th scope="col" className="px-3 py-3">Waiver</th>
              <SortHeader k="supply" label="Supply" sortKey={sortKey} sortDesc={sortDesc} onSort={toggleSort} />
              <SortHeader k="change30d" label="30d" sortKey={sortKey} sortDesc={sortDesc} onSort={toggleSort} />
              <SortHeader k="pegBps" label="Peg" sortKey={sortKey} sortDesc={sortDesc} onSort={toggleSort} />
            </tr>
          </thead>
          {groups.map(({ seg, items }) => (
            <tbody key={seg} className="divide-y divide-chrome-100">
              <tr className="bg-chrome-50/60">
                <th colSpan={9} scope="colgroup" className="px-3 py-2 text-left text-xs font-semibold text-chrome-600">
                  {groupTitle(seg)}
                </th>
              </tr>
              {items.map((j) => (
                <tr key={j.coin.symbol} className="align-top hover:bg-chrome-50/50">
                  <td className="px-3 py-3"><CoinName j={j} /></td>
                  <td className="px-3 py-3 text-chrome-700">{j.coin.brand}</td>
                  <td className="px-3 py-3 text-chrome-700">
                    {j.issuer.legalName}
                    <Notes j={j} />
                  </td>
                  <td className="px-3 py-3"><CharterBadges issuer={j.issuer} /></td>
                  <td className="px-3 py-3"><ApplicationBadge status={j.status} /></td>
                  <td className="px-3 py-3"><WaiverBadge status={j.status} /></td>
                  <td className="px-3 py-3 text-right font-medium text-chrome-900 whitespace-nowrap">{formatSupply(j.row.supply)}</td>
                  <td className={`px-3 py-3 text-right whitespace-nowrap ${changeColour(j.row.change30d)}`}>{formatChange(j.row.change30d)}</td>
                  <td className="px-3 py-3 text-right"><Peg row={j.row} /></td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>

      {/* Phones: cards */}
      <div className="md:hidden space-y-6">
        {groups.map(({ seg, items }) => (
          <div key={seg}>
            <h3 className="text-xs font-semibold text-chrome-600 mb-2">{groupTitle(seg)}</h3>
            <ul className="space-y-3">
              {items.map((j) => (
                <li key={j.coin.symbol} className="rounded-xl border border-chrome-200 bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <CoinName j={j} />
                    <div className="text-right">
                      <p className="font-semibold text-chrome-900">{formatSupply(j.row.supply)}</p>
                      <p className={`text-xs ${changeColour(j.row.change30d)}`}>{formatChange(j.row.change30d)} 30d</p>
                    </div>
                  </div>
                  <p className="text-xs text-chrome-600 mt-2">
                    {j.coin.brand} · Issued by {j.issuer.legalName}
                  </p>
                  <Notes j={j} />
                  <div className="flex flex-wrap items-center gap-1.5 mt-3">
                    <CharterBadges issuer={j.issuer} />
                  </div>
                  <dl className="grid grid-cols-3 gap-2 mt-3 text-xs">
                    <div>
                      <dt className="text-chrome-500 mb-1">GENIUS</dt>
                      <dd><ApplicationBadge status={j.status} /></dd>
                    </div>
                    <div>
                      <dt className="text-chrome-500 mb-1">Waiver</dt>
                      <dd><WaiverBadge status={j.status} /></dd>
                    </div>
                    <div>
                      <dt className="text-chrome-500 mb-1">Peg</dt>
                      <dd><Peg row={j.row} /></dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="text-xs text-chrome-500 mt-3">
        Peg is the distance from $1 in basis points (1 bp = $0.0001). Status badges link to their source. "Not public" means no
        entry on the OCC GENIUS register as of {formatDate(REGISTER_CHECKED)}.
      </p>
    </section>
  );
}
