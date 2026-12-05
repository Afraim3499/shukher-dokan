import type { Language, Product, SeoFaqItem } from '../types/store';

interface PageSeoOptions {
  title: string;
  description: string;
  canonicalPath: string;
  lang: Language;
  discreetMode?: boolean;
  schemas?: Record<string, unknown>[];
}

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

export function applyPageSeo(opts: PageSeoOptions): void {
  document.documentElement.lang = opts.lang;

  if (opts.discreetMode) {
    document.title = opts.lang === 'bn' ? 'পার্সোনাল গিফট স্টোর' : 'Lifestyle & Gift Store';
    return;
  }

  document.title = opts.title;
  upsertMeta('meta[name="description"]', 'name', 'description', opts.description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', opts.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', opts.description);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', opts.title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', opts.description);

  const origin = window.location.origin;
  const fullUrl = `${origin}${opts.canonicalPath}`;
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', fullUrl);
  upsertCanonical(fullUrl);

  // Inject fresh structured JSON-LD graph for current route
  const scriptId = 'sd-dynamic-ldjson';
  const existing = document.getElementById(scriptId);
  if (opts.schemas && opts.schemas.length > 0) {
    const script = existing || document.createElement('script');
    script.id = scriptId;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': opts.schemas,
    });
    if (!existing) {
      document.head.appendChild(script);
    }
  } else if (existing) {
    existing.remove();
  }
}

export function buildFaqSchema(faqs: SeoFaqItem[], lang: Language): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: lang === 'bn' ? item.qBn : item.qEn,
      acceptedAnswer: {
        '@type': 'Answer',
        text: lang === 'bn' ? item.aBn : item.aEn,
      },
    })),
  };
}

export function buildProductSchema(
  product: Product,
  lang: Language,
  origin: string
): Record<string, unknown> {
  return {
    '@type': 'Product',
    name: product.name,
    description: lang === 'bn' ? product.descriptionBn : product.descriptionEn,
    image: product.imageUrl.startsWith('http') ? product.imageUrl : `${origin}${product.imageUrl}`,
    sku: product.slug.toUpperCase(),
    brand: {
      '@type': 'Brand',
      name: 'Shukher Dokan',
    },
    offers: {
      '@type': 'Offer',
      url: `${origin}/product/${product.slug}`,
      priceCurrency: 'BDT',
      price: product.price,
      availability:
        product.stock > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '38',
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
  origin: string
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  };
}
