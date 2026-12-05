import { ArrowRight, Lock, Package, ShieldCheck, Sparkles } from 'lucide-react';
import { ART_JOURNAL_WHISPER, COPY, DISCREET_UNBOXING_IMAGE } from '../i18n/translations';
import type { Language, StoreSettings } from '../types/store';
import { ResilientImage } from './ResilientImage';
import { SeoFaqSection } from './SeoFaqSection';

const PRIVACY_FAQS = [
  {
    qEn: 'What exactly is printed on the outside of the Shukher Dokan courier box?',
    qBn: 'সুখের দোকানের কুরিয়ার বক্সের বাইরে ঠিক কী লেখা থাকে?',
    aEn: 'Only your name, address, phone number, and a neutral "Lifestyle Gift" tag. Zero store name, zero logos, and zero mention of intimacy or wellness products anywhere outside.',
    aBn: 'শুধুমাত্র আপনার নাম, ঠিকানা, মোবাইল নম্বর এবং "Lifestyle Gift" লেখা থাকে। বাইরের কোথাও দোকানের নাম বা ভেতরের পণ্যের কোনো উল্লেখ থাকে না।',
  },
  {
    qEn: 'Will the delivery rider know what is inside my parcel?',
    qBn: 'ডেলিভারি রাইডার কি জানতে পারবে ভেতরে কী আছে?',
    aEn: 'No. Every parcel is double-sealed at our Dhaka studio before courier handoff, so neither the courier company nor the rider knows what is inside.',
    aBn: 'একদমই না। আমাদের ঢাকা স্টুডিও থেকেই প্রতিটি পার্সেল ডাবল-সিলড করে পাঠানো হয়—তাই কুরিয়ার বা রাইডার কেউই ভেতরের পণ্য জানে না।',
  },
  {
    qEn: 'Do I need to create an account or verify my email to order?',
    qBn: 'অর্ডার করতে কি অ্যাকাউন্ট বা লগইন করতে হবে?',
    aEn: 'Never. Checkout takes 20 seconds as a guest—no signup, no password, and no saved browsing account trail.',
    aBn: 'কখনোই না। কোনো অ্যাকাউন্ট বা লগইন ছাড়াই মাত্র ২০ সেকেন্ডে গেস্ট অর্ডার করতে পারবেন।',
  },
];

interface PromiseViewProps {
  lang: Language;
  settings: StoreSettings | null;
  onExploreShop: () => void;
}

export function PromiseView({ lang, settings, onExploreShop }: PromiseViewProps) {
  const t = COPY[lang];

  return (
    <div className="golden-silk-canvas min-h-screen">
      <section className="blush-silk-stage border-b border-[#E8D2C5]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A4F14] mb-3">
              <ShieldCheck className="w-4 h-4 text-[#B31E43]" />
              <span>{t.storyKicker}</span>
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#4A1826]">
              {t.storyHeading}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#7C4D5A]">
              {t.storyLead}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-[28px] overflow-hidden border border-[#E8D2C5] bg-[#FFF9F4] shadow-[0_22px_50px_-24px_rgba(130,48,70,0.26)]">
              <ResilientImage
                src={DISCREET_UNBOXING_IMAGE}
                alt="Discreet plain kraft outer box beside luxury crimson-ribbon keepsake box"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="relative overflow-hidden py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none opacity-45 mural-edge-fade"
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
                'radial-gradient(ellipse 68% 84% at 50% 50%, rgba(251, 242, 234, 0.92) 0%, rgba(251, 242, 234, 0.65) 60%, rgba(251, 242, 234, 0.14) 100%)',
            }}
          />
        </div>
        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { num: '01', icon: Package, title: t.pillar1Title, body: t.pillar1Body },
            { num: '02', icon: Sparkles, title: t.pillar2Title, body: t.pillar2Body },
            { num: '03', icon: ShieldCheck, title: t.pillar3Title, body: t.pillar3Body },
            { num: '04', icon: Lock, title: t.pillar4Title, body: t.pillar4Body },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.num} className="satin-card rounded-[24px] p-6 sm:p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-full bg-[#F4E3D7] text-[#B31E43] inline-flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="font-editorial text-2xl text-[#8A4F14]">{item.num}</span>
                </div>
                <h2 className="font-editorial text-2xl font-semibold text-[#4A1826]">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#7C4D5A]">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="pomegranate-glow text-[#FFF9F4] rounded-[28px] p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FFF9F4]">
              {lang === 'bn'
                ? 'অর্ডারের আগে কোনো প্রশ্ন আছে? নির্দ্বিধায় কথা বলুন'
                : 'Have a private question before ordering?'}
            </h2>
            <p className="mt-1.5 text-sm text-[#FCE6DF] tabular-nums">
              {lang === 'bn' ? 'প্রাইভেট হেল্পলাইন ও হোয়াটসঅ্যাপ:' : 'Private Care & WhatsApp:'}{' '}
              <strong className="text-[#FFF9F4]">
                {settings?.helplineNumber || '01711-000000'}
              </strong>
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreShop}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFF9F4] hover:bg-[#FBF2EA] text-[#B31E43] text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <span>{t.heroPrimaryCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      </div>

      <SeoFaqSection
        faqs={PRIVACY_FAQS}
        lang={lang}
        artMural={ART_JOURNAL_WHISPER}
      />
    </div>
  );
}
