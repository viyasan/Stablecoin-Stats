// Countdown to the GENIUS Act effective date: midnight Eastern, Mon Jan 18, 2027.
// The maths is in timeLeft() (format.ts): a fixed UTC instant, so it's correct
// in any visitor time zone.

import { useEffect, useState } from 'react';
import { timeLeft } from './format';

export function Countdown() {
  const [now, setNow] = useState(() => Date.now());

  // Update once a minute; enough for a day-and-hour display.
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);

  const { days, hours, done } = timeLeft(now);

  if (done) {
    return (
      <>
        <p className="text-2xl sm:text-3xl font-bold text-chrome-900">In effect</p>
        <p className="text-xs text-chrome-500 mt-1">since Jan 18, 2027</p>
      </>
    );
  }
  return (
    <>
      <p className="text-2xl sm:text-3xl font-bold text-chrome-900">
        {days}d {hours}h
      </p>
      <p className="text-xs text-chrome-500 mt-1">until Jan 18, 2027, 12:00 am ET</p>
    </>
  );
}
