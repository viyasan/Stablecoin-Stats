// Sets the browser tab title and meta description while a page is mounted.
//
// Crawlers and link previews read the pre-rendered HTML that
// scripts/prerender-meta.mjs writes at build time. This hook keeps the tab title
// right when someone moves between pages inside the app, and restores the
// previous values on the way out so other pages are unaffected.

import { useEffect } from 'react';

export function useDocumentTitle(title: string, description?: string) {
  useEffect(() => {
    const previousTitle = document.title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = meta?.content;

    document.title = title;
    if (meta && description) meta.content = description;

    return () => {
      document.title = previousTitle;
      if (meta && previousDescription !== undefined) meta.content = previousDescription;
    };
  }, [title, description]);
}
