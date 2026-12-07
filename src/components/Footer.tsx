import { Lock } from 'lucide-react';
import type { LegalPageSlug } from '../data/legalPolicies';
import { COPY } from '../i18n/translations';
import type {
  Language,
  ProductCategory,
  RouteView,
  SeoCollectionSlug,
  StoreSettings,
} from '../types/store';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Language;
  settings: StoreSettings | null;
  onNavigate: (view: RouteView, category?: ProductCategory) => void;
  onNavigateCollection: (slug: SeoCollectionSlug) => void;
  onNavigateLegal: (slug: LegalPageSlug) => void;
}

export function Footer({
  lang,
  settings,
  onNavigate,
  onNavigateCollection,
  onNavigateLegal,
}: FooterProps) {
  const t = COPY[lang];

  return (
    <footer className="bg-[#FBF2EA] text-[#421422] border-t border-[#E6CFC2]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Shukher Dokan Home"
              className="inline-block transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B31E43] rounded-lg"
            >
              <BrandLogo variant="footer" />
            </button>
            <p className="mt-3 text-[15px] font-medium text-[#5D303E] leading-relaxed max-w-sm">
              {t.footerTagline}
            </p>
            <p className="mt-4 text-[13.5px] font-bold text-[#8A4F14] tabular-nums">
              bKash / Nagad: {settings?.bkashNumber || '01711-000000'} · Dhaka, Bangladesh
            </p>
            <p className="mt-1.5 text-[13.5px] font-semibold text-[#5D303E]">
              <a
                href="mailto:team@shukherdokan.com"
                className="hover:text-[#B31E43] transition-colors underline decoration-[#D9B9A6] underline-offset-4"
              >
                team@shukherdokan.com
              </a>
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href="https://www.facebook.com/shukherdokan/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Shukher Dokan on Facebook"
                className="inline-flex items-center gap-2 rounded-full border border-[#D9B9A6] bg-[#FFF9F4] px-3.5 py-1.5 text-[13px] font-bold text-[#421422] transition-colors hover:border-[#B31E43] hover:text-[#B31E43]"
              >
                <span aria-hidden="true">f</span>
                <span>{lang === 'bn' ? 'ফেসবুক' : 'Facebook'}</span>
              </a>
              <a
                href="https://www.instagram.com/shukher_dokan/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Shukher Dokan on Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-[#D9B9A6] bg-[#FFF9F4] px-3.5 py-1.5 text-[13px] font-bold text-[#421422] transition-colors hover:border-[#B31E43] hover:text-[#B31E43]"
              >
                <span aria-hidden="true">◎</span>
                <span>{lang === 'bn' ? 'ইনস্টাগ্রাম (@shukher_dokan)' : 'Instagram (@shukher_dokan)'}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#8A4F14]">
              {lang === 'bn' ? 'লাইভ কালেকশন' : 'Shop by Desire'}
            </h3>
            <div className="flex flex-col items-start gap-2.5 text-[14.5px] font-medium text-[#5D303E]">
              <button
                type="button"
                onClick={() => onNavigateCollection('shilajit-honey-bangladesh')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {lang === 'bn' ? 'শিলাজিৎ মধু ও দীর্ঘস্থায়ী সময়' : 'Shilajit Honey & Last Longer'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateCollection('mood-chocolate-her-craving')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {lang === 'bn' ? 'মুড চকলেট ও তার আকাঙ্ক্ষা' : 'Mood Chocolate & Her Craving'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateCollection('foreplay-massage-oils')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {lang === 'bn' ? 'ফোরপ্লে অয়েল ও এডিবল হানি' : 'Foreplay Oils & Edible Silk'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateCollection('couples-fantasy-gift-sets')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {lang === 'bn' ? 'কাপল ফ্যান্টাসি ও হানিমুন বক্স' : 'Fantasy Kits & Honeymoon Boxes'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#8A4F14]">
              {lang === 'bn' ? 'আসন্ন ও জার্নাল' : 'Upcoming & Guides'}
            </h3>
            <div className="flex flex-col items-start gap-2.5 text-[14.5px] font-medium text-[#5D303E]">
              <button
                type="button"
                onClick={() => onNavigateCollection('delay-spray-last-longer')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {lang === 'bn' ? 'ডিলে স্প্রে (শীঘ্রই)' : 'Delay Sprays (Soon)'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateCollection('condoms-lubricants-bangladesh')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {lang === 'bn' ? 'কনডম ও লুব্রিকেন্ট (শীঘ্রই)' : 'Condoms & Lubes (Soon)'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateCollection('honeymoon-nightwear-bangladesh')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {lang === 'bn' ? 'হানিমুন নাইটওয়্যার (শীঘ্রই)' : 'Silk Nightwear (Soon)'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('journal')}
                className="hover:text-[#B31E43] transition-colors font-semibold text-[#B31E43]"
              >
                {t.navJournal}
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#8A4F14]">
              {t.footerCareTitle}
            </h3>
            <div className="flex flex-col items-start gap-2 text-[14.5px] font-medium text-[#5D303E]">
              <button
                type="button"
                onClick={() => onNavigate('promise')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {lang === 'bn' ? '১০০% গোপনীয় ডেলিভারি গাইড' : '100% Discreet Delivery'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('track')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {t.navTrack}
              </button>
              <button
                type="button"
                onClick={() => onNavigateLegal('refund-return-policy')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {lang === 'bn' ? 'রিটার্ন ও রিফান্ড নীতি' : 'Return & Refund Policy'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateLegal('shipping-policy')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {lang === 'bn' ? 'গোপনীয় শিপিং নীতিমালা' : 'Discreet Shipping Policy'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateLegal('privacy-policy')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {lang === 'bn' ? 'গোপনীয়তা নীতিমালা' : 'Privacy Policy'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateLegal('terms-of-service')}
                className="hover:text-[#B31E43] transition-colors"
              >
                {lang === 'bn' ? 'ব্যবহারের শর্তাবলি (১৮+)' : 'Terms of Service (18+)'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateLegal('health-disclaimer')}
                className="hover:text-[#B31E43] transition-colors font-semibold text-[#8A4F14]"
              >
                {lang === 'bn' ? 'স্বাস্থ্য ও বোটানিক্যাল ডিসক্লেইমার' : 'Health & Wellness Disclaimer'}
              </button>
            </div>
            <p className="text-[14px] text-[#5D303E] tabular-nums pt-1">
              {lang === 'bn' ? 'প্রাইভেট হেল্পলাইন:' : 'Private Helpline:'}{' '}
              <strong className="text-[#421422]">
                {settings?.helplineNumber || '01711-000000'}
              </strong>
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('crm')}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#683B49] hover:text-[#B31E43] transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{t.footerCrmLink}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Transparent 18+ & Herbal Wellness Compliance Notice (Google YMYL & Bangladesh DGDA Standard) */}
        <div className="mt-10 rounded-2xl bg-[#FFF9F4]/85 border border-[#E6CFC2] p-4 sm:p-5 text-[13px] leading-relaxed text-[#5D303E]">
          <p>
            <strong className="text-[#421422]">
              {lang === 'bn' ? '১৮+ প্রাপ্তবয়স্ক ও বোটানিক্যাল ওয়েলনেস নোটিশ:' : '18+ Adult Wellness & Botanical Notice:'}
            </strong>{' '}
            {lang === 'bn'
              ? 'সুখের দোকানের সকল পণ্য প্রাকৃতিক লাইফস্টাইল ও পুষ্টি-সহায়ক ওয়েলনেস পণ্য—প্রেসক্রিপশন ওষুধ নয় এবং কোনো রোগ নির্ণয় বা নিরাময়ের দাবি করে না। গর্ভাবস্থা, হৃদরোগ, ডায়াবেটিস বা নিয়মিত ওষুধ সেবন করলে ব্যবহারের আগে চিকিৎসকের পরামর্শ নিন। বাংলাদেশ ডিজিটাল কমার্স নির্দেশিকা ২০২১ অনুসরণে পরিচালিত।'
              : 'All products offered on Shukher Dokan are natural botanical wellness, nutritional, and lifestyle products intended for adults aged 18+—not prescription drugs and not intended to diagnose, treat, cure, or prevent any disease. Consult a registered physician if you have medical conditions, are pregnant/nursing, or take prescription medication. Operated in compliance with Bangladesh Digital Commerce Operation Guidelines 2021.'}{' '}
            <button
              type="button"
              onClick={() => onNavigateLegal('health-disclaimer')}
              className="font-bold text-[#B31E43] hover:underline"
            >
              {lang === 'bn' ? 'বিস্তারিত পড়ুন' : 'Full Disclaimer'}
            </button>
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E6CFC2] flex flex-col sm:flex-row items-center justify-between gap-3 text-[13.5px] font-medium text-[#5D303E]">
          <p>© {new Date().getFullYear()} Shukher Dokan (সুখের দোকান). {t.footerRights}</p>
          <p>Dhaka · Chattogram · Sylhet · 64 Districts of Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
