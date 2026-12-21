// A status badge that is also a link to its source.
//
// Every status on /genius has to show where it came from and how old it is.
// Making the badge itself the link (with the as-of date in its tooltip and
// accessible label) does that without needing a popover library.

import type { Tone } from '../../data/genius';

// Colour follows the status, never the issuer (brief §5.2).
const TONE_CLASSES: Record<Tone, string> = {
  neutral: 'bg-chrome-100 text-chrome-600 border-chrome-200',
  progress: 'bg-blue-50 text-blue-700 border-blue-200',
  conditional: 'bg-amber-50 text-amber-800 border-amber-200',
  positive: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  negative: 'bg-red-50 text-red-700 border-red-200',
};

interface StatusBadgeProps {
  label: string;
  tone: Tone;
  source: string;
  /** Shown in the tooltip, e.g. "OCC register, checked Dec 21, 2026". */
  detail: string;
}

export function StatusBadge({ label, tone, source, detail }: StatusBadgeProps) {
  return (
    <a
      href={source}
      target="_blank"
      rel="noopener noreferrer"
      title={`${label}. ${detail}. Click to open the source.`}
      aria-label={`${label}. ${detail}. Opens source in a new tab.`}
      className={`inline-flex items-center whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${TONE_CLASSES[tone]}`}
    >
      {label}
    </a>
  );
}
