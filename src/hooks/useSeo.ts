import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { site } from '../data/site.ts';
import { useLocale } from './useLocale.ts';

function upsert<T extends Element>(selector: string, create: () => T, attribute: string, value: string) {
  let element = document.head.querySelector<T>(selector);
  if (!element) {
    element = create();
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

function setMeta(key: 'name' | 'property', name: string, content: string) {
  upsert(
    `meta[${key}="${name}"]`,
    () => {
      const meta = document.createElement('meta');
      meta.setAttribute(key, name);
      return meta;
    },
    'content',
    content,
  );
}

interface Seo {
  title: string;
  description: string;
  image?: string;
  noIndex?: boolean;
}

/** Keeps the document title, description, canonical and Open Graph tags in sync with the page. */
export function useSeo({ title, description, image = '/og.jpg', noIndex = false }: Seo) {
  const { pathname } = useLocation();
  const { lang } = useLocale();

  useEffect(() => {
    const fullTitle = `${title} — ${site.name[lang]}`;
    const url = `${site.url}${pathname}`;
    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noIndex ? 'noindex' : 'index, follow');
    setMeta('property', 'og:site_name', site.name[lang]);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', `${site.url}${image}`);
    setMeta('property', 'og:locale', { fr: 'fr_MA', ar: 'ar_MA', en: 'en_GB' }[lang]);
    upsert(
      'link[rel="canonical"]',
      () => {
        const link = document.createElement('link');
        link.rel = 'canonical';
        return link;
      },
      'href',
      url,
    );
  }, [title, description, image, noIndex, pathname, lang]);
}
