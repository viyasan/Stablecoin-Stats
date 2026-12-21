import { Navigate, useParams } from 'react-router-dom';
import { PageContainer } from '../components/layout';
import { CountryBentoGrid, GASPCard, REGULATION_COUNTRIES } from '../components/countries';

// Serves both /regulation and /regulation/:code.
// /regulation/:code opens that country on the map. Codes match the ids in
// regulationMapData.ts case-insensitively, so old links like /regulation/US and
// legacy /countries/eu (forwarded by CountryMarketPage) still work. An unknown
// code goes back to the plain map rather than showing a "not found" page.
export function CountriesPage() {
  const { code } = useParams<{ code?: string }>();
  const countryId = code?.toLowerCase();

  if (countryId && !REGULATION_COUNTRIES.some((c) => c.id === countryId)) {
    return <Navigate to="/regulation" replace />;
  }

  return (
    <PageContainer
      title="Regulatory Landscape"
      subtitle="Global view of stablecoin regulation and progress by country/region"
    >
      {/* key: re-mount when the code changes so the right country opens */}
      <CountryBentoGrid key={countryId ?? 'none'} initialCountryId={countryId} />
      <GASPCard className="mt-8" />
    </PageContainer>
  );
}
