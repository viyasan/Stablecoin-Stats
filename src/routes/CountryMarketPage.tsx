import { useParams, Navigate, Link } from 'react-router-dom';
import { PageContainer } from '../components/layout';
import { SkeletonCanadaPage } from '../components/common';
import {
  ReserveCard,
  ComparisonTable,
  CompanyProfileCards,
  CompanyTimelines,
  CountryFlag,
  HonourableMentions,
} from '../components/countries-market';
import { useCountryStablecoins, useCountryExchanges, useCountryReserves } from '../api';
import { getCountry } from '../data/countries';

/**
 * One page per country in the Countries section, driven entirely by that country's
 * dataset. Sections that depend on optional data (company profiles, timelines)
 * render only where the dataset provides it, so lighter countries simply omit them.
 */
// The comparison table has a column per coin; beyond this it no longer fits.
const COMPARISON_MAX = 6;

export function CountryMarketPage() {
  const { slug = '' } = useParams();
  const dataset = getCountry(slug);

  const { data: stablecoins, isLoading } = useCountryStablecoins(slug);
  const { data: exchanges } = useCountryExchanges(slug);
  const { data: reserveSupply, isLoading: isLoadingSupply } = useCountryReserves(slug);

  // The regulation tracker used to own /countries/:code. A slug with no dataset is
  // therefore treated as one of those legacy links and forwarded to its regulation
  // page — which also means adding a country is purely a data change.
  if (!dataset) {
    return <Navigate to={`/regulation/${slug}`} replace />;
  }

  if (isLoading) {
    return (
      <PageContainer>
        <SkeletonCanadaPage />
      </PageContainer>
    );
  }

  if (!stablecoins) {
    return (
      <PageContainer>
        <div className="bg-white rounded-lg shadow-sm border border-chrome-200 p-8">
          <p className="text-chrome-500 text-center">Failed to load data</p>
        </div>
      </PageContainer>
    );
  }

  const { meta } = dataset;
  const hasProfiles = stablecoins.some((s) => s.parentCompany);
  const hasTimelines = stablecoins.some((s) => s.companyTimeline?.length);

  return (
    <PageContainer>
      {/* Hero Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold text-chrome-800">{meta.name}</h1>
          <CountryFlag slug={meta.slug} />
        </div>
        <p className="text-lg text-chrome-500">{meta.tagline}</p>
        {/* Charter and GENIUS status for these coins live on /genius. */}
        {meta.slug === 'us' && (
          <Link
            to="/genius"
            className="inline-flex items-center gap-1 mt-3 rounded-lg border border-gold-500/40 bg-gold-50 px-3 py-2 text-sm font-medium text-gold-600 hover:bg-gold-100"
          >
            Charter, GENIUS application and waiver status for each coin: open the GENIUS Tracker →
          </Link>
        )}
      </div>

      {/* Company Profile Cards */}
      {hasProfiles && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-chrome-800 mb-4">
            Leading {meta.demonym} Stablecoin Issuers
          </h2>
          <CompanyProfileCards stablecoins={stablecoins} />
        </section>
      )}

      {/* Reserve & Transparency */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-chrome-800 mb-4">
          Reserve &amp; Transparency
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {stablecoins.map((stablecoin) => (
            <ReserveCard
              key={stablecoin.id}
              stablecoin={stablecoin}
              chains={reserveSupply?.[stablecoin.id] ?? null}
              isLoadingSupply={isLoadingSupply}
              country={meta}
              cardGradients={dataset.cardGradients}
            />
          ))}
        </div>
      </section>

      {/* Comparison Table. It has one column per coin, so with more than
          COMPARISON_MAX coins (the US has 15) it shows the largest four and points
          to /genius, which compares every coin in one sortable table. */}
      <section className="mb-8">
        <ComparisonTable
          heading={
            stablecoins.length > COMPARISON_MAX
              ? `${meta.demonym} Stablecoins - The Four Largest`
              : `${meta.demonym} Stablecoins - Across the Board`
          }
          stablecoins={stablecoins.length > COMPARISON_MAX ? stablecoins.slice(0, 4) : stablecoins}
          exchanges={exchanges || []}
        />
        {stablecoins.length > COMPARISON_MAX && (
          <p className="mt-3 text-sm text-chrome-500">
            All {stablecoins.length} side by side, with charter and GENIUS status:{' '}
            <Link to="/genius" className="font-medium text-gold-600 hover:text-gold-700">
              GENIUS Tracker →
            </Link>
          </p>
        )}
      </section>

      {/* Honourable Mentions */}
      {dataset.honourableMentions && dataset.honourableMentions.length > 0 && (
        <section className="mb-8">
          <HonourableMentions groups={dataset.honourableMentions} />
        </section>
      )}

      {/* Company Timelines */}
      {hasTimelines && (
        <section>
          <CompanyTimelines stablecoins={stablecoins} demonym={meta.demonym} />
        </section>
      )}
    </PageContainer>
  );
}
