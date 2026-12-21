import { ImageResponse } from '@vercel/og';
import { computeTracker } from '../src/data/genius/compute';

export const config = {
  runtime: 'edge',
};

interface MarketData {
  totalMarketCap: number;
  change30d: number;
}

function formatMarketCap(value: number): string {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(1)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(1)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`;
  return `$${value.toFixed(0)}`;
}

function formatChange(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

async function fetchMarketData(): Promise<MarketData> {
  const [stablecoinsRes, chartsRes] = await Promise.all([
    fetch('https://stablecoins.llama.fi/stablecoins?includePrices=true'),
    fetch('https://stablecoins.llama.fi/stablecoincharts/all'),
  ]);

  if (!stablecoinsRes.ok || !chartsRes.ok) {
    throw new Error('DefiLlama API error');
  }

  const stablecoinsData = await stablecoinsRes.json() as { peggedAssets: { circulating?: { peggedUSD: number } }[] };
  const chartsData = await chartsRes.json() as { date: string; totalCirculatingUSD?: { peggedUSD: number }; totalCirculating?: { peggedUSD: number } }[];

  // Calculate total market cap from stablecoins list
  let totalMarketCap = 0;
  for (const coin of stablecoinsData.peggedAssets) {
    totalMarketCap += coin.circulating?.peggedUSD || 0;
  }

  // Calculate 30d change from chart data
  const latestPoint = chartsData[chartsData.length - 1];
  const currentFromChart = latestPoint?.totalCirculatingUSD?.peggedUSD
    ?? latestPoint?.totalCirculating?.peggedUSD
    ?? totalMarketCap;

  const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
  let thirtyDayPoint = chartsData[0];
  let minDiff = Infinity;
  for (const point of chartsData) {
    const diff = Math.abs(parseInt(point.date) * 1000 - thirtyDaysAgo);
    if (diff < minDiff) {
      minDiff = diff;
      thirtyDayPoint = point;
    }
  }

  const thirtyDayValue = thirtyDayPoint?.totalCirculatingUSD?.peggedUSD
    ?? thirtyDayPoint?.totalCirculating?.peggedUSD
    ?? currentFromChart;

  const change30d = thirtyDayValue > 0
    ? Math.round(((currentFromChart - thirtyDayValue) / thirtyDayValue) * 10000) / 100
    : 0;

  return { totalMarketCap, change30d };
}

// ---------------------------------------------------------------------------
// /api/og?page=genius: link-preview card for the GENIUS Tracker.
// Shows the US-issued total, its share of all USD stablecoins and the days left
// until the Act takes effect. If DefiLlama is down it still renders the title
// and countdown, so a shared link never shows a broken image.
// ---------------------------------------------------------------------------
const GENIUS_EFFECTIVE_MS = Date.parse('2027-01-18T05:00:00Z'); // midnight ET, Jan 18, 2027

async function renderGeniusCard(): Promise<ImageResponse> {
  let usSupply: number | null = null;
  let share: number | null = null;
  try {
    const res = await fetch('https://stablecoins.llama.fi/stablecoins?includePrices=true', { signal: AbortSignal.timeout(8000) });
    const body = (await res.json()) as { peggedAssets?: unknown };
    const data = computeTracker(body.peggedAssets, new Date().toISOString());
    usSupply = data.totals.usIssuedSupply;
    share = data.totals.usIssuedShare;
  } catch {
    // Render without live numbers.
  }
  const msLeft = GENIUS_EFFECTIVE_MS - Date.now();
  const countdown = msLeft > 0 ? `GENIUS takes effect in ${Math.ceil(msLeft / 86_400_000)} days` : 'GENIUS Act in effect since Jan 18, 2027';

  return new ImageResponse(
    (
      <div style={{ width: '1200px', height: '630px', display: 'flex', flexDirection: 'column', backgroundColor: '#1A1D21', padding: '60px', fontFamily: 'Inter, sans-serif' }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center' }}>
          <div style={{ fontSize: '20px', color: '#D4A437', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', display: 'flex' }}>
            US Stablecoin GENIUS Tracker
          </div>
          <div style={{ fontSize: '52px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.15, marginTop: '16px', display: 'flex' }}>
            Every US dollar stablecoin: supply, peg and legal status.
          </div>
          <div style={{ display: 'flex', gap: '64px', marginTop: '40px' }}>
            {usSupply !== null && (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: '64px', fontWeight: 800, color: '#D4A437', display: 'flex' }}>{formatMarketCap(usSupply)}</div>
                <div style={{ fontSize: '20px', color: '#9CA3AF', display: 'flex' }}>US-issued supply</div>
              </div>
            )}
            {share !== null && (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: '64px', fontWeight: 800, color: '#FFFFFF', display: 'flex' }}>{share.toFixed(1)}%</div>
                <div style={{ fontSize: '20px', color: '#9CA3AF', display: 'flex' }}>of all USD stablecoins</div>
              </div>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #2D3139', paddingTop: '24px' }}>
          <div style={{ fontSize: '22px', fontWeight: 700, color: '#D4A437', display: 'flex' }}>stablecoinstats.xyz/genius</div>
          <div style={{ fontSize: '20px', color: '#9CA3AF', display: 'flex' }}>{countdown}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

export default async function handler(req: Request) {
  if (new URL(req.url).searchParams.get('page') === 'genius') {
    return renderGeniusCard();
  }

  let marketData: MarketData | null = null;

  try {
    marketData = await fetchMarketData();
  } catch {
    // Fallback: render branding without live data
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#1A1D21',
          padding: '60px',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {/* Top section */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flex: 1,
          }}
        >
          {/* Left side: branding */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              maxWidth: '560px',
            }}
          >
            <div
              style={{
                fontSize: '18px',
                color: '#D4A437',
                fontWeight: 600,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: '16px',
                display: 'flex',
              }}
            >
              Real-Time Market Data
            </div>
            <div
              style={{
                fontSize: '52px',
                fontWeight: 800,
                lineHeight: 1.1,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <span style={{ color: '#FFFFFF' }}>Everything</span>
              <span style={{ color: '#D4A437' }}>Stablecoins</span>
            </div>
            <div
              style={{
                fontSize: '20px',
                color: '#9CA3AF',
                marginTop: '20px',
                lineHeight: 1.5,
                display: 'flex',
              }}
            >
              A comprehensive outlook on the global stablecoin market
            </div>
          </div>

          {/* Right side: live data */}
          {marketData && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                justifyContent: 'center',
                minWidth: '380px',
              }}
            >
              <div
                style={{
                  fontSize: '16px',
                  color: '#9CA3AF',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '1.5px',
                  marginBottom: '12px',
                  display: 'flex',
                }}
              >
                Total Market Cap
              </div>
              <div
                style={{
                  fontSize: '72px',
                  fontWeight: 800,
                  color: '#D4A437',
                  lineHeight: 1,
                  display: 'flex',
                }}
              >
                {formatMarketCap(marketData.totalMarketCap)}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginTop: '16px',
                  gap: '8px',
                }}
              >
                <div
                  style={{
                    fontSize: '28px',
                    fontWeight: 700,
                    color: marketData.change30d >= 0 ? '#22C55E' : '#EF4444',
                    display: 'flex',
                  }}
                >
                  {formatChange(marketData.change30d)}
                </div>
                <div
                  style={{
                    fontSize: '18px',
                    color: '#9CA3AF',
                    fontWeight: 400,
                    display: 'flex',
                  }}
                >
                  30d change
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #2D3139',
            paddingTop: '24px',
          }}
        >
          <div
            style={{
              fontSize: '22px',
              fontWeight: 700,
              color: '#D4A437',
              display: 'flex',
            }}
          >
            stablecoinstats.xyz
          </div>
          <div
            style={{
              fontSize: '16px',
              color: '#6B7280',
              display: 'flex',
            }}
          >
            Track USDT, USDC, DAI & 200+ stablecoins
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
