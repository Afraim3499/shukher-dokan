import {
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { JOURNAL_ARTICLES } from '../data/journalArticles';
import { SEO_COLLECTIONS, UPCOMING_COLLECTION_SLUGS } from '../data/seoCollections';
import { MOOD_MATCH_OPTIONS, WHISPERED_STORIES } from '../i18n/sensoryData';
import {
  ART_BOTANICAL_EMBRACE,
  ART_POSITIONS_MANIFESTO,
  ART_SILK_DRAPE,
  COPY,
  DISCREET_UNBOXING_IMAGE,
  formatBDT,
  getCategoryLabel,
  HERO_EDITORIAL_IMAGE,
} from '../i18n/translations';
import type { Language, Product, ProductCategory, SeoCollectionSlug } from '../types/store';
import { BrandLogo } from './BrandLogo';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  lang: Language;
  products: Product[];
  loading: boolean;
  onExploreShop: (category?: ProductCategory) => void;
  onNavigateCollection: (slug: SeoCollectionSlug) => void;
  onNavigateJournal: (slug?: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  onAddPair: (items: Product[]) => void;
  onOrderNow: (product: Product) => void;
}

const DESIRE_PATHWAYS: Array<{
  num: string;
  category: Exclude<ProductCategory, 'all'>;
  collectionSlug: SeoCollectionSlug;
  image: string;
  tagEn: string;
  tagBn: string;
  titleEn: string;
  titleBn: string;
  shortEn: string;
  shortBn: string;
  descEn: string;
  descBn: string;
}> = [
  {
    num: '01',
    category: 'last-longer',
    collectionSlug: 'shilajit-honey-bangladesh',
    image: '/src/assets/images/ritual_endurance_elixir.jpg',
    tagEn: 'For Him',
    tagBn: 'পুরুষদের জন্য',
    titleEn: 'Last Longer',
    titleBn: 'দীর্ঘস্থায়ী মিলন',
    shortEn: 'Last Longer',
    shortBn: 'দীর্ঘস্থায়ী',
    descEn: 'Calm control and real stamina—stay in rhythm without numbing a single touch.',
    descBn: 'অসাড় ভাব ছাড়াই দীর্ঘস্থায়ী ছন্দ, অটুট শক্তি ও প্রশান্ত আত্মবিশ্বাস।',
  },
  {
    num: '02',
    category: 'her-craving',
    collectionSlug: 'mood-chocolate-her-craving',
    image: '/src/assets/images/ritual_her_craving_drops.jpg',
    tagEn: 'For Her',
    tagBn: 'নারীদের জন্য',
    titleEn: 'Spark Her Craving',
    titleBn: 'তার গভীর আকাঙ্ক্ষা',
    shortEn: 'Her Craving',
    shortBn: 'তার আকাঙ্ক্ষা',
    descEn: 'Rose, damiana & dark cacao that melt exhaustion and make her crave closeness.',
    descBn: 'সারাদিনের ক্লান্তি মুছে তার মনে ও শরীরে জাগিয়ে তুলুন উষ্ণ তৃষ্ণা।',
  },
  {
    num: '03',
    category: 'foreplay-touch',
    collectionSlug: 'foreplay-massage-oils',
    image: '/src/assets/images/ritual_jasmine_elixir_silk.jpg',
    tagEn: 'Slow Touch',
    tagBn: 'ধীর ফোরপ্লে',
    titleEn: 'Foreplay & Touch',
    titleBn: 'ফোরপ্লে ও চুম্বন',
    shortEn: 'Foreplay Oils',
    shortBn: 'ফোরপ্লে অয়েল',
    descEn: 'Warming massage oils, edible rose-honey silk & Bengal night-jasmine.',
    descBn: 'স্পর্শে গরম হওয়া ফোরপ্লে অয়েল, এডিবল হানি সিল্ক ও বেলি-চন্দনের সুবাস।',
  },
  {
    num: '04',
    category: 'fantasy-nights',
    collectionSlug: 'couples-fantasy-gift-sets',
    image: '/src/assets/images/ritual_fantasy_silk_kit.jpg',
    tagEn: 'Play Together',
    tagBn: 'দুজনের ফ্যান্টাসি',
    titleEn: 'Fantasy Play Kits',
    titleBn: 'ফ্যান্টাসি নাইট সেট',
    shortEn: 'Fantasy Kits',
    shortBn: 'ফ্যান্টাসি কিট',
    descEn: 'Crimson silk blindfolds, 42 Bangla/EN dare cards & full celebration boxes.',
    descBn: 'ক্রিমসন সিল্ক ব্লাইন্ডফোল্ড, ৪২টি বাংলা-ইংরেজি ফ্যান্টাসি কার্ড ও গিফট বক্স।',
  },
];

export function HomeView({
  lang,
  products,
  loading,
  onExploreShop,
  onNavigateCollection,
  onNavigateJournal,
  onSelectProduct,
  onQuickAdd,
  onQuickView,
  onAddPair,
  onOrderNow,
}: HomeViewProps) {
  const t = COPY[lang];
  const [selectedMoodId, setSelectedMoodId] = useState<string>(MOOD_MATCH_OPTIONS[0].id);

  const featured = products.filter((p) => p.isFeatured).slice(0, 6);
  const displayProducts = featured.length > 0 ? featured : products.slice(0, 6);

  const activeMood =
    MOOD_MATCH_OPTIONS.find((m) => m.id === selectedMoodId) || MOOD_MATCH_OPTIONS[0];
  const matchedPair = activeMood.recommendedSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));
  const pairTotal = matchedPair.reduce((sum, p) => sum + p.price, 0);

  const scrollToMatchmaker = () => {
    const el = document.getElementById('joy-matchmaker');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="golden-silk-canvas">
      {/* BEAT 1: WIDE GOLDEN-HOUR HERO — PLUSH TYPOGRAPHY + GENEROUS BREATHING SPACE */}
      <section className="relative w-full overflow-hidden bg-[#FBF2EA]">
        {/* Mobile Radiant Couple Stage */}
        <div className="lg:hidden relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#F4E3D7]">
          <ResilientImage
            src={HERO_EDITORIAL_IMAGE}
            alt="Joyful Bangladeshi couple bathed in warm golden-hour silk light"
            fallbackTitle="Shukher Dokan"
            loading="eager"
            className="sensual-media w-full h-full object-cover object-[72%_20%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 hero-golden-mobile"
          />
        </div>

        {/* Desktop Asymmetric Stage */}
        <div aria-hidden="true" className="hidden lg:block absolute inset-0">
          <ResilientImage
            src={HERO_EDITORIAL_IMAGE}
            alt="Joyful Bangladeshi couple bathed in warm golden-hour silk light"
            fallbackTitle="Shukher Dokan"
            loading="eager"
            className="sensual-media w-full h-full object-cover object-[68%_22%]"
          />
          <div className="absolute inset-0 hero-golden-desktop" />
          <div className="absolute inset-x-0 bottom-0 h-28 hero-golden-bottom" />
        </div>

        {/* Bold, Substantial Left-Aligned Manifesto */}
        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 pb-14 sm:pb-16 lg:py-28 xl:py-32 lg:min-h-[700px] xl:min-h-[760px] flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[560px]"
          >
            <p className="inline-flex items-center gap-3 text-[13px] sm:text-sm font-bold tracking-[0.08em] uppercase text-[#B9722A] mb-5">
              <span aria-hidden="true" className="w-9 h-[2px] bg-[#B9722A] rounded-full" />
              <span>{t.heroKicker}</span>
            </p>

            <h1
              className={
                lang === 'bn'
                  ? 'font-editorial text-[36px] sm:text-[48px] lg:text-[54px] xl:text-[58px] leading-[1.3] font-bold text-[#421422]'
                  : 'font-editorial text-[40px] sm:text-[52px] lg:text-[56px] xl:text-[62px] leading-[1.1] font-semibold tracking-tight text-[#421422]'
              }
            >
              {t.heroTitle}
            </h1>

            <p className="mt-5 sm:mt-6 text-[16px] sm:text-[17.5px] leading-[1.8] font-medium text-[#5D303E] max-w-[46ch]">
              {t.heroBody}
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-5 sm:gap-7">
              <button
                type="button"
                onClick={() => onExploreShop('all')}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-[15px] sm:text-[16px] font-semibold transition-all whitespace-nowrap min-h-[54px] shadow-[0_16px_34px_-12px_rgba(179,30,67,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B31E43]"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={scrollToMatchmaker}
                className="inline-flex items-center gap-2 py-2.5 text-[15px] sm:text-[16px] font-semibold text-[#421422] hover:text-[#B31E43] border-b-2 border-[#B9722A]/50 hover:border-[#B31E43] transition-colors whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-[#B9722A] shrink-0" />
                <span>{t.heroSecondaryCta}</span>
              </button>
            </div>

            {/* Mobile Quick-Desire Entry Chips (Instant above-the-fold navigation) */}
            <div className="lg:hidden mt-6 pt-5 border-t border-[#E6CFC2]/80">
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#B9722A] mb-2.5">
                {lang === 'bn' ? 'কী খুঁজছেন আজ রাতে?' : 'What are you craving tonight?'}
              </p>
              <div className="flex flex-wrap gap-2">
                {DESIRE_PATHWAYS.map((pathway) => (
                  <button
                    key={pathway.category}
                    type="button"
                    onClick={() => onNavigateCollection(pathway.collectionSlug)}
                    className="px-3.5 py-2 rounded-full bg-[#FFF9F4] border border-[#E6CFC2] hover:border-[#B31E43] text-[13.5px] font-semibold text-[#421422] hover:text-[#B31E43] transition-colors"
                  >
                    {lang === 'bn' ? pathway.shortBn : pathway.shortEn}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BEAT 2: GALLERY-GRADE ABSTRACT LOVERS POSITIONS ART MANIFESTO */}
      <section className="relative overflow-hidden py-20 sm:py-28 lg:py-36 bg-[#FBF2EA]">
        {/* Bespoke Continuous-Line Lovers & Positions Mural seamlessly framing left & right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none mural-edge-fade"
        >
          <img
            src={ART_POSITIONS_MANIFESTO}
            alt=""
            className="w-full h-full object-cover object-center opacity-55 sm:opacity-75 lg:opacity-85"
          />
          {/* Soft luminous champagne halo in center so bold manifesto typography stays crystal sharp */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 56% 72% at 50% 50%, rgba(251, 242, 234, 0.92) 0%, rgba(251, 242, 234, 0.65) 55%, rgba(251, 242, 234, 0.12) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[820px] mx-auto px-5 sm:px-8 text-center">
          <div className="flex flex-col items-center gap-3 mb-7">
            <BrandLogo variant="emblem" className="h-12 sm:h-14 w-auto" />
            <p className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFF9F4]/90 border border-[#E6CFC2] text-[13px] font-bold tracking-[0.06em] uppercase text-[#B31E43] shadow-xs">
              <span>{lang === 'bn' ? 'সুখের দর্শন' : 'The Philosophy of Joy'}</span>
            </p>
          </div>

          <h2
            className={
              lang === 'bn'
                ? 'font-editorial text-[28px] sm:text-[40px] lg:text-[46px] leading-[1.38] font-bold text-[#421422]'
                : 'en-italic text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.24] text-[#421422]'
            }
          >
            {lang === 'bn'
              ? '“শরীরী ভালোবাসা কোনো গোপন পাপ নয়—এটি হাসি, উষ্ণ স্পর্শ, দীর্ঘ তৃপ্তি আর দুজন মানুষের সবচেয়ে সুন্দর সুখ।”'
              : '“Desire isn’t a sin to hide in the dark — it is laughter, warm skin, lasting pleasure, and the truest happiness two people share.”'}
          </h2>

          <p className="mt-6 text-[16px] sm:text-[18px] font-medium text-[#5D303E] max-w-[54ch] mx-auto leading-[1.8]">
            {lang === 'bn'
              ? 'যেখানে পুরুষ পান দীর্ঘক্ষণ থাকার আত্মবিশ্বাস, নারী পান মনখোলা উষ্ণ আকাঙ্ক্ষা, আর প্রতিটি রাত হয়ে ওঠে নতুন করে ভালো লাগার গল্প।'
              : 'Where he feels calm staying power, she feels deeply desired and alive, and every fantasy feels natural, playful, and completely yours.'}
          </p>

          {/* Crisp 3-Pillar Pleasure Rhythm */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[15px] font-semibold text-[#B31E43]">
            <span>{lang === 'bn' ? 'আরও দীর্ঘক্ষণ' : 'Last Longer'}</span>
            <span aria-hidden="true" className="text-[#B9722A]">
              ✦
            </span>
            <span>{lang === 'bn' ? 'আরও গভীর তৃষ্ণা' : 'Crave Deeper'}</span>
            <span aria-hidden="true" className="text-[#B9722A]">
              ✦
            </span>
            <span>{lang === 'bn' ? 'মন খুলে ফ্যান্টাসি' : 'Play Freely'}</span>
          </div>
        </div>
      </section>

      {/* BEAT 3: CHAPTER 01 — FOUR JOYFUL DESIRE PATHWAYS */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#B9722A] mb-2.5">
              {t.pathwaysKicker}
            </p>
            <h2 className="font-editorial text-[32px] sm:text-[42px] lg:text-[46px] font-bold text-[#421422]">
              {t.pathwaysHeading}
            </h2>
          </div>
          <p className="text-[15.5px] font-medium text-[#683B49] max-w-md leading-relaxed">
            {t.pathwaysSub}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-8">
          {DESIRE_PATHWAYS.map((pathway) => (
            <button
              key={pathway.category}
              type="button"
              onClick={() => onNavigateCollection(pathway.collectionSlug)}
              className="group text-left flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B31E43] rounded-[24px]"
            >
              <div className="relative aspect-[3/4] w-full rounded-[24px] overflow-hidden bg-[#F4E3D7] border border-[#E6CFC2] shadow-[0_18px_40px_-24px_rgba(130,48,70,0.28)]">
                <ResilientImage
                  src={pathway.image}
                  alt={lang === 'bn' ? pathway.titleBn : pathway.titleEn}
                  className="sensual-media w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#421422]/45 via-[#421422]/12 to-transparent"
                />
                <span className="absolute top-4 left-4 w-9 h-9 rounded-full bg-[#FFF9F4]/92 backdrop-blur-sm inline-flex items-center justify-center text-xs font-bold text-[#421422] tabular-nums">
                  {pathway.num}
                </span>
                <span className="absolute bottom-4 left-4 inline-flex items-center px-3.5 py-1 rounded-full bg-[#FFF9F4]/95 backdrop-blur-sm text-[12.5px] font-bold text-[#B31E43]">
                  {lang === 'bn' ? pathway.tagBn : pathway.tagEn}
                </span>
              </div>

              <div className="pt-4 px-1">
                <h3 className="font-editorial text-[24px] font-bold text-[#421422] group-hover:text-[#B31E43] transition-colors flex items-center justify-between gap-2">
                  <span>{lang === 'bn' ? pathway.titleBn : pathway.titleEn}</span>
                  <ArrowRight className="w-4 h-4 text-[#B9722A] transition-transform group-hover:translate-x-1 shrink-0" />
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#683B49]">
                  {lang === 'bn' ? pathway.descBn : pathway.descEn}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* BEAT 4: EDITORIAL INTERLUDE RIBBON — BETWEEN-SECTION RHYTHM */}
      <div className="border-y border-[#E6CFC2] bg-[#F4E3D7]/70 my-6">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-3 text-[14px] sm:text-[15px] font-semibold text-[#421422]">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B31E43]" />
            {lang === 'bn' ? 'কোনো অসাড়কারী স্প্রে নয় · শতভাগ স্বাভাবিক অনুভূতি' : 'Zero Numbing Sprays · 100% Vivid Sensation'}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B9722A]" />
            {lang === 'bn' ? 'বাইরে একদম সাধারণ "Lifestyle Gift" বক্স' : 'Plain Unbranded "Lifestyle Gift" Box'}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#236348]" />
            {lang === 'bn'
              ? 'ক্যাশ অন ডেলিভারি (COD) · বিকাশ ও নগদ'
              : 'Cash on Delivery (COD) · bKash & Nagad'}
          </span>
        </div>
      </div>

      {/* BEAT 5: CHAPTER 02 — SIGNATURE COLLECTION ICONS */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-22">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#B9722A] mb-2.5">
              {t.featuredKicker}
            </p>
            <h2 className="font-editorial text-[32px] sm:text-[42px] lg:text-[46px] font-bold text-[#421422]">
              {t.featuredHeading}
            </h2>
            <p className="mt-3 text-[15.5px] font-medium text-[#683B49] leading-relaxed">
              {t.featuredSub}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onExploreShop('all')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E6CFC2] bg-[#FFF9F4] hover:border-[#B31E43] text-[14.5px] font-semibold text-[#B31E43] transition-colors whitespace-nowrap self-start sm:self-end"
          >
            <span>{t.viewAllCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {loading && displayProducts.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="space-y-4 animate-pulse">
                <div className="aspect-[4/5] rounded-[24px] bg-[#F4E3D7]" />
                <div className="h-5 w-2/3 bg-[#F4E3D7] rounded" />
                <div className="h-4 w-full bg-[#F4E3D7] rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 lg:gap-x-10 lg:gap-y-16">
            {displayProducts.map((product) => (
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
      </section>

      {/* BEAT 6: CHAPTER 03 (MOVED UP!) — VISUAL DISCREET UNBOXING PROOF + REAL BD COUPLE STORIES */}
      <section className="blush-silk-stage border-y border-[#E6CFC2] my-6">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-[28px] overflow-hidden border border-[#E6CFC2] bg-[#FFF9F4] shadow-[0_24px_56px_-26px_rgba(130,48,70,0.28)]">
                <ResilientImage
                  src={DISCREET_UNBOXING_IMAGE}
                  alt="Plain unbranded kraft outer box beside luxury crimson-ribbon keepsake box inside"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#B9722A] mb-2">
                  <ShieldCheck className="w-4 h-4 text-[#B31E43]" />
                  <span>
                    {lang === 'bn'
                      ? 'অধ্যায় ০৩ · ১০০% নিশ্চিন্ত গোপনীয়তা'
                      : 'Chapter 03 · Effortless Privacy Proof'}
                  </span>
                </p>
                <h2 className="font-editorial text-[32px] sm:text-[40px] font-bold text-[#421422]">
                  {lang === 'bn'
                    ? 'দারোয়ান দেখবে সাধারণ গিফট বক্স, ভেতরের চমক শুধু আপনাদের'
                    : 'An Ordinary Parcel at the Gate. Pure Joy When You Open It.'}
                </h2>
                <p className="mt-3 text-[16px] text-[#5D303E] leading-relaxed">
                  {lang === 'bn'
                    ? 'বাসা বা অফিস—যেকোনো ঠিকানায় কোনো সংকোচ ছাড়াই অর্ডার করুন। বাইরের বক্সে কোনো দোকানের নাম নেই, শুধু "Lifestyle Gift" লেখা। আর ভেতরের লাল ভেলভেট রিবন বক্সটি খুলবেন শুধু আপনারা দুজনে।'
                    : 'Order to home or office without a second thought. The outer kraft box carries only a neutral "Lifestyle Gift" tag—even the delivery rider has no idea. Inside waits a crimson-ribbon keepsake box made for the two of you.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    title: t.trustPlainBox,
                    sub: lang === 'bn' ? 'বাইরে কোনো নাম বা লোগো নেই' : 'Zero logos on outer parcel',
                  },
                  {
                    title: t.trustAuthentic,
                    sub:
                      lang === 'bn'
                        ? 'ত্বক-বান্ধব ও নন-নাম্বিং বোটানিক্যাল'
                        : 'Lab-tested, zero harsh numbing',
                  },
                  {
                    title: t.trustFastDhaka,
                    sub:
                      lang === 'bn'
                        ? 'ক্যাশ অন ডেলিভারি (COD) সুবিধা'
                        : 'Cash on Delivery (COD) nationwide',
                  },
                  {
                    title: t.trustWhatsapp,
                    sub:
                      lang === 'bn'
                        ? '২০ সেকেন্ডে গেস্ট অর্ডার · বিকাশ/নগদ'
                        : '20-sec guest order · bKash/Nagad',
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-[#FFF9F4]/92 border border-[#E6CFC2] p-4"
                  >
                    <p className="text-[15px] font-bold text-[#421422]">{item.title}</p>
                    <p className="text-[13.5px] text-[#683B49] mt-0.5">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="golden-hairline" />

          {/* Happy Bangladeshi Couple Notes */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#B9722A]">
                  {lang === 'bn' ? 'সন্তুষ্ট দম্পতিদের অভিজ্ঞতা' : 'Real Stories Across Bangladesh'}
                </p>
                <h3 className="font-editorial text-[30px] sm:text-[38px] font-bold text-[#421422] mt-1.5">
                  {lang === 'bn'
                    ? 'ঢাকা, চট্টগ্রাম ও সিলেটের সুখী দম্পতিরা যা বলছেন'
                    : 'Happier Nights, Deeper Closeness, Zero Awkwardness'}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[13.5px] text-[#236348] font-semibold">
                <Check className="w-4 h-4" />
                {lang === 'bn'
                  ? 'গোপনীয়তার স্বার্থে নাম সংক্ষিপ্ত'
                  : 'Names shortened for couple privacy'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHISPERED_STORIES.map((story, idx) => (
                <blockquote
                  key={idx}
                  className="satin-card rounded-[24px] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block px-3.5 py-1 rounded-full bg-[#F4E3D7] text-[12.5px] font-bold text-[#B31E43]">
                      {lang === 'bn' ? story.tagBn : story.tagEn}
                    </span>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-[#421422]">
                      {lang === 'bn' ? story.quoteBn : story.quoteEn}
                    </p>
                  </div>
                  <footer className="mt-6 pt-3.5 border-t border-[#E6CFC2] text-[13.5px] font-bold text-[#B9722A]">
                    — {lang === 'bn' ? story.authorBn : story.authorEn}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BEAT 7: CHAPTER 04 — INTERACTIVE NIGHT STYLIST OVER BOTANICAL EMBRACE ART MURAL */}
      <section
        id="joy-matchmaker"
        className="relative overflow-hidden bg-[#FBF2EA] py-16 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none opacity-60 mural-edge-fade"
        >
          <img
            src={ART_BOTANICAL_EMBRACE}
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#B9722A] mb-2.5">
              {lang === 'bn' ? 'অধ্যায় ০৪ · আজ রাতের রসায়ন সাজান' : 'Chapter 04 · Design Tonight’s Chemistry'}
            </p>
            <h2 className="font-editorial text-[32px] sm:text-[42px] lg:text-[46px] font-bold text-[#421422]">
              {t.matchmakerHeading}
            </h2>
            <p className="mt-3 text-[16px] font-medium text-[#5D303E] leading-relaxed">
              {t.matchmakerSub}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-3.5">
              {MOOD_MATCH_OPTIONS.map((option) => {
                const isActive = option.id === activeMood.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedMoodId(option.id)}
                    className={`w-full text-left rounded-2xl p-5 border transition-all ${
                      isActive
                        ? 'bg-[#FFF9F4] border-[#B31E43]/55 shadow-[0_18px_40px_-22px_rgba(179,30,67,0.32)]'
                        : 'bg-[#FFF9F4]/78 border-[#E6CFC2] hover:bg-[#FFF9F4] hover:border-[#D4AC98]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-bold uppercase tracking-wider text-[#B9722A]">
                        {lang === 'bn' ? option.kickerBn : option.kickerEn}
                      </span>
                      {isActive && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#B31E43] shrink-0" />
                      )}
                    </div>
                    <h3 className="font-editorial text-[22px] sm:text-[24px] font-bold text-[#421422] mt-1">
                      {lang === 'bn' ? option.titleBn : option.titleEn}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] text-[#683B49] leading-relaxed">
                      {lang === 'bn' ? option.promptBn : option.promptEn}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMood.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="satin-card rounded-[28px] p-6 sm:p-9"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E6CFC2]">
                    <div>
                      <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#B9722A]">
                        {lang === 'bn' ? 'আপনাদের জন্য সেরা জুটি' : 'Recommended Tonight Pairing'}
                      </p>
                      <h3 className="font-editorial text-[26px] sm:text-[32px] font-bold text-[#421422] mt-1">
                        {lang === 'bn' ? activeMood.titleBn : activeMood.titleEn}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onExploreShop(activeMood.category)}
                      className="text-[14px] font-semibold text-[#B31E43] hover:underline inline-flex items-center gap-1"
                    >
                      <span>{getCategoryLabel(activeMood.category, lang)}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="mt-4 text-[15.5px] leading-relaxed text-[#5D303E]">
                    {lang === 'bn' ? activeMood.ritualNoteBn : activeMood.ritualNoteEn}
                  </p>

                  {matchedPair.length > 0 && (
                    <>
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {matchedPair.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-2xl bg-[#FBF2EA] border border-[#E6CFC2] p-4 flex gap-4 items-center hover:border-[#B9722A] transition-colors"
                          >
                            <button
                              type="button"
                              onClick={() => onSelectProduct(item)}
                              className="w-20 h-24 rounded-xl overflow-hidden shrink-0 border border-[#E6CFC2] bg-[#F4E3D7]"
                            >
                              <ResilientImage
                                src={item.imageUrl}
                                alt={item.name}
                                className="sensual-media w-full h-full object-cover"
                              />
                            </button>
                            <div className="min-w-0 flex-1">
                              <p className="text-[12px] text-[#B9722A] font-semibold truncate">
                                {lang === 'bn' ? item.moodTagBn : item.moodTagEn}
                              </p>
                              <button
                                type="button"
                                onClick={() => onSelectProduct(item)}
                                className="text-left block mt-0.5"
                              >
                                <h4 className="en-title text-[21px] text-[#421422] hover:text-[#B31E43] transition-colors">
                                  {item.name}
                                </h4>
                              </button>
                              <p className="mt-1 text-[16px] font-bold text-[#B31E43] tabular-nums">
                                {formatBDT(item.price)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-7 pt-5 border-t border-[#E6CFC2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <p className="text-[13.5px] font-semibold text-[#236348]">
                            {lang === 'bn'
                              ? 'একসাথে নিলে সারাদেশে ফ্রি প্লেইন ডেলিভারি!'
                              : 'Together they unlock FREE plain nationwide delivery!'}
                          </p>
                          <p className="text-[26px] font-bold text-[#B31E43] tabular-nums mt-0.5">
                            {formatBDT(pairTotal)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onAddPair(matchedPair)}
                          className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-[15px] font-semibold transition-colors min-h-[50px] whitespace-nowrap shadow-[0_12px_28px_-10px_rgba(179,30,67,0.5)]"
                        >
                          <Sparkles className="w-4 h-4 shrink-0" />
                          <span>{t.matchmakerAddPair}</span>
                        </button>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* BEAT 8: UPCOMING EXPANSION PREVIEW OVER SILK DRAPE ABSTRACT MURAL */}
      <section className="relative overflow-hidden blush-silk-stage border-y border-[#E6CFC2] py-16 sm:py-22">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none opacity-65 mural-edge-fade"
        >
          <img
            src={ART_SILK_DRAPE}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 82% at 50% 50%, rgba(244, 227, 215, 0.88) 0%, rgba(244, 227, 215, 0.5) 60%, rgba(244, 227, 215, 0.12) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.12em] text-[#B9722A]">
              <Bell className="w-4 h-4 text-[#B31E43]" />
              <span>{lang === 'bn' ? 'আসছে আরও নতুন ফ্যান্টাসি' : 'Arriving Soon at Shukher Dokan'}</span>
            </p>
            <h2 className="font-editorial text-[30px] sm:text-[40px] font-bold text-[#421422] mt-2">
              {lang === 'bn'
                ? 'ডিলে স্প্রে, আল্ট্রা-থিন কনডম ও হানিমুন সিল্ক নাইটওয়্যার'
                : 'Delay Sprays, Ultra-Thin Condoms & Honeymoon Silk Nightwear'}
            </h2>
            <p className="mt-2.5 text-[15.5px] font-medium text-[#5D303E]">
              {lang === 'bn'
                ? 'সবার আগে VIP গোপন লঞ্চ অ্যালার্ট পেতে পছন্দের কালেকশন দেখুন।'
                : 'Preview our upcoming hubs and join our private first-access list.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {UPCOMING_COLLECTION_SLUGS.map((slug) => {
              const col = SEO_COLLECTIONS[slug];
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => onNavigateCollection(slug)}
                  className="group satin-card rounded-[24px] p-6 sm:p-7 text-left flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F4E3D7] text-[12px] font-bold text-[#B31E43]">
                      {lang === 'bn' ? 'প্রি-লঞ্চ প্রিভিউ' : 'Pre-Launch Preview'}
                    </span>
                    <h3 className="font-editorial text-[23px] font-bold text-[#421422] group-hover:text-[#B31E43] transition-colors mt-3 leading-snug">
                      {lang === 'bn'
                        ? col.kickerBn.split('·')[0].trim()
                        : col.kickerEn.split('·')[0].trim()}
                    </h3>
                    <p className="mt-2 text-[14.5px] text-[#5D303E] line-clamp-3 leading-relaxed">
                      {lang === 'bn' ? col.leadBn : col.leadEn}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#B31E43]">
                    <span>{lang === 'bn' ? 'প্রিভিউ ও অ্যালার্ট পান' : 'Preview & Get Alert'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* BEAT 9: EDITORIAL INTIMACY JOURNAL PREVIEW (ORGANIC SEO POWERHOUSE) */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-22">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.12em] text-[#B9722A]">
              <BookOpen className="w-4 h-4 text-[#B31E43]" />
              <span>{lang === 'bn' ? 'সুখের দোকান জার্নাল' : 'Shukher Dokan Journal'}</span>
            </p>
            <h2 className="font-editorial text-[32px] sm:text-[42px] font-bold text-[#421422] mt-1.5">
              {lang === 'bn'
                ? 'খাঁটি শিলাজিৎ চেনা থেকে দীর্ঘস্থায়ী আনন্দ—সব গাইড এক জায়গায়'
                : 'Honest Guides on Pure Shilajit, Lasting Longer & Her Craving'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigateJournal()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E6CFC2] bg-[#FFF9F4] hover:border-[#B31E43] text-[14.5px] font-semibold text-[#B31E43] transition-colors whitespace-nowrap self-start sm:self-end"
          >
            <span>{lang === 'bn' ? 'সব ৬টি গাইড পড়ুন' : 'Read All 6 Guides'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {JOURNAL_ARTICLES.slice(0, 3).map((guide) => (
            <button
              key={guide.slug}
              type="button"
              onClick={() => onNavigateJournal(guide.slug)}
              className="group satin-card rounded-[24px] overflow-hidden flex flex-col text-left"
            >
              <div className="aspect-[16/10] w-full bg-[#F4E3D7] overflow-hidden">
                <ResilientImage
                  src={guide.coverImage}
                  alt={lang === 'bn' ? guide.titleBn : guide.titleEn}
                  className="sensual-media w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-[12.5px] font-bold text-[#B9722A]">
                    {lang === 'bn' ? guide.tagBn : guide.tagEn} ·{' '}
                    {lang === 'bn' ? guide.readTimeBn : guide.readTimeEn}
                  </p>
                  <h3 className="font-editorial text-[21px] font-bold text-[#421422] group-hover:text-[#B31E43] transition-colors mt-2 leading-snug">
                    {lang === 'bn' ? guide.titleBn : guide.titleEn}
                  </h3>
                  <p className="mt-2 text-[14.5px] text-[#5D303E] line-clamp-2">
                    {lang === 'bn' ? guide.excerptBn : guide.excerptEn}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#B31E43]">
                  <span>{lang === 'bn' ? 'গাইড পড়ুন' : 'Read Guide'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
