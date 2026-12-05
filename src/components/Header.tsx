import { Eye, EyeOff, Menu, Search, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { COPY } from '../i18n/translations';
import type {
  Language,
  ProductCategory,
  RouteView,
  SeoCollectionSlug,
  StoreSettings,
} from '../types/store';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  lang: Language;
  onToggleLanguage: (next: Language) => void;
  route: RouteView;
  activeCategory: ProductCategory;
  activeCollectionSlug: SeoCollectionSlug | null;
  onNavigate: (view: RouteView, category?: ProductCategory) => void;
  onNavigateCollection: (slug: SeoCollectionSlug) => void;
  bagCount: number;
  onOpenBag: () => void;
  onOpenSearch: () => void;
  discreetMode: boolean;
  onToggleDiscreet: () => void;
  settings: StoreSettings | null;
}

export function Header({
  lang,
  onToggleLanguage,
  route,
  activeCollectionSlug,
  onNavigate,
  onNavigateCollection,
  bagCount,
  onOpenBag,
  onOpenSearch,
  discreetMode,
  onToggleDiscreet,
  settings,
}: HeaderProps) {
  const t = COPY[lang];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const announcement =
    lang === 'bn'
      ? settings?.announcementBn ||
        '১০০% প্লেইন "Lifestyle Gift" পার্সেল · ঢাকায় ২৪ ঘণ্টায় ডেলিভারি · ৩,০০০৳+ অর্ডারে ফ্রি ডেলিভারি'
      : settings?.announcementEn ||
        '100% Plain "Lifestyle Gift" Parcel · 24h Dhaka Dispatch · Free Delivery Over ৳3,000';

  const navItemClass = (isActive: boolean) =>
    `whitespace-nowrap shrink-0 py-1 border-b-2 text-[15.5px] font-semibold transition-colors ${
      isActive
        ? 'text-[#B31E43] border-[#B31E43]'
        : 'text-[#5D303E] border-transparent hover:text-[#421422] hover:border-[#B9722A]'
    }`;

  return (
    <div className="sticky top-0 z-40">
      {!bannerDismissed && (
        <div className="flex items-center justify-center bg-[#F4E3D7] text-[#421422] text-[11.5px] sm:text-[13px] py-1.5 sm:py-2 px-8 sm:px-4 relative border-b border-[#E6CFC2]">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 truncate max-w-full">
            <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B31E43] shrink-0" />
            <p className="truncate font-semibold tracking-wide">{announcement}</p>
          </div>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="absolute right-2 sm:right-4 text-[#683B49] hover:text-[#421422] transition-colors p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="bg-[#FBF2EA]/94 backdrop-blur-md border-b border-[#E6CFC2]/85">
        <div className="max-w-[1320px] mx-auto px-3 sm:px-8 lg:px-12 h-[64px] sm:h-[72px] flex items-center justify-between gap-2 sm:gap-6">
          {/* Left: Official Calligraphic Bangla Logo (সুখের [◡✦] দোকান) */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('home');
            }}
            aria-label="Shukher Dokan Home"
            className="inline-flex items-center py-1 transition-opacity hover:opacity-90 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B31E43] rounded-lg"
          >
            <BrandLogo variant="header" discreetMode={discreetMode} />
          </button>

          {/* Center: Whisper-Quiet 4-Link SEO Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            <button
              type="button"
              onClick={() => onNavigate('shop', 'all')}
              className={navItemClass(route === 'shop')}
            >
              {t.navShop}
            </button>
            <button
              type="button"
              onClick={() => onNavigateCollection('shilajit-honey-bangladesh')}
              className={navItemClass(
                route === 'collection' && activeCollectionSlug === 'shilajit-honey-bangladesh'
              )}
            >
              {t.navLastLonger}
            </button>
            <button
              type="button"
              onClick={() => onNavigateCollection('mood-chocolate-her-craving')}
              className={navItemClass(
                route === 'collection' && activeCollectionSlug === 'mood-chocolate-her-craving'
              )}
            >
              {t.navHerCraving}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('journal')}
              className={navItemClass(route === 'journal' || route === 'article')}
            >
              {t.navJournal}
            </button>
          </nav>

          {/* Right: Instant Search + Privacy Shield + Language Switch + Bag CTA */}
          <div className="flex items-center gap-1.5 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              title={lang === 'bn' ? 'পণ্য ও গাইড খুঁজুন (/)' : 'Search rituals & guides (/)'}
              aria-label={lang === 'bn' ? 'খুঁজুন' : 'Search'}
              className="w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-full border border-[#E6CFC2] bg-transparent text-[#5D303E] hover:border-[#B9722A] hover:text-[#421422] transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onToggleDiscreet}
              title={
                lang === 'bn'
                  ? 'আশেপাশে কেউ থাকলে ছবি হালকা ঝাপসা রাখুন'
                  : 'Soften photos when browsing near others'
              }
              aria-label={discreetMode ? t.discreetModeOn : t.discreetModeOff}
              aria-pressed={discreetMode}
              className={`w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-full border transition-colors ${
                discreetMode
                  ? 'bg-[#B31E43] border-[#B31E43] text-[#FFF9F4]'
                  : 'bg-transparent border-[#E6CFC2] text-[#5D303E] hover:border-[#B9722A] hover:text-[#421422]'
              }`}
            >
              {discreetMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>

            {/* Compact 1-tap language pill on narrow phones, full বাংলা / EN switcher on sm+ */}
            <button
              type="button"
              onClick={() => onToggleLanguage(lang === 'bn' ? 'en' : 'bn')}
              aria-label={lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
              className="sm:hidden px-2 h-8 rounded-full border border-[#E6CFC2] bg-[#FFF9F4] text-[12px] font-bold text-[#B31E43] shrink-0"
            >
              {lang === 'bn' ? 'EN' : 'বাংলা'}
            </button>

            <div
              role="group"
              aria-label="Language switcher"
              className="hidden sm:inline-flex items-center gap-1 text-[13.5px] font-bold text-[#5D303E]"
            >
              <button
                type="button"
                onClick={() => onToggleLanguage('bn')}
                className={`px-1.5 py-1 rounded transition-colors ${
                  lang === 'bn' ? 'text-[#B31E43]' : 'hover:text-[#421422]'
                }`}
              >
                বাংলা
              </button>
              <span aria-hidden="true" className="text-[#D4AC98]">
                /
              </span>
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                className={`px-1.5 py-1 rounded transition-colors ${
                  lang === 'en' ? 'text-[#B31E43]' : 'hover:text-[#421422]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`${t.navBag} (${bagCount})`}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-[13px] sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[34px] sm:min-h-[40px] shadow-[0_10px_24px_-10px_rgba(179,30,67,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B31E43]"
            >
              <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden sm:inline">{t.navBag}</span>
              <span className="tabular-nums font-bold">({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-[#E6CFC2] bg-[#FFF9F4] text-[#421422] shrink-0"
            >
              {mobileOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>

        {/* Clean Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#E6CFC2] bg-[#FFF9F4] px-5 py-4 space-y-1 shadow-lg">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('shop', 'all');
              }}
              className="block w-full text-left px-3.5 py-2.5 text-base font-semibold text-[#421422] hover:bg-[#F4E3D7] rounded-xl"
            >
              {t.navShop}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateCollection('shilajit-honey-bangladesh');
              }}
              className="block w-full text-left px-3.5 py-2.5 text-base font-semibold text-[#421422] hover:bg-[#F4E3D7] rounded-xl"
            >
              {t.navLastLonger}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateCollection('mood-chocolate-her-craving');
              }}
              className="block w-full text-left px-3.5 py-2.5 text-base font-semibold text-[#421422] hover:bg-[#F4E3D7] rounded-xl"
            >
              {t.navHerCraving}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateCollection('foreplay-massage-oils');
              }}
              className="block w-full text-left px-3.5 py-2.5 text-base font-semibold text-[#421422] hover:bg-[#F4E3D7] rounded-xl"
            >
              {lang === 'bn' ? 'ফোরপ্লে ও ম্যাসাজ অয়েল' : 'Foreplay & Massage Oils'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateCollection('couples-fantasy-gift-sets');
              }}
              className="block w-full text-left px-3.5 py-2.5 text-base font-semibold text-[#421422] hover:bg-[#F4E3D7] rounded-xl"
            >
              {t.navGiftSets}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('journal');
              }}
              className="block w-full text-left px-3.5 py-2.5 text-base font-semibold text-[#B31E43] hover:bg-[#F4E3D7] rounded-xl"
            >
              {t.navJournal}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('track');
              }}
              className="block w-full text-left px-3.5 py-2.5 text-base font-semibold text-[#421422] hover:bg-[#F4E3D7] rounded-xl"
            >
              {t.navTrack}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('promise');
              }}
              className="block w-full text-left px-3.5 py-2.5 text-base font-semibold text-[#421422] hover:bg-[#F4E3D7] rounded-xl"
            >
              {t.navPromise}
            </button>
          </div>
        )}
      </header>
    </div>
  );
}
