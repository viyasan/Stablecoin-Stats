import { describe, it, expect } from 'vitest';
import { us } from './us';
import { COINS, getIssuer } from '../genius';

// /countries/us and /genius describe the same coins. These checks stop the two from
// drifting apart (CLAUDE.md: data consistency across components).
const usIssued = COINS.filter((c) => c.segment === 'us_issued');
const bySymbol = new Map(us.stablecoins.map((s) => [s.symbol.toUpperCase(), s]));

describe('/countries/us matches the GENIUS Tracker', () => {
  it('lists exactly the US-issued coins the tracker counts', () => {
    expect([...bySymbol.keys()].sort()).toEqual(usIssued.map((c) => c.symbol).sort());
  });

  it("names each coin's issuer of record as the tracker does", () => {
    for (const coin of usIssued) {
      const page = bySymbol.get(coin.symbol)!;
      expect(page.issuer.startsWith(getIssuer(coin.issuerSlug).legalName), coin.symbol).toBe(true);
    }
  });

  it('reads live supply from the same DefiLlama id', () => {
    for (const coin of usIssued) {
      const page = bySymbol.get(coin.symbol)!;
      expect(us.supplySources?.[page.id], coin.symbol).toEqual({ kind: 'defillama', id: coin.defillamaId });
    }
  });
});
