import { ArrowLeft, Check, FileCheck2, MessageCircle, ShieldCheck } from 'lucide-react';
import { LEGAL_PAGE_SLUGS, LEGAL_PAGES, type LegalPageSlug } from '../data/legalPolicies';
import type { Language, StoreSettings } from '../types/store';

interface LegalPageViewProps {
  slug: LegalPageSlug;
  lang: Language;
  settings: StoreSettings | null;
  onSelectLegal: (slug: LegalPageSlug) => void;
  onBackHome: () => void;
}

export function LegalPageView({
  slug,
  lang,
  settings,
  onSelectLegal,
  onBackHome,
}: LegalPageViewProps) {
  const page = LEGAL_PAGES[slug];
  const cleanWa = (settings?.whatsappNumber || '8801711000000').replace(/[^\d]/g, '');
  const waCareUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    lang === 'bn'
      ? `আসসালামু আলাইকুম Shukher Dokan! "${page.titleBn}" বিষয়ে আমার একটি প্রশ্ন আছে।`
      : `Hello Shukher Dokan! I have a quick question regarding your ${page.titleEn}.`
  )}`;

  return (
    <div className="golden-silk-canvas min-h-screen">
      {/* Clean Editorial Header */}
      <section className="blush-silk-stage border-b border-[#E6CFC2]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5D303E] hover:text-[#B31E43] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'bn' ? 'হোম পেজে ফিরে যান' : 'Back to Shukher Dokan'}</span>
          </button>

          <p className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14]">
            <ShieldCheck className="w-4 h-4 text-[#B31E43]" />
            <span>{lang === 'bn' ? page.badgeBn : page.badgeEn}</span>
          </p>

          <h1 className="font-editorial text-[32px] sm:text-[46px] font-bold text-[#421422] mt-2 leading-tight max-w-3xl">
            {lang === 'bn' ? page.titleBn : page.titleEn}
          </h1>

          <p className="mt-4 text-[16px] sm:text-[17px] text-[#5D303E] leading-relaxed max-w-2xl">
            {lang === 'bn' ? page.introBn : page.introEn}
          </p>

          <p className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF9F4] border border-[#E6CFC2] text-[13px] font-semibold text-[#236348]">
            <FileCheck2 className="w-4 h-4 shrink-0" />
            <span>{lang === 'bn' ? page.lastUpdatedBn : page.lastUpdatedEn}</span>
          </p>
        </div>
      </section>

      {/* Sidebar Switcher + Structured Legal Body */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div className="satin-card rounded-[24px] p-5 space-y-2">
            <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#8A4F14] px-2 pb-1">
              {lang === 'bn' ? 'আইনি ও আস্থা নীতিমালা' : 'Legal & Trust Center'}
            </p>
            {LEGAL_PAGE_SLUGS.map((itemSlug) => {
              const item = LEGAL_PAGES[itemSlug];
              const active = itemSlug === slug;
              return (
                <button
                  key={itemSlug}
                  type="button"
                  onClick={() => onSelectLegal(itemSlug)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-[14.5px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#B31E43] text-[#FFF9F4]'
                      : 'text-[#421422] hover:bg-[#F4E3D7]'
                  }`}
                >
                  {lang === 'bn' ? item.badgeBn : item.badgeEn}
                </button>
              );
            })}
          </div>

          <div className="rounded-[24px] bg-[#FFF9F4] border border-[#E6CFC2] p-5 space-y-3">
            <p className="text-[13px] font-bold text-[#421422]">
              {lang === 'bn' ? 'ব্যবসায়িক ও কমপ্লায়েন্স ডেস্ক' : 'Compliance & Care Desk'}
            </p>
            <p className="text-[13.5px] text-[#5D303E] leading-relaxed">
              {lang === 'bn'
                ? 'সুখের দোকান (Shukher Dokan) — ঢাকা, বাংলাদেশ। অর্ডার, রিফান্ড বা তথ্য মুছে ফেলার জন্য সরাসরি গোপনীয় হোয়াটসঅ্যাপে যোগাযোগ করুন।'
                : 'Shukher Dokan Lifestyle & Botanical Studio — Dhaka, Bangladesh. Reach our private WhatsApp desk for refunds, replacements, or data removal requests.'}
            </p>
            <a
              href={waCareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#236348] hover:bg-[#1B4E38] text-[#FFF9F4] text-[13.5px] font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{lang === 'bn' ? 'প্রাইভেট কেয়ারে মেসেজ দিন' : 'Message Compliance Desk'}</span>
            </a>
          </div>
        </aside>

        <article className="lg:col-span-8 space-y-6">
          {page.sections.map((section, idx) => (
            <section key={idx} className="satin-card rounded-[26px] p-6 sm:p-8 space-y-4">
              <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold text-[#421422]">
                {lang === 'bn' ? section.headingBn : section.headingEn}
              </h2>
              <ul className="space-y-3">
                {(lang === 'bn' ? section.pointsBn : section.pointsEn).map((pt, i) => (
                  <li key={i} className="flex items-start gap-3 text-[15.5px] leading-relaxed text-[#5D303E]">
                    <Check className="w-4 h-4 text-[#B31E43] shrink-0 mt-1.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
