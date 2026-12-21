// One-line entry point from the homepage hero to the GENIUS Tracker.
// Shows the live US-issued supply and the countdown. While the data is loading or
// unavailable it shows only the countdown and link, never a zero.

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useGeniusTracker } from '../../api';
import { formatSupply, timeLeft } from '../genius/format';

export function GeniusHeroLink() {
  const { data } = useGeniusTracker();
  // Read the clock once on mount; a whole-day countdown doesn't need to tick.
  const [now] = useState(() => Date.now());
  const left = timeLeft(now);
  const countdown = left.done
    ? 'GENIUS Act in effect since Jan 18, 2027'
    : `GENIUS takes effect in ${left.days} ${left.days === 1 ? 'day' : 'days'}`;
  const supply = data?.totals.usIssuedSupply ?? null;

  return (
    <Link
      to="/genius"
      className="group mt-5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs tracking-wide text-chrome-500 hover:text-gold-600"
    >
      {supply !== null && (
        <>
          <span>
            US-issued supply <span className="font-semibold text-chrome-800">{formatSupply(supply)}</span>
          </span>
          <span aria-hidden="true">·</span>
        </>
      )}
      <span>{countdown}</span>
      <span className="inline-flex items-center gap-1 font-semibold text-gold-600">
        GENIUS Tracker
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
