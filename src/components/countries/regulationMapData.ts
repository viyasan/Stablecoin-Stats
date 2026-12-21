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
    summary: 'The European Union implemented the Markets in Crypto-Assets (MiCA) Regulation, the world\'s first comprehensive crypto regulatory framework. Stablecoin provisions (for ARTs and EMTs) became effective June 30, 2024, with full CASP authorization required by December 30, 2024.\n\nMiCA distinguishes between Asset-Referenced Tokens (ARTs) backed by multiple assets and Electronic Money Tokens (EMTs) backed by a single fiat currency. Issuers must be authorized credit or electronic money institutions, maintain full reserve backing, and ensure redemption at par value. The European Banking Authority (EBA) directly supervises "significant" stablecoins that pose systemic risks. As of January 2026, 17 EMT issuers are authorized across 10 EU member states. The CASP transitional period ended July 1, 2026 with no grace period; ESMA confirmed there is no intermediate status, so firms operating without authorization are now in breach and face penalties up to €15 million or 12.5% of annual turnover. Roughly 210 firms (~17% of prior national VASP registrants) had converted to full CASP licences by the deadline.',
    keyPoints: [
      'MiCA fully implemented December 30, 2024; CASP transitional period ENDED July 1, 2026 — ESMA confirmed no intermediate status, so unauthorized firms serving EU clients are now in breach. Only ~210 firms (~17% of prior VASP registrants) converted to full CASP licences',
      'European Commission launched MiCA 2.0 consultation May 20, 2026 — revisiting multi-issuance stablecoin structures and the strict treatment of euro EMTs; responses due Aug 31, 2026, report by June 30, 2027',
      'From March 2026, EMT custody/transfer services may require both MiCA authorization and a separate PSD2 payment-services license',
      'Operating without CASP authorization triggers penalties up to €15M or 12.5% of annual turnover',
      'ESMA/EC guidance (Jan 2025): Non-compliant ARTs/EMTs must cease by March 31, 2025',
      'USDT delisted from all major EU exchanges by March 2025 due to non-compliance',
      'Circle USDC/EURC first major global stablecoin to achieve full MiCA compliance',
      '17 authorized EMT issuers as of January 2026 (14 EUR, 9 USD, 1 CZK, 1 GBP tokens); 102 CASPs operating in EU',
      'ECB Opinion CON/2026/13 (April 10, 2026): proposes hard cap on EMTs as settlement assets; seeks role in CASP supervision',
      'MiCA review: EBA (Sept 24, 2026) and ESMA (Sept 30, 2026) published recommendations — ESMA asks to bar licensed firms from servicing non-compliant stablecoins and to create a regulated DeFi-access category; EBA seeks tighter stablecoin oversight',
      '39 EMTs issued under MiCA as of Sept 1, 2026; no ARTs authorized',
      'Nine-bank euro stablecoin consortium formed in Netherlands; first issuance expected H2 2026 under DNB supervision',
      'CARF/DAC8 tax reporting became effective January 1, 2026 for crypto transactions',
    ],
    lastUpdated: '2026-10',
    lastVerified: '2026-10-03',
    regulatorName: 'European Banking Authority (EBA) & National Competent Authorities (NCAs)',
    sources: [
      {
        name: 'MiCA Regulation (EUR-Lex Official Text)',
        url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32023R1114',
        type: 'legislation',
      },
      {
        name: 'European Commission - MiCA 2.0 Consultation',
        url: 'https://finance.ec.europa.eu/digital-finance/crypto-assets_en',
        date: '2026-05-20',
        type: 'guidance',
      },
      {
        name: 'EBA - Asset-Referenced and E-Money Tokens Page',
        url: 'https://www.eba.europa.eu/regulation-and-policy/asset-referenced-and-e-money-tokens-mica',
        type: 'regulator',
      },
      {
        name: 'ESMA - Markets in Crypto-Assets Regulation (MiCA)',
        url: 'https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica',
        type: 'regulator',
      },
      {
        name: 'ESMA/EC Guidance on Non-Compliant Stablecoins',
        url: 'https://www.esma.europa.eu/press-news/esma-news/esma-and-european-commission-publish-guidance-non-mica-compliant-arts-and-emts',
        date: '2025-01-17',
        type: 'guidance',
      },
      {
        name: 'ECB - Digital Euro Progress',
        url: 'https://www.ecb.europa.eu/euro/digital_euro/html/index.en.html',
        type: 'regulator',
      },
      {
        name: 'European Commission - Crypto-Assets Main Page',
        url: 'https://finance.ec.europa.eu/digital-finance/crypto-assets_en',
        type: 'regulator',
      },
    ],
    regulatoryBodies: [
      { name: 'European Banking Authority (EBA)', role: 'Direct supervision of significant ARTs and EMTs; issues binding technical standards' },
      { name: 'European Securities and Markets Authority (ESMA)', role: 'Oversight of CASPs; guidance on non-compliant stablecoins' },
      { name: 'National Competent Authorities (NCAs)', role: 'Member state-level licensing and supervision of non-significant issuers' },
    ],
    reserveRequirements: [
      { requirement: '100% Reserve Backing', details: 'Full backing of tokens with eligible reserve assets at all times' },
      { requirement: 'Redemption at Par', details: 'Holders must be able to redeem tokens at par value at any time' },
      { requirement: 'Reserve Composition (EMTs)', details: 'Must be held in same currency as the token denomination' },
      { requirement: 'Significant Issuer Reserve', details: '3% of average reserve for significant ARTs (vs. 2% for regular ARTs)' },
      { requirement: 'Custody Requirements', details: 'Reserves must be held with authorized custodians or credit institutions' },
      { requirement: 'Whitepaper Disclosure', details: 'Detailed whitepaper required with reserve composition and redemption procedures' },
    ],
    issuerObligations: [
      'Obtain authorization as credit institution or electronic money institution',
      'Publish detailed whitepaper before public offering',
      'Maintain 100% reserve backing with eligible assets',
      'Ensure redemption at par value at any time',
      'Implement adequate risk management frameworks',
      'Report to competent authorities on regular basis',
      'Enhanced requirements for "significant" stablecoins (EBA supervision)',
    ],
    exemptions: [
      'Tokens offered free of charge or as rewards',
      'Tokens usable only within limited networks',
      'Tokens with total value below €5 million over 12 months',
    ],
    cbdcStatus: [
      'ECB preparation phase concluded October 2025; technical standards expected summer 2026',
      'EU co-legislators expected to adopt enabling legislation in 2026',
      'European Parliament vote scheduled for June 2026',
      'Pilot exercise and initial transactions targeted for mid-2027',
      'First potential issuance targeted for 2029 (pending regulatory approval)',
      'Implementation cost: €4-5.8 billion for banks (lower than previous estimates)',
    ],
    stablecoinIssuers: [
      { company: 'Circle', stablecoin: 'USDC / EURC', status: 'First major global stablecoin MiCA-compliant; French ACPR EMI license (July 2024)' },
      { company: 'Société Générale-Forge', stablecoin: 'EURCV', status: 'MiCA-compliant; multi-chain (Ethereum, Solana, XRP, Stellar); deployed on XRP Feb 2026' },
      { company: 'Banking Circle', stablecoin: 'EURI', status: 'First bank-backed MiCA-compliant stablecoin; operational on Ethereum and BNB Chain' },
      { company: 'Paxos', stablecoin: 'USDG', status: 'First U.S.-based issuer with full MiCA compliance; Finnish FIN-FSA regulated' },
      { company: 'Tether', stablecoin: 'USDT / EURT', status: 'Non-compliant; delisted from all major EU exchanges by March 31, 2025' },
    ],
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    isoCodes: ['GB'],
    stage: 'approved',
    summary: 'The United Kingdom is developing a comprehensive regulatory framework for stablecoins through the Financial Services and Markets Act (FSMA) 2023. HM Treasury laid the Financial Services and Markets Act 2000 (Cryptoassets) Regulations 2026 (SI 2026/102) before Parliament on December 15, 2025, creating six new regulated activities including stablecoin issuance and cryptoasset custody.\n\nThe FCA published Consultation Paper CP25/14 in May 2025 and, on June 30, 2026, published its final rules — five Policy Statements (PS26/9–PS26/13), including PS26/10 on stablecoin issuance, redemption, backing assets, safeguarding and disclosures for "qualifying stablecoins" referencing a single fiat currency. The Bank of England published its consultation on systemic stablecoin regulation in November 2025 (closing February 10, 2026), establishing a dual-regulator model. The comprehensive regime comes into force October 25, 2027, with application windows opening September 30, 2026. The FCA launched a Stablecoins Regulatory Sandbox cohort (applications closed January 18, 2026) to enable testing and policy development.',
    keyPoints: [
      'Full regime comes into force October 25, 2027; FCA authorisation gateway opened September 30, 2026 (application window runs to February 28, 2027)',
      'FCA published FINAL rules June 30, 2026 — five Policy Statements (PS26/9 admissions/disclosures/market abuse, PS26/10 stablecoin issuance, PS26/11 regulated activities, PS26/12 prudential, PS26/13 Handbook application); UK-issued qualifying stablecoins must be fully backed from point of minting',
      'BoE finalised systemic stablecoin policy June 22, 2026: per-holder limits (£20K individual / £10M business) dropped for a temporary £40B issuance cap per systemic stablecoin; draft Code of Practice consultation closed Sept 22, 2026, final Code expected by end-2026',
      'Additional FCA consultations published Dec 2025: CP25/40 (cryptoasset activities), CP25/41 (disclosures/market abuse), CP25/42 (prudential regime)',
      'Dual regulation: BoE (systemic/prudential) and FCA (conduct/consumer protection)',
      'Systemic issuer backing: at least 30% unremunerated BoE deposits, up to 70% short-term UK government debt; up to 95% debt allowed for issuers systemic at launch',
      'FCA selected 4 sandbox firms (Monee, ReStabilise, Revolut, VVTX) from 20 applicants; testing Q1 2026',
    ],
    lastUpdated: '2026-10',
    lastVerified: '2026-10-03',
    regulatorName: 'Financial Conduct Authority (FCA) & Bank of England',
    sources: [
      {
        name: 'FCA CP25/14: Stablecoin Issuance and Cryptoasset Custody',
        url: 'https://www.fca.org.uk/publications/consultation-papers/cp25-14-stablecoin-issuance-cryptoasset-custody',
        date: '2025-05-28',
        type: 'guidance',
      },
      {
        name: 'FCA - Cryptoassets Regime Policy Statements (PS26/9–PS26/13)',
        url: 'https://www.fca.org.uk/publications/policy-statements/cryptoasset-regime',
        date: '2026-06-30',
        type: 'guidance',
      },
      {
        name: 'Bank of England - Systemic Stablecoins Consultation',
        url: 'https://www.bankofengland.co.uk/paper/2025/cp/proposed-regulatory-regime-for-sterling-denominated-systemic-stablecoins',
        date: '2025-11-10',
        type: 'guidance',
      },
      {
        name: 'SI 2026/102 - Cryptoassets Regulations 2026',
        url: 'https://www.legislation.gov.uk/uksi/2026/102/contents/made',
        date: '2025-12-15',
        type: 'legislation',
      },
      {
        name: 'FCA - New Regime for Cryptoasset Regulation',
        url: 'https://www.fca.org.uk/firms/new-regime-cryptoasset-regulation',
        type: 'regulator',
      },
      {
        name: 'FCA - Regulatory Sandbox: Stablecoins Cohort',
        url: 'https://www.fca.org.uk/firms/innovation/regulatory-sandbox/stablecoins-cohort',
        date: '2025-11-26',
        type: 'regulator',
      },
      {
        name: 'HM Treasury - Future Regulatory Regime for Cryptoassets',
        url: 'https://www.gov.uk/government/publications/regulatory-regime-for-cryptoassets-regulated-activities-draft-si-and-policy-note',
        type: 'regulator',
      },
    ],
    regulatoryBodies: [
      { name: 'Financial Conduct Authority (FCA)', role: 'Authorization and supervision of stablecoin issuers; conduct and consumer protection' },
      { name: 'Bank of England', role: 'Prudential oversight and financial stability for systemic stablecoins' },
      { name: 'HM Treasury', role: 'Recognition of systemic stablecoins; overall policy framework' },
    ],
    reserveRequirements: [
      { requirement: '100% Backing', details: 'Stablecoins must be fully backed by secure, liquid assets at all times' },
      { requirement: 'Systemic Issuer Composition', details: 'At least 30% unremunerated Bank of England deposits, up to 70% UK government debt (≤6 months); up to 95% debt during step-up for issuers systemic at launch' },
      { requirement: 'Statutory Trust', details: 'Backing assets held in statutory trust for stablecoin holders' },
      { requirement: 'Independent Custody', details: 'Assets held with third-party custodian independent of issuer group' },
      { requirement: 'Segregation', details: 'Issuers must segregate backing assets for each stablecoin product' },
    ],
    issuerObligations: [
      'Obtain FCA authorization before issuing qualifying stablecoins',
      'Maintain full backing with eligible assets at all times',
      'Hold backing assets in statutory trust with independent custodian',
      'Cannot pay interest to stablecoin holders (mirrors potential digital pound)',
      'Transition to Bank of England supervision if recognized as systemic by HM Treasury',
      'Systemic stablecoins subject to a temporary £40B aggregate issuance cap per product (per-holder limits dropped June 2026)',
    ],
    exemptions: [
      'Non-systemic stablecoins regulated by FCA only (not Bank of England)',
    ],
    cbdcStatus: [
      'Bank of England exploring digital pound (retail CBDC)',
      'Consultation papers published; no implementation timeline announced',
      'Stablecoin framework designed to mirror potential digital pound features (e.g., no interest payments)',
      'Focus on compatibility between private stablecoins and future digital pound',
    ],
    stablecoinIssuers: [
      { company: 'Monee', stablecoin: 'GBP stablecoin', status: 'FCA Sandbox cohort — selected from 20 applicants; testing Q1 2026' },
      { company: 'ReStabilise', stablecoin: 'GBP stablecoin', status: 'FCA Sandbox cohort — selected from 20 applicants; testing Q1 2026' },
      { company: 'Revolut', stablecoin: 'GBP stablecoin', status: 'FCA Sandbox cohort — selected from 20 applicants; testing Q1 2026' },
      { company: 'VVTX', stablecoin: 'GBP stablecoin', status: 'FCA Sandbox cohort — selected from 20 applicants; testing Q1 2026' },
      { company: 'Circle', stablecoin: 'USDC', status: 'Available in UK; expected to seek authorization once regime operational (Oct 2027)' },
    ],
  },
  {
    id: 'sg',
    name: 'Singapore',
    isoCodes: ['SG'],
    stage: 'implemented',
    summary: 'The Monetary Authority of Singapore (MAS) finalized its Single-Currency Stablecoin (SCS) regulatory framework on August 15, 2023, and on September 1, 2026 began consulting on Payment Services Act amendments to give it legal effect. The framework applies to stablecoins pegged to the Singapore Dollar or any G10 currency (USD, EUR, JPY, GBP, AUD, NZD, CAD, CHF, NOK, SEK), issued from Singapore.\n\nTo obtain the "MAS-regulated" label, issuers must maintain 100% reserves in the peg currency, publish monthly independent attestations, undergo annual audits, and redeem at par within five business days. MAS requires stablecoins to be issued solely from Singapore (no multi-jurisdictional issuance initially). In November 2025, MAS announced Project BLOOM (Borderless, Liquid, Open, Online, Multi-currency) to extend settlement capabilities using tokenized assets and well-regulated stablecoins, with Q2 2026 cross-border QR payment trials between Thailand and Singapore. MAS will also trial tokenized MAS bills settlement using wholesale CBDC in 2026.',
    keyPoints: [
      'MAS framework finalized August 15, 2023; Sept 1, 2026 consultation proposes Payment Services Act amendments to give it legal effect — dedicated stablecoin issuance licence, interest ban, multi-jurisdiction issuance and recognition of select foreign stablecoins (closes Oct 16, 2026)',
      'Project BLOOM launched October 2025 for multi-currency tokenized settlement (domestic & cross-border)',
      'MAS to trial tokenized bills with wholesale CBDC settlement in 2026',
      'StraitsX XSGD acknowledged as substantially compliant with SCS framework',
      '100% reserve backing required; monthly attestations, annual audits, 5-day redemption',
      'Circle USDC holds Major Payment Institution license (June 2023)',
      'Project BLOOM Thailand–Singapore cross-border QR corridor going live Q2 2026 (KBank Q Wallet); further corridors planned for Indonesia, Japan, Taiwan, and Hong Kong',
      'BLOOM participants include DBS, J.P. Morgan, Standard Chartered, UOB, Circle, Temasek, and StraitsX; Ripple joined BLOOM (2026) to advance programmable trade-finance settlement; XSGD card volumes up ~40× YoY, issuance up ~83×',
    ],
    lastUpdated: '2026-10',
    lastVerified: '2026-10-03',
    regulatorName: 'Monetary Authority of Singapore (MAS)',
    sources: [
      {
        name: 'MAS - Stablecoin Regulatory Framework',
        url: 'https://www.mas.gov.sg/news/media-releases/2023/mas-finalises-stablecoin-regulatory-framework',
        date: '2023-08-15',
        type: 'regulator',
      },
      {
        name: 'MAS - BLOOM Initiative Launch',
        url: 'https://www.mas.gov.sg/news/media-releases/2025/mas-launches-bloom-initiative-to-extend-settlement-capabilities',
        date: '2025-10-16',
        type: 'regulator',
      },
      {
        name: 'MAS Speech - Creating the Future of Finance (Tokenized Bills)',
        url: 'https://www.mas.gov.sg/news/speeches/2025/creating-the-future-of-finance',
        date: '2025-11-13',
        type: 'regulator',
      },
      {
        name: 'MAS - BLOOM Initiative Page',
        url: 'https://www.mas.gov.sg/schemes-and-initiatives/bloom',
        type: 'regulator',
      },
    ],
    regulatoryBodies: [
      { name: 'Monetary Authority of Singapore (MAS)', role: 'Primary regulator for stablecoins; grants "MAS-regulated" stablecoin label' },
    ],
    reserveRequirements: [
      { requirement: '100% Reserve Backing', details: 'Full backing in peg currency (cash, equivalents, or 3-month government debt)' },
      { requirement: 'Segregation', details: 'Reserve accounts must be segregated from issuer assets' },
      { requirement: 'Monthly Attestation', details: 'Independent monthly attestations must be published' },
      { requirement: 'Annual Audit', details: 'Annual audit of reserves required' },
      { requirement: 'Capital Requirements', details: 'Minimum SGD 1 million or 50% of annual operating expenses, plus liquidity buffer' },
    ],
    issuerObligations: [
      'Be based in Singapore to issue MAS-regulated stablecoins',
      'Maintain 100% reserves in peg currency at all times',
      'Publish monthly independent attestations of reserves',
      'Complete annual reserve audits',
      'Redeem at par value within five business days',
      'Restrictions on unrelated commercial business activities',
      'Issue solely from Singapore (no multijurisdictional issuance)',
    ],
    exemptions: [
      'Stablecoins pegged to non-G10 currencies remain under general DPT rules',
      'Stablecoins issued outside Singapore not eligible for MAS-regulated label',
    ],
    cbdcStatus: [
      'Project Orchid (established 2021) explores digital Singapore dollar with 10+ successful trials',
      'MAS to trial tokenized MAS bills settlement using wholesale CBDC in 2026',
      'Focus on wholesale CBDC for institutional settlement rather than retail CBDC',
      'Preference for well-regulated private stablecoins for retail payments (via BLOOM initiative)',
    ],
    stablecoinIssuers: [
      { company: 'StraitsX', stablecoin: 'XSGD / XUSD', status: 'Only SGD stablecoin acknowledged by MAS as SCS-compliant; expanding to Japan and Taiwan in 2026' },
      { company: 'Circle', stablecoin: 'USDC', status: 'Holds Major Payment Institution license (June 2023); Circle Mint Singapore serves APAC' },
    ],
  },
  {
    id: 'jp',
    name: 'Japan',
    isoCodes: ['JP'],
    stage: 'implemented',
    summary: 'Japan has one of the world\'s most advanced stablecoin regulatory frameworks, predating Europe\'s MiCA. In June 2022, Parliament amended the Payment Services Act to recognize fiat-pegged tokens as "Electronic Payment Instruments" (EPI), effectively treating them as digital money. The framework became effective June 1, 2023.\n\nOnly banks, licensed money-transfer agents, and trust companies can issue stablecoins. Bank-issued stablecoins are protected by deposit insurance up to 10 million JPY. The Amendment Act 2025, enacted in May 2025, introduced new licenses for intermediary services. Stablecoins remain under Payment Services Act regulation rather than securities law.\n\nIn a significant opening, the FSA activated rules on June 1, 2026 allowing qualified foreign stablecoins to circulate as EPIs, subject to equivalence tests on licensing, custody, and home-country supervision. On June 10, 2026, Japan\'s three megabanks—MUFG, Mizuho, and SMBC—signed an MOU to jointly issue a yen stablecoin, targeting live corporate transactions by March 2027.',
    keyPoints: [
      'FSA activated rules for qualified foreign stablecoins as Electronic Payment Instruments on June 1, 2026 (equivalence tests on licensing, custody, home-country supervision)',
      'MUFG, Mizuho, and SMBC signed an MOU June 10, 2026 to issue a joint yen stablecoin, targeting live corporate transactions by March 2027 (builds on Nov 2025 FSA pilot)',
      'JPYC became Japan\'s first fully FSA-licensed yen stablecoin (live since October 2025; Ethereum, Avalanche, Polygon); MUFG distribution partnership',
      'JPYSC (SBI/Startale trust-bank-backed JV) live; SBI launched JPYSC stablecoin lending with ~3% yield (July 2026); Japan Blockchain Foundation announced EJPY (May 2026) on Japan Open Chain and Ethereum',
      'FSA trade-finance stablecoin pilot running from September 2026 (MUFG, SMBC, Mizuho, Mitsubishi UFJ Trust, NTT Data, TradeWaltz); trust-backed yen stablecoin targeted for live commercial use by March 2027',
      'Retail adoption expanding: Lawson (Japan\'s #3 convenience-store chain) began trialing JPYC payments in-store (July 2026)',
      'Only banks, money-transfer agents, and trust companies can issue stablecoins; classified as Electronic Payment Instruments (EPI), not securities',
      'Bank-issued stablecoins protected by deposit insurance up to JPY 10 million',
    ],
    lastUpdated: '2026-10',
    lastVerified: '2026-10-03',
    regulatorName: 'Financial Services Agency (FSA)',
    sources: [
      {
        name: 'FSA - Payment Services Act Overview',
        url: 'https://www.fsa.go.jp/en/',
        type: 'regulator',
      },
      {
        name: 'FSA Opens to Foreign Stablecoins; Yen On-Chain Push',
        url: 'https://en.spaziocrypto.com/stablecoins/japan-foreign-stablecoins-yen-on-chain-2026/',
        date: '2026-06-01',
        type: 'news',
      },
      {
        name: 'MUFG, Mizuho, SMBC MOU on Joint Yen Stablecoin',
        url: 'https://news.bitcoin.com/japans-3-biggest-banks-join-forces-to-launch-yen-stablecoin-by-march-2027/',
        date: '2026-06-10',
        type: 'news',
      },
      {
        name: 'Bank of Japan - Digital Currency Research',
        url: 'https://www.boj.or.jp/en/',
        type: 'regulator',
      },
    ],
    regulatoryBodies: [
      { name: 'Financial Services Agency (FSA)', role: 'Primary regulator for stablecoin issuers and intermediaries' },
      { name: 'Bank of Japan', role: 'Central bank oversight; deposit insurance for bank-issued stablecoins' },
    ],
    reserveRequirements: [
      { requirement: 'Full Reserve', details: 'Full reserve backing required for all stablecoins' },
      { requirement: 'Bank Deposits (Trust Banks)', details: 'Trust banks must hold all assets as bank deposits within licensed Japanese trust banks' },
      { requirement: 'Fund Transfer Providers', details: 'Must secure obligations through deposits, bank guarantees, or entrusted safe assets' },
      { requirement: 'Deposit Insurance', details: 'Bank-issued stablecoins protected up to JPY 10 million per holder' },
    ],
    issuerObligations: [
      'Be a licensed bank, money-transfer agent, or trust company',
      'Maintain full reserve backing at all times',
      'Comply with AML/CFT regulations including Travel Rule',
      'Register with FSA for Electronic Payment Instrument Exchange Services',
      'Implement KYC safeguards and custodial protections',
    ],
    exemptions: [
      'Crypto-asset type stablecoins (not fiat-pegged) regulated under different framework',
      'Stablecoins used for remittance/payments remain under PSA (not securities regulation)',
    ],
    stablecoinIssuers: [
      { company: 'JPYC Inc.', stablecoin: 'JPYC', status: 'Live since Oct 2025; Japan\'s first fully FSA-licensed yen stablecoin (Ethereum, Avalanche, Polygon); MUFG distribution partnership' },
      { company: 'MUFG / Mizuho / SMBC', stablecoin: 'Joint yen stablecoin', status: 'Signed MOU June 10, 2026; targeting live corporate transactions by March 2027' },
      { company: 'JPYSC (SBI/Startale)', stablecoin: 'JPYSC', status: 'Live; trust-bank-backed JV, FSA-licensed; SBI launched JPYSC lending with ~3% yield (July 2026)' },
      { company: 'Japan Blockchain Foundation', stablecoin: 'EJPY', status: 'Announced May 2026; planned on Japan Open Chain and Ethereum' },
    ],
  },
  {
    id: 'ca',
    name: 'Canada',
    isoCodes: ['CA'],
    stage: 'approved',
    summary: 'Canada enacted the Stablecoin Act (Bill C-15) on March 26, 2026, as part of the Budget Implementation Act 2025. This establishes the first national framework for fiat-referenced stablecoins. The Bank of Canada serves as the primary regulator, maintaining a public issuer registry and overseeing compliance. Issuers must register with the Bank of Canada, maintain 1:1 reserve backing with qualified Canadian custodians (segregated and bankruptcy-remote), and submit monthly attestations and annual audits.\n\nEligible reserve assets include CAD cash, Government of Canada T-bills, and insured bank deposits. Stablecoins cannot pay interest or yield, and are not considered legal tender or deposits. The Act exempts financial institutions under the Bank Act, central banks, and closed-loop stablecoins. Implementation regulations and official in-force date are TBD, with full implementation expected in 2027.',
    keyPoints: [
      'Stablecoin Act (Bill C-15) received Royal Assent March 26, 2026; 12–18 month regulatory development period from early 2026, draft regulations expected in the Canada Gazette during 2026, in-force date expected 2027',
      'Bank of Canada administers the regime (leveraging its Retail Payment Activities Act oversight); Department of Finance retains policy and regulatory development',
      'Applies to non-financial-institution issuers (domestic and foreign) making fiat-backed stablecoins available to Canadians — must register with the Bank of Canada; 1:1 reserve backing with qualified Canadian custodians',
      'OSFI crypto-asset capital/liquidity guidelines effective Q1 2026 (Basel Committee standards)',
      'Visa Canada + Wealthsimple launched Canada\'s first stablecoin settlement pilot (USDC) on May 5, 2026',
      'QCAD live (TD Bank Group named primary reserve custodian July 2026, joining VersaBank and Tetra Trust; Kraken listing + Deloitte collaboration April 2026; Circle StableFX live on Arc mainnet Sept 2026); CADD live May 4, 2026 on Base, Ethereum, and Tempo, Solana added Sept 2026 (Tetra Trust, Alberta TBF); CADC live since 2021 (Loon), on Solana since June 2026',
    ],
    lastUpdated: '2026-10',
    lastVerified: '2026-10-03',
    regulatorName: 'Bank of Canada, Canadian Securities Administrators (CSA) & Office of the Superintendent of Financial Institutions (OSFI)',
    sources: [
      {
        name: 'Bank of Canada - Digital Currency Research',
        url: 'https://www.bankofcanada.ca/',
        type: 'regulator',
      },
      {
        name: 'Canadian Securities Administrators - Crypto Asset Platform Framework',
        url: 'https://www.securities-administrators.ca/',
        type: 'regulator',
      },
      {
        name: 'OSFI - Prudential Regulation',
        url: 'https://www.osfi-bsif.gc.ca/',
        type: 'regulator',
      },
      {
        name: 'Canada - Stablecoin Framework (Royal Assent)',
        url: 'https://www.canada.ca/en/department-finance/programs/financial-sector-policy/canadas-stablecoin-framework.html',
        date: '2026-03-26',
        type: 'legislation',
      },
      {
        name: 'Visa Canada & Wealthsimple Pilot Stablecoin Settlement',
        url: 'https://www.globenewswire.com/news-release/2026/05/05/3287937/0/en/visa-canada-and-wealthsimple-pilot-stablecoin-settlement-in-canada.html',
        date: '2026-05-05',
        type: 'news',
      },
    ],
    regulatoryBodies: [
      { name: 'Bank of Canada', role: 'Primary regulator under Stablecoin Act; maintains issuer registry' },
      { name: 'Canadian Securities Administrators (CSA)', role: 'Provincial securities regulators; crypto trading platform oversight' },
      { name: 'Office of the Superintendent of Financial Institutions (OSFI)', role: 'Prudential regulator for federally regulated financial institutions' },
    ],
    legislativeDevelopments: [
      {
        title: 'Stablecoin Act (Bill C-15) - March 2026',
        points: [
          'Tabled as part of Budget Implementation Act 2025 (November 2025)',
          'Establishes federal framework for fiat-referenced stablecoins',
          'Bank of Canada designated as primary regulator',
          'Received Royal Assent on March 26, 2026',
          'Draft implementation regulations expected in the Canada Gazette during 2026 (12–18 month development period from early 2026); in-force date expected 2027',
        ],
      },
    ],
    reserveRequirements: [
      { requirement: '1:1 Reserve Backing', details: 'Full backing with eligible assets at all times' },
      { requirement: 'Eligible Assets', details: 'CAD cash, Government of Canada T-bills, insured bank deposits' },
      { requirement: 'Custody', details: 'Qualified Canadian custodians; segregated and bankruptcy-remote' },
      { requirement: 'Attestation', details: 'Monthly reserve attestations required' },
      { requirement: 'Audit', details: 'Annual third-party audit of reserves' },
    ],
    issuerObligations: [
      'Register with Bank of Canada before issuing stablecoins',
      'Maintain 1:1 reserve backing with eligible Canadian assets',
      'Use qualified Canadian custodians for reserve assets',
      'Submit monthly reserve attestations',
      'Complete annual third-party reserve audits',
      'Provide clear disclosure of redemption rights',
      'Implement robust cybersecurity and operational controls',
      'Cannot pay interest or yield on stablecoins',
    ],
    exemptions: [
      'Financial institutions regulated under the Bank Act',
      'Central banks and monetary authorities',
      'Closed-loop payment systems (gift cards, loyalty points)',
      'Stablecoins with market cap below threshold (TBD in regulations)',
    ],
    stablecoinIssuers: [
      { company: 'Stablecorp', stablecoin: 'QCAD', status: 'Live; TD Bank Group primary reserve custodian (July 2026), with VersaBank and Tetra Trust; Kraken listing + Deloitte collaboration (April 2026); Circle StableFX live on Arc mainnet (Sept 2026)' },
      { company: 'Tetra Digital Group', stablecoin: 'CADD', status: 'Live (May 4, 2026) on Base, Ethereum, and Tempo; Solana added Sept 23, 2026; backed by Tetra Trust + National Bank of Canada + Shopify + Wealthsimple + Shakepay + ATB Financial + Purpose Unlimited + Urbana Corporation; first regulated CAD stablecoin from a financial institution (Alberta TBF approval)' },
      { company: 'Loon', stablecoin: 'CADC', status: 'Live (2021, acquired by Loon October 2025); first Canadian stablecoin in a live remittance corridor (Canada→Mexico & Nigeria, May 2026); launched on Solana June 2026' },
    ],
  },
  {
    id: 'ae',
    name: 'United Arab Emirates',
    isoCodes: ['AE'],
    stage: 'implemented',
    summary: 'The UAE has a multi-regulator framework for stablecoins. The Central Bank of UAE (CBUAE) has exclusive authority over AED-pegged stablecoins under the Payment Token Services Regulation (August 2024). VARA regulates non-AED stablecoins in Dubai, while ADGM\'s FSRA covers Abu Dhabi.\n\nFederal Decree Law No. 6 of 2025 brings all stablecoins under CBUAE oversight, with penalties up to AED 1 billion. VARA requires 100% backing, daily attestations, and AED 10 million capital. Algorithmic and privacy stablecoins are banned. As of August 2025, only licensed Dirham Payment Tokens can be used for merchant payments in the UAE.',
    keyPoints: [
      'CBUAE has exclusive authority over AED-pegged stablecoins; VARA for non-AED in Dubai',
      'DDSC (Dirham Digital Stablecoin) operational Feb 12, 2026 by IHC/Sirius/FAB on ADI Chain; CBUAE granted a no-objection certificate (July 3, 2026) to list DDSC on VARA-regulated exchanges, broadening retail access',
      'USDU registered as first USD-backed Foreign Payment Token (Jan 29, 2026) by Universal Digital (ADGM)',
      'Zand AED launched as first regulated multi-chain AED stablecoin (approved Nov 2025, BBB+ rated)',
      'AE Coin fully licensed; approved for federal government payments across all ministries (Feb 2026)',
      'RAKBank in-principle approval for AED stablecoin (Jan 2026); no launch date announced',
      'Tether announced an AED-pegged stablecoin with Phoenix Group and Green Acorn Investments',
      'Federal Decree Law No. 6 of 2025 brings all crypto under CBUAE with AED 1B penalties; in force since Sept 16, 2025, its Article 184 transition window closed Sept 16, 2026, pulling DeFi protocols, DEXs, bridges and Web3 platforms into the perimeter (CBUAE retains discretion to extend)',
      '100% backing required with daily attestations; AED 10M minimum capital for VARA',
    ],
    lastUpdated: '2026-10',
    lastVerified: '2026-10-03',
    regulatorName: 'Central Bank of UAE (CBUAE), Virtual Assets Regulatory Authority (VARA) & ADGM FSRA',
    sources: [
      {
        name: 'Central Bank of UAE - Payment Token Services Regulation',
        url: 'https://www.centralbank.ae/',
        date: '2024-08',
        type: 'regulator',
      },
      {
        name: 'VARA - Virtual Assets Regulatory Framework',
        url: 'https://www.vara.ae/',
        type: 'regulator',
      },
      {
        name: 'ADGM FSRA - Digital Assets Framework',
        url: 'https://www.adgm.com/operating-in-adgm/fsra',
        type: 'regulator',
      },
    ],
    regulatoryBodies: [
      { name: 'Central Bank of UAE (CBUAE)', role: 'Exclusive authority over AED stablecoins; federal oversight under 2025 Decree Law' },
      { name: 'Virtual Assets Regulatory Authority (VARA)', role: 'Dubai regulator for non-AED stablecoins and crypto assets' },
      { name: 'ADGM Financial Services Regulatory Authority (FSRA)', role: 'Abu Dhabi Global Market regulator for digital assets' },
    ],
    reserveRequirements: [
      { requirement: '100% Backing', details: 'Full backing through segregated accounts at UAE-licensed banks' },
      { requirement: 'Daily Attestation', details: 'Daily attestations showing holdings match circulating tokens' },
      { requirement: 'Capital Requirements', details: 'Minimum AED 10 million regulatory capital (VARA)' },
      { requirement: 'Redemption', details: 'Par redemption within 1 working day; no fees (VARA)' },
      { requirement: 'Documentation', details: '50+ page technical documentation including smart contract audits' },
    ],
    issuerObligations: [
      'Obtain license from relevant regulator (CBUAE for AED, VARA for non-AED in Dubai)',
      'Maintain 100% backing in segregated UAE bank accounts',
      'Provide daily attestations matching reserves to circulation',
      'Submit smart contract audits and economic stress-test models',
      'Comply with one-year transitional period ending September 2026',
    ],
    exemptions: [
      'VARA will not approve any AED-pegged stablecoins (CBUAE jurisdiction)',
      'Financial Free Zones (DIFC, ADGM) have separate regulatory frameworks',
    ],
    stablecoinIssuers: [
      { company: 'IHC / Sirius / First Abu Dhabi Bank (FAB)', stablecoin: 'DDSC', status: 'Operational Feb 12, 2026 on ADI Chain; CBUAE-licensed AED-pegged stablecoin' },
      { company: 'AE Coin (MBank)', stablecoin: 'AE Coin', status: 'Fully licensed AED-pegged; approved for federal government payments (Feb 2026)' },
      { company: 'Universal Digital (ADGM)', stablecoin: 'USDU', status: 'First USD-backed Foreign Payment Token; CBUAE-registered Jan 29, 2026' },
      { company: 'Zand Trust (Zand Bank)', stablecoin: 'Zand AED', status: 'First regulated multi-chain AED stablecoin; CBUAE-approved Nov 2025; BBB+ rated' },
      { company: 'RAKBank', stablecoin: 'AED stablecoin', status: 'In-principle approval only (Jan 2026); no launch date' },
      { company: 'Tether / Phoenix Group', stablecoin: 'AED stablecoin', status: 'Announced AED-pegged stablecoin with Green Acorn Investments; in development' },
      { company: 'Tether', stablecoin: 'USDT', status: 'Operating under VARA framework in Dubai' },
    ],
  },
  {
    id: 'hk',
    name: 'Hong Kong',
    isoCodes: ['HK'],
    stage: 'implemented',
    summary: 'Hong Kong enacted the Stablecoins Ordinance (Cap. 656) on May 21, 2025, which came into effect on August 1, 2025. The framework requires HKMA licensing for issuers of Fiat-Referenced Stablecoins (FRS) in Hong Kong and for HKD-linked FRS issuers anywhere globally.\n\nLicensed issuers can offer FRS to both retail and professional investors, while unlicensed foreign issuers are restricted to professional investors only. Issuers must maintain 100% backing with high-quality liquid assets, ensure par redemption within one business day, and meet capital requirements of HK$25 million paid-up capital, HK$3 million liquid capital, plus 12 months of operating expenses. HKMA received 77 expressions of interest by August 31, 2025, with 36 formal applications submitted by September 30, 2025. HKMA Chief Executive Eddie Yue announced on February 2, 2026 that first licenses will be issued in March 2026 to a "very small number" of qualified applicants.',
    keyPoints: [
      '2026 Policy Address (Sept 16, 2026): the SFC is to promote trading of licensed stablecoins on regulated virtual-asset platforms and their use in settling tokenised money-market funds',
      'Stablecoins Ordinance effective August 1, 2025; first licenses granted April 10, 2026',
      'HKMA granted first licenses to Anchorpoint Financial and HSBC (April 10, 2026)',
      'Anchorpoint (Standard Chartered / HKT / Animoca JV) opened an HKDAP beta for institutional distributors and professional investors in August 2026, with phased rollout through H2 2026; HSBC targeting an HKD-denominated stablecoin in H2 2026',
      'HKMA received 77 expressions of interest, 36 formal applications by September 2025',
      '100% backing with high-quality liquid assets; par redemption within one business day',
      'HK$25M paid-up capital, HK$3M liquid capital, plus 12-month operating expense buffer',
      'Transitional period for pre-existing issuers ended January 31, 2026',
    ],
    lastUpdated: '2026-10',
    lastVerified: '2026-10-03',
    regulatorName: 'Hong Kong Monetary Authority (HKMA)',
    sources: [
      {
        name: 'HKMA - Regulatory Regime for Stablecoin Issuers',
        url: 'https://www.hkma.gov.hk/eng/key-functions/international-financial-centre/stablecoin-issuers/',
        type: 'regulator',
      },
      {
        name: 'HKMA - Implementation Guidelines and Key Documents',
        url: 'https://www.hkma.gov.hk/eng/news-and-media/press-releases/2025/07/20250729-4/',
        date: '2025-07-29',
        type: 'guidance',
      },
      {
        name: 'Stablecoins Ordinance (Cap. 656)',
        url: 'https://www.elegislation.gov.hk/hk/cap656',
        date: '2025-05-21',
        type: 'legislation',
      },
      {
        name: 'HKMA/SFC Joint Statement on Market Movements',
        url: 'https://www.hkma.gov.hk/eng/news-and-media/press-releases/2025/08/20250814-8/',
        date: '2025-08-14',
        type: 'regulator',
      },
      {
        name: 'SFC - ASPIRe Roadmap for Virtual Assets',
        url: 'https://www.sfc.hk/en/News-and-announcements/Policy-statements-and-announcements/A-S-P-I-Re-for-a-brighter-future-SFCs-regulatory-roadmap-for-Hong-Kongs-virtual-asset-market',
        date: '2025-02-19',
        type: 'regulator',
      },
    ],
    regulatoryBodies: [
      { name: 'Hong Kong Monetary Authority (HKMA)', role: 'Primary regulator for stablecoin issuers; licensing and supervision' },
      { name: 'Securities and Futures Commission (SFC)', role: 'Oversight of crypto exchanges and trading platforms' },
    ],
    reserveRequirements: [
      { requirement: '100% Backing', details: 'Market value of reserves must equal or exceed par value of circulating stablecoins' },
      { requirement: 'Overcollateralization', details: 'HKMA expects buffers for volatility, costs, and stress scenarios' },
      { requirement: 'Asset Quality', details: 'Only high-quality, highly liquid assets with minimal investment risk' },
      { requirement: 'Segregation', details: 'Reserves completely segregated and protected from creditor claims' },
      { requirement: 'Redemption', details: 'Absolute right to redeem at par within one business day' },
    ],
    issuerObligations: [
      'Obtain HKMA license before issuing Fiat-Referenced Stablecoins',
      'Maintain HK$25M paid-up capital, HK$3M liquid capital, plus 12-month expense buffer',
      'Ensure 100% reserve backing with high-quality liquid assets',
      'Process redemptions at par within one business day',
      'Establish principal place of business in Hong Kong',
      'At least one-third of board members should be independent non-executive directors',
      'Implement AML/CFT systems compliant with AMLO and HKMA guidelines',
    ],
    exemptions: [
      'Unlicensed foreign issuers of non-HKD stablecoins may offer to professional investors only',
      'Three-month transitional window for pre-existing issuers (until January 31, 2026)',
    ],
    cbdcStatus: [
      'HKMA exploring e-HKD (retail CBDC) through Project Aurum pilot studies',
      'Multiple rounds of pilot testing with banks and fintech firms',
      'No announced timeline for retail CBDC issuance',
      'Focus on interoperability between e-HKD pilots and stablecoin framework',
    ],
    stablecoinIssuers: [
      { company: 'Standard Chartered / Animoca / HKT', stablecoin: 'HKD-pegged FRS', status: 'HKMA license applicant; consortium of bank, Web3, and telecom partners' },
      { company: 'JINGDONG Coinlink', stablecoin: 'HKD-pegged FRS', status: 'HKMA license applicant; JD.com-backed fintech' },
      { company: 'RD InnoTech', stablecoin: 'HKD-pegged FRS', status: 'HKMA license applicant' },
      { company: 'Ant Group', stablecoin: 'HKD-pegged FRS', status: 'HKMA license applicant; Alibaba-affiliated fintech' },
      { company: 'BOCHK (Bank of China HK)', stablecoin: 'HKD-pegged FRS', status: 'HKMA license applicant; major bank' },
      { company: 'Circle', stablecoin: 'USDC', status: 'Available in Hong Kong for professional investors; may seek HKMA license for retail offering' },
    ],
  },
  {
    id: 'ch',
    name: 'Switzerland',
    isoCodes: ['CH'],
    stage: 'implemented',
    summary: 'Switzerland has established itself as a global leader in blockchain regulation through the DLT Act (2021) and progressive FINMA guidance. FINMA issued updated stablecoin guidelines in July 2024, addressing AML risks and bank guarantee requirements for non-bank issuers.\n\nIn October 2025, the Federal Council proposed major reforms introducing two new license categories: Payment Instrument Institutions (for stablecoin issuance) and Crypto Institutions. Only licensed Payment Institutions will be permitted to issue fiat-pegged stablecoins, which must be fully backed, segregated, and redeemable at par. Banks cannot issue stablecoins directly but must establish separate licensed entities. The CHF 100 million deposit limit is abolished. Full implementation expected by 2027.',
    keyPoints: [
      'DLT Act in force since 2021; FINMA stablecoin guidance updated July 2024',
      'New Payment Institution license proposed October 2025 for stablecoin issuers',
      'FinIA consultation closed Feb 6, 2026; Federal Council dispatch to Parliament still expected H2 2026 at earliest, with none issued as of Oct 2026 (SBA pressing for banks to retain direct issuance rights)',
      'Under the FinIA draft, issuers must publish a whitepaper under FinSA, notify FINMA at least 60 days before initial issuance, and guarantee redemption at nominal value at any time',
      'CHF Stablecoin Sandbox (CHFD) launched April 8, 2026 (UBS, PostFinance, Sygnum, Raiffeisen, ZKB, BCV, Swiss Stablecoin AG); testing throughout 2026',
      'Stablecoins classified as deposits require banking license or bank guarantee',
      'Full backing, segregation, and par redemption required; CHF 100M limit abolished; implementation expected 2027',
    ],
    lastUpdated: '2026-10',
    lastVerified: '2026-10-03',
    regulatorName: 'Swiss Financial Market Supervisory Authority (FINMA)',
    sources: [
      {
        name: 'FINMA - Stablecoin Guidance',
        url: 'https://www.finma.ch/',
        date: '2024-07',
        type: 'guidance',
      },
      {
        name: 'Swiss Federal Council - DLT Act',
        url: 'https://www.admin.ch/',
        type: 'legislation',
      },
      {
        name: 'UBS - CHF Stablecoin Sandbox Launch',
        url: 'https://www.ubs.com/global/en/media/display-page-ndp/en-20260408-stablecoin.html',
        date: '2026-04-08',
        type: 'news',
      },
    ],
    regulatoryBodies: [
      { name: 'FINMA', role: 'Primary regulator for financial market supervision; issues stablecoin guidance' },
      { name: 'Swiss Federal Council', role: 'Legislative authority; proposed FINIA amendments for crypto institutions' },
      { name: 'Self-Regulatory Organizations (SROs)', role: 'AML compliance supervision for financial intermediaries' },
    ],
    reserveRequirements: [
      { requirement: 'Full Backing', details: 'Stablecoins must be fully backed by equivalent assets' },
      { requirement: 'Segregation', details: 'Backing assets must be segregated from issuer assets' },
      { requirement: 'Par Redemption', details: 'Redeemable at par value on demand' },
      { requirement: 'Bank Guarantee Alternative', details: 'Non-bank issuers may use bank guarantee instead of banking license' },
      { requirement: 'Whitepaper', details: 'Payment Institutions must publish whitepaper for stablecoin issuance' },
    ],
    issuerObligations: [
      'Obtain Payment Institution license (proposed) or banking license for stablecoin issuance',
      'Alternatively, secure bank guarantee from licensed Swiss bank',
      'Comply with AMLA know-your-customer and due diligence requirements',
      'Ensure full backing and segregation of reserve assets',
      'Banks must establish separate legal entity to issue stablecoins',
      'Technical audits required for smart contracts on public blockchains',
    ],
    exemptions: [
      'Stablecoins with bank guarantee do not require issuer to hold banking license',
      'MiCA does not apply directly to Swiss companies (non-EU member)',
    ],
    stablecoinIssuers: [
      { company: 'Sygnum Bank', stablecoin: 'DCHF', status: 'Licensed Swiss bank; CHF-denominated stablecoin' },
      { company: 'Circle', stablecoin: 'USDC / EURC', status: 'Operating in Switzerland' },
      { company: 'Tether', stablecoin: 'USDT', status: 'Operating in Switzerland' },
    ],
  },
  {
    id: 'au',
    name: 'Australia',
    isoCodes: ['AU'],
    stage: 'proposed',
    summary: 'Australia is building its digital asset regulatory framework on two tracks. In March 2025 the Government released its "Statement on Developing an Innovative Australian Digital Asset Industry," and on April 1, 2026 Parliament passed the Corporations Amendment (Digital Assets Framework) Bill, requiring crypto exchanges and custody providers to hold an Australian Financial Services Licence. It received Royal Assent on April 8, 2026 and commences April 9, 2027, with 18 months to comply.\n\nPayment stablecoins are handled separately under the Treasury Laws Amendment (Payments System Modernisation) reforms, which classify them as "tokenised stored-value facilities" under ASIC oversight, with APRA stepping in for issuers above an A$200 million threshold. Treasury released Tranche 1 draft legislation in March 2026 for consultation. ASIC classifies stablecoins as financial products requiring an AFS license, and non-bank stablecoins must be 1:1 collateralized. AUSTRAC AML/CTF obligations for digital asset services take effect July 1, 2026.',
    keyPoints: [
      'Digital Assets Framework (DAF) Act passed Parliament April 1, 2026, received Royal Assent April 8, 2026, and COMMENCES April 9, 2027 — AFS licensing for digital asset platforms and tokenised custody platforms, with 18 months to comply',
      'ASIC\'s no-action position EXPIRED September 30, 2026 — firms providing financial services involving digital assets that are already financial products had to lodge an AFSL application by that date',
      'Payment stablecoins handled separately under Payments System Modernisation reforms (Tranche 1 draft, March 2026) as "tokenised stored-value facilities"',
      'Major SVF/stablecoin issuers above A$200M must register with APRA and meet prudential standards; ASIC oversight below that threshold',
      'AUSTRAC AML/CTF obligations for digital asset services effective July 1, 2026 (incl. Travel Rule); enrolment deadline July 29, 2026',
      'ASIC classifies stablecoins as financial products requiring an AFS license; non-bank stablecoins must be 1:1 collateralized',
    ],
    lastUpdated: '2026-10',
    lastVerified: '2026-10-03',
    regulatorName: 'Australian Treasury, ASIC & Australian Prudential Regulation Authority (APRA)',
    sources: [
      {
        name: 'Australian Treasury - Digital Asset Industry Statement',
        url: 'https://treasury.gov.au/',
        date: '2025-03',
        type: 'regulator',
      },
      {
        name: 'Corporations Amendment (Digital Assets Framework) Bill 2025 - Parliament',
        url: 'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/bd/bd2526/26bd040',
        date: '2026-04-01',
        type: 'legislation',
      },
      {
        name: 'Treasury - Payments System Modernisation (Tranche 1 Draft)',
        url: 'https://ministers.treasury.gov.au/ministers/daniel-mulino-2025/media-releases/new-legislation-modernise-regulation-payment-service',
        date: '2026-03',
        type: 'legislation',
      },
      {
        name: 'ASIC - Crypto-Assets and Financial Products',
        url: 'https://asic.gov.au/',
        type: 'regulator',
      },
      {
        name: 'APRA - Prudential Framework',
        url: 'https://www.apra.gov.au/',
        type: 'regulator',
      },
    ],
    regulatoryBodies: [
      { name: 'Australian Treasury', role: 'Policy development; exposure draft legislation for digital assets' },
      { name: 'Australian Securities and Investments Commission (ASIC)', role: 'Classifies stablecoins as financial products; AFS licensing' },
      { name: 'Australian Prudential Regulation Authority (APRA)', role: 'Registration and prudential standards for major SVFs and stablecoin issuers over A$200M' },
      { name: 'AUSTRAC', role: 'AML/CTF compliance for digital asset services; obligations effective July 1, 2026' },
    ],
    reserveRequirements: [
      { requirement: '1:1 Collateralization', details: 'All non-bank issued stablecoins must be collateralized 1:1 with appropriate reserves' },
      { requirement: 'APRA Registration', details: 'Major issuers with stored value above A$200 million must register with APRA and meet prudential standards' },
      { requirement: 'Prudential Standards', details: 'Subject to prudential regulation similar to stored value facilities' },
    ],
    issuerObligations: [
      'Obtain Australian Financial Services (AFS) license from ASIC',
      'Major issuers (>A$200M stored value) must register with APRA',
      'Maintain 1:1 collateralization with appropriate reserves',
      'Comply with proposed money safeguarding obligations (Tranche 1b)',
      'Meet disclosure requirements including Product Disclosure Statement for retail',
    ],
    exemptions: [
      'ASIC granted class relief for intermediaries distributing named AUD-backed stablecoins (Instrument 2025/631)',
      'Time-limited exemptions for compliant issuers during transitional period',
    ],
    stablecoinIssuers: [
      { company: 'Various AUD Stablecoin Issuers', stablecoin: 'AUD-backed stablecoins', status: 'Operating under ASIC class relief; awaiting final framework' },
      { company: 'Circle', stablecoin: 'USDC', status: 'Available in Australia' },
    ],
  },
  {
    id: 'mx',
    name: 'Mexico',
    isoCodes: ['MX'],
    stage: 'proposed',
    summary: 'Mexico regulates crypto through the 2018 Fintech Law (Ley para Regular las Instituciones de Tecnología Financiera), most recently reformed in November 2025. Virtual assets are legal to hold and trade through authorized institutions, but banks remain largely walled off from them, and the law has never addressed stablecoins directly.\n\nThat gap is the subject of the Murat Initiative, introduced in the Senate in May 2026, which would create a dedicated category of "Activos Virtuales Estables" (AVE) — stable virtual assets with 1:1 peso parity and guaranteed immediate convertibility. Issuance would be restricted to Electronic Payment Funds Institutions (IFPE) and licensed credit institutions holding prior authorization from Banco de México, with unauthorized issuance carrying 5 to 15 years imprisonment. Supervision would be split four ways: Banxico over authorization, reserves and convertibility; CNBV over operations, technology and cybersecurity; Hacienda over AML; and Condusef over consumer protection. Entry into force is expected between May 2026 and January 2027 depending on secondary provisions.\n\nIn the meantime the market runs on the existing IFPE licence. MXNB, the leading peso stablecoin, is issued by Juno — a Bitso subsidiary authorized as an IFPE — which places its redemption path inside a CNBV-supervised entity today.',
    keyPoints: [
      'Murat Initiative introduced in the Senate May 2026 — would define "Activos Virtuales Estables" (AVE) with 1:1 peso parity and guaranteed immediate convertibility',
      'Issuance would be restricted to Electronic Payment Funds Institutions (IFPE) and licensed banks with prior Banco de México authorization',
      'Unauthorized issuance would be criminalized, carrying 5 to 15 years imprisonment',
      'Split supervision: Banxico (authorization, reserves, convertibility), CNBV (operations, technology, cybersecurity), Hacienda (AML), Condusef (consumer protection)',
      'Entry into force expected between May 2026 and January 2027, depending on secondary provisions',
      'Fintech Law (2018, reformed November 2025) remains the operative framework; a 2026 CNBV agreement simplified eight fintech procedures while supervision of NFTs, DeFi and stablecoins is still under discussion',
      'MXNB (Juno, a Bitso subsidiary) operates under an existing IFPE licence, putting redemption inside a CNBV-supervised entity',
      'Banks remain largely restricted from holding or dealing in virtual assets',
      'Context: the US-Mexico remittance corridor is worth roughly $61.8B a year and runs predominantly on dollar stablecoins',
    ],
    lastUpdated: '2026-10',
    lastVerified: '2026-10-03',
    regulatorName: 'Banco de México (Banxico), CNBV, SHCP & Condusef',
    sources: [
      {
        name: 'Ley Fintech - Mexican Fintech Law',
        url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LRITF.pdf',
        date: '2018-03-09',
        type: 'legislation',
      },
      {
        name: 'Banco de México - Financial System Reports',
        url: 'https://www.banxico.org.mx/',
        type: 'regulator',
      },
      {
        name: 'CNBV - Comisión Nacional Bancaria y de Valores',
        url: 'https://www.gob.mx/cnbv',
        type: 'regulator',
      },
    ],
    regulatoryBodies: [
      { name: 'Banco de México (Banxico)', role: 'Would authorize AVE issuers and oversee reserves and convertibility' },
      { name: 'CNBV', role: 'Supervises IFPEs today; would oversee AVE operations, technology and cybersecurity' },
      { name: 'SHCP (Hacienda)', role: 'Anti-money-laundering supervision' },
      { name: 'Condusef', role: 'Consumer protection for financial services users' },
    ],
    reserveRequirements: [
      { requirement: '1:1 Peso Parity', details: 'AVE would require 1:1 backing in pesos with immediate convertibility guaranteed, under Banco de México supervision' },
      { requirement: 'Authorized Issuers Only', details: 'Restricted to IFPEs and licensed credit institutions with prior Banxico authorization' },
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
