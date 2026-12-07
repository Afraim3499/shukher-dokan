import { ArrowRight, BookOpen, Search, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { JOURNAL_ARTICLES } from '../data/journalArticles';
import {
  LIVE_COLLECTION_SLUGS,
  SEO_COLLECTIONS,
  UPCOMING_COLLECTION_SLUGS,
} from '../data/seoCollections';
import { formatBDT } from '../i18n/translations';
import { trackMetaSearch } from '../lib/metaPixel';
import type { Language, Product, SeoCollectionSlug } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface SearchOverlayProps {
  open: boolean;
  lang: Language;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onNavigateCollection: (slug: SeoCollectionSlug) => void;
  onNavigateJournal: (slug: string) => void;
}

const TRENDING_CHIPS = [
  { q: 'Shilajit', bn: 'শিলাজিৎ রেজিন', en: 'Shilajit Resin' },
  { q: 'Chocolate', bn: 'মুড চকলেট', en: 'Mood Chocolate' },
  { q: 'Edible', bn: 'এডিবল অয়েল', en: 'Edible Warming Oil' },
  { q: 'Date Night', bn: 'ডেট নাইট বক্স', en: 'Date Night Box' },
  { q: 'Trio', bn: 'নাইট ট্রায়ো বক্স', en: 'Night Trio Box' },
];

export function SearchOverlay({
  open,
  lang,
  products,
  onClose,
  onSelectProduct,
  onNavigateCollection,
  onNavigateJournal,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();

  useEffect(() => {
    if (!open || q.length < 2) return;
    const timer = setTimeout(() => {
      trackMetaSearch(q);
    }, 750);
    return () => clearTimeout(timer);
  }, [open, q]);

  const matchedProducts = useMemo(() => {
    if (!q) return products.slice(0, 4);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitleEn.toLowerCase().includes(q) ||
          p.subtitleBn.toLowerCase().includes(q) ||
          p.moodTagEn.toLowerCase().includes(q) ||
          p.moodTagBn.toLowerCase().includes(q) ||
          p.ingredientsEn.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [products, q]);

  const matchedCollections = useMemo(() => {
    const all = [...LIVE_COLLECTION_SLUGS, ...UPCOMING_COLLECTION_SLUGS].map(
      (s) => SEO_COLLECTIONS[s]
    );
    if (!q) return all.slice(0, 4);
    return all
      .filter(
        (c) =>
          c.h1En.toLowerCase().includes(q) ||
          c.h1Bn.toLowerCase().includes(q) ||
          c.kickerEn.toLowerCase().includes(q) ||
          c.slug.toLowerCase().includes(q)
      )
      .slice(0, 4);
  }, [q]);

  const matchedArticles = useMemo(() => {
    if (!q) return JOURNAL_ARTICLES.slice(0, 2);
    return JOURNAL_ARTICLES.filter(
      (a) =>
        a.titleEn.toLowerCase().includes(q) ||
        a.titleBn.toLowerCase().includes(q) ||
        a.excerptEn.toLowerCase().includes(q) ||
        a.excerptBn.toLowerCase().includes(q)
    ).slice(0, 3);
  }, [q]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-8 pt-10 sm:pt-16">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#421422]/35 backdrop-blur-[3px]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'bn' ? 'পণ্য ও গাইড খুঁজুন' : 'Search rituals & guides'}
        className="relative z-10 w-full max-w-2xl max-h-[82vh] flex flex-col rounded-[28px] bg-[#FBF2EA] border border-[#E6CFC2] shadow-[0_28px_70px_-20px_rgba(66,20,34,0.35)] overflow-hidden"
      >
        {/* Search Input Header */}
        <div className="px-5 py-4 bg-[#FFF9F4] border-b border-[#E6CFC2] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#B31E43] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'bn'
                ? 'খুঁজুন: শিলাজিৎ, মুড চকলেট, দীর্ঘস্থায়ী ড্রপস, ফোরপ্লে, নাইটি...'
                : 'Search Shilajit resin, mood chocolate, edible oil, date night box, guides...'
            }
            className="flex-1 bg-transparent text-[16px] font-medium text-[#421422] placeholder:text-[#683B49]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-full hover:bg-[#F4E3D7] inline-flex items-center justify-center text-[#683B49]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Trending Search Chips */}
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A4F14] mb-2.5">
              {lang === 'bn' ? 'বাংলাদেশে জনপ্রিয় সার্চ' : 'Popular Searches in Bangladesh'}
            </p>
            <div className="flex flex-wrap gap-2">
              {TRENDING_CHIPS.map((chip) => (
                <button
                  key={chip.q}
                  type="button"
                  onClick={() => setQuery(chip.q)}
                  className="px-3.5 py-1.5 rounded-full bg-[#FFF9F4] hover:bg-[#B31E43] text-[#421422] hover:text-[#FFF9F4] border border-[#E6CFC2] text-[13px] font-semibold transition-colors"
                >
                  {lang === 'bn' ? chip.bn : chip.en}
                </button>
              ))}
            </div>
          </div>

          {/* Matching Rituals */}
          {matchedProducts.length > 0 && (
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A4F14] mb-3">
                {q
                  ? lang === 'bn'
                    ? 'মিল পাওয়া পণ্যসমূহ'
                    : 'Matching Rituals'
                  : lang === 'bn'
                  ? 'সবচেয়ে জনপ্রিয় পণ্য'
                  : 'Most-Desired Icons'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchedProducts.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProduct(p);
                    }}
                    className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#FFF9F4] border border-[#E6CFC2] hover:border-[#B31E43] text-left transition-colors"
                  >
                    <div className="w-14 h-16 rounded-xl overflow-hidden bg-[#F4E3D7] shrink-0">
                      <ResilientImage
                        src={p.imageUrl}
                        alt={p.name}
                        className="sensual-media w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="en-title text-[18px] text-[#421422] truncate">{p.name}</h3>
                      <p className="text-[12.5px] text-[#683B49] truncate">
                        {lang === 'bn' ? p.moodTagBn : p.moodTagEn}
                      </p>
                      <p className="text-[14.5px] font-bold text-[#B31E43] tabular-nums mt-0.5">
                        {formatBDT(p.price)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matching Collection Hubs (including Upcoming) */}
          {matchedCollections.length > 0 && (
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A4F14] mb-2.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {lang === 'bn' ? 'কালেকশন হাব' : 'Collection Hubs'}
              </p>
              <div className="flex flex-wrap gap-2">
                {matchedCollections.map((col) => (
                  <button
                    key={col.slug}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateCollection(col.slug);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F4E3D7] hover:bg-[#B31E43] text-[#421422] hover:text-[#FFF9F4] text-[13.5px] font-semibold transition-colors"
                  >
                    <span>
                      {lang === 'bn'
                        ? col.kickerBn.split('·')[0].trim()
                        : col.kickerEn.split('·')[0].trim()}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matching Journal Guides */}
          {matchedArticles.length > 0 && (
            <div>
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#8A4F14] mb-2.5 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                {lang === 'bn' ? 'জার্নাল গাইড' : 'Journal Guides'}
              </p>
              <div className="space-y-2">
                {matchedArticles.map((art) => (
                  <button
                    key={art.slug}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateJournal(art.slug);
                    }}
                    className="w-full p-3.5 rounded-2xl bg-[#FFF9F4] border border-[#E6CFC2] hover:border-[#B9722A] text-left flex items-center justify-between gap-3 transition-colors"
                  >
                    <span className="text-[14.5px] font-semibold text-[#421422] line-clamp-1">
                      {lang === 'bn' ? art.titleBn : art.titleEn}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#B31E43] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
