import { Landmark } from 'lucide-react';

// Static data - update monthly from US Treasury TIC Table 5 (released mid-month, ~6 weeks' lag).
// Source: https://ticdata.treasury.gov/resource-center/data-chart-center/tic/Documents/slt_table5.txt
// Last updated: October 2026 TIC data (checked Dec 21, 2026)

interface HolderData {
  name: string;
  holdings: number; // in billions
  // Position among foreign holders in Table 5. null = below the 20 holders Table 5 lists,
  // so no exact rank is published; shown as "20+" rather than a guessed number.
  globalRank: number | null;
  type: 'country' | 'stablecoin';
  flag?: string;
}

// Top 8 foreign holders of US Treasury securities (October 2026)
// Plus stablecoin issuers placed in the same ranking
const HOLDERS: HolderData[] = [
  { name: 'Japan', holdings: 1094.0, globalRank: 1, type: 'country', flag: '🇯🇵' },
  { name: 'United Kingdom', holdings: 944.9, globalRank: 2, type: 'country', flag: '🇬🇧' },
  { name: 'China', holdings: 558.7, globalRank: 3, type: 'country', flag: '🇨🇳' },
  { name: 'Belgium', holdings: 503.4, globalRank: 4, type: 'country', flag: '🇧🇪' },
  { name: 'Cayman Islands', holdings: 490.4, globalRank: 5, type: 'country', flag: '🇰🇾' },
  { name: 'Luxembourg', holdings: 460.7, globalRank: 6, type: 'country', flag: '🇱🇺' },
  { name: 'Canada', holdings: 429.9, globalRank: 7, type: 'country', flag: '🇨🇦' },
  { name: 'Ireland', holdings: 367.5, globalRank: 8, type: 'country', flag: '🇮🇪' },
  // Stablecoin issuers: Treasury securities held directly (repo excluded), the same
  // basis as the country figures. Values match RESERVE_DATA in src/api/marketApi.ts.
  // Tether $122.84B (BDO, Sept 30, 2026) sits between South Korea ($143.1B, #17) and
  // Saudi Arabia ($122.0B), so it would be #18.
  { name: 'Tether (USDT)', holdings: 122.84, globalRank: 18, type: 'stablecoin' },
  // Circle $27.29B (USDC Reserve Report, Oct 30, 2026) is below the #20 holder in Table 5
  // (Israel, $107.6B), and Table 5 no longer lists smaller holders.
  { name: 'Circle (USDC)', holdings: 27.29, globalRank: null, type: 'stablecoin' },
];

const rankLabel = (rank: number | null) => (rank === null ? '20+' : `#${rank}`);

function formatBillions(value: number): string {
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(2)}T`;
  }
  return `$${Math.round(value)}B`;
}

export function TreasuryHoldingsCard() {
  const countries = HOLDERS.filter(h => h.type === 'country');
  const stablecoins = HOLDERS.filter(h => h.type === 'stablecoin');
  const maxHoldings = Math.max(...HOLDERS.map((h) => h.holdings));
  const stablecoinTotal = stablecoins.reduce((sum, s) => sum + s.holdings, 0);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-chrome-200 h-full">
      <div className="px-6 py-4 border-b border-chrome-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Landmark className="w-5 h-5 text-gold-500" />
            <h2 className="text-lg font-semibold text-chrome-900">
              US Treasury Holdings
            </h2>
          </div>
          <a
            href="https://ticdata.treasury.gov/resource-center/data-chart-center/tic/Documents/slt_table5.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-chrome-400 hover:text-chrome-600"
          >
            Source: Oct 2026 TIC
          </a>
        </div>
        <p className="text-xs text-chrome-500 mt-1">
          Global rankings of foreign holders
        </p>
      </div>

      <div className="px-6 py-4">
        {/* Stablecoin highlight */}
        <div className="mb-4 p-3 bg-gold-50 rounded-lg border border-gold-100">
          <p className="text-xs font-medium text-gold-500 uppercase tracking-wide mb-1">
            Combined Stablecoin Holdings
          </p>
          <p className="text-2xl font-bold font-mono-numbers text-gold-600">
            {formatBillions(stablecoinTotal)}
          </p>
          <p className="text-xs text-gold-500 mt-1">
            Tether and Circle, Treasuries held directly (repo excluded)
          </p>
        </div>

        {/* Top 8 Countries */}
        <div className="space-y-2.5">
          {countries.map((holder) => (
            <div key={holder.name} className="flex items-center gap-3">
              {/* Global Rank */}
              <div className="w-7 text-center shrink-0">
                <span className="text-xs font-semibold text-chrome-400">
                  {rankLabel(holder.globalRank)}
                </span>
              </div>

              {/* Flag */}
              <div className="w-6 text-center shrink-0">
                <span className="text-sm">{holder.flag}</span>
              </div>

              {/* Name and bar */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-chrome-700 truncate">
                    {holder.name}
                  </span>
                  <span className="text-sm font-mono-numbers text-chrome-600 ml-2">
                    {formatBillions(holder.holdings)}
                  </span>
                </div>
                <div className="h-2 bg-chrome-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-chrome-300"
                    style={{ width: `${(holder.holdings / maxHoldings) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stablecoin Issuers */}
        <div className="space-y-2.5 mt-2.5">
          {stablecoins.map((holder) => (
            <div key={holder.name} className="flex items-center gap-3">
              {/* Global Rank */}
              <div className="w-7 text-center shrink-0">
                <span className="text-xs font-semibold text-gold-500">
                  {rankLabel(holder.globalRank)}
                </span>
              </div>

              {/* Icon */}
              <div className="w-6 text-center shrink-0">
                {holder.name.includes('Tether') ? (
                  <span className="text-xs font-bold text-emerald-600">₮</span>
                ) : (
                  <img src="/circle-logo.png" alt="Circle" className="w-4 h-4 object-contain mx-auto" />
                )}
              </div>

              {/* Name and bar */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gold-600 truncate">
                    {holder.name}
                  </span>
                  <span className="text-sm font-mono-numbers text-chrome-600 ml-2">
                    {formatBillions(holder.holdings)}
                  </span>
                </div>
                <div className="h-2 bg-chrome-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gold-400"
                    style={{ width: `${(holder.holdings / maxHoldings) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
