# GENIUS Tracker for stablecoinstats.xyz: final plan

## Context

StablecoinStats (`/Users/viyasan/Stablecoin-Project`, React SPA on Vercel) should become a US-stablecoin-focused site before the GENIUS Act takes effect on **Mon Jan 18, 2027**. Target: live by Thu Jan 14.

Owner decisions so far:
- The homepage stays as it is.
- The new page is the **GENIUS Tracker** at `/genius`. Its tone is neutral, and the word "Scoreboard" doesn't appear anywhere.
- Unconfirmed status shows "Not public".
- The personal email is removed. This is already done in `src/routes/DisclaimerPage.tsx`.
- The stale US regulation copy gets a full rewrite.

The brief (`~/Downloads/STABLECOINSTATS_SCOREBOARD_BRIEF.md`) had wrong seed data. Every open question is now answered from primary sources (§1).

---

## 1. Research answers to every open question

**Primary sources:**
- **OCC "National Banks Active As of 11/30/2026"** (occ.gov/.../national-by-name.pdf). It lists Anchorage Digital Bank N.A., BitGo Bank & Trust N.A., Fidelity Digital Assets N.A., First National Digital Currency Bank N.A. (Circle), Paxos Trust Company N.A., Ripple National Trust Bank and SoFi Bank N.A. as **active**. Bridge National Trust Bank and World Liberty Trust Co. are **not** listed, so they're still conditional.
- **OCC GENIUS register** (occ.gov/topics/charters-and-licensing/genius-act/): as of Dec 21, 2026 it lists applications and waiver requests only from **Anzens, Inc.** (12/18) and **1MONEY USA, Inc.** (12/16), both Pending. No tracked issuer has filed publicly.

| Q | Answer | Source |
|---|---|---|
| 1. USDC issuer of record | **Circle Internet Financial, LLC**, which holds state money transmitter licences. Circle's national trust bank (First National Digital Currency Bank, N.A.) is active, with final approval on Jul 10, 2026. Circle New York Trust (NYDFS limited purpose trust, Jul 31, 2026) is where issuance is *expected* to move. That move isn't confirmed. | circle.com/legal/usdc-terms; OCC active list; Business Wire 7/10/26; NYDFS coverage 7/31/26 |
| 2. OUSD issuer of record | **Bridge (Stripe)**. Bridge's docs say: "Bridge is the issuer of OUSD. Bridge mints, burns, and holds the reserves." Open Standard runs the network. Reserves sit at BNY, BlackRock and Lead Bank. Bridge National Trust Bank is **conditional** (Feb 12, 2026, CD 1365). | apidocs.bridge.xyz/overview; OCC CD 1365; OCC active list |
| 3. Paxos charter | **Active.** Paxos Trust Company, N.A. is on the OCC's active list (11/30/2026). An Aug 2026 article saying it was still conditional is out of date. It issues PYUSD and USDP. USDG is issued by Paxos Digital Singapore (MAS). | OCC active list; paxos.com/regulatory-record |
| 4. Missed coins | **Add all four.** CASH (Phantom) and mUSD (MetaMask) are issued by Bridge. FIDD is issued by Fidelity Digital Assets, N.A. (active). USDPT (Western Union, launched May 4, 2026) is issued by Anchorage. | Stripe/Bridge, The Block, Fortune, OCC list |
| 5. USDe / USDS / DAI | **Don't include them in the tracker table.** No regulator has said how GENIUS applies to protocol-issued or synthetic dollars, and none has a US-chartered issuer. Add one Methodology line that names them as "not covered", with a link to `/stats`. That avoids implying a legal classification. | GENIUS definition of payment stablecoin (law-firm summaries) |

**Other corrections to the brief:**
- **RLUSD:** issued by **Standard Custody & Trust Co.**, a NYDFS trust. Ripple National Trust Bank, which holds the reserves, is active with final approval on Oct 26, 2026.
- **USD1:** issued by **BitGo Bank & Trust, N.A.** World Liberty Trust Co., N.A. got conditional approval on Aug 14, 2026 (CD 1385) and plans to take over issuance. The depeg to $0.94 on Nov 28, 2026 is under OCC review.
- **SOFID:** issued *directly* by SoFi Bank, N.A., an insured national bank. GENIUS routes bank issuance through subsidiaries, so the route shows "Not public".
- **Data keys:** DefiLlama id 306 is *Gate USD* (also "GUSD"), so always key coins by DefiLlama id.

**Verified ids, live supply (Dec 21):**

| Coin | id | Supply |
|---|---|---|
| USDC | 2 | 69.26B |
| RLUSD | 250 | 3.06B |
| PYUSD | 120 | 2.47B |
| USD1 | 262 | 1.97B |
| OUSD | 443 | 1.52B |
| USDGO | 347 | 1.23B |
| SOFID | 430 | 0.71B |
| USDTB | 221 | 0.34B |
| USAT | 343 | 0.21B |
| CASH | 316 | 0.14B |
| FIDD | 348 | 0.05B |
| mUSD | 313 | 0.05B |
| GUSD (Gemini) | 19 | 0.03B |
| USDP | 11 | 0.02B |
| USDPT | 386 | 0.01B |

Offshore reference rows: USDT (id 1) $169.95B and USDG (id 286) $2.58B.

**US-issued total (15 coins) ≈ $81.1B, about 28.9% of $281.05B.**

---

## 2. Data model (TypeScript, not JSON)

`tsconfig.app.json` has no `resolveJsonModule`, and the repo keeps its datasets as `.ts` (see `src/data/countries/us.ts`). So the data goes in TypeScript files, typed with unions. **A value outside the vocabulary fails `tsc` and so fails the build.**

New folder `src/data/genius/`:
- `vocabulary.ts`: union types plus label and colour maps. The charter vocabulary is refined from brief §5.2, because research showed the brief's labels can't express "the issuer holds a state licence but its affiliate has an OCC charter":
  - `charter`: `occ_active` "OCC charter: active" · `occ_conditional` "OCC charter: conditional" · `state_trust` "State trust charter" · `state_licensed` "State money transmitter licences" · `none` "No US charter" · `unknown` "Not public"
  - `route`: as in the brief, defaulting to `unknown`
  - `genius_application`: as in the brief, plus `returned` from the OCC register
  - `waiver`: as in the brief, plus `pending`
  - badge colours: grey for unknown/none/not_public, blue for pending/filed, amber for conditional, green for active/approved, red for denied
- `issuers.ts`: legal entity, slug, its own charter, and a group OCC charter (entity, stage, source). Example: Anchorage Digital Bank issues USAT, USDGO, USDTB and USDPT.
- `coins.ts`: symbol, name, brand, `defillamaId`, `issuerSlug`, `segment` (`us_issued` | `offshore_reference` | `watchlist`), and the attestation page URL (Circle, Paxos, Ripple, Anchorage, Bridge `reserves.bridge.xyz/ousd`, BitGo).
- `status.ts`: per coin `route`, `genius_application`, `waiver`, `as_of`, `notes[]` and `history[]`. Each history entry has `{date, field, value, source, note}`. All GENIUS and waiver values are `not_public`, sourced to the OCC register on 2026-12-21.
- `timeline.ts`: the verified key dates (§5).
- `validate.ts` and `validate.test.ts`: every history entry has an https source, each current value equals its latest history entry, and every coin has an issuer. The build script becomes `vitest run src/data/genius && tsc -b && vite build`, so a bad entry fails the build loudly.

Watchlist entries, shown in a "Coming" strip and not counted in totals:
- PAYO-USD (Payoneer, OCC conditional Nov 20, 2026)
- the 21-institution consortium coin (H1 2027 target, announced Sep 1, 2026)
- World Liberty Trust Co., the planned issuer for USD1

A "Filed with the OCC" strip lists Anzens and 1MONEY from the register.

## 3. API and refresh

- **New `api/genius.ts`** (edge). It follows the pattern in `api/market-summary.ts` and the DefiLlama typing in `api/cron/refresh.ts`.
  - It makes one `stablecoins?includePrices=true` call with a 10 s timeout. It filters `peggedUSD`, joins coins by `defillamaId`, and computes the rows, US total, share, and 30-day and 7-day changes.
  - **Sanity checks:** a coin whose price is more than 0.05 off $1 is marked `unverified`; a coin that's missing shows "—" in its row and gets logged; a missing expected key throws.
  - **Caching:** `Cache-Control: s-maxage=3600, stale-while-revalidate=600`, so the CDN refreshes hourly on any Vercel plan.
  - **Fallback:** each success upserts a `genius_cache` row (jsonb) through `supabaseAdmin` (`api/_lib/supabase-server.ts`). On failure it serves that row with `stale: true` and `fetchedAt`.
- **`api/cron/refresh.ts`:** also inserts a `genius_snapshots` row (date plus jsonb of the rows) on its existing daily run. This history will feed the Pulse later.
- **`supabase_schema.sql`:** add the `genius_cache` and `genius_snapshots` tables. The owner runs the SQL in Supabase.
- **New `src/api/geniusApi.ts`:** a `useGeniusTracker()` hook returning `{data, isLoading, error, refetch}`, exported from `src/api/index.ts`.

## 4. Pages and components

**`/genius`** (`src/routes/GeniusPage.tsx`, components in `src/components/genius/`):
1. **Header:** "US Stablecoin GENIUS Tracker". The tagline is: "Every US dollar stablecoin: supply, peg and legal status. Sourced."
2. **Headline strip:** US-issued supply · share of all USD stablecoins · 30-day change · `Countdown` to 2027-01-18 00:00 ET (`2027-01-18T05:00:00Z`). Underneath: an as-of stamp and the line "Source: DefiLlama, OCC, issuers."
3. **Delayed banner:** shown when `stale` is set, or when the data is more than 3 hours old.
4. **Filter and table** (`TrackerTable`):
   - Filters: All / US-issued / Offshore reference.
   - Columns: Coin · Brand · Issuer of record · Issuer charter · GENIUS application · Waiver · Supply · 30d · Peg (bps).
   - Sorting: supply descending by default, and any numeric column can be sorted.
   - Badges reuse `src/components/common/Badge.tsx`, with a tooltip showing the as-of date and a source link.
   - A peg more than 50 bps off gets a flag.
   - Below `md` the table becomes cards.
5. **Offshore reference rows:** USDT and USDG, both with "No Treasury comparability finding", sourced.
6. **"Filed with the OCC" strip and "Coming" strip.**
7. **Recent status changes** (the last 5 history entries) and the **Key dates** timeline.
8. **"What GENIUS requires":** 5 bullets (1:1 reserves, redemption, no yield to holders, permitted issuers only, the three routes plus foreign registration), each with a link.
9. **Email signup card** using the existing, unused `useEmailSignup` in `src/api/supabaseApi.ts`, which writes to the `email_signups` table. No new provider.
10. **Footer note:** "Informational only. Not investment or legal advice." and DefiLlama credit.

**Other pages:**
- **`/genius/changelog`:** every history entry across coins, newest first, each with a source.
- **`/methodology`:**
  - the definition of "US-issued" (the legal issuer of record is a US-chartered or US-licensed entity)
  - supply and peg source (DefiLlama)
  - refresh cadence
  - the "not covered" line for USDe/USDS/DAI
  - corrections: "Corrections are logged on /genius/changelog"
  - neutrality and conflicts statement
- **Routing:** add these routes in `src/App.tsx` and exports in `src/routes/index.ts`. Add **GENIUS** as the 2nd nav item in `src/components/layout/Header.tsx`, plus links in `Footer.tsx`.

## 5. Rewrites of existing content (US focus and accuracy)

**`src/components/countries/regulationMapData.ts` (US entry):**
- Replace `keyPoints` with the verified timeline:
  - 2025-07-18 signed
  - 2025-12-12 five OCC conditional charters
  - 2026-07-10 Circle final; 2026-10-26 Ripple final; Paxos, BitGo, Fidelity, Anchorage active (OCC list 11/30/26)
  - 2026-08-18 Treasury Section 3 proposal (platform ban on unpermitted coins from 2028-07-18)
  - 2026-09-24 Fed proposal, not final
  - 2026-10-21 OCC final rule
  - 2026-12-10 FDIC final rule
  - 2026-12-14 OCC application window opens
  - 2027-01-15 practical waiver cutoff (Jan 18 is MLK Day)
  - 2027-01-18 effective
  - ~2027-05-18 first 120-day decisions
- Add a "Fall 2026" legislative block with those dates and their sources.
- Rewrite the `stablecoinIssuers` rows in neutral, sourced wording. Remove "well-positioned for compliance", "world's largest regulated" and "must comply by July 2028". Tether becomes: "Issued offshore. Treasury's proposed rule would bar US platforms from offering unpermitted coins from July 18, 2028."

**Other files:**
- `src/components/overview/QuickInsightsCarousel.tsx` insight #5: change to "OCC final rule Oct 21, 2026; GENIUS takes effect Jan 18, 2027".
- `src/data/countries/us.ts`:
  - fix RLUSD's issuer (Standard Custody & Trust) and USD1's issuer (BitGo Bank & Trust)
  - update the stale hard-coded supply (USDT $184.04B and USDG $3.09B) with an "as of Dec 21, 2026" comment
  - add a "Full list with live supply and status → /genius" link, through the country page template in `src/routes/CountryMarketPage.tsx`
  - don't restructure the dataset (keeps the change small)

## 6. Link previews and SEO (the SPA problem)

- Add a post-build script, `scripts/prerender-meta.mjs`, that runs after `vite build`. It copies `dist/index.html` to `dist/genius/index.html`, `dist/genius/changelog/index.html` and `dist/methodology/index.html`, swapping in each page's title, description, canonical URL, OG/Twitter tags and `Dataset` JSON-LD.
- Vercel serves files from disk before rewrites, so crawlers get the right card and the SPA still hydrates.
- Titles:
  - `/genius`: "US Stablecoin GENIUS Tracker: Supply, Peg & GENIUS Act Status | StablecoinStats"
  - the other pages get their own title and description
- Add a `useDocumentTitle` hook so the title is right during in-app navigation.
- **OG image:** `api/og.tsx` gets a `?page=genius` variant showing the US-issued total, share and the "GENIUS in Xd" countdown.

## 7. Files touched (summary)

- **New:** `src/data/genius/*`, `src/api/geniusApi.ts`, `src/routes/{GeniusPage,GeniusChangelogPage,MethodologyPage}.tsx`, `src/components/genius/*` (HeadlineStrip, Countdown, TrackerTable, StatusBadge, FilingsStrip, KeyDates, SignupCard), `api/genius.ts`, `scripts/prerender-meta.mjs`
- **Edited:** `src/App.tsx`, `src/routes/index.ts`, `src/api/index.ts`, `Header.tsx`, `Footer.tsx`, `regulationMapData.ts`, `QuickInsightsCarousel.tsx`, `src/data/countries/us.ts`, `CountryMarketPage.tsx`, `api/og.tsx`, `api/cron/refresh.ts`, `supabase_schema.sql`, `package.json` (build script), `CLAUDE.md` (data-sources table), `PLAN-genius-tracker.md` (updated with these findings)
- Every new file gets inline comments explaining what each part does and why (the brief requires this).

## 8. Verification

1. `npm run build`: the validator tests pass, and so do `tsc` and `vite build`. Then test the validator by breaking a source URL, confirming the build fails, and reverting.
2. `npm run test:run`:
   - new tests for the totals math against a DefiLlama fixture (it must reproduce about $81.1B and 28.9% within 0.5%)
   - peg flag at more than 50 bps
   - stale path (mock a failing fetch; the banner shows and no zeros appear)
   - the ET countdown
   - the existing Header and Footer tests, updated for the new nav item
3. `npm run lint`.
4. `npm run dev`, then check by hand:
   - `/genius` on desktop and on mobile (cards)
   - `/genius/changelog` and `/methodology`
   - `/regulation/us` and `/countries/us` show the rewritten content
   - the homepage is unchanged apart from the nav link
5. Point `api/genius.ts` at a bad URL locally and confirm the delayed banner and last-good data appear.
6. On a Vercel preview deploy:
   - run `curl -s <preview>/genius | grep og:title` to confirm the per-page meta
   - check `/api/og?page=genius` renders
   - run Lighthouse on mobile (Performance ≥ 85, Accessibility ≥ 90)
7. **Owner tasks:**
   - run the new SQL in Supabase
   - check the link preview on X and LinkedIn after deploy
   - re-check the OCC register on Jan 15 and Jan 18, and update `status.ts`

---

## Build status (Dec 21, 2026)

Phase 0 is built locally and **not committed or deployed**.
- `npm run build` passes (the GENIUS data tests, then tsc, vite build and prerender-meta). The full suite passes: 249 tests.
- `/genius` was checked in headless Chrome on live DefiLlama data: $81.11B US-issued, 28.9% share, +1.4% over 30 days.
- Not verified locally (needs `vercel dev` or a preview deploy): `/api/genius`, its Supabase fallback, the `/api/og?page=genius` image, and the vercel.json routes to the prerendered HTML.
- Found and left alone (outside this plan): `/regulation/US` still renders 2024 mock data from `src/api/countriesApi.ts` (`mockCountryDetails`). That includes an unsourced "SEC settles with major stablecoin issuer" event. Nothing in the nav links to it.
- The existing `api/` type errors (`cron/refresh.ts` lines 71-72, `history.ts`) and the 17 lint problems in untouched files were there before this work.
