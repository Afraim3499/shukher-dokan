import { ArrowLeft, ArrowRight, Clock, Sparkles } from 'lucide-react';
import { JOURNAL_ARTICLES, type JournalArticle } from '../data/journalArticles';
import { formatBDT } from '../i18n/translations';
import type { Language, Product, SeoCollectionSlug } from '../types/store';
import { ResilientImage } from './ResilientImage';
import { SeoFaqSection } from './SeoFaqSection';

interface JournalArticleViewProps {
  article: JournalArticle;
  allProducts: Product[];
  lang: Language;
  onBackToJournal: () => void;
  onSelectArticle: (slug: string) => void;
  onNavigateCollection: (slug: SeoCollectionSlug) => void;
  onSelectProduct: (product: Product) => void;
  onOrderNow: (product: Product) => void;
}

export function JournalArticleView({
  article,
  allProducts,
  lang,
  onBackToJournal,
  onSelectArticle,
  onNavigateCollection,
  onSelectProduct,
  onOrderNow,
}: JournalArticleViewProps) {
  const recommendedProducts = article.featuredProductSlugs
    .map((slug) => allProducts.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));

  const otherArticles = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <div className="golden-silk-canvas min-h-screen">
      {/* Clean Editorial Article Hero — Zero Cluttered Abstracts in Hero */}
      <header className="bg-[#FBF2EA] border-b border-[#E6CFC2]">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-10 sm:py-16">
          <button
            type="button"
            onClick={onBackToJournal}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#683B49] hover:text-[#B31E43] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'bn' ? 'সব গাইডে ফিরে যান' : 'Back to All Guides'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-3 text-[13px] font-bold text-[#8A4F14]">
            <span className="px-3.5 py-1 rounded-full bg-[#F4E3D7] text-[#B31E43]">
              {lang === 'bn' ? article.tagBn : article.tagEn}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {lang === 'bn' ? article.readTimeBn : article.readTimeEn}
            </span>
          </div>

          <h1 className="font-editorial text-[34px] sm:text-[46px] font-bold text-[#421422] leading-[1.2] mt-4">
            {lang === 'bn' ? article.titleBn : article.titleEn}
          </h1>

          <p className="mt-4 text-[17px] font-medium text-[#5D303E] leading-relaxed">
            {lang === 'bn' ? article.excerptBn : article.excerptEn}
          </p>

          <div className="mt-8 aspect-[16/9] rounded-[28px] overflow-hidden border border-[#E6CFC2] bg-[#F4E3D7] shadow-[0_22px_50px_-24px_rgba(130,48,70,0.24)]">
            <ResilientImage
              src={article.coverImage}
              alt={lang === 'bn' ? article.titleBn : article.titleEn}
              loading="eager"
              className="sensual-media w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Long-Form Readable Article Body */}
      <article className="max-w-[800px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
        {article.sections.map((sec, idx) => (
          <section key={idx} className="space-y-4">
            <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold text-[#421422] leading-snug">
              {lang === 'bn' ? sec.headingBn : sec.headingEn}
            </h2>
            {(lang === 'bn' ? sec.paragraphsBn : sec.paragraphsEn).map((p, pIdx) => (
              <p
                key={pIdx}
                className="text-[16.5px] sm:text-[17.5px] leading-[1.9] text-[#421422]/90"
              >
                {p}
              </p>
            ))}
          </section>
        ))}
      </article>

      {/* TOPIC-RESONANT ABSTRACT MURAL — IN-ARTICLE PRODUCT PAIRING BAND */}
      {recommendedProducts.length > 0 && (
        <section className="relative overflow-hidden blush-silk-stage border-y border-[#E6CFC2] py-14 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none select-none opacity-65 mural-edge-fade"
          >
            <img
              src={article.sectionArtMural}
              alt=""
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 68% 82% at 50% 50%, rgba(244, 227, 215, 0.9) 0%, rgba(244, 227, 215, 0.52) 60%, rgba(244, 227, 215, 0.12) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-[1000px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14]">
                  <Sparkles className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'এই গাইডের সেরা পণ্য' : 'Featured in This Guide'}</span>
                </p>
                <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold text-[#421422] mt-1">
                  {lang === 'bn' ? 'আজ রাতেই অভিজ্ঞতা নিন' : 'Experience It Tonight'}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigateCollection(article.collectionSlug)}
                className="text-[14.5px] font-bold text-[#B31E43] hover:underline inline-flex items-center gap-1"
              >
                <span>{lang === 'bn' ? 'সম্পূর্ণ কালেকশন দেখুন' : 'Explore Full Collection'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendedProducts.map((item) => (
                <div
                  key={item.id}
                  className="satin-card rounded-[24px] p-5 flex gap-4 items-center"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="w-24 h-28 rounded-2xl overflow-hidden shrink-0 border border-[#E6CFC2] bg-[#F4E3D7]"
                  >
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.name}
                      className="sensual-media w-full h-full object-cover"
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-bold text-[#8A4F14] truncate">
                      {lang === 'bn' ? item.moodTagBn : item.moodTagEn}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="text-left block mt-0.5"
                    >
                      <h3 className="en-title text-[22px] text-[#421422] hover:text-[#B31E43] transition-colors">
                        {item.name}
                      </h3>
                    </button>
                    <p className="mt-1 text-[17px] font-bold text-[#B31E43] tabular-nums">
                      {formatBDT(item.price)}
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOrderNow(item)}
                        className="px-4 py-2 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-[13px] font-semibold"
                      >
                        {lang === 'bn' ? 'অর্ডার করুন' : 'Order Now'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        className="text-[13.5px] font-semibold text-[#421422] hover:text-[#B31E43]"
                      >
                        {lang === 'bn' ? 'বিস্তারিত →' : 'Details →'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Article FAQ Section */}
      {article.faqs.length > 0 && (
        <SeoFaqSection
          faqs={article.faqs}
          lang={lang}
          artMural="/src/assets/images/art_journal_whisper_cards.webp"
        />
      )}

      {/* Next Guides */}
      <section className="max-w-[1000px] mx-auto px-5 sm:px-8 py-14">
        <h2 className="font-editorial text-[26px] sm:text-[32px] font-bold text-[#421422] mb-6">
          {lang === 'bn' ? 'আরও পড়ুন' : 'Continue Reading'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherArticles.map((other) => (
            <button
              key={other.slug}
              type="button"
              onClick={() => onSelectArticle(other.slug)}
              className="group satin-card rounded-2xl p-6 text-left flex flex-col justify-between"
            >
              <div>
                <p className="text-[12.5px] font-bold text-[#8A4F14]">
                  {lang === 'bn' ? other.tagBn : other.tagEn}
                </p>
                <h3 className="font-editorial text-[21px] font-bold text-[#421422] group-hover:text-[#B31E43] transition-colors mt-2">
                  {lang === 'bn' ? other.titleBn : other.titleEn}
                </h3>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#B31E43]">
                <span>{lang === 'bn' ? 'পড়ুন' : 'Read Guide'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
