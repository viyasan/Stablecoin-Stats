export type RegulationStage = 'proposed' | 'approved' | 'implemented';

export interface RegulatoryBody {
  name: string;
  role: string;
}

export interface ReserveRequirement {
  requirement: string;
  details: string;
}

export interface StablecoinIssuer {
  company: string;
  stablecoin: string;
  status: string;
}

export interface TimelineEvent {
  date: string;
  event: string;
}

export interface LegislativeDevelopment {
  title: string;
  points: string[];
}

export interface OfficialSource {
  name: string;
  url: string;
  date?: string;
  type: 'legislation' | 'guidance' | 'regulator' | 'news';
}

export interface RegulationCountry {
  id: string;
  name: string;
  // ISO 3166-1 alpha-2 codes, or custom for EU
  isoCodes: string[];
  stage: RegulationStage;
  summary: string;
  keyPoints: string[];
  lastUpdated: string;
  lastVerified: string; // NEW - YYYY-MM-DD format
  regulatorName: string;
  sources?: OfficialSource[]; // NEW - Citation links
  // Extended fields for detailed country data
  regulatoryBodies?: RegulatoryBody[];
  legislativeDevelopments?: LegislativeDevelopment[];
  reserveRequirements?: ReserveRequirement[];
  issuerObligations?: string[];
  exemptions?: string[];
  cbdcStatus?: string[];
  stablecoinIssuers?: StablecoinIssuer[];
  timeline?: TimelineEvent[];
}

// Top 10 jurisdictions for stablecoin regulation
export const REGULATION_COUNTRIES: RegulationCountry[] = [
  {
    id: 'us',
    name: 'United States',
    isoCodes: ['US'],
    stage: 'implemented',
    // US entry rewritten Dec 21, 2026 from primary sources (OCC, FDIC, Federal Register).
    // Per-coin status lives in the GENIUS Tracker (/genius, src/data/genius); keep the two consistent.
    summary: 'The United States enacted the GENIUS Act (Guiding and Establishing National Innovation for US Stablecoins Act) on July 18, 2025, the first federal framework for payment stablecoins. It passed 68-30 in the Senate and 308-122 in the House.\n\nPayment stablecoins issued by permitted issuers are neither securities nor commodities. Issuers must hold 1:1 reserves in cash and short-dated government assets, publish monthly reserve reports, redeem at par, and may not pay yield to holders. The OCC issued its final implementing rule on October 21, 2026 and the FDIC approved its final rule on December 10, 2026; both take effect with the Act on January 18, 2027. The Federal Reserve\'s rules are still proposals. The OCC began accepting GENIUS applications and waiver requests on December 14, 2026. Existing issuers that file before January 18, 2027 can ask for a temporary waiver while their application is pending. Live per-coin status is on the GENIUS Tracker.',
    keyPoints: [
      'GENIUS Act signed July 18, 2025; takes effect January 18, 2027 together with the OCC and FDIC final rules',
      'OCC final rule issued October 21, 2026 (Federal Register October 23): reserves, redemption, capital and risk standards for OCC-supervised issuers',
      'FDIC final rule approved December 10, 2026: bank issuance through subsidiaries; stablecoin reserves are not FDIC-insured on a pass-through basis',
      'Federal Reserve proposed its GENIUS rules September 24, 2026; not final as of December 2026',
      'OCC opened GENIUS applications and waiver requests December 14, 2026. Its public register listed two filers (Anzens, 1MONEY USA) as of December 21',
      'Practical waiver filing cutoff is Friday January 15, 2027: January 18 is a federal holiday (MLK Day)',
      'The OCC must decide a substantially complete application within 120 days or it is deemed approved; first decisions due around May 18, 2027',
      'Treasury proposed (August 18, 2026) that US platforms may not offer unpermitted payment stablecoins from July 18, 2028; not final',
      'OCC charters active as of November 30, 2026: Circle (First National Digital Currency Bank), Ripple National Trust Bank, Paxos, BitGo, Fidelity Digital Assets and Anchorage. Bridge (Stripe) and World Liberty Trust hold conditional approvals',
      'Payment stablecoins from permitted issuers are excluded from the definitions of security and commodity',
      'No Treasury finding that any foreign regime is comparable has been published, so no foreign issuer can register yet',
    ],
    lastUpdated: '2026-12',
    lastVerified: '2026-12-21',
    regulatorName: 'Office of the Comptroller of the Currency (OCC), Federal Reserve, FDIC & State Regulators',
    sources: [
      {
        name: 'S.1582 - GENIUS Act (Full Text)',
        url: 'https://www.congress.gov/bill/119th-congress/senate-bill/1582',
        date: '2025-07-18',
        type: 'legislation',
      },
      {
        name: 'White House - GENIUS Act Signing Fact Sheet',
        url: 'https://www.whitehouse.gov/fact-sheets/2025/07/fact-sheet-president-donald-j-trump-signs-genius-act-into-law/',
        date: '2025-07-18',
        type: 'regulator',
      },
      {
        name: 'Federal Register - GENIUS Act Implementation',
        url: 'https://www.federalregister.gov/documents/2025/09/19/2025-18226/genius-act-implementation',
        date: '2025-09-19',
        type: 'guidance',
      },
      {
        name: 'SEC Statement on Stablecoins (Covered Stablecoins)',
        url: 'https://www.sec.gov/newsroom/speeches-statements/statement-stablecoins-040425',
        date: '2025-04-04',
        type: 'guidance',
      },
      {
        name: 'OCC Conditional Approval - Circle & Others',
        url: 'https://www.occ.gov/news-issuances/news-releases/2025/nr-occ-2025-125a.pdf',
        date: '2025-12-12',
        type: 'regulator',
      },
      {
        name: 'Federal Reserve - Central Bank Digital Currency',
        url: 'https://www.federalreserve.gov/central-bank-digital-currency.htm',
        type: 'regulator',
      },
      {
        name: 'FDIC - Payment Stablecoin Approval Requirements',
        url: 'https://www.fdic.gov/news/press-releases/2025/fdic-approves-proposal-establish-genius-act-application-procedures-fdic',
        date: '2025-12-19',
        type: 'guidance',
      },
      {
        name: 'OCC NPRM - GENIUS Act Implementation Rules',
        url: 'https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-nprm.html',
        date: '2026-02-25',
        type: 'guidance',
      },
      {
        name: 'Treasury NPRM - State "Substantially Similar" Standard',
        url: 'https://home.treasury.gov/news/press-releases/sb0428',
        date: '2026-04-01',
        type: 'guidance',
      },
      {
        name: 'FDIC - GENIUS Act Requirements for PPSIs',
        url: 'https://www.fdic.gov/news/press-releases/2026/fdic-approves-proposal-implement-genius-act-requirements-and-standards',
        date: '2026-04-07',
        type: 'guidance',
      },
      {
        name: 'FinCEN/OFAC - AML/CFT Proposed Rule for PPSIs',
        url: 'https://www.federalregister.gov/documents/2026/04/10/2026-06963/permitted-payment-stablecoin-issuer-anti-money-launderingcountering-the-financing-of-terrorism',
        date: '2026-04-08',
        type: 'guidance',
      },
      {
        name: 'Federal Register - Federal Reserve GENIUS Act Implementing Proposals',
        url: 'https://www.federalregister.gov/documents/2026/09/29/2026-19860/implementing-the-federal-reserve-boards-responsibilities-under-the-genius-act',
        date: '2026-09-29',
        type: 'guidance',
      },
      {
        name: 'OCC - Final Rule Implementing the GENIUS Act (NR 2026-92)',
        url: 'https://www.occ.treas.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html',
        date: '2026-10-21',
        type: 'regulator',
      },
      {
        name: 'Treasury - Section 3 Proposed Rule (Issuance, Offer and Sale)',
        url: 'https://www.federalregister.gov/documents/2026/08/18/2026-16796/genius-act-regulations-on-payment-stablecoin-issuance-offer-and-sale',
        date: '2026-08-18',
        type: 'guidance',
      },
      {
        name: 'FDIC Board Approves Final GENIUS Act Rule (The Block)',
        url: 'https://theblock.co/news/regulation/2026-12-11-fdic-board-approves-final-rule-genius-act-454693',
        date: '2026-12-10',
        type: 'guidance',
      },
      {
        name: 'OCC - Accepting Applications and Waiver Requests (NR 2026-115)',
        url: 'https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-115.html',
        date: '2026-12-14',
        type: 'regulator',
      },
      {
        name: 'OCC - GENIUS Act Page and Application Register',
        url: 'https://www.occ.gov/topics/charters-and-licensing/genius-act/index-genius-act.html',
        date: '2026-12-21',
        type: 'regulator',
      },
      {
        name: 'OCC - National Banks Active as of 11/30/2026',
        url: 'https://www.occ.gov/topics/charters-and-licensing/financial-institution-lists/national-by-name.pdf',
        date: '2026-11-30',
        type: 'regulator',
      },
    ],
    regulatoryBodies: [
      { name: 'Office of the Comptroller of the Currency (OCC)', role: 'Primary regulator for federally licensed nonbank stablecoin issuers' },
      { name: 'Federal Reserve', role: 'Oversight for Fed-member bank stablecoin issuers' },
      { name: 'FDIC', role: 'Oversight for FDIC-insured bank stablecoin issuers' },
      { name: 'State Regulators (e.g., NYDFS)', role: 'State-level licensing for nonbank issuers under $10B market cap' },
    ],
    legislativeDevelopments: [
      {
        title: 'GENIUS Act - July 2025',
        points: [
          'First comprehensive federal stablecoin legislation in the US',
          'Passed Senate 68-30, House 308-122 with bipartisan support',
          'Signed into law by President Trump on July 18, 2025',
          'Full implementation regulations due by July 18, 2026, effective January 18, 2027 (or 120 days after final rules issued)',
        ],
      },
      {
        title: 'GENIUS Act Implementation — Spring 2026',
        points: [
          'Treasury NPRM (April 1): "substantially similar" standard for state regimes overseeing nonbank issuers under $10B',
          'FDIC proposed rule (April 7): requirements for FDIC-supervised PPSIs; 2-business-day redemption; reserves not FDIC-insured',
          'FinCEN/OFAC proposed rule (April 8): PPSIs as financial institutions under BSA; AML program, SAR filing, Travel Rule compliance',
          'Agencies missed the July 18, 2026 statutory deadline; no coordinated final rules issued. Post-deadline NPRMs continue (OCC June 22; five-agency CIP, comment deadline Aug 21; FDIC BSA/sanctions, comment deadline Aug 4)',
        ],
      },
      {
        title: 'GENIUS Act Implementation — Fall 2026',
        points: [
          'Treasury Section 3 proposal (Aug 18): defines issuance, offer and sale; proposes that US platforms stop offering unpermitted coins from July 18, 2028',
          'Federal Reserve proposal (Sept 24, Federal Register Sept 29): reserves, capital, risk management and custody for Board-supervised issuers; not final',
          'Treasury interim final rule (Sept 30): Stablecoin Certification Review Committee process for judging whether state regimes are "substantially similar"',
          'OCC final rule (Oct 21, Federal Register Oct 23), effective Jan 18, 2027',
          'Ripple National Trust Bank receives final OCC approval (Oct 26); Circle\'s national trust bank received final approval on July 10',
        ],
      },
      {
        title: 'GENIUS Act Implementation — Winter 2026-27',
        points: [
          'FDIC final rule approved (Dec 10), effective Jan 18, 2027',
          'OCC opens GENIUS applications and waiver requests (Dec 14); its public register lists filers and their status',
          'Practical waiver filing cutoff Friday Jan 15, 2027; the Act takes effect Monday Jan 18, 2027',
          'First 120-day OCC decisions due around May 18, 2027 for applications complete on Jan 18',
        ],
      },
    ],
    reserveRequirements: [
      { requirement: '100% Reserve Backing', details: 'At least one dollar of permitted reserves for every dollar of stablecoins issued' },
      { requirement: 'Eligible Assets', details: 'USD cash, Treasury bills, government money market funds, central bank reserves, insured bank deposits' },
      { requirement: 'Redemption', details: 'Must redeem at par on a timely basis; the OCC and FDIC final rules set the timing (the FDIC rule caps it at two business days after onboarding)' },
      { requirement: 'No Rehypothecation', details: 'Reserve assets cannot be rehypothecated except to meet redemption requests' },
      { requirement: 'Monthly Disclosure', details: 'Monthly publication of reserve composition on issuer website, certified by CEO and CFO' },
      { requirement: 'Audit', details: 'Monthly examination by registered public accounting firm; annual audited financials for issuers over $50B' },
    ],
    issuerObligations: [
      'Obtain federal or state license before issuing payment stablecoins',
      'Maintain 100% reserve backing with permitted liquid assets',
      'Publish monthly reserve composition certified by CEO and CFO',
      'Honor redemption requests at par within the timeframe set by its regulator\'s rule',
      'Implement AML and sanctions compliance programs under Bank Secrecy Act',
      'Cannot pay yield or interest to stablecoin holders',
      'Transition to federal regulation within 360 days if market cap exceeds $10 billion',
    ],
    exemptions: [
      'Payment stablecoins are not securities under federal securities laws',
      'Payment stablecoins are not commodities under the Commodity Exchange Act',
      'State-regulated option available for nonbank issuers under $10 billion market cap',
    ],
    cbdcStatus: [
      'Executive Order 14178 (2025) prohibits U.S. government from creating or promoting CBDC',
      'Federal Reserve Chair Powell committed to never issuing CBDC during tenure',
      'House passed Anti-CBDC Surveillance State Act; Senate S.464 pending',
      'CBDC development effectively halted in favor of private-sector stablecoin solutions',
      'Federal Reserve maintains pilot research programs but no active retail CBDC development',
    ],
    // Neutral, sourced wording only. Details per coin: /genius.
    stablecoinIssuers: [
      { company: 'Circle Internet Financial', stablecoin: 'USDC', status: 'US issuer under state money transmitter licences; affiliate national trust bank received final OCC approval July 10, 2026' },
      { company: 'Standard Custody & Trust (Ripple)', stablecoin: 'RLUSD', status: 'NYDFS trust company; affiliate Ripple National Trust Bank received final OCC approval Oct 26, 2026' },
      { company: 'Paxos Trust Company, N.A.', stablecoin: 'PYUSD / USDP', status: 'National trust bank on the OCC active list (Nov 30, 2026); issues PayPal USD and Pax Dollar' },
      { company: 'BitGo Bank & Trust, N.A.', stablecoin: 'USD1', status: 'Issues World Liberty Financial\'s USD1; World Liberty Trust Co. holds OCC conditional approval to take over issuance' },
      { company: 'Anchorage Digital Bank, N.A.', stablecoin: 'USAT / USDGO / USDtb / USDPT', status: 'National bank issuing coins for Tether, OSL, Ethena and Western Union' },
      { company: 'Bridge (Stripe)', stablecoin: 'OUSD / CASH / mUSD', status: 'Issuer of Open USD, Phantom CASH and MetaMask USD; Bridge National Trust Bank holds OCC conditional approval (Feb 2026)' },
      { company: 'Gemini Trust Company', stablecoin: 'GUSD', status: 'NYDFS-regulated trust company' },
      { company: 'Tether', stablecoin: 'USDT', status: 'Issued from El Salvador; not registered with the OCC. Treasury\'s proposed rule would bar US platforms from offering unpermitted coins from July 18, 2028' },
    ],
  },
  {
    id: 'eu',
    name: 'European Union',
    isoCodes: [
      'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR',
      'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
      'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
    ],
    stage: 'implemented',
    // EU entry rewritten Dec 21, 2026 from primary sources: EBA Report on stablecoin market developments (Dec 2026, EBA/REP/2026/24), ESMA Opinion ESMA75-113276571-1742 (Oct 8, 2026), MiCA text.
    summary: "The EU regulates stablecoins under the Markets in Crypto-Assets Regulation (MiCA, Regulation (EU) 2023/1114). Its rules for e-money tokens (EMTs, pegged to one official currency) and asset-referenced tokens (ARTs) have applied since June 30, 2024, and its rules for crypto-asset service providers (CASPs) since December 30, 2024. National transitional periods for existing firms ended by July 1, 2026.\n\nEMT issuers must be authorised credit institutions or e-money institutions, keep reserves at least equal to tokens in circulation, redeem at par at any time and may not pay interest. The EBA supervises tokens classed as significant. As of September 30, 2026, 45 EMTs had been issued by 21 e-money institutions and 4 credit institutions; no ART had been issued as of December 1, 2026 (EBA, December 2026). USDC is more than 95% of observable EMT market capitalisation, and euro EMTs are about 1%. On October 8, 2026 ESMA told national supervisors that CASPs should stop all services, custody and transfers included, for stablecoins that do not meet MiCA, and clear remaining positions within three months (by January 8, 2027).",
    keyPoints: [
      "MiCA stablecoin rules (Titles III and IV) apply from June 30, 2024; CASP rules from December 30, 2024; national transitional periods ended by July 1, 2026",
      "45 EMTs issued by 21 e-money institutions and 4 credit institutions as of September 30, 2026; no ART issued as of December 1, 2026 (EBA, December 2026)",
      "USDC is more than 95% of observable EMT market capitalisation under MiCA; euro-denominated EMTs are about 1% of the EU EMT market (EBA)",
      "ESMA Opinion (October 8, 2026): CASPs should not provide any crypto-asset service for ARTs or EMTs that do not meet MiCA, and should block EU clients from acquiring or increasing positions; national supervisors should require legacy exposures cleared within three months (by January 8, 2027)",
      "The opinion covers custody and transfers, not only trading; client warnings are not an alternative. It does not stop individuals holding such tokens",
      "USDT is not in ESMA's register of authorised EMTs and was delisted by major EU platforms in early 2025",
      "MiCA review: the Commission's targeted consultation ran from May 20 to August 31, 2026. The EBA, ECB/ESCB and French authorities responded in September and October 2026; the main open question is multi-issuance (fungible tokens issued both inside and outside the EU)",
      "Banks are moving into euro EMTs: four credit institutions issue five EMTs, four of them in euro, and the Qivalis consortium of 37 banks from 15 countries is developing a euro EMT (EBA)",
      "DAC8 crypto tax reporting has applied since January 1, 2026",
    ],
    lastUpdated: "2026-12",
    lastVerified: "2026-12-21",
    regulatorName: "European Banking Authority (EBA), ESMA & National Competent Authorities (NCAs)",
    sources: [
      { name: "MiCA Regulation (EUR-Lex official text)", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32023R1114", date: "2023-06-09", type: "legislation" },
      { name: "EBA - Report on stablecoin market developments (EBA/REP/2026/24)", url: "https://www.eba.europa.eu/sites/default/files/2026-12/2b8940fd-27d2-435d-9623-a2624ab5f0a7/Report%20on%20stablecoin%20market%20developments.pdf", date: "2026-12", type: "regulator" },
      { name: "ESMA - Opinion on services for non-MiCA-compliant ARTs and EMTs", url: "https://www.esma.europa.eu/press-news/esma-news/esma-sets-out-supervisory-expectations-services-related-unauthorised", date: "2026-10-08", type: "guidance" },
      { name: "EBA - Response to the Commission consultation on the MiCA review", url: "https://www.eba.europa.eu/sites/default/files/2026-09/12cb4f01-0d51-46bf-a561-165ac486698f/EBA%20response%20to%20EC%20targeted%20consultation%20on%20MiCA%20review.pdf", date: "2026-09", type: "regulator" },
      { name: "ESCB - Response to the Commission consultation on the MiCA review", url: "https://www.ecb.europa.eu/press/consultationresponse/pdf/ecb.conresp202609_micarreview.en.pdf", date: "2026-09", type: "regulator" },
      { name: "ACPR / AMF - French authorities’ proposals for the MiCA revision", url: "https://acpr.banque-france.fr/en/press-release/mica-regulation-revision-french-authorities-publish-their-joint-proposals-0", date: "2026-10", type: "regulator" },
      { name: "ESMA - Markets in Crypto-Assets Regulation (MiCA) and registers", url: "https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica", type: "regulator" },
      { name: "European Commission - Crypto-assets", url: "https://finance.ec.europa.eu/digital-finance/crypto-assets_en", type: "regulator" },
      { name: "ECB - Digital euro", url: "https://www.ecb.europa.eu/euro/digital_euro/html/index.en.html", type: "regulator" },
    ],
    regulatoryBodies: [
      { name: "European Banking Authority (EBA)", role: "Supervises significant ARTs and EMTs; writes technical standards; monitors the EMT market" },
      { name: "European Securities and Markets Authority (ESMA)", role: "Supervisory convergence for CASPs; keeps the MiCA registers; October 2026 opinion on non-MiCA stablecoins" },
      { name: "National Competent Authorities (NCAs)", role: "Authorise and supervise e-money institutions, credit institutions and CASPs in each member state" },
      { name: "European Commission", role: "Runs the MiCA review; any amendment goes to the Parliament and Council" },
    ],
    reserveRequirements: [
      { requirement: "Full backing", details: "Reserves at least equal to EMTs in circulation, held in the same currency" },
      { requirement: "Safeguarding", details: "Funds received for EMTs are safeguarded under the E-Money Directive, with at least 30% in deposits at credit institutions (60% for significant EMTs)" },
      { requirement: "Redemption at par", details: "Holders can redeem at any time, at par, without a fee except where MiCA allows one" },
      { requirement: "Own funds (significant tokens)", details: "Higher own funds and liquidity requirements for tokens the EBA classes as significant" },
      { requirement: "White paper", details: "A crypto-asset white paper notified to the competent authority before an offer to the public" },
    ],
    issuerObligations: [
      "Be authorised as a credit institution or e-money institution",
      "Publish and notify a crypto-asset white paper before an offer to the public",
      "Keep full reserve backing and redeem at par at any time",
      "Pay no interest to holders",
      "Have recovery and redemption plans",
      "Accept EBA supervision and stricter requirements if classed as significant",
    ],
    exemptions: [
      "Credit institutions do not need a separate e-money authorisation to issue EMTs",
    ],
    cbdcStatus: [
      "The ECB Governing Council moved the digital euro to its next phase in October 2025",
      "A pilot is targeted for 2027 and first issuance in 2029, if the Digital Euro Regulation is adopted by the Parliament and Council",
    ],
    stablecoinIssuers: [
      { company: "Circle", stablecoin: "USDC / EURC", status: "E-money institution authorised by France’s ACPR (July 2024); USDC is more than 95% of observable EMT market cap (EBA)" },
      { company: "Paxos Issuance Europe", stablecoin: "USDG", status: "E-money institution authorised in Finland; USDG grew from about $1.5B at end-2025 to about $3.3B in Q3 2026 (EBA)" },
      { company: "Société Générale–FORGE", stablecoin: "EURCV / USDCV", status: "Bank-group EMT issuer" },
      { company: "Banking Circle", stablecoin: "EURI", status: "Credit institution issuing a euro EMT" },
      { company: "AllUnity (DWS)", stablecoin: "EURAU", status: "Bank-group EMT issuer" },
      { company: "ODDO BHF", stablecoin: "EUROD", status: "Credit institution issuing a euro EMT" },
      { company: "Qivalis", stablecoin: "Euro EMT", status: "In development; consortium of 37 shareholder banks from 15 countries (EBA, December 2026)" },
      { company: "Tether", stablecoin: "USDT", status: "Not authorised under MiCA; ESMA expects CASPs to stop services and clear legacy positions by January 8, 2027" },
    ],
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    isoCodes: ['GB'],
    stage: 'approved',
    // UK entry rewritten Dec 21, 2026 from primary sources: Bank of England final systemic stablecoin policy statement and Code of Practice (Dec 15, 2026), FCA policy statements PS26/9-PS26/13 (June 30, 2026), Circle on the Digital Securities Sandbox (Dec 8, 2026).
    summary: "The UK's stablecoin regime is set in law and rules but not yet in force. The Financial Services and Markets Act 2000 (Cryptoassets) Regulations 2026 (SI 2026/102) create new regulated activities, including issuing a qualifying stablecoin. The FCA published its final rules on June 30, 2026 (PS26/9 to PS26/13), opened its authorisation window on September 30, 2026 (running to February 28, 2027), and the regime comes into force on October 25, 2027.\n\nStablecoins that HM Treasury recognises as systemic also come under the Bank of England. The Bank published its final policy statement and Code of Practice on December 15, 2026: systemic issuers hold at least 30% of backing assets as unremunerated deposits at the Bank and up to 70% in UK government debt maturing within six months, may not pay interest to holders, operate under a temporary issuance cap initially set at £40 billion, and can use a central bank liquidity facility. The Bank will formally make the Code once its enabling powers are in force. On December 8, 2026 the Bank and the FCA allowed participants in the Digital Securities Sandbox to use USDC and EURC as settlement assets, case by case.",
    keyPoints: [
      "Regime comes into force October 25, 2027; FCA authorisation window open September 30, 2026 to February 28, 2027",
      "FCA final rules published June 30, 2026: PS26/10 covers stablecoin issuance, redemption, backing assets, safeguarding and disclosures for qualifying stablecoins",
      "Bank of England final policy statement and Code of Practice for systemic sterling stablecoins published December 15, 2026",
      "Systemic issuers: at least 30% of backing assets as unremunerated Bank of England deposits, up to 70% in UK government debt with up to six months to run. The Bank turned down calls to pay interest on the deposits",
      "Temporary issuance cap initially £40 billion per systemic stablecoin, replacing the per-holder limits (£20,000 individual / £10M business) proposed in 2025",
      "Systemic issuers may not pay interest or income for holding a stablecoin, but may offer activity-based rewards consistent with payment use",
      "Central bank liquidity facility for eligible systemic issuers; indicative haircut 0.5%, with details due in 2027",
      "December 8, 2026: Bank of England and FCA approved USDC and EURC as settlement assets for Digital Securities Sandbox participants, case by case",
      "December 14, 2026: the Treasury Committee opened an inquiry into stablecoins, tokenisation and the digital pound",
    ],
    lastUpdated: "2026-12",
    lastVerified: "2026-12-21",
    regulatorName: "Financial Conduct Authority (FCA) & Bank of England",
    sources: [
      { name: "Bank of England - Final systemic stablecoins policy statement and Code of Practice", url: "https://www.bankofengland.co.uk/paper/2026/ps/final-sterling-denominated-systemic-stablecoins-ps-and-code-of-practice", date: "2026-12-15", type: "regulator" },
      { name: "FCA - Cryptoasset regime policy statements (PS26/9 to PS26/13)", url: "https://www.fca.org.uk/publications/policy-statements/cryptoasset-regime", date: "2026-06-30", type: "guidance" },
      { name: "SI 2026/102 - Cryptoassets Regulations 2026", url: "https://www.legislation.gov.uk/uksi/2026/102/contents/made", type: "legislation" },
      { name: "FCA - New regime for cryptoasset regulation", url: "https://www.fca.org.uk/firms/new-regime-cryptoasset-regulation", type: "regulator" },
      { name: "Circle - UK regulators allow USDC, EURC for sandbox settlement", url: "https://www.circle.com/blog/uk-regulators-allow-usdc-eurc-for-sandbox-settlement", date: "2026-12-08", type: "news" },
      { name: "Treasury Committee - Inquiry on stablecoins, tokenisation and the digital pound", url: "https://committees.parliament.uk/committee/158/treasury-committee/news/219771/stablecoins-tokenisation-and-the-digital-pound-new-inquiry-on-digital-assets-in-financial-services-launches/", date: "2026-12-14", type: "news" },
      { name: "FCA - Regulatory Sandbox: stablecoins cohort", url: "https://www.fca.org.uk/firms/innovation/regulatory-sandbox/stablecoins-cohort", date: "2025-11-26", type: "regulator" },
    ],
    regulatoryBodies: [
      { name: "Financial Conduct Authority (FCA)", role: "Authorises and supervises all UK issuers of qualifying stablecoins; conduct and consumer protection" },
      { name: "Bank of England", role: "Prudential supervision of systemic stablecoin issuers; Code of Practice; central bank liquidity facility" },
      { name: "HM Treasury", role: "Recognises stablecoins and payment systems as systemic; sets the legislative framework" },
    ],
    reserveRequirements: [
      { requirement: "Full backing", details: "Qualifying stablecoins fully backed from the point of minting (FCA PS26/10)" },
      { requirement: "Systemic composition", details: "At least 30% unremunerated deposits at the Bank of England; up to 70% UK government debt with up to six months to run" },
      { requirement: "Statutory trust", details: "Backing assets held on trust for holders" },
      { requirement: "Independent custody", details: "Backing assets held with a custodian independent of the issuer group" },
    ],
    issuerObligations: [
      "Obtain FCA authorisation before issuing a qualifying stablecoin in the UK",
      "Keep full backing and meet FCA redemption and disclosure rules",
      "If recognised as systemic, follow the Bank of England Code of Practice",
      "Systemic issuers may not pay interest for holding a stablecoin",
      "Systemic issuers operate within the temporary issuance cap while it applies",
    ],
    exemptions: ["Stablecoins not recognised as systemic are supervised by the FCA only"],
    cbdcStatus: [
      "The Bank of England and HM Treasury have not decided whether to issue a retail digital pound",
    ],
    stablecoinIssuers: [
      { company: "BCP Technologies", stablecoin: "tGBP", status: "Largest sterling stablecoin tracked here, about £24.9M on DefiLlama (December 21, 2026)" },
      { company: "Monee, ReStabilise, Revolut, VVTX", stablecoin: "GBP stablecoins", status: "Selected for the FCA stablecoins sandbox cohort (testing from Q1 2026)" },
      { company: "Circle", stablecoin: "USDC / EURC", status: "Approved as settlement assets in the Digital Securities Sandbox (December 8, 2026)" },
    ],
  },
  {
    id: 'sg',
    name: 'Singapore',
    isoCodes: ['SG'],
    stage: 'approved',
    // Singapore entry rewritten Dec 21, 2026 from MAS Consultation Paper P015-2026 (Sept 1, 2026). Stage moved from implemented to approved: the 2023 framework is final MAS policy but has no legal effect until the Payment Services Act is amended.
    summary: "Singapore's stablecoin framework is final policy but not yet law. MAS finalised its single-currency stablecoin framework on August 15, 2023, for stablecoins pegged to the Singapore dollar or a G10 currency and issued in Singapore. On September 1, 2026 MAS published Consultation Paper P015-2026 with the Payment Services Act amendments that would give it legal effect; comments closed on October 16, 2026, and MAS will consult separately on subsidiary legislation.\n\nThe proposals create a stablecoin issuance licence. Only licensed issuers could call a token \"MAS-regulated\". Reserves would be at least equal to par value, segregated and independently attested, with redemption at par within MAS-set timeframes. New since 2023, issuers could not pay interest to holders, would need to be able to trace, freeze and burn tokens used for illicit activity, and MAS could designate a stablecoin as systemic. Multi-jurisdiction issuance would be allowed case by case where the foreign regime is equivalent, and MAS proposes recognising a limited number of foreign-regulated stablecoins.",
    keyPoints: [
      "Framework finalised August 15, 2023 for single-currency stablecoins pegged to SGD or a G10 currency",
      "MAS Consultation Paper P015-2026 (September 1, 2026) proposes the Payment Services Act amendments that would give the framework legal effect; comments closed October 16, 2026",
      "Proposed: a new stablecoin issuance licence; only licensed issuers may describe a token as \"MAS-regulated\"",
      "Proposed: no interest or other benefit paid to holders (new since 2023)",
      "Proposed: powers to require tracing, freezing and burning of tokens used for illicit activity, and to designate stablecoins as systemic",
      "Proposed: multi-jurisdiction issuance by case-by-case exemption where the foreign regime is equivalent, and recognition of a limited number of foreign-regulated stablecoins",
      "MAS is weighing a minimum share of reserves in cash or bank deposits",
      "MAS separately proposes that licensed stablecoin issuers join the FIDReC dispute resolution scheme once the framework is in force",
      "Project BLOOM (October 2025) is MAS’s initiative for settlement in tokenised bank liabilities and regulated stablecoins",
    ],
    lastUpdated: "2026-12",
    lastVerified: "2026-12-21",
    regulatorName: "Monetary Authority of Singapore (MAS)",
    sources: [
      { name: "MAS - Consultation on Payment Services Act amendments for stablecoin regulation (P015-2026)", url: "https://www.mas.gov.sg/publications/consultations/2026/consultation-on-proposed-amendments-to-the-payment-services-act-for-stablecoin-regulation", date: "2026-09-01", type: "guidance" },
      { name: "MAS - Stablecoin regulatory framework finalised", url: "https://www.mas.gov.sg/news/media-releases/2023/mas-finalises-stablecoin-regulatory-framework", date: "2023-08-15", type: "regulator" },
      { name: "MAS - Consultation on expanding FIDReC membership to payment service providers", url: "https://www.mas.gov.sg/publications/consultations/2026/consultation-on-expanding-fidrec-membership-to-psps", date: "2026", type: "guidance" },
      { name: "MAS - BLOOM initiative launch", url: "https://www.mas.gov.sg/news/media-releases/2025/mas-launches-bloom-initiative-to-extend-settlement-capabilities", date: "2025-10-16", type: "regulator" },
    ],
    regulatoryBodies: [
      { name: "Monetary Authority of Singapore (MAS)", role: "Would license stablecoin issuers and grant the \"MAS-regulated\" label; regulates digital payment token services today" },
    ],
    reserveRequirements: [
      { requirement: "Full backing (proposed)", details: "Reserves at least equal to par value of tokens in circulation, in the peg currency" },
      { requirement: "Asset quality (2023 framework)", details: "Cash, cash equivalents and short-dated government debt" },
      { requirement: "Segregation and attestation (proposed)", details: "Reserves segregated and independently attested; annual audit" },
      { requirement: "Redemption (proposed)", details: "At par within MAS-prescribed timeframes (five business days in the 2023 framework)" },
      { requirement: "Capital (2023 framework)", details: "Base capital of the higher of SGD 1 million or 50% of annual operating expenses" },
    ],
    issuerObligations: [
      "Hold a stablecoin issuance licence to use the \"MAS-regulated\" label (proposed)",
      "Keep full reserves, attested independently, and redeem at par",
      "Publish a white paper",
      "Pay no interest to holders (proposed)",
      "Be able to trace, freeze and burn tokens used for illicit activity (proposed)",
    ],
    exemptions: [
      "Stablecoins not pegged to SGD or a G10 currency stay under the general digital payment token rules",
      "Foreign-regulated stablecoins could be recognised case by case (proposed)",
    ],
    cbdcStatus: [
      "MAS focuses on wholesale settlement rather than a retail CBDC",
      "Project Orchid and Project Guardian explore purpose-bound money and tokenised assets",
      "MAS planned trials of tokenised MAS bills settled in wholesale central bank money in 2026",
    ],
    stablecoinIssuers: [
      { company: "StraitsX", stablecoin: "XSGD / XUSD", status: "Singapore-based issuer; the \"MAS-regulated\" label needs the licence proposed in September 2026" },
      { company: "Circle", stablecoin: "USDC", status: "Major Payment Institution licence under the Payment Services Act (June 2023)" },
    ],
  },
  {
    id: 'jp',
    name: 'Japan',
    isoCodes: ['JP'],
    stage: 'implemented',
    // Japan entry rewritten Dec 21, 2026. Sources: FSA, megabank PoC completion (Oct 16, 2026), Monsoon Ledger state-of-play (Dec 9, 2026) for issuance dates.
    summary: "Japan regulates fiat stablecoins redeemable at par as \"electronic payment instruments\" under the Payment Services Act. The 2022 amendments, in force since June 1, 2023, allow only banks, funds transfer service providers and trust companies to issue them, and create a registered intermediary business (electronic payment instruments exchange service). The 2025 amendments let trust-type stablecoins hold part of their backing in Japanese government bonds with three months or less to run and in term deposits.\n\nYen stablecoins are now in issue. JPYC, a funds transfer service provider, has issued JPYC on public chains since October 27, 2025. SBI Shinsei Trust Bank launched the trust-type JPYSC on June 24, 2026, usable at first only inside SBI VC Trade accounts. MUFG Bank, Mizuho Bank and SMBC completed a joint proof of concept for a trust-type yen stablecoin (July 17 to 23, 2026, announced October 16) and plan live transactions in fiscal 2026, which ends March 2027. An FSA order lets a stablecoin issued through a foreign trust count as an electronic payment instrument where the foreign law is equivalent; the FSA has not named any equivalent regime.",
    keyPoints: [
      "Payment Services Act amendments in force June 1, 2023: only banks, funds transfer service providers and trust companies may issue fiat stablecoins",
      "2025 amendments: trust-type stablecoins may hold part of their backing in JGBs with three months or less to run and in term deposits",
      "JPYC issuing on Ethereum, Avalanche, Polygon and Kaia since October 27, 2025",
      "SBI Shinsei Trust Bank launched JPYSC on June 24, 2026; it stays inside SBI VC Trade accounts until legal and tax treatment for public chains is settled",
      "MUFG, Mizuho and SMBC completed a joint trust-type stablecoin pilot (July 17 to 23, 2026) for cross-border payments, with Mitsubishi UFJ Trust and Banking; live transactions planned by March 2027",
      "Foreign trust-type stablecoins can count as electronic payment instruments where the foreign law is equivalent; no equivalent regime named as of December 2026",
      "SBI VC Trade was the first registered electronic payment instruments exchange service provider (March 2025) and offers USDC",
      "The FSA has asked that fiscal 2027 tax reform exempt trust-type stablecoins from trustee filing requirements when holders change",
    ],
    lastUpdated: "2026-12",
    lastVerified: "2026-12-21",
    regulatorName: "Financial Services Agency (FSA)",
    sources: [
      { name: "FSA - Regulating the crypto assets landscape in Japan", url: "https://www.fsa.go.jp/en/", type: "regulator" },
      { name: "Japan’s 3 megabanks complete joint yen stablecoin pilot", url: "https://coinmarketcap.com/academy/article/japan-megabanks-joint-stablecoin-pilot-complete", date: "2026-10-16", type: "news" },
      { name: "The Monsoon Ledger - Stablecoin rules in Asia (state of play)", url: "https://themonsoonledger.com/state-of-play/stablecoin-rules/", date: "2026-12-09", type: "news" },
      { name: "Bank of Japan - Central bank digital currency", url: "https://www.boj.or.jp/en/paym/digital/index.htm", type: "regulator" },
    ],
    regulatoryBodies: [
      { name: "Financial Services Agency (FSA)", role: "Licenses and supervises stablecoin issuers and electronic payment instruments exchange services" },
      { name: "Bank of Japan", role: "Central bank; CBDC research and pilot" },
    ],
    reserveRequirements: [
      { requirement: "Bank-issued (deposit type)", details: "Tokens are bank deposits, covered by deposit insurance up to JPY 10 million per depositor" },
      { requirement: "Funds transfer providers", details: "Obligations secured through deposits, guarantees or entrusted assets" },
      { requirement: "Trust type", details: "Backing held in trust in bank deposits; since 2025, partly in JGBs with three months or less to run and term deposits" },
      { requirement: "Redemption", details: "Redeemable at par" },
    ],
    issuerObligations: [
      "Be a licensed bank, funds transfer service provider or trust company",
      "Keep full backing and redeem at par",
      "Comply with AML/CFT rules, including the Travel Rule",
      "Distribute through registered electronic payment instruments exchange service providers",
    ],
    exemptions: [
      "Tokens not redeemable at par (including algorithmic designs) are treated as crypto-assets, not electronic payment instruments",
    ],
    cbdcStatus: [
      "The Bank of Japan has run a CBDC pilot programme with private firms since April 2023; no decision to issue",
    ],
    stablecoinIssuers: [
      { company: "JPYC Inc.", stablecoin: "JPYC", status: "Funds transfer service provider; issuing since October 27, 2025 on Ethereum, Avalanche, Polygon and Kaia" },
      { company: "SBI Shinsei Trust Bank", stablecoin: "JPYSC", status: "Trust-type yen stablecoin launched June 24, 2026; inside SBI VC Trade accounts for now" },
      { company: "MUFG / Mizuho / SMBC", stablecoin: "Joint yen stablecoin", status: "Pilot completed July 2026; live transactions planned by March 2027" },
      { company: "Circle (via SBI VC Trade)", stablecoin: "USDC", status: "Distributed by SBI VC Trade as a registered electronic payment instruments exchange service provider" },
    ],
  },
  {
    id: 'ca',
    name: 'Canada',
    isoCodes: ['CA'],
    stage: 'approved',
    // Canada entry rewritten Dec 21, 2026 from the proposed Stablecoin Regulations, Canada Gazette Part I, Vol. 160, No. 43 (Oct 24, 2026). Issuer figures match src/data/countries/canada.ts.
    summary: "Canada's Stablecoin Act received royal assent in March 2026 but is not yet in force. It requires issuers that are not prudentially regulated financial institutions, domestic or foreign, to register with the Bank of Canada before making a fiat-backed stablecoin available in Canada. Banks, credit unions and other financial institutions are outside it. The Minister of Finance can review applicants for national security risks and direct the Bank to refuse registration.\n\nOn October 24, 2026 the government published the proposed Stablecoin Regulations, with comments open until December 23, 2026. Issuers would keep reserves at least equal to outstanding stablecoins at the end of each day, in cash and demand deposits, government debt with three months or less to run, or one-day reverse repos, held unencumbered at a Canadian-incorporated qualified custodian in a segregated, bankruptcy-remote account. They would redeem at par within three business days with no minimum and fees capped at 1%, and could not pay interest or yield directly or through third parties. The government intends the Act and regulations to take effect in fall 2027; existing issuers would then have 30 days to apply and could keep issuing while their application is pending.",
    keyPoints: [
      "Stablecoin Act received royal assent in March 2026; not yet in force",
      "Proposed Stablecoin Regulations published in the Canada Gazette on October 24, 2026; comments close December 23, 2026",
      "Intended to come into force in fall 2027; existing issuers would have 30 days to apply for registration and could keep issuing until registered or refused",
      "Applies to issuers that are not prudentially regulated financial institutions; banks, trust and loan companies, credit unions and insurers are outside the Act",
      "Proposed reserves: at least equal to outstanding stablecoins at each day’s end, only in cash and demand deposits, government debt with three months or less to run, or one-day reverse repos; unencumbered and held at a Canadian-incorporated qualified custodian",
      "Proposed redemption: at par within three business days of a request, no minimum amount, fees capped at 1% with seven days’ notice of increases",
      "Proposed yield ban covers interest paid by the issuer and arrangements with third parties that reward holding",
      "Monthly report to the Bank of Canada with an accountant’s opinion on outstanding supply and reserve composition",
      "National security review: the Minister has 60 days (extendable) to decide whether to review an application, and 180 days to complete a review",
      "Assessment fees tiered by outstanding value; issuers above $1 billion pay a $750,000 base fee plus a variable fee",
    ],
    lastUpdated: "2026-12",
    lastVerified: "2026-12-21",
    regulatorName: "Bank of Canada & Department of Finance Canada",
    sources: [
      { name: "Canada Gazette, Part I - Proposed Stablecoin Regulations", url: "https://gazette.gc.ca/rp-pr/p1/2026/2026-10-24/html/reg1-eng.html", date: "2026-10-24", type: "legislation" },
      { name: "Finance Canada - Canada’s stablecoin framework", url: "https://www.canada.ca/en/department-finance/programs/financial-sector-policy/canadas-stablecoin-framework.html", date: "2026-03", type: "legislation" },
      { name: "Bank of Canada - Regulatory oversight", url: "https://www.bankofcanada.ca/", type: "regulator" },
      { name: "Osler - Canada proposes detailed stablecoin rules", url: "https://www.osler.com/en/insights/updates/stablecoin-regulations-and-retail-payments-oversight/", date: "2026-10", type: "news" },
      { name: "Visa Canada and Wealthsimple pilot stablecoin settlement", url: "https://www.globenewswire.com/news-release/2026/05/05/3287937/0/en/visa-canada-and-wealthsimple-pilot-stablecoin-settlement-in-canada.html", date: "2026-05-05", type: "news" },
      { name: "Canadian Securities Administrators", url: "https://www.securities-administrators.ca/", type: "regulator" },
    ],
    regulatoryBodies: [
      { name: "Bank of Canada", role: "Would register and supervise stablecoin issuers under the Stablecoin Act; already supervises payment service providers under the RPAA" },
      { name: "Department of Finance Canada", role: "Writes the regulations; the Minister runs national security reviews" },
      { name: "Canadian Securities Administrators (CSA)", role: "Provincial regulators; set the terms on which trading platforms may offer stablecoins today" },
    ],
    legislativeDevelopments: [
      {
        title: "Stablecoin Act",
        points: [
          "Introduced in the Budget Implementation Act, 2025 (November 2025)",
          "Royal assent March 2026",
          "Proposed Stablecoin Regulations and related Retail Payment Activities Regulations amendments published October 24, 2026; comments to December 23, 2026",
          "Intended in force fall 2027, by order of the Governor in Council",
        ],
      },
    ],
    reserveRequirements: [
      { requirement: "Full backing", details: "Reserves at least equal to outstanding stablecoins at the end of each day, in the reference currency (proposed)" },
      { requirement: "Eligible assets", details: "Cash and demand deposits, government debt with three months or less to run, one-day reverse repos (proposed)" },
      { requirement: "Unencumbered", details: "Reserves cannot be pledged; repos allowed for overnight liquidity (proposed)" },
      { requirement: "Custody", details: "Canadian-incorporated qualified custodian; segregated, bankruptcy-remote account" },
      { requirement: "Reporting", details: "Monthly report with an accountant’s opinion on supply and reserves" },
    ],
    issuerObligations: [
      "Register with the Bank of Canada before issuing (existing issuers: apply within 30 days of the Act taking effect)",
      "Keep full reserves with a qualified Canadian custodian",
      "Redeem at par within three business days; fees capped at 1% (proposed)",
      "Pay no interest or yield, including through third parties",
      "Do not present a stablecoin as legal tender, a deposit, or insured or government-guaranteed",
      "Keep governance, risk management, data security and recovery and resolution policies",
    ],
    exemptions: [
      "Banks, trust and loan companies, credit unions, insurers and foreign financial institutions",
      "Closed-loop stablecoins usable only within a defined merchant network",
    ],
    stablecoinIssuers: [
      { company: "Tetra Digital Group", stablecoin: "CADD", status: "31.1M CADD outstanding on December 17, 2026 (issuer daily report), most of it on Tempo; Tetra Trust is custodian" },
      { company: "Loon", stablecoin: "CADC", status: "Latest monthly attestation September 2026 (1.82M); custodian ATB Financial" },
      { company: "Stablecorp", stablecoin: "QCAD", status: "1.36M QCAD on December 21, 2026 (issuer proof of reserves); TD Bank Group primary custodian" },
    ],
  },
  {
    id: 'ae',
    name: 'United Arab Emirates',
    isoCodes: ['AE'],
    stage: 'implemented',
    // UAE entry rewritten Dec 21, 2026. Sources: CBUAE Payment Token Services Regulation (Circular 2/2024); TRW legal guide (Nov 30, 2026) for the regulation's terms and market status; Paymentscan (Oct 2026) for the foreign-token register.
    summary: "Stablecoins in the UAE fall under the Central Bank of the UAE's Payment Token Services Regulation (Circular No. 2/2024, effective August 21, 2024). It separates dirham payment tokens, which need a Central Bank licence, can be issued only to UAE residents and can be used for any lawful purpose, from foreign payment tokens such as dollar stablecoins, which need Central Bank registration and can be used as payment only to buy virtual assets. Algorithmic stablecoins and privacy tokens are prohibited.\n\nVARA in Dubai, the FSRA in ADGM and the DFSA in the DIFC regulate trading and other virtual asset activity in their zones. The regulation's transition period ended in 2026. As of September 2026 the Central Bank had licensed or approved four dirham stablecoins, including AE Coin and Zand AED, and as of October 2026 USDU was the only foreign token registered with it.",
    keyPoints: [
      "Payment Token Services Regulation (CBUAE Circular No. 2/2024) effective August 21, 2024; its transition period ended in 2026",
      "Dirham payment tokens: Central Bank licence; issued only to UAE residents; usable for any lawful purpose",
      "Foreign payment tokens: Central Bank registration; usable as payment only to buy virtual assets or their derivatives",
      "Algorithmic stablecoins and privacy tokens are prohibited",
      "As of September 2026 the Central Bank had licensed or approved four dirham stablecoins, including AE Coin and Zand AED (legal review, October 2026)",
      "USDU (Universal Digital) was the only foreign payment token registered with the Central Bank as of October 2026",
      "DDSC, a dirham stablecoin from IHC and First Abu Dhabi Bank, runs on ADI Chain",
      "Federal Decree-Law No. 6 of 2025 (the new Central Bank law) brings payment-related virtual asset activity under the Central Bank",
    ],
    lastUpdated: "2026-12",
    lastVerified: "2026-12-21",
    regulatorName: "Central Bank of the UAE (CBUAE), VARA & ADGM FSRA",
    sources: [
      { name: "TRW - UAE stablecoin regulation: the Central Bank’s payment token rules", url: "https://trw.co/uae-stablecoin-regulation/", date: "2026-11-30", type: "news" },
      { name: "Central Bank of the UAE", url: "https://www.centralbank.ae/", type: "regulator" },
      { name: "VARA - Virtual Assets Regulatory Authority", url: "https://www.vara.ae/", type: "regulator" },
      { name: "ADGM FSRA", url: "https://www.adgm.com/operating-in-adgm/fsra", type: "regulator" },
      { name: "Paymentscan - Stablecoin payouts in the Middle East: rules and providers", url: "https://paymentscan.xyz/blog/best-stablecoin-payout-providers-middle-east", date: "2026-10", type: "news" },
    ],
    regulatoryBodies: [
      { name: "Central Bank of the UAE (CBUAE)", role: "Licenses dirham payment token issuers and registers foreign payment tokens" },
      { name: "Virtual Assets Regulatory Authority (VARA)", role: "Regulates virtual asset service providers in Dubai (outside the DIFC)" },
      { name: "ADGM Financial Services Regulatory Authority (FSRA)", role: "Regulates digital asset activity in Abu Dhabi Global Market" },
      { name: "Dubai Financial Services Authority (DFSA)", role: "Regulates crypto activity in the DIFC" },
    ],
    reserveRequirements: [
      { requirement: "Full backing", details: "Dirham payment tokens backed by cash reserves held in segregated escrow accounts at UAE banks" },
      { requirement: "Redemption", details: "Holders can redeem at par" },
    ],
    issuerObligations: [
      "Hold a Central Bank licence to issue dirham payment tokens, or registration for a foreign payment token",
      "Issue dirham tokens only to UAE residents",
      "Keep full reserves and redeem at par",
      "Do not promote foreign payment tokens for payments in the UAE unless they are registered",
    ],
    exemptions: [
      "Financial free zones (ADGM, DIFC) have their own regimes, which apply alongside the Central Bank rules",
    ],
    stablecoinIssuers: [
      { company: "AED Stablecoin LLC", stablecoin: "AE Coin", status: "Reported as licensed or approved by the Central Bank (legal review, October 2026); register not checked" },
      { company: "Zand Bank", stablecoin: "Zand AED (AEDZ)", status: "Reported as licensed or approved by the Central Bank (legal review, October 2026); register not checked" },
      { company: "IHC / First Abu Dhabi Bank", stablecoin: "DDSC", status: "Dirham stablecoin on ADI Chain" },
      { company: "Universal Digital (ADGM)", stablecoin: "USDU", status: "Only foreign payment token registered with the Central Bank as of October 2026" },
      { company: "RAKBank", stablecoin: "AED stablecoin", status: "In-principle approval; no launch announced" },
      { company: "Tether", stablecoin: "USDT", status: "Not registered with the Central Bank as a foreign payment token as of October 2026, so not usable for payments on the mainland" },
    ],
  },
  {
    id: 'hk',
    name: 'Hong Kong',
    isoCodes: ['HK'],
    stage: 'implemented',
    // Hong Kong entry rewritten Dec 21, 2026 from HKMA (licence grant Apr 10, 2026; Register of Licensed Stablecoin Issuers, checked Dec 21) and HSBC (RedCoin launch, Oct 23, 2026).
    summary: "Hong Kong's Stablecoins Ordinance (Cap. 656) has been in force since August 1, 2025. Issuing a fiat-referenced stablecoin in Hong Kong, or a Hong Kong dollar stablecoin anywhere, requires an HKMA licence, and only licensed stablecoins may be offered to retail investors.\n\nThe HKMA granted the first two licences on April 10, 2026, to Anchorpoint Financial (a Standard Chartered, Animoca Brands and HKT joint venture) and The Hongkong and Shanghai Banking Corporation; its register lists only these two as of December 21, 2026. HSBC launched HSBC RedCoin (RCHKD), a Hong Kong dollar stablecoin, on its PayMe app on October 23, 2026. Anchorpoint has begun rolling out HKD At Par (HKDAP) through authorised distributors to institutions, corporates and professional investors, and is targeting retail as early as end-2026, depending on market conditions.",
    keyPoints: [
      "Stablecoins Ordinance in force August 1, 2025",
      "First licences granted April 10, 2026 to Anchorpoint Financial Limited and The Hongkong and Shanghai Banking Corporation Limited; no others on the HKMA register as of December 21, 2026",
      "HSBC RedCoin (RCHKD) launched October 23, 2026 on PayMe, which has over 3.3 million users and more than 100,000 merchants",
      "Anchorpoint’s HKD At Par (HKDAP) rolling out to institutions, corporates and professional investors; retail targeted as early as end-2026",
      "2026 Policy Address (September 16, 2026): the SFC is to promote trading of licensed stablecoins on regulated platforms and their use in settling tokenised money market funds",
      "The HKMA received 77 expressions of interest by August 31, 2025 and 36 applications by September 30, 2025",
      "Full backing with high-quality liquid assets and par redemption within one business day",
      "HK$25 million minimum paid-up capital",
    ],
    lastUpdated: "2026-12",
    lastVerified: "2026-12-21",
    regulatorName: "Hong Kong Monetary Authority (HKMA)",
    sources: [
      { name: "HKMA - Granting of stablecoin issuer licences", url: "https://www.hkma.gov.hk/eng/news-and-media/press-releases/2026/04/20260410-4/", date: "2026-04-10", type: "regulator" },
      { name: "HKMA - Register of Licensed Stablecoin Issuers", url: "https://www.hkma.gov.hk/eng/regulatory-resources/registers/register-of-licensed-stablecoin-issuers/", type: "regulator" },
      { name: "HKMA - Regulatory regime for stablecoin issuers", url: "https://www.hkma.gov.hk/eng/key-functions/international-financial-centre/stablecoin-issuers/", type: "regulator" },
      { name: "HSBC - HSBC RedCoin launches today", url: "https://www.about.hsbc.com.hk/news-and-media/hsbc-redcoin-launches-today", date: "2026-10-23", type: "news" },
      { name: "Stablecoins Ordinance (Cap. 656)", url: "https://www.elegislation.gov.hk/hk/cap656", date: "2025-05-21", type: "legislation" },
    ],
    regulatoryBodies: [
      { name: "Hong Kong Monetary Authority (HKMA)", role: "Licenses and supervises stablecoin issuers" },
      { name: "Securities and Futures Commission (SFC)", role: "Regulates virtual asset trading platforms, including stablecoin trading" },
    ],
    reserveRequirements: [
      { requirement: "Full backing", details: "Market value of reserves at least equal to the par value of stablecoins in circulation" },
      { requirement: "Asset quality", details: "High-quality, highly liquid assets with minimal investment risk" },
      { requirement: "Segregation", details: "Reserves segregated and protected from claims of the issuer’s creditors" },
      { requirement: "Redemption", details: "At par, normally within one business day of a valid request" },
    ],
    issuerObligations: [
      "Hold an HKMA licence before issuing",
      "HK$25 million minimum paid-up capital",
      "Keep full reserves with high-quality liquid assets",
      "Pay no interest to holders",
      "Have a principal place of business in Hong Kong",
      "Meet HKMA AML/CFT guideline requirements",
    ],
    exemptions: ["Unlicensed stablecoins may be offered only to professional investors"],
    cbdcStatus: [
      "e-HKD pilots ran in two phases (2023 to 2025); no decision to issue a retail CBDC",
      "Project Ensemble explores wholesale settlement of tokenised assets",
    ],
    stablecoinIssuers: [
      { company: "The Hongkong and Shanghai Banking Corporation", stablecoin: "HSBC RedCoin (RCHKD)", status: "HKMA licence April 10, 2026; launched October 23, 2026 on PayMe" },
      { company: "Anchorpoint Financial (Standard Chartered / Animoca Brands / HKT)", stablecoin: "HKD At Par (HKDAP)", status: "HKMA licence April 10, 2026; rolling out to institutions and professional investors" },
      { company: "Circle", stablecoin: "USDC", status: "Not licensed in Hong Kong; may be offered to professional investors only" },
    ],
  },
  {
    id: 'ch',
    name: 'Switzerland',
    isoCodes: ['CH'],
    stage: 'proposed',
    // Switzerland entry rewritten Dec 21, 2026. Stage moved from implemented to proposed: the dedicated stablecoin regime is a draft FinIA amendment (consultation Oct 22, 2025 to Feb 6, 2026), with no Federal Council dispatch found as of Dec 21, 2026.
    summary: "Switzerland has no dedicated stablecoin law yet. Fiat stablecoins fall under existing banking and anti-money-laundering law: under FINMA Guidance 06/2024 (July 2024), a non-bank issuer generally needs a default guarantee from a bank, and holders must be identified.\n\nOn October 22, 2025 the Federal Council opened consultation on amendments to the Financial Institutions Act (FinIA), which closed on February 6, 2026. They would replace the fintech licence with a payment institution licence, abolish its CHF 100 million cap on customer funds, and let payment institutions issue a special type of stablecoin that is fully backed by high-quality liquid assets, segregated and redeemable at par. Banks would need a separate licensed subsidiary to issue. A new crypto institution licence would cover crypto service providers. We found no Federal Council dispatch to Parliament as of December 21, 2026; legal commentary expects the new licences from 2027 at the earliest.",
    keyPoints: [
      "No dedicated stablecoin law in force; fiat stablecoins are regulated through banking and AML law",
      "FINMA Guidance 06/2024 (July 2024): non-bank issuers generally need a default guarantee from a bank, and must identify holders",
      "Federal Council consultation on FinIA amendments ran October 22, 2025 to February 6, 2026",
      "Proposed payment institution licence would replace the fintech licence and abolish its CHF 100 million cap on customer funds",
      "Under the draft, only payment institutions could issue Swiss stablecoins: fully backed by high-quality liquid assets, segregated, redeemable at par, with a white paper and prior notice to FINMA",
      "Banks would have to issue through a separate payment institution subsidiary; the Swiss Bankers Association wants banks to be able to issue directly",
      "No Federal Council dispatch to Parliament found as of December 21, 2026; new licences expected from 2027 at the earliest",
      "Swiss banks began testing a tokenised CHF in a stablecoin sandbox on April 8, 2026 (UBS, PostFinance, Sygnum and others)",
    ],
    lastUpdated: "2026-12",
    lastVerified: "2026-12-21",
    regulatorName: "Swiss Financial Market Supervisory Authority (FINMA) & Federal Council",
    sources: [
      { name: "Federal Council - Consultation on stablecoins and crypto institutions (FinIA)", url: "https://www.sif.admin.ch/de/newnsb/x4TMWQ1SWofNoFx7XyHhY", date: "2025-10-22", type: "legislation" },
      { name: "FINMA - Guidance 06/2024 on stablecoins", url: "https://www.finma.ch/en/news/2024/07/20240726-m-am-06-24-stablecoins/", date: "2024-07-26", type: "guidance" },
      { name: "Global Legal Insights - Switzerland: Blockchain & Cryptocurrency Laws 2027", url: "https://www.globallegalinsights.com/practice-areas/blockchain-cryptocurrency-laws-and-regulations/switzerland/", date: "2026", type: "news" },
      { name: "UBS - CHF stablecoin sandbox launch", url: "https://www.ubs.com/global/en/media/display-page-ndp/en-20260408-stablecoin.html", date: "2026-04-08", type: "news" },
    ],
    regulatoryBodies: [
      { name: "FINMA", role: "Supervises banks and financial institutions; issues stablecoin guidance" },
      { name: "Federal Council", role: "Proposed the FinIA amendments; sends the dispatch to Parliament" },
      { name: "Self-regulatory organisations (SROs)", role: "AML supervision of financial intermediaries" },
    ],
    reserveRequirements: [
      { requirement: "Today: bank default guarantee", details: "Non-bank issuers generally need a guarantee from a bank covering holders’ claims (FINMA 06/2024)" },
      { requirement: "Proposed: full backing", details: "High-quality liquid assets at least equal to stablecoins in circulation" },
      { requirement: "Proposed: segregation", details: "Reserves segregated in favour of holders" },
      { requirement: "Proposed: redemption", details: "Holders can redeem at par at any time" },
    ],
    issuerObligations: [
      "Today: a banking licence, or a bank default guarantee and AML compliance",
      "Proposed: a payment institution licence to issue Swiss stablecoins",
      "Proposed: a white paper and prior notice to FINMA before issuing",
      "Proposed: banks issue only through a separate licensed subsidiary",
    ],
    exemptions: ["MiCA does not apply in Switzerland, which is not an EU member"],
    cbdcStatus: [
      "The Swiss National Bank’s Project Helvetia pilot settles tokenised securities in wholesale central bank money; no retail CBDC planned",
    ],
    stablecoinIssuers: [
      { company: "Sygnum Bank", stablecoin: "DCHF", status: "Licensed Swiss bank issuing a CHF token" },
      { company: "UBS, PostFinance, Sygnum, Raiffeisen, ZKB, BCV", stablecoin: "Tokenised CHF (sandbox)", status: "Testing in the CHF stablecoin sandbox since April 8, 2026" },
    ],
  },
  {
    id: 'au',
    name: 'Australia',
    isoCodes: ['AU'],
    stage: 'proposed',
    // Australia entry rewritten Dec 21, 2026. Sources: Parliament (Digital Assets Framework Bill), Treasury Tranche 1 exposure draft (Mar 12, 2026), McCabes and Sparke Helmore on the payments bill, King & Wood Mallesons on ASIC CP 392.
    summary: "Australia regulates digital assets on two tracks. The Corporations Amendment (Digital Assets Framework) Act, passed on April 1, 2026, makes digital asset platforms and tokenised custody platforms financial products that need an Australian Financial Services Licence. It commences on April 9, 2027. ASIC consulted on standards for these platforms (CP 392, closed November 27, 2026) and plans final instruments and guidance in March 2027.\n\nPayment stablecoins sit on the second track. Treasury's exposure draft of the Treasury Laws Amendment Bill 2026: Payments System Modernisation (Tranche 1, March 12, 2026) would make stored value facilities, tokenised stored value facilities and payment instruments financial products under the AFS licence, with APRA prudential regulation for stored value facilities above A$200 million. The bill would commence 12 months after royal assent, but it has not been introduced and its timing in Parliament is not set. Until then, ASIC relief (Instrument 2025/867) lets intermediaries distribute eligible stablecoins without separate licensing.",
    keyPoints: [
      "Digital Assets Framework Act passed April 1, 2026; commences April 9, 2027, when digital asset platforms and tokenised custody platforms need an AFS licence",
      "ASIC CP 392 on standards for digital asset platforms closed November 27, 2026; final instruments and guidance planned for March 2027",
      "Payment stablecoins to be regulated as \"tokenised stored value facilities\" under the Payments System Modernisation bill (Tranche 1 exposure draft, March 12, 2026)",
      "Stored value facilities above A$200 million would need APRA registration and prudential regulation",
      "The payments bill would commence 12 months after royal assent; it has not been introduced and its passage is not scheduled",
      "ASIC Instrument 2025/867 (December 9, 2025) relieves distributors of eligible stablecoins and wrapped tokens from needing an AFS licence, market licence or CS facility licence; ASIC treats such stablecoins as non-cash payment facilities (INFO 225)",
      "ASIC proposes that AFS licensees may count some stablecoins towards net tangible asset requirements, but not ones they or an associate issued",
    ],
    lastUpdated: "2026-12",
    lastVerified: "2026-12-21",
    regulatorName: "Australian Treasury, ASIC & APRA",
    sources: [
      { name: "Parliament of Australia - Corporations Amendment (Digital Assets Framework) Bill 2025", url: "https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/bd/bd2526/26bd040", date: "2026-04-01", type: "legislation" },
      { name: "Treasury - Payments System Modernisation exposure draft (Tranche 1)", url: "https://ministers.treasury.gov.au/ministers/daniel-mulino-2025/media-releases/new-legislation-modernise-regulation-payment-service", date: "2026-03-12", type: "legislation" },
      { name: "McCabes - New payment models face a broader licensing regime", url: "https://mccabes.com.au/insights/new-payment-models-face-a-broader-licensing-regime/", date: "2026", type: "news" },
      { name: "King & Wood Mallesons - The next step in digital asset reform", url: "https://www.mallesons.com/au/en/insights/latest-thinking/australia-sets-the-standard-the-next-step-in-digital-asset-reform-implementation-and-tax-transparency.html", date: "2026", type: "news" },
      { name: "ASIC - INFO 225 Digital assets: financial products and services", url: "https://www.asic.gov.au/regulatory-resources/digital-transformation/digital-assets-financial-products-and-services", type: "guidance" },
      { name: "APRA", url: "https://www.apra.gov.au/", type: "regulator" },
    ],
    regulatoryBodies: [
      { name: "Australian Treasury", role: "Drafts the digital asset and payments legislation" },
      { name: "Australian Securities and Investments Commission (ASIC)", role: "AFS licensing; standards for digital asset platforms; stablecoin distribution relief" },
      { name: "Australian Prudential Regulation Authority (APRA)", role: "Would regulate stored value facilities above A$200 million" },
      { name: "AUSTRAC", role: "AML/CTF supervision of digital currency exchanges and other virtual asset services" },
    ],
    reserveRequirements: [
      { requirement: "Proposed: safeguarding", details: "Payment-related money held for users would be safeguarded under the payments bill" },
      { requirement: "Proposed: APRA prudential standards", details: "For stored value facilities above A$200 million" },
    ],
    issuerObligations: [
      "Proposed: an AFS licence to issue a tokenised stored value facility",
      "Proposed: APRA registration above A$200 million in stored value",
      "Proposed: safeguarding of users’ funds and disclosure for retail clients",
    ],
    exemptions: [
      "ASIC Instrument 2025/867: relief for intermediaries distributing eligible stablecoins and wrapped tokens",
    ],
    stablecoinIssuers: [
      { company: "Novatti", stablecoin: "AUDD", status: "AUD stablecoin; awaiting the payments framework" },
      { company: "Catena Digital", stablecoin: "AUDM", status: "AUD stablecoin; awaiting the payments framework" },
      { company: "Circle", stablecoin: "USDC", status: "Distributed in Australia by intermediaries" },
    ],
  },
  {
    id: 'mx',
    name: 'Mexico',
    isoCodes: ['MX'],
    stage: 'proposed',
    // Mexico entry rewritten Dec 21, 2026. Sources: Senate gazette (Murat initiative, May 6, 2026), Fintech Law, Lumx on Banxico Circular 4/2019 and Acuerdo 115/2026. MXNB supply matches src/data/countries/mexico.ts.
    summary: "Mexico has no stablecoin law. Crypto falls under the 2018 Fintech Law: licensed fintech institutions (ITFs) and banks may operate only with virtual assets that Banco de México (Banxico) approves, and Banxico's Circular 4/2019 limits them to internal operations rather than offering virtual assets to the public. Exchanges and custodians outside that perimeter are covered by anti-money-laundering law; Acuerdo 115/2026, in force since November 30, 2026, tightened its record-keeping rules.\n\nOn May 6, 2026 Senator Alejandro Murat introduced an initiative to create \"Activos Virtuales Estables Referenciados en Moneda Nacional\" (AVE): peso stablecoins that the issuer must keep convertible into pesos at face value. Only banks and electronic payment funds institutions (IFPEs) authorised by Banxico could issue them. Banxico would oversee authorisation, reserves and convertibility, the CNBV operations and technology, and Condusef consumer protection. The initiative is still in the Senate and has no committee report. Meanwhile MXNB, a peso stablecoin from Bitso subsidiary Juno, has grown to about 78.5 million tokens (December 21, 2026).",
    keyPoints: [
      "No stablecoin law: the Fintech Law (2018) and Banxico Circular 4/2019 (amended by Circular 37/2020) govern virtual assets",
      "ITFs and banks may operate only with Banxico-approved virtual assets, and only in internal operations, not with the public",
      "Anti-money-laundering rules cover exchanges and custodians; Acuerdo 115/2026 (published August 7, in force November 30, 2026) amended them",
      "Senate initiative of May 6, 2026 (Sen. Alejandro Murat) would create peso stablecoins (\"AVE\") convertible at face value",
      "Issuance would be limited to banks and IFPEs with Banxico authorisation; unauthorised issuance would be a criminal offence",
      "Proposed supervision: Banxico (authorisation, reserves, convertibility), CNBV (operations, technology), Condusef (consumer protection), with AML reporting under the LFPIORPI",
      "The initiative has no committee report and is not law as of December 2026",
      "MXNB (Juno, a Bitso subsidiary authorised as an IFPE) supply about 78.5M across Base, Arbitrum, Avalanche and Ethereum (December 21, 2026)",
    ],
    lastUpdated: "2026-12",
    lastVerified: "2026-12-21",
    regulatorName: "Banco de México (Banxico), CNBV, SHCP & Condusef",
    sources: [
      { name: "Senado de la República - Initiative on stable virtual assets referenced to the peso", url: "https://infosen.senado.gob.mx/sgsp/gaceta/66/2/2026-05-06-1/assets/documentos/Ini_Morena_Sen_Alejandro_Murat_activos_virtuales_Moneda_Nacional.pdf", date: "2026-05-06", type: "legislation" },
      { name: "Ley Fintech - Mexican Fintech Law", url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LRITF.pdf", date: "2018-03-09", type: "legislation" },
      { name: "Lumx - Stablecoin regulation in Mexico: the CNBV framework explained", url: "https://lumx.io/blog-posts/stablecoin-regulation-mexico-cnbv", date: "2026-09-25", type: "news" },
      { name: "Banco de México", url: "https://www.banxico.org.mx/", type: "regulator" },
      { name: "CNBV - Comisión Nacional Bancaria y de Valores", url: "https://www.gob.mx/cnbv", type: "regulator" },
    ],
    regulatoryBodies: [
      { name: "Banco de México (Banxico)", role: "Decides which virtual assets ITFs and banks may use; would authorise AVE issuers and oversee reserves" },
      { name: "CNBV", role: "Authorises and supervises ITFs, including IFPEs; would oversee AVE operations and technology" },
      { name: "SHCP (Hacienda)", role: "Anti-money-laundering policy" },
      { name: "Condusef", role: "Consumer protection; would cover AVE users" },
    ],
    reserveRequirements: [
      { requirement: "Proposed: face-value convertibility", details: "AVE issuers must keep tokens convertible into pesos at face value at all times" },
      { requirement: "Proposed: Banxico rules", details: "Reserve and convertibility terms set by Banxico general provisions" },
    ],
    issuerObligations: [
      "Proposed: Banxico authorisation; only banks and IFPEs may issue",
      "Proposed: convertibility into pesos at face value",
      "Proposed: consumer disclosure rules and AML reporting",
    ],
    stablecoinIssuers: [
      { company: "Juno (Bitso)", stablecoin: "MXNB", status: "Issued by an IFPE; about 78.5M tokens on December 21, 2026" },
      { company: "Tether", stablecoin: "MXNT", status: "Peso token; under 1M on DefiLlama (December 21, 2026)" },
    ],
  },
];

// All ISO codes that should be highlighted (not grayed out)
export const HIGHLIGHTED_ISO_CODES = new Set(
  REGULATION_COUNTRIES.flatMap((c) => c.isoCodes)
);

// Map ISO code to country data
export const ISO_TO_COUNTRY: Record<string, RegulationCountry> = {};
REGULATION_COUNTRIES.forEach((country) => {
  // Map by country ID
  ISO_TO_COUNTRY[country.id] = country;
  // Also map by ISO codes
  country.isoCodes.forEach((iso) => {
    ISO_TO_COUNTRY[iso] = country;
  });
});

export const STAGE_LABELS: Record<RegulationStage, string> = {
  proposed: 'Proposed',
  approved: 'Approved',
  implemented: 'Implemented',
};

export const STAGE_COLORS: Record<RegulationStage, string> = {
  proposed: '#D4A437',
  approved: '#6C757D',
  implemented: '#4A9D6E',
};
