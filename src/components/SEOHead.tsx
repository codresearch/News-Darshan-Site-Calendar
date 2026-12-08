import { useEffect } from 'react';
import { SEOMetadata } from '../types';
import { generateSchemaLD, SITE_URL } from '../utils/seoEngine';

interface SEOHeadProps {
  meta: SEOMetadata;
}

export default function SEOHead({ meta }: SEOHeadProps) {
  useEffect(() => {
    // 1. Update Document Title
    document.title = meta.title;

    // 2. Helper to set or create meta tags without duplicates
    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      const matches = document.querySelectorAll(`meta[${attr}="${name}"]`);
      let element = matches[0] as HTMLMetaElement | null;
      // Remove any duplicate meta tags injected previously
      for (let i = 1; i < matches.length; i++) {
        matches[i].remove();
      }
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    const ogTitle = meta.ogTitle || meta.title;
    const ogDesc = meta.ogDescription || meta.description;
    const ogImg = meta.ogImage || `${SITE_URL}/og-image.jpg`;
    const ogType = meta.ogType || (meta.schemaType === 'Article' ? 'article' : 'website');

    // Standard Meta
    setMetaTag('description', meta.description);
    setMetaTag('robots', meta.robots || 'index, follow');

    // OpenGraph
    setMetaTag('og:title', ogTitle, true);
    setMetaTag('og:description', ogDesc, true);
    setMetaTag('og:url', meta.canonicalUrl, true);
    setMetaTag('og:type', ogType, true);
    setMetaTag('og:site_name', 'NewsDarshan', true);
    setMetaTag('og:locale', 'en_IN', true);
    setMetaTag('og:image', ogImg, true);
    setMetaTag('og:image:width', '1200', true);
    setMetaTag('og:image:height', '630', true);
    setMetaTag('og:image:type', 'image/jpeg', true);
    setMetaTag('og:image:alt', meta.h1 || meta.title, true);

    // Twitter Cards
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:site', '@newsdarshan');
    setMetaTag('twitter:title', ogTitle);
    setMetaTag('twitter:description', ogDesc);
    setMetaTag('twitter:image', ogImg);

    // Canonical link tag (deduplicated)
    const canonicals = document.querySelectorAll('link[rel="canonical"]');
    let canonical = canonicals[0] as HTMLLinkElement | null;
    for (let i = 1; i < canonicals.length; i++) {
      canonicals[i].remove();
    }
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = meta.canonicalUrl;

    // Remove any stale ?lang= hreflang alternates that point to non-canonical query URLs
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());

    // JSON-LD Structured Data
    let scriptTag = document.getElementById('nd-schema-jsonld') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'nd-schema-jsonld';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = generateSchemaLD(meta);
  }, [meta]);

  return null;
}
