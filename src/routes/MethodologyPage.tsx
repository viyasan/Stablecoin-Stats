// /methodology — how the GENIUS Tracker defines, sources and refreshes its data.

import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { PageContainer } from '../components/layout';
import { formatDate } from '../components/genius';
import { DEFILLAMA_STABLECOINS, OCC_ACTIVE_BANKS_AS_OF, OCC_ACTIVE_BANKS_LIST, OCC_GENIUS_REGISTER, REGISTER_CHECKED } from '../data/genius';
import { GENIUS_META } from '../data/genius/pageMeta';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-chrome-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-chrome-900 mb-2">{title}</h2>
      <div className="space-y-2 text-sm text-chrome-700 leading-relaxed">{children}</div>
    </section>
  );
}

const a = 'underline hover:text-gold-600';

export function MethodologyPage() {
  const meta = GENIUS_META['/methodology'];
  useDocumentTitle(meta.title, meta.description);

  return (
    <PageContainer>
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-7 h-7 text-gold-500" aria-hidden />
          <h1 className="text-2xl sm:text-3xl font-bold text-chrome-900">Methodology</h1>
        </div>
        <p className="text-chrome-600">
          How the <Link to="/genius" className={a}>GENIUS Tracker</Link> works.
        </p>
      </header>

      <div className="space-y-4">
        <Section title="What counts as US-issued">
          <p>
            A coin is <strong>US-issued</strong> when its legal issuer of record (the entity that mints and redeems it) is a
            US-chartered bank or trust company, or a US-licensed money transmitter. The issuer is often not the brand on the token:
            Tether's USA₮, for example, is issued by Anchorage Digital Bank, N.A.
          </p>
          <p>
            <strong>Offshore reference</strong> coins (USDT, USDG) are large dollar coins issued outside the US. They're shown for
            context and never counted in US totals.
          </p>
        </Section>

        <Section title="Not covered">
          <p>
            Crypto-collateralised and synthetic dollars such as USDe, USDS and DAI aren't in the tracker. None has a US-chartered
            issuer, and no regulator has said how the GENIUS Act applies to them. Their supply is on the{' '}
            <Link to="/stats" className={a}>Stats</Link> page.
          </p>
        </Section>

        <Section title="Supply and peg">
          <p>
            Supply is circulating supply from{' '}
            <a href={DEFILLAMA_STABLECOINS} target="_blank" rel="noopener noreferrer" className={a}>DefiLlama</a>, including bridged
            supply as DefiLlama counts it. The 30-day change compares today with DefiLlama's figure from a month earlier.
          </p>
          <p>
            Peg is the DefiLlama price shown as the distance from $1 in basis points (1 bp = $0.0001). Moves beyond 50 bps are
            flagged. A price more than 5% from $1 is labelled <em>Unverified</em> until a second source confirms it, because bad
            price feeds happen; genuine depegs are kept, not hidden.
          </p>
          <p>
            Data refreshes about once an hour. If DefiLlama is unavailable, the page shows the last good data with a "Data
            delayed" notice. It never shows zeros or blanks as if they were real values.
          </p>
        </Section>

        <Section title="Legal status">
          <p>
            <strong>Charter</strong> comes from the OCC's{' '}
            <a href={OCC_ACTIVE_BANKS_LIST} target="_blank" rel="noopener noreferrer" className={a}>list of active national banks</a>{' '}
            (as of {formatDate(OCC_ACTIVE_BANKS_AS_OF)}), OCC decision letters, and state regulator or issuer disclosures. "OCC charter:
            active" means the bank is on the OCC active list; "conditional" means it has preliminary approval but has not opened.
          </p>
          <p>
            <strong>GENIUS application</strong> and <strong>waiver</strong> come only from the{' '}
            <a href={OCC_GENIUS_REGISTER} target="_blank" rel="noopener noreferrer" className={a}>OCC GENIUS register</a>, last
            checked {formatDate(REGISTER_CHECKED)}. "Not public" means no entry on the register; it does not mean an issuer has not
            applied in private.
          </p>
          <p>
            <strong>Route</strong> (which GENIUS path an issuer will use) is shown only when the issuer or a regulator has said so
            publicly. We don't infer it.
          </p>
          <p>
            We never describe a coin as "compliant", "safe", "approved" or "licensed" unless a public regulator record says so.
          </p>
        </Section>

        <Section title="Corrections">
          <p>
            Status data is maintained by hand and every change is reviewed before publishing. Corrections are dated and listed on
            the <Link to="/genius/changelog" className={a}>changelog</Link>.
          </p>
        </Section>

        <Section title="Independence">
          <p>
            No issuer pays for placement, ranking, labels or colours. Badge colours follow the status, never the issuer. Any paid
            relationship will be disclosed on this page. There are none today.
          </p>
          <p>Informational only. Not investment or legal advice.</p>
        </Section>
      </div>
    </PageContainer>
  );
}
