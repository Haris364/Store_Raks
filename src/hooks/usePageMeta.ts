import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { COMPANY } from '../data/company';
import { Language } from '../types/rack';
import { DEFAULT_OG_IMAGE, SITE_URL } from '../seo/site';

export { SITE_URL, DEFAULT_OG_IMAGE };

interface PageMetaOptions {
  titleEn: string;
  titleUr?: string;
  descriptionEn: string;
  descriptionUr?: string;
  lang: Language;
  image?: string;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

export function usePageMeta({
  titleEn,
  titleUr,
  descriptionEn,
  descriptionUr,
  lang,
  image = DEFAULT_OG_IMAGE,
}: PageMetaOptions): void {
  const { pathname } = useLocation();

  useEffect(() => {
    const title = lang === 'ur' && titleUr ? `${titleUr} | ${COMPANY.nameUr}` : `${titleEn} | ${COMPANY.name}`;
    const description =
      lang === 'ur' && descriptionUr ? descriptionUr : descriptionEn;
    // Legacy .html routes canonicalise to the modern clean URL
    const cleanPath = pathname.replace(/\.html$/, '');
    const canonical = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertCanonical(canonical);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', COMPANY.name);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:locale', lang === 'ur' ? 'ur_PK' : 'en_US');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);
  }, [pathname, lang, titleEn, titleUr, descriptionEn, descriptionUr, image]);
}
