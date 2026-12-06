import { useEffect } from 'react';

const SITE = 'https://builtbyd.vercel.app';

/** Per-route <title>, description and canonical — keeps the SPA honest for crawlers and share sheets. */
export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title;
    const set = (selector: string, attr: string, value: string) => {
      const el = document.head.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    set('meta[name="description"]', 'content', description);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', description);
    set('meta[property="og:url"]', 'content', SITE + path);
    set('link[rel="canonical"]', 'href', SITE + path);
  }, [title, description, path]);
}
