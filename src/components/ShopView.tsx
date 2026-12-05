import { ArrowRight, RotateCcw, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SEO_COLLECTIONS, UPCOMING_COLLECTION_SLUGS } from '../data/seoCollections';
import { ART_SILK_DRAPE, COPY, formatBDT, getCategoryLabel } from '../i18n/translations';
import {
  normalizeCategory,
  type Language,
  type Product,
  type ProductCategory,
  type SeoCollectionSlug,
} from '../types/store';
import { ProductCard } from './ProductCard';
import { SectionArtMural } from './SectionArtMural';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

interface ShopViewProps {
  lang: Language;
  products: Product[];
  initialCategory: ProductCategory;
  onCategoryChange: (cat: ProductCategory) => void;
  onNavigateCollection: (slug: SeoCollectionSlug) => void;
  onNavigateJournal: (slug?: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  onOrderNow: (product: Product) => void;
}

const CATEGORIES: ProductCategory[] = [
  'all',
  'last-longer',
  'her-craving',
  'foreplay-touch',
  'fantasy-nights',
];

const CHAMBER_COPY: Record<
  ProductCategory,
  { titleEn: string; titleBn: string; descEn: string; descBn: string }
> = {
  all: {
    titleEn: 'The Shukher Dokan Private-Label Collection',
    titleBn: 'সুখের দোকানের নিজস্ব সিগনেচার কালেকশন',
    descEn:
      'Three core private-label essentials — Pure 30g Himalayan Shilajit Resin, 72% Couple Mood Dark Chocolate & 50ml Edible Warming Oil — plus curated couple boxes delivered discreetly across Bangladesh.',
    descBn:
      'সুখের দোকানের নিজস্ব ৩টি সিগনেচার প্রোডাক্ট — ৩০ গ্রাম খাঁটি শিলাজিৎ রেজিন, ৭২% ডার্ক মুড চকলেট ও ৫০ মিলি এডিবল ওয়ার্মিং অয়েল — এবং এক্সক্লুসিভ কাপল বক্স, সারাদেশে ১০০% গোপনীয় ডেলিভারিতে।',
  },
  'last-longer': {
    titleEn: 'Pure Himalayan Shilajit Stamina',
    titleBn: 'খাঁটি হিমালয়ান শিলাজিৎ ও অটুট শক্তি',
    descEn:
      'Producer COA-tested 30g Himalayan Shilajit Resin (75%+ fulvic acid) with antique brass spoon — real daily energy and unhurried nightly staying power.',
    descBn:
      'উৎপাদক COA-যাচাইকৃত ৩০ গ্রাম খাঁটি হিমালয়ান শিলাজিৎ রেজিন ও পিতলের চামচ — ক্লান্তিহীন শক্তি ও দীর্ঘস্থায়ী আত্মবিশ্বাস।',
  },
  'her-craving': {
    titleEn: 'Couple Mood Dark Chocolate',
    titleBn: 'কাপল মুড ডার্ক চকলেট ও উষ্ণ আকাঙ্ক্ষা',
    descEn:
      '72% dark cacao squares infused with Peruvian maca, red ginseng, damiana & Kashmiri saffron to melt daily stress and awaken warm closeness.',
    descBn:
      'পেরুভিয়ান মাকা, রেড জিনসেং, ড্যামিয়ানা ও জাফরান সমৃদ্ধ ৭২% ডার্ক চকলেট — সারাদিনের ক্লান্তি মুছে জাগিয়ে তোলে গভীর আকাঙ্ক্ষা।',
  },
  'foreplay-touch': {
    titleEn: 'Edible Warming Foreplay Oil',
    titleBn: 'এডিবল ওয়ার্মিং ফোরপ্লে অয়েল',
    descEn:
      'Shukher Dokan frosted-amber 50ml sugar-free, water-based edible warming massage oil — delicious vanilla-honey warmth, zero sheet stains & latex condom-safe.',
    descBn:
      'সুখের দোকানের ৫০ মিলি চিনি-মুক্ত ও ওয়াটার-বেসড এডিবল ওয়ার্মিং অয়েল — সুস্বাদু ভ্যানিলা-হানি উষ্ণতা, চাদরে দাগহীন ও কনডম-নিরাপদ।',
  },
  'fantasy-nights': {
    titleEn: 'Date Night Boxes & Flagship Bundles',
    titleBn: 'ডেট নাইট বক্স ও ফ্ল্যাগশিপ কাপল বান্ডেল',
    descEn:
      'Mood Chocolate + 42 bilingual Bangla/EN Dare Cards, His + Hers Sync Duo, and our complete 3-ritual Shukher Night Trio with FREE discreet delivery.',
    descBn:
      'মুড চকলেট + ৪২টি বাংলা-ইংরেজি ডেয়ার কার্ড, কাপল ডুও এবং সব ৩টি প্রোডাক্টের ফ্ল্যাগশিপ ট্রায়ো বক্স — ফ্রি গোপনীয় ডেলিভারিসহ।',
  },
};

export function ShopView({
  lang,
  products,
  initialCategory,
  onCategoryChange,
  onNavigateCollection,
  onNavigateJournal,
  onSelectProduct,
  onQuickAdd,
  onQuickView,
  onOrderNow,
}: ShopViewProps) {
  const t = COPY[lang];
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const ceilingPrice = useMemo(() => {
    if (!products.length) return 6000;
    const max = Math.max(...products.map((p) => p.price));
    return Math.max(6000, Math.ceil(max / 500) * 500);
  }, [products]);

  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const effectiveMaxPrice = Math.min(Math.max(maxPrice, 1000), ceilingPrice);

  const chamber = CHAMBER_COPY[initialCategory] || CHAMBER_COPY.all;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      if (initialCategory !== 'all' && normalizeCategory(p.category) !== initialCategory) {
        return false;
      }
      if (inStockOnly && p.stock <= 0) return false;
      if (p.price > effectiveMaxPrice) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.moodTagEn.toLowerCase().includes(q) ||
        p.moodTagBn.toLowerCase().includes(q) ||
        p.subtitleEn.toLowerCase().includes(q) ||
        p.subtitleBn.toLowerCase().includes(q) ||
        p.descriptionEn.toLowerCase().includes(q) ||
        p.descriptionBn.toLowerCase().includes(q) ||
        p.ingredientsEn.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => b.id - a.id);
    } else {
      sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || a.id - b.id);
    }
    return sorted;
  }, [products, initialCategory, inStockOnly, effectiveMaxPrice, search, sortBy]);

  const handleReset = () => {
    setSearch('');
    onCategoryChange('all');
    setInStockOnly(false);
    setMaxPrice(ceilingPrice);
    setSortBy('featured');
  };

  return (
    <div className="golden-silk-canvas min-h-screen">
      {/* Clean Sun-Kissed Mood Chamber Header — Zero Cluttered Abstracts on Hero */}
      <section className="blush-silk-stage border-b border-[#E6CFC2]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14] mb-2.5">
              <Sparkles className="w-4 h-4" />
              <span>{getCategoryLabel(initialCategory, lang)}</span>
            </p>
            <h1 className="font-editorial text-[34px] sm:text-[48px] font-bold text-[#421422]">
              {lang === 'bn' ? chamber.titleBn : chamber.titleEn}
            </h1>
            <p className="mt-3 text-[16px] font-medium text-[#5D303E] leading-relaxed">
              {lang === 'bn' ? chamber.descBn : chamber.descEn}
            </p>
          </div>

          {/* Clean Pill Mood Switcher */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            {CATEGORIES.map((cat) => {
              const active = initialCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  className={`px-5 py-2.5 rounded-full text-[14px] font-semibold transition-all whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-[#B31E43] border-[#B31E43] text-[#FFF9F4] shadow-[0_8px_20px_-8px_rgba(179,30,67,0.5)]'
                      : 'bg-[#FFF9F4]/90 border-[#E6CFC2] text-[#421422] hover:bg-[#FFF9F4] hover:border-[#B9722A]'
                  }`}
                >
                  {getCategoryLabel(cat, lang)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
        {/* Whisper-Quiet Utility Bar — Keeps focus on the rituals, not controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E8D2C5]/80">
          <div className="text-sm text-[#7C4D5A] tabular-nums">
            <span className="font-semibold text-[#4A1826]">{filtered.length}</span> {t.showingResults}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#7C4D5A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={lang === 'bn' ? 'পণ্য খুঁজুন...' : 'Search rituals...'}
                className="w-48 sm:w-64 pl-9 pr-3.5 py-2 rounded-full border border-[#E8D2C5] bg-[#FFF9F4] text-sm text-[#4A1826] placeholder:text-[#7C4D5A]/70 focus:outline-none focus:ring-2 focus:ring-[#B31E43]/25 focus:border-[#B31E43]"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs sm:text-sm font-medium transition-colors ${
                showFilters
                  ? 'bg-[#4A1826] border-[#4A1826] text-[#FFF9F4]'
                  : 'bg-[#FFF9F4] border-[#E8D2C5] text-[#4A1826] hover:border-[#C9833A]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'ফিল্টার ও সাজান' : 'Refine'}</span>
            </button>
          </div>
        </div>

        {/* Tucked-Away Refinement Panel */}
        {showFilters && (
          <div className="satin-card rounded-2xl p-5 mb-8 flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm text-[#7C4D5A]">
                {t.maxPriceLabel}:{' '}
                <strong className="text-[#4A1826] tabular-nums">
                  {formatBDT(effectiveMaxPrice)}
                </strong>
              </span>
              <input
                type="range"
                min={1000}
                max={ceilingPrice}
                step={250}
                value={effectiveMaxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                aria-label={t.maxPriceLabel}
                className="w-32 sm:w-40 accent-[#B31E43] cursor-pointer"
              />
            </div>

            <label className="flex items-center gap-2 text-xs sm:text-sm text-[#4A1826] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 accent-[#B31E43] rounded"
              />
              <span>{t.inStockOnly}</span>
            </label>

            <div className="flex items-center gap-3">
              <select
                id="shop-sort"
                aria-label={t.sortLabel}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-full border border-[#E8D2C5] bg-[#FBF2EA] px-4 py-2 text-xs sm:text-sm font-medium text-[#4A1826] focus:outline-none focus:ring-2 focus:ring-[#B31E43]/25"
              >
                <option value="featured">{t.sortFeatured}</option>
                <option value="price-asc">{t.sortPriceAsc}</option>
                <option value="price-desc">{t.sortPriceDesc}</option>
                <option value="newest">{t.sortNewest}</option>
              </select>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B31E43] hover:underline whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.resetFilters}</span>
              </button>
            </div>
          </div>
        )}

        {/* Airy Portrait Product Grid */}
        {filtered.length === 0 ? (
          <div className="satin-card rounded-3xl p-12 text-center">
            <h2 className="font-editorial text-2xl font-semibold text-[#4A1826]">
              {t.noResultsTitle}
            </h2>
            <p className="mt-2 text-sm text-[#7C4D5A] max-w-md mx-auto">
              {t.noResultsBody}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 px-6 py-3 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-sm font-semibold transition-colors"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 lg:gap-x-10 lg:gap-y-14">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                onSelect={onSelectProduct}
                onQuickAdd={onQuickAdd}
                onQuickView={onQuickView}
                onOrderNow={onOrderNow}
              />
            ))}
          </div>
        )}
      </div>

      {/* Between-Section Silk Drape Mural — Upcoming Hubs & Intimacy Journal */}
      <section className="relative overflow-hidden blush-silk-stage border-t border-[#E6CFC2] py-18 sm:py-20">
        <SectionArtMural
          src={ART_SILK_DRAPE}
          tone="blush"
          desktopOpacityClass="md:opacity-65"
          mobileBottomRibbon={true}
        />
        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14]">
            {lang === 'bn' ? 'আসন্ন কালেকশন ও গাইড' : 'Upcoming Hubs & Editorial Guides'}
          </p>
          <h2 className="font-editorial text-[28px] sm:text-[38px] font-bold text-[#421422] mt-2">
            {lang === 'bn'
              ? 'ডিলে স্প্রে, কনডম ও হানিমুন নাইটওয়্যার প্রিভিউ দেখুন'
              : 'Preview Delay Sprays, Condoms & Honeymoon Silk Nightwear'}
          </h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {UPCOMING_COLLECTION_SLUGS.map((slug) => {
              const col = SEO_COLLECTIONS[slug];
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => onNavigateCollection(slug)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FFF9F4] hover:bg-[#B31E43] text-[#421422] hover:text-[#FFF9F4] border border-[#E6CFC2] text-[14px] font-semibold transition-colors"
                >
                  <span>
                    {lang === 'bn'
                      ? col.kickerBn.split('·')[0].trim()
                      : col.kickerEn.split('·')[0].trim()}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onNavigateJournal()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-[14px] font-semibold transition-colors"
            >
              <span>{lang === 'bn' ? 'জার্নাল গাইড পড়ুন' : 'Read Intimacy Journal'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
