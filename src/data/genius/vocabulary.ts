// GENIUS Tracker — fixed status vocabulary.
//
// Every status value shown on /genius MUST be one of the union members below.
// Because these are TypeScript union types, a typo or an invented value in
// status.ts / issuers.ts fails `tsc`, which fails `npm run build`. That is the
// first line of defence against publishing a status we can't stand behind.
//
// The labels are deliberately plain and regulator-flavoured. We never use the
// words "compliant", "safe", "approved" or "licensed" unless a public regulator
// record says so (and "approved" below only appears when the OCC's own GENIUS
// register shows an approval).

// ---------------------------------------------------------------------------
// Charter: what kind of licence or charter a legal entity holds today.
// ---------------------------------------------------------------------------
export type Charter =
  | 'occ_active' // On the OCC's "National Banks Active" list
  | 'occ_conditional' // OCC preliminary conditional approval; bank not yet open
  | 'state_trust' // State-chartered trust company (e.g. NYDFS limited purpose trust)
  | 'state_licensed' // State money transmitter licences, no bank or trust charter
  | 'foreign_licensed' // Licensed by a non-US regulator only
  | 'none' // No US charter
  | 'unknown'; // We could not find a public record

export const CHARTER_LABELS: Record<Charter, string> = {
  occ_active: 'OCC charter: active',
  occ_conditional: 'OCC charter: conditional',
  state_trust: 'State trust charter',
  state_licensed: 'State money transmitter licences',
  foreign_licensed: 'Non-US licence',
  none: 'No US charter',
  unknown: 'Not public',
};

// ---------------------------------------------------------------------------
// Route: which GENIUS Act path the issuer is expected to use.
// We only fill this in when the issuer or a regulator has said so publicly.
// ---------------------------------------------------------------------------
export type Route =
  | 'occ_federal_qualified'
  | 'occ_bank_subsidiary'
  | 'fdic_bank_subsidiary'
  | 'fed_bank_subsidiary'
  | 'state_qualified'
  | 'foreign_registered'
  | 'foreign_unregistered'
  | 'unknown';

export const ROUTE_LABELS: Record<Route, string> = {
  occ_federal_qualified: 'OCC: federal qualified issuer',
  occ_bank_subsidiary: 'OCC: national bank subsidiary',
  fdic_bank_subsidiary: 'FDIC: state bank subsidiary',
  fed_bank_subsidiary: 'Fed: member bank subsidiary',
  state_qualified: 'State qualified (≤$10B)',
  foreign_registered: 'Foreign issuer (OCC registration)',
  foreign_unregistered: 'Foreign issuer, not registered',
  unknown: 'Not public',
};

// ---------------------------------------------------------------------------
// GENIUS application and waiver: these mirror the status words the OCC uses
// in its public register (occ.gov GENIUS Act page), plus "not_public" for
// "no entry on the register".
// ---------------------------------------------------------------------------
export type GeniusApplication =
  | 'not_public'
  | 'pending'
  | 'approved'
  | 'deemed_approved'
  | 'denied'
  | 'withdrawn'
  | 'returned';

export const APPLICATION_LABELS: Record<GeniusApplication, string> = {
  not_public: 'Not public',
  pending: 'Pending',
  approved: 'Approved',
  deemed_approved: 'Deemed approved',
  denied: 'Denied',
  withdrawn: 'Withdrawn',
  returned: 'Returned',
};

export type Waiver = 'not_public' | 'pending' | 'approved' | 'expired' | 'denied';

export const WAIVER_LABELS: Record<Waiver, string> = {
  not_public: 'Not public',
  pending: 'Pending',
  approved: 'Approved',
  expired: 'Approval expired',
  denied: 'Denied',
};

// ---------------------------------------------------------------------------
// Badge tones. Colour follows the STATUS, never the issuer, so no coin can be
// made to look better or worse by who issues it.
// ---------------------------------------------------------------------------
export type Tone = 'neutral' | 'progress' | 'conditional' | 'positive' | 'negative';

export const CHARTER_TONE: Record<Charter, Tone> = {
  occ_active: 'positive',
  occ_conditional: 'conditional',
  state_trust: 'neutral',
  state_licensed: 'neutral',
  foreign_licensed: 'neutral',
  none: 'neutral',
  unknown: 'neutral',
};

export const APPLICATION_TONE: Record<GeniusApplication, Tone> = {
  not_public: 'neutral',
  pending: 'progress',
  approved: 'positive',
  deemed_approved: 'positive',
  denied: 'negative',
  withdrawn: 'neutral',
  returned: 'negative',
};

export const WAIVER_TONE: Record<Waiver, Tone> = {
  not_public: 'neutral',
  pending: 'progress',
  approved: 'positive',
  expired: 'negative',
  denied: 'negative',
};

// Which statuses a history entry can change. Used by the validator.
export type StatusField = 'route' | 'genius_application' | 'waiver';
