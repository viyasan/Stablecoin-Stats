// GET /api/rss/cointelegraph: the cointelegraph news feed, fetched server-side. See api/_lib/rss.ts.
// Edge runtime: see api/genius.ts.
export const config = { runtime: 'edge' };

import { serveFeed } from '../_lib/rss';

export default function handler(): Promise<Response> {
  return serveFeed('cointelegraph');
}
