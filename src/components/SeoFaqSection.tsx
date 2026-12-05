import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { Language, SeoFaqItem } from '../types/store';

interface SeoFaqSectionProps {
  faqs: SeoFaqItem[];
  lang: Language;
  headingEn?: string;
  headingBn?: string;
  kickerEn?: string;
  kickerBn?: string;
  artMural?: string;
}

export function SeoFaqSection({
  faqs,
  lang,
  headingEn = 'Common Questions Couples Ask',
  headingBn = 'সাধারণ জিজ্ঞাসা ও নির্ভরযোগ্য উত্তর',
  kickerEn = 'Honest Answers',
  kickerBn = 'প্রশ্নোত্তর',
  artMural = '/src/assets/images/art_journal_whisper_cards.webp',
}: SeoFaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!faqs.length) return null;

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 bg-[#FBF2EA] border-t border-[#E6CFC2]">
      {artMural && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none opacity-45 mural-edge-fade"
        >
          <img
            src={artMural}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 62% 80% at 50% 50%, rgba(251, 242, 234, 0.94) 0%, rgba(251, 242, 234, 0.72) 58%, rgba(251, 242, 234, 0.15) 100%)',
            }}
          />
        </div>
      )}

      <div className="relative z-10 max-w-[900px] mx-auto px-5 sm:px-8">
        <div className="text-center mb-10">
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14] mb-2">
            {lang === 'bn' ? kickerBn : kickerEn}
          </p>
          <h2 className="font-editorial text-[30px] sm:text-[40px] font-bold text-[#421422]">
            {lang === 'bn' ? headingBn : headingEn}
          </h2>
        </div>

        <div className="space-y-3.5">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="satin-card rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F4E3D7]/35 transition-colors"
                >
                  <span className="font-editorial text-[19px] sm:text-[21px] font-bold text-[#421422] leading-snug">
                    {lang === 'bn' ? item.qBn : item.qEn}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#B31E43] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-[15.5px] sm:text-[16px] leading-[1.8] text-[#5D303E] border-t border-[#E6CFC2]/60">
                    {lang === 'bn' ? item.aBn : item.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
