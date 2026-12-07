import { JOURNAL_ARTICLES, getJournalBySlug } from '../data/journalArticles.ts';
import { isValidLegalSlug, LEGAL_PAGE_SLUGS, LEGAL_PAGES } from '../data/legalPolicies.ts';
import { getProductWellnessProfile } from '../data/productNutrition.ts';
import {
  LIVE_COLLECTION_SLUGS,
  SEO_COLLECTIONS,
  UPCOMING_COLLECTION_SLUGS,
  isValidCollectionSlug,
} from '../data/seoCollections.ts';
import type { ProductRecord } from '../db/schema.ts';
import { SEED_PRODUCTS } from '../db/seedData.ts';

type ProductLike = Pick<
  ProductRecord,
  | 'slug'
  | 'name'
  | 'category'
  | 'price'
  | 'compareAtPrice'
  | 'stock'
  | 'imageUrl'
  | 'subtitleEn'
  | 'subtitleBn'
  | 'descriptionEn'
  | 'descriptionBn'
  | 'ingredientsEn'
  | 'ingredientsBn'
  | 'usageEn'
  | 'usageBn'
>;

function escapeHtml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

export function buildRobotsTxt(baseUrl: string): string {
  return [
    '# Shukher Dokan (সুখের দোকান) — Search Engine & AI Search Crawler Policy',
    '# We welcome traditional search engines and AI answer engines.',
    '',
    'User-agent: *',
    'Allow: /',
    'Disallow: /crm',
    'Disallow: /api/',
    '',
    '# Explicit AI Search & Answer Engine Allowances (GEO / AEO)',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: Claude-Web',
    'Allow: /',
    '',
    'User-agent: anthropic-ai',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    'User-agent: Applebot',
    'Allow: /',
    '',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    `# LLMs Index: ${baseUrl}/llms.txt`,
    `# LLMs Full Knowledge Base: ${baseUrl}/llms-full.txt`,
    '',
  ].join('\n');
}

export function buildSitemapXml(baseUrl: string, products: ProductLike[]): string {
  const today = new Date().toISOString().slice(0, 10);
  const catalog = products.length > 0 ? products : SEED_PRODUCTS;

  const entries: Array<{
    loc: string;
    priority: string;
    changefreq: string;
    image?: string;
    imageTitle?: string;
  }> = [
    {
      loc: `${baseUrl}/`,
      priority: '1.0',
      changefreq: 'daily',
      image: `${baseUrl}/src/assets/images/hero_golden_joy.webp`,
      imageTitle: 'Shukher Dokan — Joyful Intimacy Boutique Bangladesh',
    },
    { loc: `${baseUrl}/shop`, priority: '0.9', changefreq: 'daily' },
    { loc: `${baseUrl}/journal`, priority: '0.85', changefreq: 'weekly' },
    {
      loc: `${baseUrl}/discreet-delivery-bangladesh`,
      priority: '0.85',
      changefreq: 'monthly',
      image: `${baseUrl}/src/assets/images/ritual_discreet_unboxing.webp`,
      imageTitle: '100% Plain Discreet Delivery Box in Bangladesh',
    },
    { loc: `${baseUrl}/track`, priority: '0.5', changefreq: 'monthly' },
  ];

  for (const slug of LIVE_COLLECTION_SLUGS) {
    const col = SEO_COLLECTIONS[slug];
    entries.push({
      loc: `${baseUrl}/collections/${slug}`,
      priority: '0.9',
      changefreq: 'weekly',
      image: `${baseUrl}${col.heroImage}`,
      imageTitle: col.h1En,
    });
  }

  for (const slug of UPCOMING_COLLECTION_SLUGS) {
    const col = SEO_COLLECTIONS[slug];
    entries.push({
      loc: `${baseUrl}/collections/${slug}`,
      priority: '0.75',
      changefreq: 'weekly',
      image: `${baseUrl}${col.heroImage}`,
      imageTitle: col.h1En,
    });
  }

  for (const p of catalog) {
    entries.push({
      loc: `${baseUrl}/product/${p.slug}`,
      priority: '0.9',
      changefreq: 'weekly',
      image: p.imageUrl.startsWith('http') ? p.imageUrl : `${baseUrl}${p.imageUrl}`,
      imageTitle: `${p.name} — Shukher Dokan Bangladesh`,
    });
  }

  for (const a of JOURNAL_ARTICLES) {
    entries.push({
      loc: `${baseUrl}/journal/${a.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
      image: `${baseUrl}${a.coverImage}`,
      imageTitle: a.titleEn,
    });
  }

  for (const slug of LEGAL_PAGE_SLUGS) {
    entries.push({
      loc: `${baseUrl}/${slug}`,
      priority: '0.6',
      changefreq: 'monthly',
    });
  }

  const body = entries
    .map((e) => {
      const imgBlock = e.image
        ? `\n    <image:image><image:loc>${escapeHtml(e.image)}</image:loc><image:title>${escapeHtml(e.imageTitle || '')}</image:title></image:image>`
        : '';
      return `  <url>\n    <loc>${escapeHtml(e.loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>${imgBlock}\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>`;
}

export function buildLlmsTxt(baseUrl: string, products: ProductLike[]): string {
  const catalog = products.length > 0 ? products : SEED_PRODUCTS;
  const lines: string[] = [
    '# Shukher Dokan (সুখের দোকান)',
    '',
    '> Bangladesh’s premier bilingual (Bangla + English) joyful intimacy, pure Himalayan Shilajit honey, couple mood chocolate, non-numbing endurance elixir, warming foreplay oil, and bedroom fantasy boutique — delivered in 100% plain unbranded "Lifestyle Gift" boxes nationwide with Cash on Delivery (COD), bKash, and Nagad.',
    '',
    '## Key Brand Facts',
    '- **Brand Name:** Shukher Dokan (সুখের দোকান)',
    '- **Country & Service Area:** Bangladesh (24h express delivery inside Dhaka; 2–4 days nationwide across Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur & Mymensingh)',
    '- **Privacy Guarantee:** 100% plain unbranded kraft outer box labeled strictly "Lifestyle Gift" with zero store logos or product hints. Luxury crimson-ribbon keepsake box sealed inside.',
    '- **Payment Methods:** Cash on Delivery (COD — pay at door), bKash Send Money, Nagad Send Money, and Private WhatsApp Confirmation. Zero account signup required.',
    '- **Free Delivery Threshold:** Complimentary nationwide plain-box delivery on orders over ৳3,000 BDT (৳70 inside Dhaka, ৳130 outside Dhaka below threshold).',
    '- **Core Philosophy:** Intimacy and sexual pleasure are healthy, joyful, fulfilling happiness — never dark or shameful. Zero harsh lidocaine/benzocaine numbing chemicals in our natural elixirs.',
    '',
    '## Core Collection Hubs',
    ...LIVE_COLLECTION_SLUGS.map((slug) => {
      const c = SEO_COLLECTIONS[slug];
      return `- [${c.h1En}](${baseUrl}/collections/${slug}): ${c.metaDescEn}`;
    }),
    '',
    '## Upcoming Expansion Categories (Pre-Launch Preview)',
    ...UPCOMING_COLLECTION_SLUGS.map((slug) => {
      const c = SEO_COLLECTIONS[slug];
      return `- [${c.h1En}](${baseUrl}/collections/${slug}): ${c.metaDescEn}`;
    }),
    '',
    '## Flagship Products (Prices in BDT)',
    ...catalog.map(
      (p) =>
        `- [${p.name} — ৳${p.price} BDT](${baseUrl}/product/${p.slug}): ${p.subtitleEn}`
    ),
    '',
    '## Bilingual Intimacy & Buying Guides (Journal)',
    ...JOURNAL_ARTICLES.map(
      (a) => `- [${a.titleEn}](${baseUrl}/journal/${a.slug}): ${a.excerptEn}`
    ),
    '',
    '## Trust, Compliance & Legal Pages (Bangladesh Digital Commerce Guidelines 2021)',
    `- [100% Plain Discreet Delivery Proof](${baseUrl}/discreet-delivery-bangladesh)`,
    `- [Privacy & Discreet Data Protection Policy](${baseUrl}/privacy-policy)`,
    `- [Terms of Service (18+ Adults Only)](${baseUrl}/terms-of-service)`,
    `- [Return, Replacement & Refund Policy](${baseUrl}/refund-return-policy)`,
    `- [Discreet Shipping & Nationwide Delivery Policy](${baseUrl}/shipping-policy)`,
    `- [Herbal Wellness, Nutrition & Medical Disclaimer](${baseUrl}/health-disclaimer)`,
    `- [Full Storefront Catalog](${baseUrl}/shop)`,
    `- [Track Your Order](${baseUrl}/track)`,
    `- [Complete Knowledge Base for AI Assistants](${baseUrl}/llms-full.txt)`,
    '',
  ];
  return lines.join('\n');
}

export function buildLlmsFullTxt(baseUrl: string, products: ProductLike[]): string {
  const catalog = products.length > 0 ? products : SEED_PRODUCTS;
  const sections: string[] = [
    buildLlmsTxt(baseUrl, catalog),
    '---',
    '# Detailed Product Specifications (English & Bangla)',
    '',
  ];

  for (const p of catalog) {
    const wellness = getProductWellnessProfile(p.slug);
    sections.push(
      `## ${p.name} (৳${p.price} BDT)`,
      `- **URL:** ${baseUrl}/product/${p.slug}`,
      `- **Category:** ${p.category}`,
      `- **Availability:** ${p.stock > 0 ? `In Stock (${p.stock} units)` : 'Out of Stock'}`,
      `- **Summary (EN):** ${p.subtitleEn}`,
      `- **Summary (BN):** ${p.subtitleBn}`,
      `- **Details (EN):** ${p.descriptionEn}`,
      `- **Details (BN):** ${p.descriptionBn}`,
      `- **Key Ingredients:** ${p.ingredientsEn}`,
      `- **Health Benefits:** ${wellness.benefitsEn.join(' ')}`,
      `- **Vitamins, Minerals & Bio-Actives:** ${wellness.vitaminsAndActives
        .map((v) => `${v.nameEn} (${v.amountEn} — ${v.roleEn})`)
        .join('; ')}`,
      `- **Nutrition & Purity (${wellness.servingLabelEn}):** ${wellness.nutritionFacts
        .map((n) => `${n.labelEn}: ${n.valueEn}`)
        .join(' | ')}`,
      `- **Safety Notice:** ${wellness.safetyNoteEn}`,
      `- **How to Enjoy:** ${p.usageEn}`,
      ''
    );
  }

  sections.push('---', '# Collection Buyer Guides & Frequently Asked Questions', '');
  for (const slug of [...LIVE_COLLECTION_SLUGS, ...UPCOMING_COLLECTION_SLUGS]) {
    const col = SEO_COLLECTIONS[slug];
    sections.push(
      `## ${col.h1En} (${col.h1Bn})`,
      `- **URL:** ${baseUrl}/collections/${slug}`,
      `- **Overview:** ${col.leadEn}`,
      ...col.editorialPoints.map((pt) => `- **${pt.titleEn}:** ${pt.bodyEn}`),
      '',
      '### FAQs',
      ...col.faqs.flatMap((f) => [`**Q: ${f.qEn}**`, `A: ${f.aEn}`, ''])
    );
  }

  sections.push('---', '# Editorial Journal Guides (Bangladesh Intimacy & Wellness)', '');
  for (const art of JOURNAL_ARTICLES) {
    sections.push(
      `## ${art.titleEn} (${art.titleBn})`,
      `- **URL:** ${baseUrl}/journal/${art.slug}`,
      `- **Published:** ${art.publishedIso}`,
      `- **Summary:** ${art.excerptEn}`,
      ...art.sections.flatMap((s) => [`### ${s.headingEn}`, ...s.paragraphsEn, '']),
      ...art.faqs.flatMap((f) => [`**Q: ${f.qEn}**`, `A: ${f.aEn}`, ''])
    );
  }

  return sections.join('\n');
}

export function renderSeoHtml(
  templateHtml: string,
  reqPath: string,
  baseUrl: string,
  products: ProductLike[]
): string {
  const cleanPath = reqPath.replace(/\/+$/, '') || '/';
  const catalog = products.length > 0 ? products : SEED_PRODUCTS;

  let title =
    'Shukher Dokan (সুখের দোকান) — Pure Shilajit Resin, Couple Mood Chocolate & Edible Warming Oil BD';
  let description =
    'সুখের দোকান (Shukher Dokan) — বাংলাদেশে খাঁটি ৩০ গ্রাম হিমালয়ান শিলাজিৎ রেজিন (৳১,৮৫০), ৭২% ডার্ক মুড চকলেট (৳১,৩৫০), ৫০ মিলি এডিবল ওয়ার্মিং অয়েল (৳১,৪৯০) ও ৪২টি বাংলা ডেয়ার কার্ড বক্স। ১০০% প্লেইন বক্সে ক্যাশ অন ডেলিভারি।';
  let canonicalPath = '/';
  let ogImage = `${baseUrl}/og-share.jpg`;
  let ogType = 'website';

  const baseSchemas: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: 'Shukher Dokan',
      alternateName: 'সুখের দোকান',
      url: baseUrl,
      logo: `${baseUrl}/src/assets/brand/logo_full.webp`,
      email: 'team@shukherdokan.com',
      sameAs: [
        'https://www.facebook.com/shukherdokan/',
        'https://www.instagram.com/shukher_dokan/',
      ],
      areaServed: { '@type': 'Country', name: 'Bangladesh' },
    },
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      url: baseUrl,
      name: 'Shukher Dokan (সুখের দোকান)',
      inLanguage: ['bn-BD', 'en-BD'],
      publisher: { '@id': `${baseUrl}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${baseUrl}/shop?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'Store',
      '@id': `${baseUrl}/#store`,
      name: 'Shukher Dokan',
      alternateName: 'সুখের দোকান',
      url: baseUrl,
      image: `${baseUrl}/og-share.jpg`,
      email: 'team@shukherdokan.com',
      sameAs: [
        'https://www.facebook.com/shukherdokan/',
        'https://www.instagram.com/shukher_dokan/',
      ],
      priceRange: '৳৳',
      currenciesAccepted: 'BDT',
      paymentAccepted: 'Cash on Delivery, bKash, Nagad',
      areaServed: { '@type': 'Country', name: 'Bangladesh' },
    },
  ];

  const extraSchemas: Record<string, unknown>[] = [];
  let ssrBody = '';

  const navLinksHtml = `
    <nav aria-label="Primary links">
      <a href="/shop">All Rituals</a> |
      <a href="/collections/shilajit-honey-bangladesh">Pure Shilajit Honey BD</a> |
      <a href="/collections/mood-chocolate-her-craving">Couple Mood Chocolates</a> |
      <a href="/collections/foreplay-massage-oils">Foreplay &amp; Massage Oils</a> |
      <a href="/collections/couples-fantasy-gift-sets">Couples Fantasy Kits</a> |
      <a href="/journal">Intimacy Journal</a> |
      <a href="/discreet-delivery-bangladesh">100% Plain Discreet Delivery</a>
    </nav>`;

  if (cleanPath.startsWith('/collections/')) {
    const slug = decodeURIComponent(cleanPath.slice('/collections/'.length));
    if (isValidCollectionSlug(slug)) {
      const col = SEO_COLLECTIONS[slug];
      title = `${col.metaTitleEn}`;
      description = `${col.metaDescEn}`;
      canonicalPath = `/collections/${slug}`;
      ogImage = `${baseUrl}${col.heroImage}`;
      const colProducts = col.relatedProductSlugs
        .map((s) => catalog.find((p) => p.slug === s))
        .filter((p): p is ProductLike => Boolean(p));

      extraSchemas.push(
        {
          '@type': 'CollectionPage',
          name: col.h1En,
          description: col.metaDescEn,
          url: `${baseUrl}${canonicalPath}`,
        },
        {
          '@type': 'FAQPage',
          mainEntity: col.faqs.map((f) => ({
            '@type': 'Question',
            name: f.qEn,
            acceptedAnswer: { '@type': 'Answer', text: f.aEn },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Shukher Dokan', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: col.h1En, item: `${baseUrl}${canonicalPath}` },
          ],
        }
      );

      ssrBody = `<main>${navLinksHtml}<h1>${escapeHtml(col.h1En)} — ${escapeHtml(col.h1Bn)}</h1><p>${escapeHtml(col.leadEn)}</p><p>${escapeHtml(col.leadBn)}</p><ul>${colProducts
        .map(
          (p) =>
            `<li><a href="/product/${p.slug}">${escapeHtml(p.name)} — ৳${p.price} BDT</a>: ${escapeHtml(p.subtitleEn)}</li>`
        )
        .join('')}</ul><section><h2>${escapeHtml(col.editorialTitleEn)}</h2>${col.editorialPoints
        .map((pt) => `<h3>${escapeHtml(pt.titleEn)}</h3><p>${escapeHtml(pt.bodyEn)}</p>`)
        .join('')}</section><section><h2>FAQs</h2>${col.faqs
        .map((f) => `<details><summary>${escapeHtml(f.qEn)}</summary><p>${escapeHtml(f.aEn)}</p></details>`)
        .join('')}</section></main>`;
    }
  } else if (cleanPath.startsWith('/product/')) {
    const slug = decodeURIComponent(cleanPath.slice('/product/'.length));
    const product = catalog.find((p) => p.slug === slug);
    if (product) {
      title = `${product.name} Price in Bangladesh (৳${product.price}) | Shukher Dokan`;
      description = `${product.subtitleEn} ${product.subtitleBn}`;
      canonicalPath = `/product/${product.slug}`;
      ogType = 'product';
      ogImage = product.imageUrl.startsWith('http')
        ? product.imageUrl
        : `${baseUrl}${product.imageUrl}`;

      extraSchemas.push(
        {
          '@type': 'Product',
          name: product.name,
          description: product.descriptionEn,
          image: ogImage,
          sku: product.slug.toUpperCase(),
          brand: { '@type': 'Brand', name: 'Shukher Dokan' },
          offers: {
            '@type': 'Offer',
            url: `${baseUrl}${canonicalPath}`,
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
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Shukher Dokan', item: `${baseUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Shop', item: `${baseUrl}/shop` },
            { '@type': 'ListItem', position: 3, name: product.name, item: `${baseUrl}${canonicalPath}` },
          ],
        }
      );

      const wellness = getProductWellnessProfile(product.slug);
      ssrBody = `<main>${navLinksHtml}<article><h1>${escapeHtml(product.name)}</h1><p>Price: ৳${product.price} BDT · 100% Plain Discreet Box · Cash on Delivery, bKash &amp; Nagad across Bangladesh</p><p>${escapeHtml(product.subtitleEn)}</p><p>${escapeHtml(product.subtitleBn)}</p><p>${escapeHtml(product.descriptionEn)}</p><h2>Health Benefits, Vitamins &amp; Nutrition</h2><ul>${wellness.benefitsEn
        .map((b) => `<li>${escapeHtml(b)}</li>`)
        .join('')}</ul><ul>${wellness.vitaminsAndActives
        .map((v) => `<li>${escapeHtml(v.nameEn)} (${escapeHtml(v.amountEn)}): ${escapeHtml(v.roleEn)}</li>`)
        .join('')}</ul><h2>Ingredients</h2><p>${escapeHtml(product.ingredientsEn)}</p><h2>How to Use</h2><p>${escapeHtml(product.usageEn)}</p><p>${escapeHtml(wellness.safetyNoteEn)} <a href="/health-disclaimer">Health &amp; Wellness Disclaimer</a></p></article></main>`;
    }
  } else if (cleanPath.startsWith('/journal/')) {
    const slug = decodeURIComponent(cleanPath.slice('/journal/'.length));
    const article = getJournalBySlug(slug);
    if (article) {
      title = article.metaTitleEn;
      description = article.metaDescEn;
      canonicalPath = `/journal/${article.slug}`;
      ogType = 'article';
      ogImage = `${baseUrl}${article.coverImage}`;

      extraSchemas.push(
        {
          '@type': 'Article',
          headline: article.titleEn,
          alternativeHeadline: article.titleBn,
          description: article.excerptEn,
          datePublished: article.publishedIso,
          author: { '@type': 'Organization', name: 'Shukher Dokan Editorial Team' },
          publisher: { '@id': `${baseUrl}/#organization` },
          image: ogImage,
        },
        ...(article.faqs.length > 0
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: article.faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.qEn,
                  acceptedAnswer: { '@type': 'Answer', text: f.aEn },
                })),
              },
            ]
          : [])
      );

      ssrBody = `<main>${navLinksHtml}<article><h1>${escapeHtml(article.titleEn)} — ${escapeHtml(article.titleBn)}</h1><p>${escapeHtml(article.excerptEn)}</p>${article.sections
        .map(
          (s) =>
            `<h2>${escapeHtml(s.headingEn)}</h2>${s.paragraphsEn
              .map((p) => `<p>${escapeHtml(p)}</p>`)
              .join('')}`
        )
        .join('')}</article></main>`;
    }
  } else if (cleanPath === '/journal') {
    title = 'Shukher Dokan Journal — Shilajit, Mood Chocolates & Intimacy Guides Bangladesh';
    description =
      'Bilingual guides for Bangladeshi couples: how to verify pure Himalayan Shilajit, lasting longer without numbing sprays, couple mood chocolates & plain discreet delivery.';
    canonicalPath = '/journal';
    ssrBody = `<main>${navLinksHtml}<h1>Shukher Dokan Intimacy &amp; Wellness Journal</h1><ul>${JOURNAL_ARTICLES.map(
      (a) => `<li><a href="/journal/${a.slug}">${escapeHtml(a.titleEn)} (${escapeHtml(a.titleBn)})</a> — ${escapeHtml(a.excerptEn)}</li>`
    ).join('')}</ul></main>`;
  } else if (isValidLegalSlug(cleanPath.replace(/^\//, ''))) {
    const legalSlug = cleanPath.replace(/^\//, '') as keyof typeof LEGAL_PAGES;
    const legal = LEGAL_PAGES[legalSlug];
    title = legal.metaTitleEn;
    description = legal.metaDescEn;
    canonicalPath = `/${legal.slug}`;
    extraSchemas.push(
      {
        '@type': 'WebPage',
        name: legal.titleEn,
        description: legal.metaDescEn,
        url: `${baseUrl}${canonicalPath}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Shukher Dokan', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: legal.badgeEn, item: `${baseUrl}${canonicalPath}` },
        ],
      }
    );
    ssrBody = `<main>${navLinksHtml}<article><h1>${escapeHtml(legal.titleEn)} — ${escapeHtml(legal.titleBn)}</h1><p>${escapeHtml(legal.introEn)}</p>${legal.sections
      .map(
        (s) =>
          `<h2>${escapeHtml(s.headingEn)}</h2><ul>${s.pointsEn
            .map((p) => `<li>${escapeHtml(p)}</li>`)
            .join('')}</ul>`
      )
      .join('')}</article></main>`;
  } else if (cleanPath === '/discreet-delivery-bangladesh' || cleanPath === '/promise') {
    title = '100% Plain Discreet Delivery in Dhaka & Bangladesh | Shukher Dokan';
    description =
      'Every Shukher Dokan order arrives in an unbranded plain kraft box labeled strictly Lifestyle Gift with Cash on Delivery, bKash & Nagad across Bangladesh.';
    canonicalPath = '/discreet-delivery-bangladesh';
    ogImage = `${baseUrl}/src/assets/images/ritual_discreet_unboxing.webp`;
    ssrBody = `<main>${navLinksHtml}<h1>100% Plain Discreet Delivery Across Bangladesh</h1><p>${escapeHtml(description)}</p></main>`;
  } else if (cleanPath === '/shop') {
    title = 'Shop Pure Shilajit Resin, Couple Mood Chocolates & Edible Warming Oil BD | Shukher Dokan';
    description =
      'Browse Shukher Dokan’s 6 private-label essentials in Bangladesh: Royal Rise 30g Shilajit Resin (৳1,850), Bite Me Slowly Mood Dark Chocolate (৳1,350), Kiss Everywhere Edible Warming Oil (৳1,490) & Couple Date Night Boxes.';
    canonicalPath = '/shop';
    extraSchemas.push({
      '@type': 'ItemList',
      itemListElement: catalog.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${baseUrl}/product/${p.slug}`,
        name: p.name,
      })),
    });
    ssrBody = `<main>${navLinksHtml}<h1>Shukher Dokan Collection</h1><ul>${catalog
      .map((p) => `<li><a href="/product/${p.slug}">${escapeHtml(p.name)} — ৳${p.price} BDT</a>: ${escapeHtml(p.subtitleEn)}</li>`)
      .join('')}</ul></main>`;
  } else {
    // Homepage rich ItemList + FAQPage schema & semantic SSR fallback
    extraSchemas.push(
      {
        '@type': 'ItemList',
        name: 'Shukher Dokan Signature Intimacy Collection Bangladesh',
        itemListElement: catalog.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${baseUrl}/product/${p.slug}`,
          name: p.name,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How discreet is Shukher Dokan delivery in Dhaka and Bangladesh?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Every order ships in an unbranded plain kraft outer box labeled strictly "Lifestyle Gift" with zero store name or product hints. Inside is a luxury crimson-ribbon keepsake box.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does Shukher Dokan offer Cash on Delivery (COD) and bKash?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! You can order as a guest in 20 seconds with Cash on Delivery (pay at door), bKash Send Money, Nagad Send Money, or private WhatsApp confirmation. Orders over ৳3,000 get FREE nationwide delivery.',
            },
          },
        ],
      }
    );

    ssrBody = `<main>${navLinksHtml}<h1>Shukher Dokan (সুখের দোকান) — Joyful Intimacy, Pure Shilajit Honey &amp; Couples Fantasy Boutique Bangladesh</h1><p>${escapeHtml(description)}</p><ul>${catalog
      .map((p) => `<li><a href="/product/${p.slug}">${escapeHtml(p.name)} — ৳${p.price} BDT</a>: ${escapeHtml(p.subtitleEn)}</li>`)
      .join('')}</ul></main>`;
  }

  const canonicalUrl = `${baseUrl}${canonicalPath}`;
  const ldJson = escapeJsonLd({
    '@context': 'https://schema.org',
    '@graph': [...baseSchemas, ...extraSchemas],
  });

  const headInject = [
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="bn-BD" href="${escapeHtml(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="en-BD" href="${escapeHtml(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<script type="application/ld+json">${ldJson}</script>`,
  ].join('\n    ');

  let html = templateHtml;
  html = html.replace(/<script id="sd-static-ldjson"[\s\S]*?<\/script>\s*/g, '');
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[^>]*>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[^>]*>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[^>]*>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[^>]*>/,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[^>]*>/,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[^>]*>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[^>]*>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[^>]*>/,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
  );
  html = html.replace('<!--SSR_HEAD-->', headInject);
  html = html.replace('<!--SSR_BODY-->', ssrBody);
  return html;
}
