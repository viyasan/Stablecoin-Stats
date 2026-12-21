import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { timeLeft } from './format';
import { TrackerTable } from './TrackerTable';
import { isDataDelayed } from '../../api/geniusApi';
import { computeTracker } from '../../data/genius';
import { GENIUS_META } from '../../data/genius/pageMeta';
import { LLAMA_FIXTURE_2026_12_21 } from '../../data/genius/__fixtures__/llama';
import prerenderScript from '../../../scripts/prerender-meta.mjs?raw';

describe('Countdown', () => {
  it('counts to midnight Eastern on Jan 18, 2027 (05:00 UTC)', () => {
    // Dec 21, 2026 14:00 UTC → 27 days 15 hours to Jan 18 05:00 UTC.
    expect(timeLeft(Date.parse('2026-12-21T14:00:00Z'))).toEqual({ days: 27, hours: 15, done: false });
    // One minute before midnight ET on Jan 17 (04:59 UTC on Jan 18).
    expect(timeLeft(Date.parse('2027-01-18T04:59:00Z'))).toEqual({ days: 0, hours: 0, done: false });
    expect(timeLeft(Date.parse('2027-01-18T05:00:00Z')).done).toBe(true);
  });
});

describe('isDataDelayed', () => {
  const fresh = computeTracker(LLAMA_FIXTURE_2026_12_21, '2026-12-21T14:00:00Z');
  it('is false for data under 3 hours old', () => {
    expect(isDataDelayed(fresh, Date.parse('2026-12-21T16:59:00Z'))).toBe(false);
  });
  it('is true for data over 3 hours old, or served stale after an outage', () => {
    expect(isDataDelayed(fresh, Date.parse('2026-12-21T17:01:00Z'))).toBe(true);
    expect(isDataDelayed({ ...fresh, stale: true }, Date.parse('2026-12-21T14:01:00Z'))).toBe(true);
  });
});

describe('page metadata', () => {
  it('prerender-meta.mjs uses the same titles and descriptions as pageMeta.ts', () => {
    for (const meta of Object.values(GENIUS_META)) {
      expect(prerenderScript).toContain(meta.title);
      expect(prerenderScript).toContain(meta.description);
    }
  });
});

describe('TrackerTable', () => {
  const renderTable = (assets = LLAMA_FIXTURE_2026_12_21) =>
    render(
      <MemoryRouter>
        <TrackerTable rows={computeTracker(assets, '2026-12-21T14:00:00Z').rows} />
      </MemoryRouter>,
    );

  it('shows every tracked coin with its issuer of record', () => {
    renderTable();
    const table = screen.getByRole('table');
    expect(within(table).getByText('USAT')).toBeInTheDocument();
    expect(within(table).getAllByText('Anchorage Digital Bank, N.A.')).toHaveLength(4);
    expect(within(table).getByText('BitGo Bank & Trust, N.A.')).toBeInTheDocument();
  });

  it('labels unfiled GENIUS status "Not public" and links it to the OCC register', () => {
    renderTable();
    const badge = within(screen.getByRole('table')).getAllByRole('link', { name: /^Not public\. OCC GENIUS register/ })[0];
    expect(badge).toHaveAttribute('href', expect.stringContaining('occ.gov'));
  });

  it('shows a dash, not $0, for a coin missing from the feed', () => {
    renderTable(LLAMA_FIXTURE_2026_12_21.filter((a) => a.symbol !== 'GUSD'));
    const row = within(screen.getByRole('table')).getByText('GUSD').closest('tr')!;
    expect(within(row).getAllByText('—').length).toBeGreaterThanOrEqual(2);
    expect(within(row).queryByText('$0')).toBeNull();
  });
});
