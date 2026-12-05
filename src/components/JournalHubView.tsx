import { ArrowRight, BookOpen, Clock, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { JOURNAL_ARTICLES } from '../data/journalArticles';
import { LIVE_COLLECTION_SLUGS, SEO_COLLECTIONS, UPCOMING_COLLECTION_SLUGS } from '../data/seoCollections';
import { ART_JOURNAL_WHISPER } from '../i18n/translations';
import type { Language, SeoCollectionSlug } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface JournalHubViewProps {
  lang: Language;
  onSelectArticle: (slug: string) => void;
  onNavigateCollection: (slug: SeoCollectionSlug) => void;
}

export function JournalHubView({
  lang,
  onSelectArticle,
  onNavigateCollection,
}: JournalHubViewProps) {
  const [filterSlug, setFilterSlug] = useState<'all' | SeoCollectionSlug>('all');

  const visibleArticles =
    filterSlug === 'all'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.collectionSlug === filterSlug);

  const leadArticle = visibleArticles[0] || null;
  const restArticles = visibleArticles.slice(1);

  return (
    <div className="golden-silk-canvas min-h-screen">
      {/* Clean Magazine Masthead Hero — Zero Cluttered Abstracts on Hero */}
      <section className="bg-[#FBF2EA] border-b border-[#E6CFC2]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-18">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14] mb-3">
              <BookOpen className="w-4 h-4 text-[#B31E43]" />
              <span>
                {lang === 'bn'
                  ? 'সুখের দোকান জার্নাল · বাংলাদেশের অন্তরঙ্গতা ও ফ্যান্টাসি গাইড'
                  : 'Shukher Dokan Journal · Joyful Intimacy Guides for Bangladesh'}
              </span>
            </p>
            <h1 className="font-editorial text-[36px] sm:text-[50px] font-bold text-[#421422] leading-[1.16]">
              {lang === 'bn'
                ? 'সঠিক জ্ঞান, খাঁটি পণ্যের পরীক্ষা ও আরও আনন্দময় রাতের গাইড'
                : 'Honest Guides to Lasting Pleasure, Her Craving & Discreet Romance'}
            </h1>
            <p className="mt-4 text-[16.5px] font-medium text-[#5D303E] leading-relaxed">
              {lang === 'bn'
                ? 'খাঁটি শিলাজিৎ চেনার উপায় থেকে শুরু করে অসাড় ভাব ছাড়া দীর্ঘস্থায়ী মিলন, স্ত্রীর আগ্রহ বাড়ানো ও হানিমুন প্রস্তুতি—কোনো সংকোচ নয়, সহজ বাংলা ও ইংরেজিতে।'
                : 'From spotting genuine Himalayan Shilajit to lasting longer without numbing sprays, awakening her craving, and planning unforgettable honeymoon nights.'}
            </p>
          </div>

          {/* Topic Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilterSlug('all')}
              className={`px-4 py-2 rounded-full text-[13.5px] font-semibold border transition-colors ${
                filterSlug === 'all'
                  ? 'bg-[#B31E43] border-[#B31E43] text-[#FFF9F4]'
                  : 'bg-[#FFF9F4] border-[#E6CFC2] text-[#421422] hover:border-[#B9722A]'
              }`}
            >
              {lang === 'bn' ? 'সব গাইড' : 'All Guides'}
            </button>
            {(
              [
                ['shilajit-honey-bangladesh', 'শিলাজিৎ ও স্ট্যামিনা', 'Shilajit & Stamina'],
                ['delay-spray-last-longer', 'দীর্ঘস্থায়ী সময়', 'Last Longer'],
                ['mood-chocolate-her-craving', 'মুড চকলেট ও তার আকাঙ্ক্ষা', 'Mood & Her Craving'],
                ['foreplay-massage-oils', 'ফোরপ্লে ও ম্যাসাজ', 'Foreplay & Touch'],
                ['couples-fantasy-gift-sets', 'হানিমুন ও গোপনীয়তা', 'Honeymoon & Privacy'],
              ] as Array<[SeoCollectionSlug, string, string]>
            ).map(([slug, bn, en]) => (
              <button
                key={slug}
                type="button"
                onClick={() => setFilterSlug(slug)}
                className={`px-4 py-2 rounded-full text-[13.5px] font-semibold border transition-colors ${
                  filterSlug === slug
                    ? 'bg-[#B31E43] border-[#B31E43] text-[#FFF9F4]'
                    : 'bg-[#FFF9F4] border-[#E6CFC2] text-[#421422] hover:border-[#B9722A]'
                }`}
              >
                {lang === 'bn' ? bn : en}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Lead Story + Editorial Grid */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-12">
        {leadArticle && (
          <button
            type="button"
            onClick={() => onSelectArticle(leadArticle.slug)}
            className="group w-full satin-card rounded-[30px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 text-left"
          >
            <div className="lg:col-span-6 aspect-[16/11] lg:aspect-auto bg-[#F4E3D7]">
              <ResilientImage
                src={leadArticle.coverImage}
                alt={lang === 'bn' ? leadArticle.titleBn : leadArticle.titleEn}
                className="sensual-media w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-[13px] font-bold text-[#8A4F14]">
                  <span className="px-3 py-1 rounded-full bg-[#F4E3D7] text-[#B31E43]">
                    {lang === 'bn' ? leadArticle.tagBn : leadArticle.tagEn}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {lang === 'bn' ? leadArticle.readTimeBn : leadArticle.readTimeEn}
                  </span>
                </div>
                <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold text-[#421422] group-hover:text-[#B31E43] transition-colors mt-4 leading-snug">
                  {lang === 'bn' ? leadArticle.titleBn : leadArticle.titleEn}
                </h2>
                <p className="mt-4 text-[16px] text-[#5D303E] leading-relaxed">
                  {lang === 'bn' ? leadArticle.excerptBn : leadArticle.excerptEn}
                </p>
              </div>
              <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-bold text-[#B31E43]">
                <span>{lang === 'bn' ? 'সম্পূর্ণ গাইড পড়ুন' : 'Read Full Guide'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </button>
        )}

        {restArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {restArticles.map((article) => (
              <button
                key={article.slug}
                type="button"
                onClick={() => onSelectArticle(article.slug)}
                className="group satin-card rounded-[24px] overflow-hidden flex flex-col text-left"
              >
                <div className="aspect-[4/3] w-full bg-[#F4E3D7] overflow-hidden">
                  <ResilientImage
                    src={article.coverImage}
                    alt={lang === 'bn' ? article.titleBn : article.titleEn}
                    className="sensual-media w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-[12.5px] font-bold text-[#8A4F14]">
                      {lang === 'bn' ? article.tagBn : article.tagEn} ·{' '}
                      {lang === 'bn' ? article.readTimeBn : article.readTimeEn}
                    </p>
                    <h3 className="font-editorial text-[22px] font-bold text-[#421422] group-hover:text-[#B31E43] transition-colors mt-2 leading-snug">
                      {lang === 'bn' ? article.titleBn : article.titleEn}
                    </h3>
                    <p className="mt-2.5 text-[15px] text-[#5D303E] line-clamp-3 leading-relaxed">
                      {lang === 'bn' ? article.excerptBn : article.excerptEn}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-bold text-[#B31E43]">
                    <span>{lang === 'bn' ? 'পড়ুন' : 'Read Guide'}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* BETWEEN-SECTION ABSTRACT BOTANICAL DIRECTORY BAND (INTERNAL SEO HUB LINKS) */}
      <section className="relative overflow-hidden py-16 sm:py-22 bg-[#FBF2EA] border-t border-[#E6CFC2]">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none opacity-55 mural-edge-fade"
        >
          <img
            src={ART_JOURNAL_WHISPER}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 64% 80% at 50% 50%, rgba(251, 242, 234, 0.92) 0%, rgba(251, 242, 234, 0.65) 58%, rgba(251, 242, 234, 0.14) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1100px] mx-auto px-5 sm:px-8 text-center">
          <p className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14]">
            <Sparkles className="w-4 h-4" />
            <span>{lang === 'bn' ? 'প্রতিটি চাহিদার ডেডিকেটেড কালেকশন' : 'Explore All Dedicated Hubs'}</span>
          </p>
          <h2 className="font-editorial text-[30px] sm:text-[40px] font-bold text-[#421422] mt-2">
            {lang === 'bn'
              ? 'শিলাজিৎ, মুড চকলেট থেকে হানিমুন নাইটওয়্যার—সব এক ছাদের নিচে'
              : 'From Pure Shilajit & Mood Chocolates to Upcoming Nightwear & Condoms'}
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {[...LIVE_COLLECTION_SLUGS, ...UPCOMING_COLLECTION_SLUGS].map((slug) => {
              const col = SEO_COLLECTIONS[slug];
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => onNavigateCollection(slug)}
                  className="px-5 py-3 rounded-full bg-[#FFF9F4] hover:bg-[#B31E43] text-[#421422] hover:text-[#FFF9F4] border border-[#E6CFC2] hover:border-[#B31E43] text-[14.5px] font-semibold transition-colors shadow-xs"
                >
                  {lang === 'bn'
                    ? col.kickerBn.split('·')[0].trim()
                    : col.kickerEn.split('·')[0].trim()}
                  {col.isComingSoon && (
                    <span className="ml-2 text-[11px] opacity-80">
                      ({lang === 'bn' ? 'শীঘ্রই' : 'Soon'})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
