import { Lock } from 'lucide-react';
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
}

export function Footer({
  lang,
  settings,
  onNavigate,
  onNavigateCollection,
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
            <p className="mt-4 text-[13.5px] font-bold text-[#B9722A] tabular-nums">
              bKash / Nagad: {settings?.bkashNumber || '01711-000000'} · Dhaka, Bangladesh
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#B9722A]">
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
            <h3 className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#B9722A]">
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
            <h3 className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#B9722A]">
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

        <div className="mt-12 pt-6 border-t border-[#E6CFC2] flex flex-col sm:flex-row items-center justify-between gap-3 text-[13.5px] font-medium text-[#683B49]">
          <p>© {new Date().getFullYear()} Shukher Dokan. {t.footerRights}</p>
          <p>Dhaka · Chattogram · Sylhet · Nationwide Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
