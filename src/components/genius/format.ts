// Number formatting for the GENIUS Tracker. Blank values render as an em dash,
// never as "0" or "0.00%". A zero that isn't real is what this page exists to avoid.

import { GENIUS_EFFECTIVE_AT } from '../../data/genius';

export const DASH = '—';

/** $69.26B, $712.4M. Two decimals in billions, as in the brief. */
export function formatSupply(value: number | null): string {
  if (value === null) return DASH;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`;
  return `$${Math.round(value).toLocaleString('en-US')}`;
}

/** +8.6%, -31.4%. */
export function formatChange(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return DASH;
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

/** -2 bps, +0 bps. */
export function formatBps(value: number | null): string {
  if (value === null) return DASH;
  const sign = value > 0 ? '+' : '';
  return `${sign}${value} bps`;
}

/** Dec 21, 2026 (from a YYYY-MM-DD string, read as a calendar date with no time zone). */
export function formatDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** 2026-12-21 14:00 UTC, for as-of stamps. */
export function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return DASH;
  return `${d.toISOString().slice(0, 16).replace('T', ' ')} UTC`;
}

export function changeColour(value: number | null): string {
  if (value === null || value === 0) return 'text-chrome-500';
  return value > 0 ? 'text-status-positive' : 'text-status-negative';
}

const TARGET_MS = Date.parse(GENIUS_EFFECTIVE_AT);

/** Whole days and hours until GENIUS takes effect (midnight ET, Jan 18, 2027). */
export function timeLeft(now: number): { days: number; hours: number; done: boolean } {
  const ms = TARGET_MS - now;
  if (ms <= 0) return { days: 0, hours: 0, done: true };
  const hoursTotal = Math.floor(ms / 3_600_000);
  return { days: Math.floor(hoursTotal / 24), hours: hoursTotal % 24, done: false };
}
