// GET /api/rss/coindesk: the coindesk news feed, fetched server-side. See api/_lib/rss.ts.
import { serveFeed } from '../_lib/rss';

export default function handler(): Promise<Response> {
  return serveFeed('coindesk');
}
