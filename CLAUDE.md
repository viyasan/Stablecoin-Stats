# Stablecoin Market Dashboard

React + TypeScript dashboard for stablecoin market data, regulation tracking, and insights. Deployed on Vercel.

## Quick Commands

```bash
npm run dev            # Local dev server (Vite)
npm run build          # TypeScript check + Vite build
npm run test:run       # Single test run (Vitest)
npm run test           # Watch mode tests
npm run lint           # ESLint
```

Build runs `tsc -b && vite build` — TypeScript errors will fail the build.

## Tech Stack

- **Framework**: React 19, TypeScript 5 (strict mode), Vite 7
- **Routing**: React Router DOM 7
- **Styling**: Tailwind CSS 4 with custom primary color palette
- **Charts**: Recharts 3 (AreaChart, PieChart, LineChart)
- **Maps**: React Simple Maps (world regulation map)
- **Icons**: Lucide React
- **Testing**: Vitest + React Testing Library + MSW for API mocking
- **Deployment**: Vercel

## Architecture

```
src/
  api/           # Custom hooks for data fetching
  components/
    common/      # Reusable: Badge, Card, Skeleton, Spinner, etc.
    overview/    # Dashboard: KPI cards, charts, treasury, reserves
    canada/      # Canada regulation components
    countries/   # Global regulation components
    news/        # News display components
    layout/      # Header, Footer, PageContainer
  routes/        # Page components (OverviewPage, CanadaPage, etc.)
  types/         # Shared TypeScript interfaces
  utils/         # Formatting and calculation helpers
  config/        # API URLs, feature flags, cache durations
  data/          # Static datasets (country stablecoin registry in data/countries/)
  test/          # Test setup (jsdom, matchMedia mock, ResizeObserver mock)
```

### API Hook Pattern

All API hooks return the same interface:

```typescript
{ data: T | null, isLoading: boolean, error: Error | null, refetch: () => void }
```

Hooks live in `src/api/` and are re-exported from `src/api/index.ts`.

### Component Conventions

- Feature folders under `src/components/` — colocated with their test files
- Shared components in `src/components/common/`
- Tailwind for all styling — no CSS modules or styled-components
- Recharts for all data visualization
- Loading states use `Skeleton*` components from common
- Error states include a retry button calling `refetch()`

## Data Sources

| Source | File | Type |
|--------|------|------|
| DefiLlama API | `src/api/marketApi.ts`, `yieldApi.ts`, `useCountryReserves.ts` | Live — market caps, charts, chain breakdown, stablecoin list, yields, country stablecoin supply |
| Supabase cache | `api/market-summary.ts`, `api/cron/refresh.ts` | Live — daily Vercel cron snapshot of DefiLlama; `marketApi.ts` falls back to DefiLlama directly |
| On-chain RPC | `src/api/useCountryReserves.ts` | Live — per-chain token supply for issuers not on DefiLlama (e.g. QCAD) |
| News RSS | `src/api/newsApi.ts` via `api/rss/coindesk.ts`, `api/rss/cointelegraph.ts` (shared `api/_lib/rss.ts`) | Live — CoinDesk / CoinTelegraph, fetched server-side (no CORS on the feeds). No mock fallback: never show invented headlines |
| US Treasury TIC Data | `TreasuryHoldingsCard.tsx` | Static — October 2026 Table 5 (top 8 + Tether #18; Circle "20+", below the 20 holders Table 5 lists) |
| Tether/Circle Attestations | `marketApi.ts` RESERVE_DATA, `TreasuryHoldingsCard.tsx` | Static — Treasuries held directly (repo separate): Tether $122.84B (BDO, Sept 30, 2026), Circle $27.29B (USDC Reserve Report, Oct 30, 2026) |
| Country stablecoin registry | `src/data/countries/` (`canada.ts`, `us.ts`, `uk.ts`, `mexico.ts`) | Static — issuer profiles, timelines, attested supply. `us.ts` lists all 15 US-issued coins (Dec 2026), kept in step with `src/data/genius` by `us-genius.test.ts` |
| Global regulation | `src/components/countries/regulationMapData.ts` | Static — 11 jurisdictions, `lastVerified` per entry (Dec 21, 2026). `GASPCard.tsx` summarises 10 of them (not Mexico); keep its notes in step |
| Insights | `news/InsightsSection.tsx` | Static — curated reports (Dec 2026); check every link resolves when updating |
| DefiLlama API (GENIUS Tracker) | `api/genius.ts` → `src/data/genius/compute.ts` | Live, cached hourly at the CDN; last good copy in Supabase `genius_cache`; daily row in `genius_snapshots` via the cron |
| GENIUS status (charters, OCC register, watchlist, key dates) | `src/data/genius/*.ts` | Hand-maintained and sourced. Validated before every build (`vitest run src/data/genius`) |

Static data needs manual updates. Sources and dates are documented in comments and card attribution links.

### GENIUS Tracker (`/genius`)

- Status values must come from `src/data/genius/vocabulary.ts`. Never invent a status: unknown means "Not public".
- To record a change: add a sourced `history` entry in `status.ts` (or an `events` entry in `issuers.ts`), set the current value to match, and bump `REGISTER_CHECKED` in `sources.ts`. The changelog builds itself.
- Re-check the OCC register (https://www.occ.gov/topics/charters-and-licensing/genius-act/index-genius-act.html) around Jan 15 and Jan 18, 2027.
- Coins are matched to DefiLlama by numeric id, never by symbol (id 306 "GUSD" is Gate USD, not Gemini).
- Page titles live in `src/data/genius/pageMeta.ts` and `scripts/prerender-meta.mjs`. A test keeps them in step.

## Serverless functions (`api/`)

- Every function sets `export const config = { runtime: 'edge' }`. On the Node runtime they crash at load (FUNCTION_INVOCATION_FAILED): the package is `"type": "module"` and extensionless relative imports aren't resolved at runtime. Edge bundles them.
- Use one plain file per route (`api/rss/coindesk.ts`), not dynamic `[param].ts` files: those weren't routed behind the `vercel.json` `/api` rewrite.
- `vite dev` doesn't run these functions. Dev proxies in `vite.config.ts` stand in, so check a Vercel deploy before calling an API change done.

## Environment Variables

```
VITE_GTM_CONTAINER_ID          # Google Tag Manager
VITE_BEEHIIV_EMBED_URL         # Beehiiv newsletter signup form URL
VITE_SUPABASE_URL              # Supabase project URL (email signup; card hidden when missing)
VITE_SUPABASE_ANON_KEY         # Supabase anon/public key (email signup; card hidden when missing)

# Server-side, for api/ functions (set in Vercel project settings, not exposed to the browser)
SUPABASE_URL                   # Without it /api/market-summary and /api/history return 500 "supabaseUrl is required"
SUPABASE_ANON_KEY              # Read routes (market-summary, history)
SUPABASE_SERVICE_ROLE_KEY      # Writes: cron refresh, genius_cache
CRON_SECRET                    # Vercel cron auth for /api/cron/refresh
```

See `.env.example` for the template.

## Workflow Rules

- **Plan first**: Enter plan mode for any task or architectural decision
- **Verify before done**: Run `npm run build` — TypeScript errors fail the build. Run tests when touching API hooks or utils
- **Simplicity first**: Make every change as simple as possible. Minimal code impact
- **No temporary fixes**: Find root causes. No workarounds that will need revisiting
- **Minimal impact**: Only touch what's necessary. Don't refactor adjacent code
- **Data consistency**: When the same metric appears in multiple cards (e.g. treasury holdings), ensure values match across all components
