import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { site } from '../config/site.ts';

interface Meta {
  /** Page name, shown before the shop name. Omit on the home page. */
  title?: string;
  description?: string;
}

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Updates the title, description, canonical link and social tags that index.html already declares. */
export function useDocumentMeta({ title, description }: Meta) {
  const { pathname } = useLocation();
  useEffect(() => {
    const full = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`;
    const desc = description ?? site.description;
    const url = `${site.url}${pathname === '/' ? '/' : pathname}`;
    document.title = full;
    setMeta('meta[name="description"]', 'content', desc);
    setMeta('meta[property="og:title"]', 'content', full);
    setMeta('meta[property="og:description"]', 'content', desc);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('link[rel="canonical"]', 'href', url);
  }, [title, description, pathname]);
}
