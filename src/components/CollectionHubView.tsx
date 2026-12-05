import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { JOURNAL_ARTICLES } from '../data/journalArticles';
import {
  LIVE_COLLECTION_SLUGS,
  SEO_COLLECTIONS,
  UPCOMING_COLLECTION_SLUGS,
} from '../data/seoCollections';
import type {
  Language,
  Product,
  SeoCollectionSlug,
  StoreSettings,
} from '../types/store';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';
import { SeoFaqSection } from './SeoFaqSection';

interface CollectionHubViewProps {
  collectionSlug: SeoCollectionSlug;
  lang: Language;
  products: Product[];
  settings: StoreSettings | null;
  onNavigateCollection: (slug: SeoCollectionSlug) => void;
  onNavigateJournal: (slug?: string) => void;
  onNavigateShop: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  onOrderNow: (product: Product) => void;
}

export function CollectionHubView({
  collectionSlug,
  lang,
  products,
  settings,
  onNavigateCollection,
  onNavigateJournal,
  onNavigateShop,
  onSelectProduct,
  onQuickAdd,
  onQuickView,
  onOrderNow,
}: CollectionHubViewProps) {
  const config = SEO_COLLECTIONS[collectionSlug];
  const [notifyPhone, setNotifyPhone] = useState('');
  const [notified, setNotified] = useState(false);

  const collectionProducts = config.relatedProductSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));

  const relatedGuides = config.relatedJournalSlugs
    .map((slug) => JOURNAL_ARTICLES.find((a) => a.slug === slug))
    .filter((a): a is (typeof JOURNAL_ARTICLES)[number] => Boolean(a));

  const cleanWa = (settings?.whatsappNumber || '8801711000000').replace(/[^\d]/g, '');
  const waWaitlistHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    lang === 'bn'
      ? `আসসালামু আলাইকুম Shukher Dokan! আমি "${config.h1Bn}" আসন্ন কালেকশনের VIP গোপনীয় লঞ্চ আপডেট পেতে চাই।`
      : `Hello Shukher Dokan! Please notify me discreetly when "${config.h1En}" launches.`
  )}`;

  const handleNotifySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (notifyPhone.trim().length < 6) return;
    try {
      const saved = JSON.parse(window.localStorage.getItem('sd_waitlist') || '[]');
      saved.push({ slug: collectionSlug, phone: notifyPhone.trim(), at: new Date().toISOString() });
      window.localStorage.setItem('sd_waitlist', JSON.stringify(saved));
    } catch {
      // ignore storage errors
    }
    setNotified(true);
    setNotifyPhone('');
  };

  return (
    <div className="golden-silk-canvas min-h-screen">
      {/* CLEAN EDITORIAL HERO — ZERO ABSTRACT CLUTTER ON HERO, PURE PHOTOGRAPHY & BREATHING SPACE */}
      <section className="bg-[#FBF2EA] border-b border-[#E6CFC2]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[13.5px] font-medium text-[#683B49] mb-6">
            <button
              type="button"
              onClick={onNavigateShop}
              className="inline-flex items-center gap-1.5 hover:text-[#B31E43] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'bn' ? 'সব কালেকশন' : 'All Collections'}</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#421422] font-semibold truncate">
              {lang === 'bn' ? config.kickerBn : config.kickerEn}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F4E3D7] text-[12.5px] font-bold uppercase tracking-wider text-[#B31E43]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {config.isComingSoon
                      ? lang === 'bn'
                        ? 'প্রি-লঞ্চ প্রিভিউ · শীঘ্রই আসছে'
                        : 'Pre-Launch Preview · Arriving Soon'
                      : lang === 'bn'
                      ? 'স্টকে আছে · ২৪ ঘণ্টায় ঢাকা ডেলিভারি'
                      : 'In Stock · 24h Dhaka Dispatch'}
                  </span>
                </span>
              </div>

              <h1 className="font-editorial text-[34px] sm:text-[46px] lg:text-[50px] font-bold text-[#421422] leading-[1.18]">
                {lang === 'bn' ? config.h1Bn : config.h1En}
              </h1>

              <p className="mt-5 text-[16.5px] sm:text-[17.5px] font-medium leading-[1.8] text-[#5D303E] max-w-2xl">
                {lang === 'bn' ? config.leadBn : config.leadEn}
              </p>

              {/* Quick Cross-Hub SEO Navigation Pills */}
              <div className="mt-7 flex flex-wrap gap-2">
                {[...LIVE_COLLECTION_SLUGS, ...UPCOMING_COLLECTION_SLUGS].map((slug) => {
                  const c = SEO_COLLECTIONS[slug];
                  const active = slug === collectionSlug;
                  return (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => onNavigateCollection(slug)}
                      className={`px-3.5 py-2 rounded-full text-[13px] font-semibold border transition-colors ${
                        active
                          ? 'bg-[#B31E43] border-[#B31E43] text-[#FFF9F4]'
                          : 'bg-[#FFF9F4] border-[#E6CFC2] text-[#421422] hover:border-[#B9722A]'
                      }`}
                    >
                      {lang === 'bn'
                        ? c.kickerBn.split('·')[0].trim()
                        : c.kickerEn.split('·')[0].trim()}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-[28px] overflow-hidden border border-[#E6CFC2] bg-[#F4E3D7] shadow-[0_24px_56px_-26px_rgba(130,48,70,0.26)]">
                <ResilientImage
                  src={config.heroImage}
                  alt={lang === 'bn' ? config.h1Bn : config.h1En}
                  loading="eager"
                  className="sensual-media w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UPCOMING PRE-LAUNCH LINEUP + VIP PRIVATE NOTIFY (FOR EXPANSION HUBS) */}
      {config.isComingSoon && config.upcomingHighlights && (
        <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14]">
                  {lang === 'bn' ? 'আসন্ন কালেকশন প্রিভিউ' : 'Upcoming Curated Lineup'}
                </p>
                <h2 className="font-editorial text-[30px] sm:text-[38px] font-bold text-[#421422] mt-1.5">
                  {lang === 'bn'
                    ? 'যাচাইকৃত আসল পণ্য নিয়ে খুব শীঘ্রই আসছে'
                    : 'Batch-Verified Originals Launching Soon'}
                </h2>
              </div>

              <div className="space-y-4">
                {config.upcomingHighlights.map((up, i) => (
                  <div
                    key={i}
                    className="satin-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <span className="inline-block px-3 py-0.5 rounded-full bg-[#F4E3D7] text-[12px] font-bold text-[#B31E43]">
                        {lang === 'bn' ? up.badgeBn : up.badgeEn}
                      </span>
                      <h3 className="font-editorial text-[22px] font-bold text-[#421422] mt-2">
                        {lang === 'bn' ? up.titleBn : up.titleEn}
                      </h3>
                      <p className="mt-1 text-[15px] text-[#5D303E]">
                        {lang === 'bn' ? up.noteBn : up.noteEn}
                      </p>
                    </div>
                    <div className="shrink-0 text-left sm:text-right">
                      <p className="text-[15px] font-bold text-[#8A4F14] tabular-nums">
                        {lang === 'bn' ? up.priceHintBn : up.priceHintEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Private Early-Access VIP Alert Card */}
            <div className="lg:col-span-5 satin-card rounded-[28px] p-6 sm:p-8 space-y-5">
              <span className="w-11 h-11 rounded-full bg-[#F4E3D7] text-[#B31E43] inline-flex items-center justify-center">
                <Bell className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-editorial text-[26px] font-bold text-[#421422]">
                  {lang === 'bn'
                    ? 'সবার আগে গোপন লঞ্চ অ্যালার্ট পান'
                    : 'Get First Private Launch Access'}
                </h3>
                <p className="mt-2 text-[15px] text-[#5D303E] leading-relaxed">
                  {lang === 'bn'
                    ? 'স্টক আসামাত্রই আমরা আপনাকে চুপচাপ জানাব—সাথে থাকবে ১০% প্রি-লঞ্চ ডিসকাউন্ট।'
                    : 'We’ll send one quiet message the moment authentic stock lands in Dhaka—with 10% early-bird access.'}
                </p>
              </div>

              {notified ? (
                <div className="rounded-2xl bg-[#EEF6F0] border border-[#CBE2D2] p-4 flex items-center gap-2.5 text-[15px] font-semibold text-[#236348]">
                  <Check className="w-5 h-5 shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'ধন্যবাদ! আপনার নম্বরটি গোপন অ্যালার্ট তালিকায় যুক্ত হয়েছে।'
                      : 'Saved! You are on our private first-access list.'}
                  </span>
                </div>
              ) : (
                <form onSubmit={handleNotifySubmit} className="space-y-3">
                  <input
                    type="tel"
                    required
                    value={notifyPhone}
                    onChange={(e) => setNotifyPhone(e.target.value)}
                    placeholder={lang === 'bn' ? 'আপনার মোবাইল বা হোয়াটসঅ্যাপ (017...)' : 'Your BD mobile or WhatsApp (017...)'}
                    className="w-full px-4 py-3 rounded-xl border border-[#E6CFC2] bg-[#FBF2EA] text-[15px] text-[#421422] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B31E43]/25"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-[15px] font-semibold transition-colors shadow-[0_12px_26px_-10px_rgba(179,30,67,0.5)]"
                  >
                    {lang === 'bn' ? 'প্রি-লঞ্চ অ্যালার্টে যুক্ত হোন' : 'Notify Me Privately'}
                  </button>
                </form>
              )}

              <div className="pt-3 border-t border-[#E6CFC2]">
                <a
                  href={waWaitlistHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border border-[#236348]/35 bg-[#EEF6F0] hover:bg-[#E1F0E5] text-[#236348] text-[14.5px] font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {lang === 'bn' ? 'হোয়াটসঅ্যাপে রিকোয়েস্ট পাঠান' : 'Request on Private WhatsApp'}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* AVAILABLE PRODUCTS GRID (LIVE FOR CORE HUBS + TONIGHT ALTERNATIVES FOR PRE-LAUNCH HUBS) */}
      {collectionProducts.length > 0 && (
        <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14]">
                {config.isComingSoon
                  ? lang === 'bn'
                    ? 'আজই অর্ডার করতে পারেন'
                    : 'Available to Enjoy Tonight'
                  : lang === 'bn'
                  ? 'স্টকে থাকা সেরা সংগ্রহ'
                  : 'Curated Collection · In Stock Now'}
              </p>
              <h2 className="font-editorial text-[30px] sm:text-[40px] font-bold text-[#421422] mt-1.5">
                {config.isComingSoon
                  ? lang === 'bn'
                    ? 'অপেক্ষা না করে আজই উপভোগ করুন এই প্রাকৃতিক সেরাগুলো'
                    : 'Love Tonight’s Ready-to-Ship Favorites'
                  : lang === 'bn'
                  ? 'আজ রাতের জন্য বাছাইকৃত পণ্য'
                  : 'Handpicked for Real Fulfillment'}
              </h2>
            </div>

            <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#236348]">
              <ShieldCheck className="w-4 h-4" />
              {lang === 'bn' ? '১০০% প্লেইন "Lifestyle Gift" পার্সেল' : '100% Plain "Lifestyle Gift" Box'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {collectionProducts.map((product) => (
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
        </section>
      )}

      {/* BETWEEN-SECTION TOPIC-RESONANT ABSTRACT ART EDITORIAL BUYER'S GUIDE */}
      <section className="relative overflow-hidden blush-silk-stage border-y border-[#E6CFC2] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none opacity-65 mural-edge-fade"
        >
          <img
            src={config.sectionArtMural}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 82% at 50% 50%, rgba(244, 227, 215, 0.9) 0%, rgba(244, 227, 215, 0.55) 60%, rgba(244, 227, 215, 0.12) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14] mb-2">
              {lang === 'bn' ? 'সুখের দোকান এক্সপার্ট গাইড' : 'Shukher Dokan Buyer’s Guide'}
            </p>
            <h2 className="font-editorial text-[30px] sm:text-[42px] font-bold text-[#421422]">
              {lang === 'bn' ? config.editorialTitleBn : config.editorialTitleEn}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.editorialPoints.map((pt) => (
              <div key={pt.num} className="satin-card rounded-[24px] p-6 sm:p-7">
                <span className="font-editorial text-[28px] font-bold text-[#8A4F14]">
                  {pt.num}
                </span>
                <h3 className="font-editorial text-[22px] font-bold text-[#421422] mt-2 leading-snug">
                  {lang === 'bn' ? pt.titleBn : pt.titleEn}
                </h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-[#5D303E]">
                  {lang === 'bn' ? pt.bodyBn : pt.bodyEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED JOURNAL GUIDES (INTERNAL SEO LINKING) */}
      {relatedGuides.length > 0 && (
        <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14]">
                <BookOpen className="w-4 h-4" />
                <span>{lang === 'bn' ? 'পড়ুন আমাদের জার্নাল' : 'From the Intimacy Journal'}</span>
              </p>
              <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold text-[#421422] mt-1">
                {lang === 'bn' ? 'সঠিক গাইড ও প্রাকৃতিক টিপস' : 'Read Before You Choose'}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigateJournal()}
              className="text-[14.5px] font-bold text-[#B31E43] hover:underline inline-flex items-center gap-1.5"
            >
              <span>{lang === 'bn' ? 'সব আর্টিকেল দেখুন' : 'View All Guides'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedGuides.map((guide) => (
              <button
                key={guide.slug}
                type="button"
                onClick={() => onNavigateJournal(guide.slug)}
                className="group satin-card rounded-[24px] overflow-hidden grid grid-cols-1 sm:grid-cols-12 text-left"
              >
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#F4E3D7]">
                  <ResilientImage
                    src={guide.coverImage}
                    alt={lang === 'bn' ? guide.titleBn : guide.titleEn}
                    className="sensual-media w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-[12.5px] font-bold text-[#8A4F14]">
                      {lang === 'bn' ? guide.tagBn : guide.tagEn} ·{' '}
                      {lang === 'bn' ? guide.readTimeBn : guide.readTimeEn}
                    </span>
                    <h3 className="font-editorial text-[21px] font-bold text-[#421422] group-hover:text-[#B31E43] transition-colors mt-2 leading-snug">
                      {lang === 'bn' ? guide.titleBn : guide.titleEn}
                    </h3>
                    <p className="mt-2 text-[14.5px] text-[#5D303E] line-clamp-2">
                      {lang === 'bn' ? guide.excerptBn : guide.excerptEn}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#B31E43]">
                    <span>{lang === 'bn' ? 'বিস্তারিত পড়ুন' : 'Read Guide'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* SEO FAQ ACCORDION WITH ABSTRACT BOTANICAL MURAL */}
      <SeoFaqSection
        faqs={config.faqs}
        lang={lang}
        artMural="/src/assets/images/art_journal_whisper_cards.webp"
      />
    </div>
  );
}
