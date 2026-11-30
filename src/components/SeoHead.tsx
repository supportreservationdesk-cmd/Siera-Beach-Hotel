import { useEffect } from 'react';
import {
  buildBreadcrumbJsonLd,
  buildHotelJsonLd,
  getSeoForPath,
  resolveHttpsOrigin,
} from '../utils/seo';

interface SeoHeadProps {
  pathname: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: unknown) {
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function SeoHead({ pathname }: SeoHeadProps) {
  useEffect(() => {
    const seo = getSeoForPath(pathname);
    const origin =
      typeof window !== 'undefined' ? resolveHttpsOrigin(window.location.origin) : 'https://example.com';
    const canonicalUrl = `${origin}${seo.path}`;

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'robots', 'index, follow');
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    if (seo.ogImage) {
      upsertMeta('property', 'og:image', `${origin}${seo.ogImage}`);
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    if (seo.ogImage) {
      upsertMeta('name', 'twitter:image', `${origin}${seo.ogImage}`);
    }

    upsertJsonLd('jsonld-hotel', buildHotelJsonLd(origin));
    upsertJsonLd('jsonld-breadcrumb', buildBreadcrumbJsonLd(seo.path, origin));
  }, [pathname]);

  return null;
}
