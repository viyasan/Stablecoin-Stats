// GENIUS Tracker data tests. `npm run build` runs this file before tsc and vite,
// so a bad status entry or broken totals math blocks the deploy.
import { describe, it, expect } from 'vitest';
import { validateGeniusData } from './validate';
import { computeTracker } from './compute';
import { buildChangelog } from './changelog';
import { COINS } from './coins';
import { STATUS } from './status';
import { LLAMA_FIXTURE_2026_12_21, FIXTURE_ALL_USD } from './__fixtures__/llama';

describe('status data', () => {
  it('passes every validation rule', () => {
    // Print the problems so a failed build says exactly what to fix.
    expect(validateGeniusData()).toEqual([]);
  });

  it('flags a history entry without a source', () => {
    const usdt = STATUS.USDT;
    const original = usdt.history[0].source;
    usdt.history[0].source = '';
    try {
      expect(validateGeniusData().some((p) => p.includes('source must be an https URL'))).toBe(true);
    } finally {
      usdt.history[0].source = original;
    }
  });

  it('flags a current value that disagrees with its history', () => {
    const usdc = STATUS.USDC;
    usdc.genius_application = 'pending';
    try {
      expect(validateGeniusData().some((p) => p.startsWith('USDC: genius_application'))).toBe(true);
    } finally {
      usdc.genius_application = 'not_public';
    }
  });
});

describe('computeTracker', () => {
  const data = computeTracker(LLAMA_FIXTURE_2026_12_21, '2026-12-21T14:00:00Z');

  it('reproduces the Dec 21, 2026 US-issued total and share (within 0.5%)', () => {
    // Research figures: 15 US-issued coins ≈ $81.1B, ≈ 28.9% of $281.05B.
    expect(data.totals.usIssuedCount).toBe(15);
    expect(Math.abs(data.totals.usIssuedSupply / 81.1e9 - 1)).toBeLessThan(0.005);
    expect(data.totals.allUsdSupply).toBeCloseTo(FIXTURE_ALL_USD, 0);
    expect(data.totals.usIssuedShare!).toBeGreaterThan(28.6);
    expect(data.totals.usIssuedShare!).toBeLessThan(29.1);
  });

  it('excludes offshore reference coins and non-USD coins from US totals', () => {
    const usdt = data.rows.find((r) => r.symbol === 'USDT')!;
    expect(usdt.segment).toBe('offshore_reference');
    expect(data.totals.usIssuedSupply).toBeLessThan(usdt.supply!);
  });

  it('returns one row per registry coin, with no coins missing', () => {
    expect(data.rows).toHaveLength(COINS.length);
    expect(data.missing).toEqual([]);
  });

  it('computes peg in basis points and flags moves beyond 50 bps', () => {
    const assets = structuredClone(LLAMA_FIXTURE_2026_12_21);
    assets.find((a) => a.symbol === 'USD1')!.price = 0.94;
    const usd1 = computeTracker(assets, 'x').rows.find((r) => r.symbol === 'USD1')!;
    expect(usd1.pegBps).toBe(-600);
    expect(usd1.pegFlag).toBe(true);
    expect(usd1.pegUnverified).toBe(true); // more than 5% off: hold for a second source

    const usdc = data.rows.find((r) => r.symbol === 'USDC')!;
    expect(Math.abs(usdc.pegBps!)).toBeLessThanOrEqual(50);
    expect(usdc.pegFlag).toBe(false);
  });

  it('keeps a missing coin as a blank row instead of a zero', () => {
    const assets = LLAMA_FIXTURE_2026_12_21.filter((a) => a.symbol !== 'GUSD');
    const result = computeTracker(assets, 'x');
    const gusd = result.rows.find((r) => r.symbol === 'GUSD')!;
    expect(result.missing).toEqual(['GUSD']);
    expect(gusd.supply).toBeNull();
    expect(gusd.change30d).toBeNull();
  });

  it('throws on a schema change so the last good data stays live', () => {
    expect(() => computeTracker([], 'x')).toThrow();
    expect(() => computeTracker([{ foo: 1 }], 'x')).toThrow();
    expect(() => computeTracker(undefined, 'x')).toThrow();
  });
});

describe('buildChangelog', () => {
  it('is newest first and every entry has a source', () => {
    const log = buildChangelog();
    expect(log.length).toBeGreaterThan(5);
    for (let i = 1; i < log.length; i++) expect(log[i - 1].date >= log[i].date).toBe(true);
    expect(log.every((e) => e.source.startsWith('https://'))).toBe(true);
  });
});
