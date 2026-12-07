import { ArrowRight, Check, MessageCircle, ShoppingBag } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';

const BagCheckoutDrawer = lazy(() =>
  import('./components/BagCheckoutDrawer').then((m) => ({ default: m.BagCheckoutDrawer }))
);
const CollectionHubView = lazy(() =>
  import('./components/CollectionHubView').then((m) => ({ default: m.CollectionHubView }))
);
const JournalArticleView = lazy(() =>
  import('./components/JournalArticleView').then((m) => ({ default: m.JournalArticleView }))
);
const JournalHubView = lazy(() =>
  import('./components/JournalHubView').then((m) => ({ default: m.JournalHubView }))
);
const LegalPageView = lazy(() =>
  import('./components/LegalPageView').then((m) => ({ default: m.LegalPageView }))
);
const ProductDetailView = lazy(() =>
  import('./components/ProductDetailView').then((m) => ({ default: m.ProductDetailView }))
);
const PromiseView = lazy(() =>
  import('./components/PromiseView').then((m) => ({ default: m.PromiseView }))
);
const QuickViewModal = lazy(() =>
  import('./components/QuickViewModal').then((m) => ({ default: m.QuickViewModal }))
);
const SearchOverlay = lazy(() =>
  import('./components/SearchOverlay').then((m) => ({ default: m.SearchOverlay }))
);
const ShopView = lazy(() =>
  import('./components/ShopView').then((m) => ({ default: m.ShopView }))
);
const TrackOrderView = lazy(() =>
  import('./components/TrackOrderView').then((m) => ({ default: m.TrackOrderView }))
);
const WebsiteCrmView = lazy(() =>
  import('./components/WebsiteCrmView').then((mod) => ({ default: mod.WebsiteCrmView }))
);
import { getJournalBySlug } from './data/journalArticles';
import { isValidLegalSlug, LEGAL_PAGES, type LegalPageSlug } from './data/legalPolicies';
import { isValidCollectionSlug, SEO_COLLECTIONS } from './data/seoCollections';
import { captureInitialAttribution } from './lib/attribution';
import {
  trackMetaAddToCart,
  trackMetaPageView,
  trackMetaPurchase,
  trackMetaViewContent,
} from './lib/metaPixel';
import { DEFAULT_STORE_SETTINGS, SEED_PRODUCTS } from './db/seedData';
import { detectInitialLanguage, formatBDT } from './i18n/translations';
import {
  applyPageSeo,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildProductSchema,
} from './lib/seo';
import {
  categoryToCollectionSlug,
  normalizeCategory,
  type CartItem,
  type Language,
  type Order,
  type Product,
  type ProductCategory,
  type RouteView,
  type SeoCollectionSlug,
  type StoreSettings,
} from './types/store';

function buildFallbackProducts(): Product[] {
  return SEED_PRODUCTS.map((item, idx) => ({
    ...item,
    id: idx + 1,
  }));
}

function buildFallbackSettings(): StoreSettings {
  return {
    id: 1,
    ...DEFAULT_STORE_SETTINGS,
  };
}

interface ParsedRoute {
  view: RouteView;
  slug?: string;
  collectionSlug?: SeoCollectionSlug;
  articleSlug?: string;
  legalSlug?: LegalPageSlug;
}

function parseRouteFromPath(): ParsedRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/crm') return { view: 'crm' };
  if (path === '/shop') return { view: 'shop' };
  if (path === '/track') return { view: 'track' };
  if (path === '/promise' || path === '/discreet-delivery-bangladesh') {
    return { view: 'promise' };
  }
  const cleanLegal = path.replace(/^\//, '');
  if (isValidLegalSlug(cleanLegal)) {
    return { view: 'legal', legalSlug: cleanLegal };
  }
  if (path === '/journal') return { view: 'journal' };
  if (path.startsWith('/journal/')) {
    return {
      view: 'article',
      articleSlug: decodeURIComponent(path.slice('/journal/'.length)),
    };
  }
  if (path.startsWith('/collections/')) {
    const raw = decodeURIComponent(path.slice('/collections/'.length));
    if (isValidCollectionSlug(raw)) {
      return { view: 'collection', collectionSlug: raw };
    }
    return { view: 'shop' };
  }
  if (path.startsWith('/product/')) {
    return { view: 'product', slug: decodeURIComponent(path.slice('/product/'.length)) };
  }
  return { view: 'home' };
}

export default function App() {
  const initialRoute = parseRouteFromPath();
  const [lang, setLang] = useState<Language>(() => detectInitialLanguage());
  const [route, setRoute] = useState<RouteView>(initialRoute.view);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialRoute.slug || null);
  const [activeCollectionSlug, setActiveCollectionSlug] = useState<SeoCollectionSlug | null>(
    initialRoute.collectionSlug || null
  );
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(
    initialRoute.articleSlug || null
  );
  const [activeLegalSlug, setActiveLegalSlug] = useState<LegalPageSlug | null>(
    initialRoute.legalSlug || null
  );
  const [shopCategory, setShopCategory] = useState<ProductCategory>('all');
  const [discreetMode, setDiscreetMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('sd_discreet') === '1';
    } catch {
      return false;
    }
  });

  const [products, setProducts] = useState<Product[]>(() => buildFallbackProducts());
  const [settings, setSettings] = useState<StoreSettings | null>(() => buildFallbackSettings());
  const [loading, setLoading] = useState(true);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem('sd_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerInitialStep, setDrawerInitialStep] = useState<'bag' | 'checkout'>('bag');
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [trackPrefill, setTrackPrefill] = useState<{ code: string; phone: string } | null>(
    null
  );
  const [restoredDraftToken, setRestoredDraftToken] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState('');

  // Capture UTM/fbclid attribution, ?code= auto-coupon, and ?restore= abandoned bag token on boot
  useEffect(() => {
    const { autoCouponCode, restoreDraftToken } = captureInitialAttribution();
    if (autoCouponCode) {
      triggerToast(
        lang === 'bn'
          ? `প্রোমো কোড ${autoCouponCode} চেকআউটে প্রস্তুত আছে`
          : `Promo code ${autoCouponCode} ready at checkout`
      );
    }
    if (restoreDraftToken) {
      fetch(`/api/checkout/draft/${encodeURIComponent(restoreDraftToken)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.cart && Array.isArray(data.cart) && data.cart.length > 0) {
            setCart(
              data.cart.map((c: { productId: number; quantity: number }) => ({
                productId: Number(c.productId),
                quantity: Math.max(1, Number(c.quantity || 1)),
              }))
            );
            setRestoredDraftToken(data.draftToken || restoreDraftToken);
            setDrawerInitialStep('checkout');
            setDrawerOpen(true);
            triggerToast(
              lang === 'bn'
                ? 'আপনার সংরক্ষিত ব্যাগটি প্রস্তুত আছে!'
                : 'Your saved bag has been restored!'
            );
          }
        })
        .catch(() => {
          // Ignore invalid restore token
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Quick "/" keyboard shortcut to open global search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      e.preventDefault();
      setSearchOpen(true);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  useEffect(() => {
    try {
      window.localStorage.setItem('sd_cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    document.documentElement.classList.toggle('discreet-mode', discreetMode);
    try {
      window.localStorage.setItem('sd_discreet', discreetMode ? '1' : '0');
    } catch {
      // ignore
    }
  }, [discreetMode]);

  const fetchBootstrap = useCallback(async () => {
    try {
      const res = await fetch('/api/bootstrap');
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.products) && data.products.length > 0) {
        setProducts(data.products);
      }
      if (data.settings) {
        setSettings(data.settings);
      }
    } catch {
      // Keep fallback seed catalog active when DB is offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBootstrap();
  }, [fetchBootstrap]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseRouteFromPath();
      setRoute(parsed.view);
      setSelectedSlug(parsed.slug || null);
      setActiveCollectionSlug(parsed.collectionSlug || null);
      setActiveArticleSlug(parsed.articleSlug || null);
      setActiveLegalSlug(parsed.legalSlug || null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const selectedProduct = selectedSlug
    ? products.find((p) => p.slug === selectedSlug) || null
    : null;
  const selectedArticle = activeArticleSlug ? getJournalBySlug(activeArticleSlug) : null;

  // Dynamic Per-Route SEO Title, Meta, Canonical & JSON-LD Schema Graph
  useEffect(() => {
    const origin = window.location.origin;

    if (route === 'collection' && activeCollectionSlug) {
      const col = SEO_COLLECTIONS[activeCollectionSlug];
      applyPageSeo({
        lang,
        discreetMode,
        title: lang === 'bn' ? col.metaTitleBn : col.metaTitleEn,
        description: lang === 'bn' ? col.metaDescBn : col.metaDescEn,
        canonicalPath: `/collections/${col.slug}`,
        schemas: [
          {
            '@type': 'CollectionPage',
            name: lang === 'bn' ? col.h1Bn : col.h1En,
            description: lang === 'bn' ? col.metaDescBn : col.metaDescEn,
            url: `${origin}/collections/${col.slug}`,
          },
          buildFaqSchema(col.faqs, lang),
          buildBreadcrumbSchema(
            [
              { name: 'Shukher Dokan', path: '/' },
              { name: lang === 'bn' ? col.kickerBn : col.kickerEn, path: `/collections/${col.slug}` },
            ],
            origin
          ),
        ],
      });
      return;
    }

    if (route === 'product' && selectedProduct) {
      const colSlug = categoryToCollectionSlug(normalizeCategory(selectedProduct.category));
      const colFaqs = colSlug ? SEO_COLLECTIONS[colSlug].faqs.slice(0, 3) : [];
      applyPageSeo({
        lang,
        discreetMode,
        title:
          lang === 'bn'
            ? `${selectedProduct.name} দাম বাংলাদেশ | সুখের দোকান`
            : `${selectedProduct.name} Price in Bangladesh | Shukher Dokan`,
        description: lang === 'bn' ? selectedProduct.subtitleBn : selectedProduct.subtitleEn,
        canonicalPath: `/product/${selectedProduct.slug}`,
        schemas: [
          buildProductSchema(selectedProduct, lang, origin),
          ...(colFaqs.length > 0 ? [buildFaqSchema(colFaqs, lang)] : []),
          buildBreadcrumbSchema(
            [
              { name: 'Shukher Dokan', path: '/' },
              { name: 'Collection', path: colSlug ? `/collections/${colSlug}` : '/shop' },
              { name: selectedProduct.name, path: `/product/${selectedProduct.slug}` },
            ],
            origin
          ),
        ],
      });
      return;
    }

    if (route === 'article' && selectedArticle) {
      applyPageSeo({
        lang,
        discreetMode,
        title: lang === 'bn' ? selectedArticle.metaTitleBn : selectedArticle.metaTitleEn,
        description: lang === 'bn' ? selectedArticle.metaDescBn : selectedArticle.metaDescEn,
        canonicalPath: `/journal/${selectedArticle.slug}`,
        schemas: [
          {
            '@type': 'Article',
            headline: lang === 'bn' ? selectedArticle.titleBn : selectedArticle.titleEn,
            description: lang === 'bn' ? selectedArticle.excerptBn : selectedArticle.excerptEn,
            datePublished: selectedArticle.publishedIso,
            author: { '@type': 'Organization', name: 'Shukher Dokan Editorial Team' },
            publisher: { '@type': 'Organization', name: 'Shukher Dokan' },
            image: `${origin}${selectedArticle.coverImage}`,
          },
          ...(selectedArticle.faqs.length > 0
            ? [buildFaqSchema(selectedArticle.faqs, lang)]
            : []),
        ],
      });
      return;
    }

    if (route === 'journal') {
      applyPageSeo({
        lang,
        discreetMode,
        title:
          lang === 'bn'
            ? 'সুখের দোকান জার্নাল — শিলাজিৎ, মুড চকলেট ও আনন্দময় ঘনিষ্ঠতার গাইড বাংলাদেশ'
            : 'Shukher Dokan Journal — Shilajit, Mood Chocolates & Intimacy Guides Bangladesh',
        description:
          lang === 'bn'
            ? 'আসল শিলাজিৎ চেনার উপায়, অসাড় ভাব ছাড়া মিলনের সময় বাড়ানো, স্ত্রীর আকাঙ্ক্ষা ও গোপনীয় হানিমুন গাইড।'
            : 'Honest bilingual guides for Bangladeshi couples: genuine Shilajit tests, lasting longer naturally, awakening her craving, and discreet delivery.',
        canonicalPath: '/journal',
      });
      return;
    }

    if (route === 'legal' && activeLegalSlug) {
      const legal = LEGAL_PAGES[activeLegalSlug];
      applyPageSeo({
        lang,
        discreetMode,
        title: lang === 'bn' ? legal.metaTitleBn : legal.metaTitleEn,
        description: lang === 'bn' ? legal.metaDescBn : legal.metaDescEn,
        canonicalPath: `/${legal.slug}`,
        schemas: [
          {
            '@type': 'WebPage',
            name: lang === 'bn' ? legal.titleBn : legal.titleEn,
            description: lang === 'bn' ? legal.metaDescBn : legal.metaDescEn,
            url: `${origin}/${legal.slug}`,
          },
          buildBreadcrumbSchema(
            [
              { name: 'Shukher Dokan', path: '/' },
              { name: lang === 'bn' ? legal.badgeBn : legal.badgeEn, path: `/${legal.slug}` },
            ],
            origin
          ),
        ],
      });
      return;
    }

    if (route === 'promise') {
      applyPageSeo({
        lang,
        discreetMode,
        title:
          lang === 'bn'
            ? '১০০% প্লেইন গোপনীয় ডেলিভারি বাংলাদেশ | সুখের দোকান'
            : '100% Plain Discreet Delivery in Dhaka & Bangladesh | Shukher Dokan',
        description:
          lang === 'bn'
            ? 'বাইরে একদম সাধারণ "Lifestyle Gift" বক্স—কোনো লোগো বা দোকানের নাম নেই। দেখুন ঠিক কেমন পার্সেল আপনার হাতে পৌঁছাবে।'
            : 'See exactly what arrives at your door: plain unbranded kraft parcel labeled Lifestyle Gift with zero store logos across Bangladesh.',
        canonicalPath: '/discreet-delivery-bangladesh',
      });
      return;
    }

    applyPageSeo({
      lang,
      discreetMode,
      title:
        lang === 'bn'
          ? 'সুখের দোকান (Shukher Dokan) — শিলাজিৎ মধু, মুড চকলেট ও ফ্যান্টাসি বুটিক বাংলাদেশ'
          : 'Shukher Dokan — Pure Shilajit Honey, Mood Chocolates & Joyful Intimacy Boutique BD',
      description:
        lang === 'bn'
          ? 'উৎপাদক-সার্টিফায়েড খাঁটি হিমালয়ান শিলাজিৎ মধু, কাপল মুড চকলেট, নন-নাম্বিং দীর্ঘস্থায়ী ড্রপস, ফোরপ্লে অয়েল ও সিল্ক ফ্যান্টাসি বক্স। ১০০% গোপনীয় ডেলিভারি।'
          : 'Producer-certified Himalayan Shilajit honey, couple mood chocolates, non-numbing lasting drops, warming foreplay oils & silk fantasy kits with 100% plain discreet delivery across Bangladesh.',
      canonicalPath: route === 'shop' ? '/shop' : route === 'track' ? '/track' : '/',
    });
  }, [lang, route, selectedProduct, activeCollectionSlug, selectedArticle, discreetMode]);

  const handleToggleLanguage = (next: Language) => {
    setLang(next);
    try {
      window.localStorage.setItem('sd_lang', next);
    } catch {
      // ignore
    }
  };

  const navigateTo = (view: RouteView, category?: ProductCategory) => {
    if (category) setShopCategory(category);
    setRoute(view);
    if (view !== 'product') setSelectedSlug(null);
    if (view !== 'collection') setActiveCollectionSlug(null);
    if (view !== 'article') setActiveArticleSlug(null);
    if (view !== 'legal') setActiveLegalSlug(null);

    const pathMap: Record<RouteView, string> = {
      home: '/',
      shop: '/shop',
      collection: activeCollectionSlug ? `/collections/${activeCollectionSlug}` : '/shop',
      product: selectedSlug ? `/product/${selectedSlug}` : '/shop',
      journal: '/journal',
      article: activeArticleSlug ? `/journal/${activeArticleSlug}` : '/journal',
      legal: activeLegalSlug ? `/${activeLegalSlug}` : '/privacy-policy',
      track: '/track',
      promise: '/discreet-delivery-bangladesh',
      crm: '/crm',
    };
    window.history.pushState({}, '', pathMap[view]);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleNavigateCollection = (slug: SeoCollectionSlug) => {
    setActiveCollectionSlug(slug);
    setSelectedSlug(null);
    setActiveArticleSlug(null);
    setRoute('collection');
    window.history.pushState({}, '', `/collections/${encodeURIComponent(slug)}`);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleNavigateJournal = (articleSlug?: string) => {
    if (articleSlug) {
      setActiveArticleSlug(articleSlug);
      setRoute('article');
      window.history.pushState({}, '', `/journal/${encodeURIComponent(articleSlug)}`);
    } else {
      setActiveArticleSlug(null);
      setRoute('journal');
      window.history.pushState({}, '', '/journal');
    }
    setSelectedSlug(null);
    setActiveCollectionSlug(null);
    setActiveLegalSlug(null);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleNavigateLegal = (slug: LegalPageSlug) => {
    setActiveLegalSlug(slug);
    setSelectedSlug(null);
    setActiveCollectionSlug(null);
    setActiveArticleSlug(null);
    setRoute('legal');
    window.history.pushState({}, '', `/${slug}`);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedSlug(product.slug);
    setActiveCollectionSlug(null);
    setActiveArticleSlug(null);
    setRoute('product');
    window.history.pushState({}, '', `/product/${encodeURIComponent(product.slug)}`);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    trackMetaPageView();
    trackMetaViewContent(product);
  };

  const addItemToCart = (product: Product, qty = 1) => {
    trackMetaAddToCart(product, qty);
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id
            ? { ...i, quantity: Math.min(product.stock, i.quantity + qty) }
            : i
        );
      }
      return [...prev, { productId: product.id, quantity: Math.min(product.stock, qty) }];
    });
  };

  const handleQuickAdd = (product: Product, qty = 1) => {
    addItemToCart(product, qty);
    triggerToast(
      lang === 'bn'
        ? `${product.name} গোপন ব্যাগে যোগ হয়েছে`
        : `Added ${product.name} to your private bag`
    );
  };

  const handleAddPair = (items: Product[]) => {
    items.forEach((p) => {
      if (p.stock > 0) addItemToCart(p, 1);
    });
    setDrawerInitialStep('bag');
    setDrawerOpen(true);
    triggerToast(
      lang === 'bn'
        ? 'আজ রাতের জুটি আপনার গোপন ব্যাগে যোগ হয়েছে'
        : 'Tonight’s curated pairing added to your private bag'
    );
  };

  const handleOrderNow = (product: Product, qty = 1) => {
    addItemToCart(product, qty);
    setDrawerInitialStep('checkout');
    setDrawerOpen(true);
  };

  const handleUpdateCartQty = (productId: number, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: qty } : i))
    );
  };

  const handleRemoveCartItem = (productId: number) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const handleOrderCreated = (order: Order) => {
    trackMetaPurchase(order);
    setCart([]);
    fetchBootstrap();
  };

  const handleTrackFromConfirmation = (code: string, phone: string) => {
    setTrackPrefill({ code, phone });
    navigateTo('track');
  };

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const bagSubtotal = cart.reduce((sum, item) => {
    const prod = products.find((p) => p.id === item.productId);
    return sum + (prod ? prod.price * item.quantity : 0);
  }, 0);

  const cleanWa = (settings?.whatsappNumber || '8801711000000').replace(/[^\d]/g, '');
  const conciergeWaUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    lang === 'bn'
      ? 'আসসালামু আলাইকুম Shukher Dokan! আমি গোপনীয় পরামর্শ ও সঠিক পণ্য বেছে নিতে সাহায্য চাই।'
      : 'Hello Shukher Dokan! I would love a private recommendation to pick the right ritual.'
  )}`;
  const showMobileBagBar =
    bagCount > 0 && !drawerOpen && !searchOpen && !quickViewProduct && route !== 'product';
  const showFloatingWhatsapp =
    !discreetMode && !drawerOpen && !searchOpen && !quickViewProduct;

  if (route === 'crm') {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-[#FBF2EA] text-[#421422] font-semibold">
            Loading Shukher Dokan CRM…
          </div>
        }
      >
        <WebsiteCrmView
          onExitCrm={() => navigateTo('home')}
          onStorefrontDataChanged={fetchBootstrap}
        />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF2EA] text-[#421422]">
      <Header
        lang={lang}
        onToggleLanguage={handleToggleLanguage}
        route={route}
        activeCategory={shopCategory}
        activeCollectionSlug={activeCollectionSlug}
        onNavigate={(view, cat) => navigateTo(view, cat)}
        onNavigateCollection={handleNavigateCollection}
        bagCount={bagCount}
        onOpenBag={() => {
          setDrawerInitialStep('bag');
          setDrawerOpen(true);
        }}
        onOpenSearch={() => setSearchOpen(true)}
        discreetMode={discreetMode}
        onToggleDiscreet={() => setDiscreetMode((prev) => !prev)}
        settings={settings}
      />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center bg-[#FBF2EA] text-[#5D303E] text-sm font-semibold">
              {lang === 'bn' ? 'লোড হচ্ছে...' : 'Loading…'}
            </div>
          }
        >
        {route === 'home' && (
          <HomeView
            lang={lang}
            products={products}
            loading={loading}
            onExploreShop={(cat) => {
              const slug = cat ? categoryToCollectionSlug(cat) : null;
              if (slug) {
                handleNavigateCollection(slug);
              } else {
                navigateTo('shop', 'all');
              }
            }}
            onNavigateCollection={handleNavigateCollection}
            onNavigateJournal={handleNavigateJournal}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={(p) => handleQuickAdd(p, 1)}
            onQuickView={setQuickViewProduct}
            onAddPair={handleAddPair}
            onOrderNow={(p) => handleOrderNow(p, 1)}
          />
        )}

        {route === 'shop' && (
          <ShopView
            lang={lang}
            products={products}
            initialCategory={shopCategory}
            onCategoryChange={setShopCategory}
            onNavigateCollection={handleNavigateCollection}
            onNavigateJournal={handleNavigateJournal}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={(p) => handleQuickAdd(p, 1)}
            onQuickView={setQuickViewProduct}
            onOrderNow={(p) => handleOrderNow(p, 1)}
          />
        )}

        {route === 'collection' && activeCollectionSlug && (
          <CollectionHubView
            collectionSlug={activeCollectionSlug}
            lang={lang}
            products={products}
            settings={settings}
            onNavigateCollection={handleNavigateCollection}
            onNavigateJournal={handleNavigateJournal}
            onNavigateShop={() => navigateTo('shop', 'all')}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={(p) => handleQuickAdd(p, 1)}
            onQuickView={setQuickViewProduct}
            onOrderNow={(p) => handleOrderNow(p, 1)}
          />
        )}

        {route === 'journal' && (
          <JournalHubView
            lang={lang}
            onSelectArticle={(slug) => handleNavigateJournal(slug)}
            onNavigateCollection={handleNavigateCollection}
          />
        )}

        {route === 'article' && selectedArticle && (
          <JournalArticleView
            article={selectedArticle}
            allProducts={products}
            lang={lang}
            onBackToJournal={() => handleNavigateJournal()}
            onSelectArticle={(slug) => handleNavigateJournal(slug)}
            onNavigateCollection={handleNavigateCollection}
            onSelectProduct={handleSelectProduct}
            onOrderNow={(p) => handleOrderNow(p, 1)}
          />
        )}

        {route === 'article' && !selectedArticle && (
          <JournalHubView
            lang={lang}
            onSelectArticle={(slug) => handleNavigateJournal(slug)}
            onNavigateCollection={handleNavigateCollection}
          />
        )}

        {route === 'product' && selectedProduct && (
          <ProductDetailView
            product={selectedProduct}
            allProducts={products}
            lang={lang}
            onBack={() => navigateTo('shop')}
            onSelectProduct={handleSelectProduct}
            onAddToBag={handleQuickAdd}
            onAddPair={handleAddPair}
            onQuickView={setQuickViewProduct}
            onOpenHealthDisclaimer={() => handleNavigateLegal('health-disclaimer')}
            onOrderNow={handleOrderNow}
          />
        )}

        {route === 'product' && !selectedProduct && !loading && (
          <div className="max-w-lg mx-auto px-4 py-20 text-center">
            <h1 className="font-editorial text-3xl font-bold text-[#421422]">
              {lang === 'bn' ? 'পণ্যটি খুঁজে পাওয়া যায়নি' : 'Ritual not found'}
            </h1>
            <button
              type="button"
              onClick={() => navigateTo('shop', 'all')}
              className="mt-5 px-7 py-3 rounded-full bg-[#B31E43] text-[#FFF9F4] text-sm font-semibold"
            >
              {lang === 'bn' ? 'কালেকশনে ফিরে যান' : 'Return to Collection'}
            </button>
          </div>
        )}

        {route === 'track' && (
          <TrackOrderView
            lang={lang}
            settings={settings}
            prefill={trackPrefill}
          />
        )}

        {route === 'legal' && activeLegalSlug && (
          <LegalPageView
            slug={activeLegalSlug}
            lang={lang}
            settings={settings}
            onSelectLegal={handleNavigateLegal}
            onBackHome={() => navigateTo('home')}
          />
        )}

        {route === 'promise' && (
          <PromiseView
            lang={lang}
            settings={settings}
            onExploreShop={() => navigateTo('shop', 'all')}
          />
        )}
        </Suspense>
      </main>

      <Footer
        lang={lang}
        settings={settings}
        onNavigate={(view, cat) => navigateTo(view, cat)}
        onNavigateCollection={handleNavigateCollection}
        onNavigateLegal={handleNavigateLegal}
      />

      {drawerOpen && (
        <Suspense fallback={null}>
          <BagCheckoutDrawer
            open={drawerOpen}
            initialStep={drawerInitialStep}
            onClose={() => setDrawerOpen(false)}
            lang={lang}
            products={products}
            cart={cart}
            settings={settings}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onQuickAdd={(p) => handleQuickAdd(p, 1)}
            onExploreShop={() => navigateTo('shop', 'all')}
            onOrderCreated={handleOrderCreated}
            onTrackOrder={handleTrackFromConfirmation}
            restoredDraftToken={restoredDraftToken}
          />
        </Suspense>
      )}

      {searchOpen && (
        <Suspense fallback={null}>
          <SearchOverlay
            open={searchOpen}
            lang={lang}
            products={products}
            onClose={() => setSearchOpen(false)}
            onSelectProduct={handleSelectProduct}
            onNavigateCollection={handleNavigateCollection}
            onNavigateJournal={(slug) => handleNavigateJournal(slug)}
          />
        </Suspense>
      )}

      {quickViewProduct && (
        <Suspense fallback={null}>
          <QuickViewModal
            product={quickViewProduct}
            lang={lang}
            onClose={() => setQuickViewProduct(null)}
            onViewFull={handleSelectProduct}
            onAddToBag={handleQuickAdd}
            onOrderNow={handleOrderNow}
          />
        </Suspense>
      )}

      {/* Persistent Mobile Floating Bag Bar (Instant 1-Tap Checkout Reach) */}
      {showMobileBagBar && (
        <div className="md:hidden fixed bottom-3 inset-x-4 z-30">
          <button
            type="button"
            onClick={() => {
              setDrawerInitialStep('bag');
              setDrawerOpen(true);
            }}
            className="w-full px-5 py-3.5 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] flex items-center justify-between gap-3 shadow-[0_16px_36px_-10px_rgba(179,30,67,0.65)]"
          >
            <span className="inline-flex items-center gap-2.5 text-[14px] font-bold">
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'bn' ? `${bagCount}টি পণ্য` : `${bagCount} item${bagCount > 1 ? 's' : ''}`}
              </span>
              <span aria-hidden="true" className="opacity-60">·</span>
              <span className="tabular-nums">{formatBDT(bagSubtotal)}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[13.5px] font-bold">
              <span>{lang === 'bn' ? 'ব্যাগ দেখুন' : 'View Bag'}</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      )}

      {/* Subtle Floating Private WhatsApp Concierge Pill (Auto-hides in Discreet Mode) */}
      {showFloatingWhatsapp && (
        <a
          href={conciergeWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={lang === 'bn' ? 'গোপনে জিজ্ঞাসা করুন — হোয়াটসঅ্যাপ' : 'Ask Privately on WhatsApp'}
          className={`fixed z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#236348] hover:bg-[#1B4E38] text-[#FFF9F4] text-[13.5px] font-semibold shadow-[0_14px_30px_-10px_rgba(35,99,72,0.55)] transition-all ${
            route === 'product'
              ? 'hidden md:inline-flex bottom-5 right-5'
              : showMobileBagBar
              ? 'bottom-20 right-4 md:bottom-5 md:right-5'
              : 'bottom-5 right-5'
          }`}
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">
            {lang === 'bn' ? 'গোপনে জিজ্ঞাসা করুন' : 'Ask Privately'}
          </span>
        </a>
      )}

      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-20 right-5 z-50 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#B31E43] text-[#FFF9F4] text-sm font-medium shadow-[0_14px_34px_-10px_rgba(179,30,67,0.55)]"
        >
          <Check className="w-4 h-4 text-[#FFF9F4]" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
