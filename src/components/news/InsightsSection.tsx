import { InsightCard } from './InsightCard';
import type { InsightItem } from '../../types';

// Curated insights - update monthly. Weighted toward US primary sources (Fed, NY Fed)
// now that the site is US-focused. Check every link still resolves when updating.
// Last updated: Dec 21, 2026. Removed: two Artemis pages (404), Coinbase monthly
// outlook (no longer reachable), and a third-party summary of the Allium report
// (Allium's own report page is gone, and we link primary sources only).
const INSIGHTS: InsightItem[] = [
  {
    id: '1',
    title: 'Stablecoins in 2025: Developments and Financial Stability Implications',
    source: 'Federal Reserve',
    url: 'https://www.federalreserve.gov/econres/notes/feds-notes/stablecoins-in-2025-developments-and-financial-stability-implications-20260408.html',
    summary: 'Fed staff note (Apr 2026): stablecoin market cap grew about 50% in 2025, with stronger adoption for coins holding safer, more liquid reserves, and new links between banks and the digital-asset system.',
    category: 'market-data',
  },
  {
    id: '2',
    title: 'Stablecoins after GENIUS: Private Money, Public Debt, and the Global Dollar',
    source: 'Brookings',
    url: 'https://www.brookings.edu/articles/stablecoins-after-genius/',
    summary: 'Nellie Liang and Brent Neiman on how payment stablecoins could reshape the US financial system, and the questions GENIUS Act implementation raises for stability and illicit finance.',
    category: 'regulation',
  },
  {
    id: '3',
    title: 'Stablecoins and (Non)Crypto Shocks: A 2026 Update',
    source: 'New York Fed',
    url: 'https://libertystreeteconomics.newyorkfed.org/2026/07/stablecoins-and-noncrypto-shocks-a-2026-update/',
    summary: 'Liberty Street Economics (Jul 2026): dollar stablecoins grew about 30% since April 2025, and a case study of USDC after the 2023 SVB failure shows how outside shocks hit reserve assets.',
    category: 'market-data',
  },
  {
    id: '4',
    title: 'New Forms of Money and the U.S. Monetary Aggregates',
    source: 'Federal Reserve',
    url: 'https://www.federalreserve.gov/econres/notes/feds-notes/new-forms-of-money-and-the-u-s-monetary-aggregates-20260904.html',
    summary: 'Fed staff note (Sep 2026) outlining how money-like digital assets such as stablecoins could be brought into M1 and M2. Independent research, not a policy decision.',
    category: 'regulation',
  },
  {
    id: '5',
    title: 'The WhatsApp Moment for Money Is Here',
    source: 'a16z',
    url: 'https://a16zcrypto.com/posts/article/stablecoins-whatsapp-moment-money/',
    summary: 'Stablecoins are doing to money what WhatsApp did to messaging — slashing costs, speeding settlement, and going mainstream as regulatory clarity and institutional adoption accelerate.',
    category: 'infrastructure',
  },
  {
    id: '6',
    title: 'State of the USDC Economy',
    source: 'Circle',
    url: 'https://www.circle.com/reports/state-of-the-usdc-economy',
    summary: 'Official Circle report on USDC circulation, use cases, and the growing ecosystem of applications built on USDC rails.',
    category: 'market-data',
  },
];

export function InsightsSection() {
  return (
    <div>
      {/* Insights grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {INSIGHTS.map((insight) => (
          <InsightCard key={insight.id} item={insight} />
        ))}
      </div>

      {/* Attribution */}
      <div className="mt-8 text-center">
        <p className="text-sm text-chrome-400">
          Curated by StablecoinStats · Updated December 2026
        </p>
      </div>
    </div>
  );
}
