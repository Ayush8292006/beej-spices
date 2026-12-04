import { siteConfig } from '../config/site.config';

export function usePageSeo({ title, description, path = '/', jsonLd = null }) {
  if (typeof document === 'undefined') return;

  const fullTitle = title.includes('BEEJ')
    ? title
    : `${title} — ${siteConfig.brand.name}`;
  document.title = fullTitle;

  const setMeta = (selector, attr, value) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      const [key, val] = attr.split('=');
      el.setAttribute(key, val.replace(/"/g, ''));
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  if (description) {
    setMeta('meta[name="description"]', 'name="description"', description);
    setMeta('meta[property="og:description"]', 'property="og:description"', description);
  }
  setMeta('meta[property="og:title"]', 'property="og:title"', fullTitle);

  const canonicalUrl = `${siteConfig.brand.url}${path}`;
  setMeta('meta[property="og:url"]', 'property="og:url"', canonicalUrl);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  if (siteConfig.analytics.googleSiteVerification) {
    setMeta(
      'meta[name="google-site-verification"]',
      'name="google-site-verification"',
      siteConfig.analytics.googleSiteVerification
    );
  }

  // Dynamic per-page JSON-LD
  const existingDynamic = document.getElementById('beej-dynamic-jsonld');
  if (existingDynamic) existingDynamic.remove();
  if (jsonLd) {
    const script = document.createElement('script');
    script.id = 'beej-dynamic-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.brand.url}${item.path}`,
    })),
  };
}
