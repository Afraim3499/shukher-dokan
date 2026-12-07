import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Eye,
  Flame,
  HeartPulse,
  Leaf,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { getProductWellnessProfile } from '../data/productNutrition';
import { SEO_COLLECTIONS } from '../data/seoCollections';
import { getSensoryProfile } from '../i18n/sensoryData';
import { COPY, DISCREET_UNBOXING_IMAGE, formatBDT, getCategoryLabel } from '../i18n/translations';
import {
  categoryToCollectionSlug,
  normalizeCategory,
  parseHighlights,
  type Language,
  type Product,
  type ProductReview,
} from '../types/store';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';
import { SectionArtMural } from './SectionArtMural';
import { SeoFaqSection } from './SeoFaqSection';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  lang: Language;
  onBack: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product, quantity: number) => void;
  onAddPair?: (items: Product[]) => void;
  onQuickView?: (product: Product) => void;
  onOpenHealthDisclaimer?: () => void;
  onOrderNow: (product: Product, quantity: number) => void;
}

const SMART_PAIR_MAP: Record<string, string> = {
  'himalayan-gold-shilajit-resin': 'couple-mood-dark-chocolate',
  'couple-mood-dark-chocolate': 'edible-warming-massage-oil',
  'edible-warming-massage-oil': 'bite-me-slowly-date-night-box',
  'bite-me-slowly-date-night-box': 'edible-warming-massage-oil',
  'in-perfect-sync-couple-duo': 'edible-warming-massage-oil',
  'shukher-night-trio-box': 'himalayan-gold-shilajit-resin',
};

function getDeliveryDates(lang: Language) {
  const fmt = new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-US', {
    month: 'short',
    day: 'numeric',
  });
  const now = new Date();
  const addDays = (d: number) => {
    const dt = new Date(now);
    dt.setDate(dt.getDate() + d);
    return fmt.format(dt);
  };
  return {
    dhakaDate: addDays(1),
    outsideStart: addDays(2),
    outsideEnd: addDays(4),
  };
}

export function ProductDetailView({
  product,
  allProducts,
  lang,
  onBack,
  onSelectProduct,
  onAddToBag,
  onAddPair,
  onQuickView,
  onOpenHealthDisclaimer,
  onOrderNow,
}: ProductDetailViewProps) {
  const t = COPY[lang];
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'ingredients' | 'delivery'>('overview');
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [plainBoxOpen, setPlainBoxOpen] = useState(false);
  const [liveReviews, setLiveReviews] = useState<ProductReview[]>([]);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [revAlias, setRevAlias] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revBody, setRevBody] = useState('');
  const [revOrderCode, setRevOrderCode] = useState('');
  const [revPhone, setRevPhone] = useState('');
  const [revSubmitting, setRevSubmitting] = useState(false);
  const [revNotice, setRevNotice] = useState('');

  useEffect(() => {
    let active = true;
    fetch(`/api/products/${encodeURIComponent(product.slug)}/reviews`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (active && Array.isArray(data)) setLiveReviews(data);
      })
      .catch(() => {
        // Ignore review fetch error
      });
    return () => {
      active = false;
    };
  }, [product.slug]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (revBody.trim().length < 8) return;
    setRevSubmitting(true);
    setRevNotice('');
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          displayAlias: revAlias.trim() || (lang === 'bn' ? 'দম্পতি · ঢাকা' : 'Verified Couple · Dhaka'),
          rating: revRating,
          body: revBody.trim(),
          orderCode: revOrderCode.trim(),
          customerPhone: revPhone.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRevNotice(data.error || 'Could not submit review.');
        return;
      }
      setRevBody('');
      setRevAlias('');
      setRevOrderCode('');
      setRevPhone('');
      setReviewFormOpen(false);
      setRevNotice(
        lang === 'bn'
          ? 'ধন্যবাদ! আপনার গোপন রিভিউটি যাচাইয়ের জন্য গৃহীত হয়েছে।'
          : 'Thank you! Your anonymous review has been submitted for approval.'
      );
    } catch {
      setRevNotice('Network error submitting review.');
    } finally {
      setRevSubmitting(false);
    }
  };

  const sensory = getSensoryProfile(product.slug, product.imageUrl);
  const wellness = getProductWellnessProfile(product.slug);
  const gallery = Array.from(
    new Set([product.imageUrl, sensory.secondaryImageUrl].filter(Boolean))
  );

  useEffect(() => {
    setActiveImgIdx(0);
    setQuantity(1);
  }, [product.id]);

  const isOut = product.stock <= 0;
  const maxQty = Math.max(1, product.stock);
  const subtitle = lang === 'bn' ? product.subtitleBn : product.subtitleEn;
  const highlights = parseHighlights(
    lang === 'bn' ? product.highlightsBn : product.highlightsEn
  );
  const description = lang === 'bn' ? product.descriptionBn : product.descriptionEn;
  const ingredients = lang === 'bn' ? product.ingredientsBn : product.ingredientsEn;
  const usage = lang === 'bn' ? product.usageBn : product.usageEn;
  const nightSteps = lang === 'bn' ? sensory.nightStepsBn : sensory.nightStepsEn;

  const related = allProducts
    .filter((p) => p.id !== product.id && p.isActive)
    .slice(0, 3);

  const preferredPairSlug = SMART_PAIR_MAP[product.slug];
  const pairPartner =
    allProducts.find((p) => p.slug === preferredPairSlug && p.isActive && p.stock > 0) ||
    allProducts.find((p) => p.id !== product.id && p.isActive && p.stock > 0) ||
    null;
  const pairTotal = pairPartner ? product.price + pairPartner.price : product.price;
  const deliveryDates = getDeliveryDates(lang);

  const scrollToReviews = () => {
    const el = document.getElementById('verified-reviews');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const matchedColSlug = categoryToCollectionSlug(normalizeCategory(product.category));
  const matchedCollection = matchedColSlug ? SEO_COLLECTIONS[matchedColSlug] : null;
  const pdpArtMural =
    matchedCollection?.sectionArtMural || '/src/assets/images/art_botanical_embrace_bg.webp';
  const pdpFaqs = matchedCollection?.faqs || [];

  return (
    <div className="golden-silk-canvas">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 pb-28 md:pb-24">
        {/* Clean Breadcrumb */}
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[#7C4D5A] mb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 hover:text-[#B31E43] transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.pdpBackToShop}</span>
          </button>
          <span aria-hidden="true">/</span>
          <span>{getCategoryLabel(product.category, lang)}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#4A1826] font-medium truncate">{product.name}</span>
        </div>

        {/* Airy Split Editorial PDP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Multi-Angle Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <div className="aspect-[4/5] rounded-[28px] overflow-hidden border border-[#E8D2C5] bg-[#F4E3D7] shadow-[0_24px_56px_-26px_rgba(130,48,70,0.26)]">
              <ResilientImage
                src={gallery[activeImgIdx] || product.imageUrl}
                alt={product.name}
                fallbackTitle={product.name}
                loading="eager"
                className="sensual-media w-full h-full object-cover"
              />
            </div>

            {gallery.length > 1 && (
              <div className="flex items-center gap-3">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    className={`w-20 h-24 rounded-2xl overflow-hidden border-2 transition-all bg-[#F4E3D7] ${
                      idx === activeImgIdx
                        ? 'border-[#B31E43] ring-2 ring-[#B31E43]/20'
                        : 'border-[#E8D2C5] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={imgUrl}
                      alt={`${product.name} view ${idx + 1}`}
                      className="sensual-media w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Sleek, Unhurried Purchase Column */}
          <div className="lg:col-span-6 lg:pt-4 space-y-7">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14]">
                <Flame className="w-4 h-4 text-[#B31E43]" />
                <span>{lang === 'bn' ? sensory.audienceBn : sensory.audienceEn}</span>
              </p>

              <h1 className="en-title text-[36px] sm:text-[46px] text-[#421422] mt-2.5">
                {product.name}
              </h1>

              {/* Clickable Verified Rating Anchor */}
              <button
                type="button"
                onClick={scrollToReviews}
                className="mt-2.5 inline-flex items-center gap-2 text-[14px] font-semibold text-[#5D303E] hover:text-[#B31E43] transition-colors"
              >
                <span className="inline-flex items-center gap-0.5 text-[#8A4F14]">
                  <Star className="w-4 h-4 fill-[#8A4F14]" />
                  <span className="font-bold text-[#421422]">4.9</span>
                </span>
                <span aria-hidden="true" className="text-[#D4AC98]">·</span>
                <span className="underline underline-offset-4 decoration-[#E6CFC2] hover:decoration-[#B31E43]">
                  {lang === 'bn'
                    ? `${sensory.reviews.length}+ যাচাইকৃত বাংলাদেশি দম্পতির মতামত`
                    : `${sensory.reviews.length}+ Verified Bangladeshi Couple Reviews`}
                </span>
              </button>

              <p className="mt-3.5 text-[16.5px] font-medium text-[#5D303E] leading-relaxed max-w-xl">
                {subtitle}
              </p>
            </div>

            {/* Price & Availability */}
            <div className="pb-6 border-b border-[#E8D2C5] flex flex-wrap items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-semibold text-[#B31E43] tabular-nums">
                  {formatBDT(product.price)}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <>
                    <span className="text-base text-[#7C4D5A]/65 line-through tabular-nums">
                      {formatBDT(product.compareAtPrice)}
                    </span>
                    <span className="text-xs font-semibold text-[#2B6E52] tabular-nums">
                      {lang === 'bn'
                        ? `সাশ্রয় ${formatBDT(product.compareAtPrice - product.price)}`
                        : `Save ${formatBDT(product.compareAtPrice - product.price)}`}
                    </span>
                  </>
                )}
              </div>

              <span
                className={`text-sm font-medium tabular-nums ${
                  isOut ? 'text-[#B31E43]' : 'text-[#2B6E52]'
                }`}
              >
                {isOut ? t.outOfStock : `${t.inStock} (${product.stock})`}
              </span>
            </div>

            {/* Quantity & High-Grace Purchase Controls */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#4A1826]">{t.pdpQuantity}</span>
                <div className="inline-flex items-center border border-[#E8D2C5] rounded-full bg-[#FFF9F4]">
                  <button
                    type="button"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 inline-flex items-center justify-center text-[#4A1826] hover:bg-[#F4E3D7] disabled:opacity-40 rounded-l-full"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-semibold tabular-nums text-[#4A1826]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    disabled={isOut || quantity >= maxQty}
                    onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                    aria-label="Increase quantity"
                    className="w-10 h-10 inline-flex items-center justify-center text-[#4A1826] hover:bg-[#F4E3D7] disabled:opacity-40 rounded-r-full"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  disabled={isOut}
                  onClick={() => onOrderNow(product, quantity)}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-sm sm:text-base font-semibold transition-colors disabled:opacity-45 disabled:cursor-not-allowed min-h-[52px] shadow-[0_14px_30px_-12px_rgba(179,30,67,0.55)]"
                >
                  <span>{t.orderNow}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  disabled={isOut}
                  onClick={() => onAddToBag(product, quantity)}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-[#E8D2C5] bg-[#FFF9F4] hover:bg-[#F4E3D7] text-[#4A1826] text-sm sm:text-base font-medium transition-colors disabled:opacity-45 disabled:cursor-not-allowed min-h-[52px]"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.quickAdd}</span>
                </button>
              </div>

              {/* Live Dynamic Delivery ETA Box */}
              <div className="rounded-2xl bg-[#FFF9F4] border border-[#E6CFC2] p-4 space-y-2.5">
                <div className="flex items-start gap-2.5 text-[14px] text-[#421422]">
                  <Truck className="w-4 h-4 text-[#B31E43] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {lang === 'bn'
                        ? `ঢাকায় পৌঁছাবে: আগামীকাল (${deliveryDates.dhakaDate}) · ঢাকার বাইরে: ${deliveryDates.outsideStart}–${deliveryDates.outsideEnd}`
                        : `Dhaka Delivery: Tomorrow (${deliveryDates.dhakaDate}) · Outside Dhaka: ${deliveryDates.outsideStart}–${deliveryDates.outsideEnd}`}
                    </p>
                    <p className="text-[13px] text-[#5D303E]">
                      {lang === 'bn'
                        ? 'ক্যাশ অন ডেলিভারি (COD) · বিকাশ · নগদ · ৩,০০০৳+ অর্ডারে ফ্রি ডেলিভারি'
                        : 'Cash on Delivery (COD) · bKash · Nagad · Free nationwide over ৳3,000'}
                    </p>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-[#E6CFC2]/70 flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
                  <span className="inline-flex items-center gap-1.5 text-[#236348] font-semibold">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    {lang === 'bn'
                      ? '১০০% প্লেইন "Lifestyle Gift" বক্স'
                      : '100% Plain "Lifestyle Gift" Box'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPlainBoxOpen(true)}
                    className="inline-flex items-center gap-1 text-[13px] font-bold text-[#B31E43] hover:underline"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'বক্সের ছবি দেখুন' : 'See Plain Box'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Clean Editorial Highlights */}
            {highlights.length > 0 && (
              <div className="pt-6 border-t border-[#E6CFC2]">
                <h2 className="font-sans text-[15px] font-bold text-[#421422] mb-3.5">
                  {t.pdpHighlightsTitle}
                </h2>
                <ul className="space-y-3">
                  {highlights.map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[15px] font-medium text-[#5D303E]">
                      <Check className="w-4 h-4 text-[#B31E43] shrink-0 mt-1" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 1-Tap "Complete Tonight's Pair" Smart AOV Bundle */}
            {!isOut && pairPartner && (
              <div className="rounded-[24px] bg-[#F4E3D7]/70 border border-[#E6CFC2] p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-wider text-[#8A4F14]">
                    <Sparkles className="w-3.5 h-3.5 text-[#B31E43]" />
                    <span>
                      {lang === 'bn'
                        ? 'আজ রাতের পরিপূর্ণ জুটি'
                        : 'Complete Tonight’s Pair'}
                    </span>
                  </p>
                  {pairTotal >= 3000 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#236348] text-[#FFF9F4] text-[11.5px] font-bold">
                      {lang === 'bn' ? 'ফ্রি ডেলিভারি!' : 'FREE Delivery!'}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-16 h-20 rounded-xl overflow-hidden border border-[#E6CFC2] bg-[#FFF9F4] shrink-0">
                    <ResilientImage
                      src={pairPartner.imageUrl}
                      alt={pairPartner.name}
                      className="sensual-media w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold text-[#5D303E]">
                      {lang === 'bn' ? 'এর সাথে একসাথে নিন:' : 'Pairs beautifully with:'}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(pairPartner)}
                      className="text-left block"
                    >
                      <h3 className="en-title text-[20px] text-[#421422] hover:text-[#B31E43] truncate">
                        {pairPartner.name}
                      </h3>
                    </button>
                    <p className="text-[13.5px] text-[#683B49] line-clamp-1">
                      {lang === 'bn' ? pairPartner.moodTagBn : pairPartner.moodTagEn}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E6CFC2]">
                  <div>
                    <p className="text-[12px] text-[#683B49] font-medium">
                      {lang === 'bn' ? 'দুটো একসাথে মোট' : 'Both together'}
                    </p>
                    <p className="text-[20px] font-bold text-[#B31E43] tabular-nums">
                      {formatBDT(pairTotal)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (onAddPair) {
                        onAddPair([product, pairPartner]);
                      } else {
                        onAddToBag(product, 1);
                        onAddToBag(pairPartner, 1);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-[13.5px] font-semibold transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{lang === 'bn' ? 'জুটি ব্যাগে যোগ করুন' : 'Add Both to Bag'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Breathing Sensory Profile & 3-Step Joyful Guide Band Over Topic Abstract Mural */}
        <section className="relative overflow-hidden mt-16 rounded-[30px] blush-silk-stage border border-[#E6CFC2] p-6 sm:p-10 space-y-8">
          <SectionArtMural
            src={pdpArtMural}
            tone="blush"
            desktopOpacityClass="md:opacity-60"
            mobileBottomRibbon={true}
          />
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pb-8 border-b border-[#E6CFC2]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8A4F14] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {lang === 'bn' ? 'কখন উপভোগ করবেন' : 'Timing'}
              </p>
              <p className="font-editorial text-2xl font-semibold text-[#4A1826] mt-1.5">
                {lang === 'bn' ? sensory.onsetBn : sensory.onsetEn}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8A4F14]">
                {lang === 'bn' ? 'অনুভূতি' : 'How It Feels'}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#4A1826] mt-1.5 leading-snug">
                {lang === 'bn' ? sensory.sensationBn : sensory.sensationEn}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8A4F14]">
                {lang === 'bn' ? 'আকাঙ্ক্ষার উষ্ণতা' : 'Warmth & Pull'}
              </p>
              <div className="flex items-center gap-2 mt-3">
                {[1, 2, 3, 4, 5].map((level) => (
                  <span
                    key={level}
                    className={`w-6 h-2 rounded-full ${
                      level <= sensory.intensity ? 'bg-[#B31E43]' : 'bg-[#E6CFC2]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A4F14]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? '৩ ধাপের আনন্দময় ব্যবহারবিধি' : '3-Step Joyful Evening Guide'}</span>
            </p>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
              {nightSteps.map((stepText, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#FFF9F4]/85 border border-[#E8D2C5] p-5"
                >
                  <span className="font-editorial text-2xl text-[#8A4F14]">0{idx + 1}</span>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#4A1826]">
                    {stepText}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HEALTH BENEFITS, VITAMINS, MINERALS & NUTRITION PROFILE (E-E-A-T & TRANSPARENCY) */}
        <section className="mt-12 satin-card rounded-[30px] p-6 sm:p-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E6CFC2]">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.12em] text-[#8A4F14]">
                <HeartPulse className="w-4 h-4 text-[#B31E43]" />
                <span>
                  {lang === 'bn'
                    ? 'স্বাস্থ্য উপকারিতা, ভিটামিন ও পুষ্টিগুণ'
                    : 'Health Benefits, Vitamins & Nutrition Profile'}
                </span>
              </p>
              <h2 className="font-editorial text-[28px] sm:text-[36px] font-bold text-[#421422] mt-1.5">
                {lang === 'bn'
                  ? 'আপনার শরীরের জন্য ভেতরে যা রয়েছে'
                  : 'What Nourishes Your Body Inside'}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EEF6F0] border border-[#CBE2D2] text-[13px] font-bold text-[#236348] self-start md:self-end">
              <Leaf className="w-4 h-4 shrink-0" />
              <span>{lang === 'bn' ? wellness.servingLabelBn : wellness.servingLabelEn}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Key Wellness Benefits + Vitamins & Bio-Actives */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="font-sans text-[15px] font-bold text-[#421422] mb-3">
                  {lang === 'bn' ? 'প্রধান স্বাস্থ্য ও ওয়েলনেস উপকারিতা' : 'Key Health & Wellness Benefits'}
                </h3>
                <ul className="space-y-2.5">
                  {(lang === 'bn' ? wellness.benefitsBn : wellness.benefitsEn).map((benefit, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#5D303E]"
                    >
                      <Check className="w-4 h-4 text-[#236348] shrink-0 mt-1" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-sans text-[15px] font-bold text-[#421422] mb-3">
                  {lang === 'bn'
                    ? 'ভিটামিন, খনিজ ও সক্রিয় বোটানিক্যাল উপাদান'
                    : 'Vitamins, Minerals & Active Bio-Compounds'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {wellness.vitaminsAndActives.map((nut, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-[#FBF2EA] border border-[#E6CFC2] p-4 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[14.5px] font-bold text-[#421422]">
                          {lang === 'bn' ? nut.nameBn : nut.nameEn}
                        </p>
                      </div>
                      <p className="text-[12.5px] font-bold text-[#8A4F14]">
                        {lang === 'bn' ? nut.amountBn : nut.amountEn}
                      </p>
                      <p className="text-[13.5px] text-[#5D303E] leading-snug">
                        {lang === 'bn' ? nut.roleBn : nut.roleEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Clean Nutrition / Purity Facts Table + Allergen & YMYL Disclaimer */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-[24px] bg-[#FBF2EA] border border-[#E6CFC2] p-5 sm:p-6">
                <h3 className="font-editorial text-[22px] font-bold text-[#421422] pb-3 border-b border-[#E6CFC2]">
                  {wellness.kind === 'edible'
                    ? lang === 'bn'
                      ? 'পুষ্টি ও বিশুদ্ধতা তথ্য'
                      : 'Nutrition & Purity Facts'
                    : lang === 'bn'
                    ? 'বিশুদ্ধতা ও ফর্মুলা মান'
                    : 'Purity & Formula Profile'}
                </h3>
                <dl className="divide-y divide-[#E6CFC2]/80 mt-2">
                  {wellness.nutritionFacts.map((row, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between gap-3 text-[14.5px]">
                      <dt className="text-[#5D303E] font-medium">
                        {lang === 'bn' ? row.labelBn : row.labelEn}
                      </dt>
                      <dd className="font-bold text-[#421422] tabular-nums text-right">
                        {lang === 'bn' ? row.valueBn : row.valueEn}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-2xl bg-[#FFF9F4] border border-[#E6CFC2] p-4 space-y-2">
                <p className="inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-wider text-[#8A4F14]">
                  <AlertCircle className="w-4 h-4 text-[#B31E43] shrink-0" />
                  <span>{lang === 'bn' ? 'সতর্কতা ও নিরাপদ ব্যবহার' : 'Safety & Wellness Notice'}</span>
                </p>
                <p className="text-[13.5px] leading-relaxed text-[#5D303E]">
                  {lang === 'bn' ? wellness.safetyNoteBn : wellness.safetyNoteEn}
                </p>
                {onOpenHealthDisclaimer && (
                  <button
                    type="button"
                    onClick={onOpenHealthDisclaimer}
                    className="text-[13px] font-bold text-[#B31E43] hover:underline"
                  >
                    {lang === 'bn'
                      ? 'সম্পূর্ণ স্বাস্থ্য ও বোটানিক্যাল ডিসক্লেইমার পড়ুন →'
                      : 'Read Full Health & Wellness Disclaimer →'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Tabbed Deep-Dive + Verified BD Couple Notes */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 satin-card rounded-[28px] p-6 sm:p-8">
            <div
              role="tablist"
              className="flex flex-wrap gap-2 border-b border-[#E8D2C5] pb-4 mb-6"
            >
              {(
                [
                  ['overview', t.pdpTabOverview],
                  ['ingredients', t.pdpTabIngredients],
                  ['delivery', t.pdpTabDelivery],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === key}
                  onClick={() => setActiveTab(key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    activeTab === key
                      ? 'bg-[#B31E43] text-[#FFF9F4]'
                      : 'text-[#7C4D5A] hover:text-[#4A1826] hover:bg-[#F4E3D7]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {activeTab === 'overview' && (
              <div className="text-base leading-[1.85] text-[#4A1826]/90">
                <p>{description}</p>
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#4A1826] mb-2">
                    {t.pdpIngredientsHeading}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#7C4D5A]">
                    {ingredients}
                  </p>
                </div>
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#4A1826] mb-2">
                    {t.pdpUsageHeading}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#7C4D5A]">
                    {usage}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'delivery' && (
              <ul className="space-y-3.5 text-sm sm:text-base text-[#7C4D5A]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2B6E52] shrink-0 mt-1" />
                  <span>{t.pdpDeliveryPolicy1}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2B6E52] shrink-0 mt-1" />
                  <span>{t.pdpDeliveryPolicy2}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#2B6E52] shrink-0 mt-1" />
                  <span>{t.pdpDeliveryPolicy3}</span>
                </li>
              </ul>
            )}
          </div>

          <div id="verified-reviews" className="lg:col-span-5 satin-card rounded-[28px] p-6 sm:p-8 scroll-mt-24">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A4F14]">
                  {lang === 'bn' ? 'সন্তুষ্ট দম্পতিদের মতামত' : 'Verified Couple Notes'}
                </p>
                <h3 className="font-editorial text-2xl font-semibold text-[#4A1826] mt-1">
                  {lang === 'bn' ? 'বাংলাদেশি দম্পতিদের অভিজ্ঞতা' : 'Shared Happiness'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setReviewFormOpen((v) => !v);
                  setRevNotice('');
                }}
                className="px-3.5 py-1.5 rounded-full border border-[#E6CFC2] bg-[#FFF9F4] hover:bg-[#B31E43] text-[#4A1826] hover:text-[#FFF9F4] text-xs font-bold transition-colors shrink-0"
              >
                {reviewFormOpen
                  ? lang === 'bn'
                    ? 'বন্ধ করুন'
                    : 'Close'
                  : lang === 'bn'
                  ? 'গোপন রিভিউ লিখুন'
                  : 'Write Anonymous Note'}
              </button>
            </div>

            {revNotice && (
              <div className="mt-3 rounded-xl bg-[#EEF6F0] border border-[#CBE2D2] px-3.5 py-2.5 text-xs font-semibold text-[#236348]">
                {revNotice}
              </div>
            )}

            {reviewFormOpen && (
              <form
                onSubmit={handleReviewSubmit}
                className="mt-4 rounded-2xl bg-[#FFF9F4] border border-[#E6CFC2] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#4A1826]">
                    {lang === 'bn' ? 'রেটিং' : 'Rating'}
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRevRating(n)}
                        className="p-0.5"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            n <= revRating
                              ? 'fill-[#B9722A] text-[#B9722A]'
                              : 'text-[#E6CFC2]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  value={revAlias}
                  onChange={(e) => setRevAlias(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'ছদ্মনাম ও শহর (যেমন: দম্পতি · ধানমন্ডি)'
                      : 'Anonymous alias & city (e.g. Couple · Dhanmondi)'
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#E6CFC2] bg-[#FBF2EA] text-xs text-[#4A1826]"
                />
                <textarea
                  required
                  rows={3}
                  value={revBody}
                  onChange={(e) => setRevBody(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'আপনার অভিজ্ঞতা লিখুন (আপনার আসল নাম কখনোই প্রকাশিত হবে না)...'
                      : 'Share your honest experience (your real name is never shown)...'
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#E6CFC2] bg-[#FBF2EA] text-xs text-[#4A1826]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={revOrderCode}
                    onChange={(e) => setRevOrderCode(e.target.value)}
                    placeholder={lang === 'bn' ? 'অর্ডার কোড (ঐচ্ছিক)' : 'Order code (optional)'}
                    className="px-3 py-1.5 rounded-lg border border-[#E6CFC2] bg-[#FBF2EA] text-[11px] uppercase font-mono text-[#4A1826]"
                  />
                  <input
                    type="tel"
                    value={revPhone}
                    onChange={(e) => setRevPhone(e.target.value)}
                    placeholder={lang === 'bn' ? 'মোবাইল (যাচাইয়ের জন্য)' : 'Phone (for verified badge)'}
                    className="px-3 py-1.5 rounded-lg border border-[#E6CFC2] bg-[#FBF2EA] text-[11px] text-[#4A1826]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={revSubmitting}
                  className="w-full py-2 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-xs font-bold disabled:opacity-50"
                >
                  {revSubmitting
                    ? '...'
                    : lang === 'bn'
                    ? 'গোপন মতামত পাঠান'
                    : 'Submit Anonymous Review'}
                </button>
              </form>
            )}

            <div className="mt-5 space-y-4">
              {liveReviews.map((rev) => (
                <blockquote
                  key={`db-${rev.id}`}
                  className="rounded-2xl bg-[#FFF9F4] border border-[#CBE2D2] p-4"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-[#B9722A] text-[#B9722A]" />
                      ))}
                    </div>
                    {rev.isVerified && (
                      <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#236348]">
                        ✓ {lang === 'bn' ? 'যাচাইকৃত ক্রেতা' : 'Verified Buyer'}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-[#4A1826]">“{rev.body}”</p>
                  <footer className="mt-2.5 text-xs font-semibold text-[#B31E43]">
                    {rev.displayAlias}
                  </footer>
                </blockquote>
              ))}
              {sensory.reviews.map((rev, i) => (
                <blockquote
                  key={i}
                  className="rounded-2xl bg-[#FBF2EA] border border-[#E8D2C5] p-4"
                >
                  <p className="text-sm leading-relaxed text-[#4A1826]">
                    “{lang === 'bn' ? rev.quoteBn : rev.quoteEn}”
                  </p>
                  <footer className="mt-3 text-xs font-semibold text-[#B31E43]">
                    {lang === 'bn' ? rev.authorBn : rev.authorEn} ·{' '}
                    <span className="font-normal text-[#7C4D5A]">
                      {lang === 'bn' ? rev.cityBn : rev.cityEn}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>

        {/* Related Rituals */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-editorial text-3xl font-bold text-[#421422] mb-8">
              {t.pdpRelatedTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  lang={lang}
                  onSelect={onSelectProduct}
                  onQuickAdd={(p) => onAddToBag(p, 1)}
                  onQuickView={onQuickView}
                  onOrderNow={(p) => onOrderNow(p, 1)}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Product-Specific SEO FAQ Band */}
      {pdpFaqs.length > 0 && (
        <SeoFaqSection
          faqs={pdpFaqs}
          lang={lang}
          artMural="/src/assets/images/art_journal_whisper_cards.webp"
        />
      )}

      {/* Inline 1-Tap Plain-Box Preview Modal */}
      {plainBoxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div
            onClick={() => setPlainBoxOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-[#421422]/35 backdrop-blur-[3px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'bn' ? 'প্লেইন ডেলিভারি বক্স প্রিভিউ' : 'Plain box preview'}
            className="relative z-10 w-full max-w-lg rounded-[28px] bg-[#FBF2EA] border border-[#E6CFC2] shadow-[0_28px_70px_-20px_rgba(66,20,34,0.35)] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setPlainBoxOpen(false)}
              aria-label="Close plain box preview"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-[#FFF9F4]/92 border border-[#E6CFC2] inline-flex items-center justify-center text-[#421422] hover:bg-[#B31E43] hover:text-[#FFF9F4]"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="aspect-[16/10] bg-[#F4E3D7] overflow-hidden">
              <ResilientImage
                src={DISCREET_UNBOXING_IMAGE}
                alt="Plain unbranded kraft outer parcel next to luxury crimson-ribbon box inside"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-4">
              <p className="inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-wider text-[#236348]">
                <Package className="w-4 h-4" />
                <span>{lang === 'bn' ? 'ঠিক এভাবেই আপনার হাতে পৌঁছাবে' : 'Exactly How Your Parcel Arrives'}</span>
              </p>
              <h3 className="font-editorial text-[24px] font-bold text-[#421422]">
                {lang === 'bn'
                  ? 'বাইরে একদম সাধারণ বক্স, ভেতরে প্রিমিয়াম গিফট'
                  : 'Plain Kraft Box Outside. Luxury Keepsake Inside.'}
              </h3>
              <ul className="space-y-2 text-[14.5px] text-[#5D303E]">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#236348] shrink-0 mt-0.5" />
                  <span>
                    {lang === 'bn'
                      ? 'প্রেরকের নাম: শুধুমাত্র "Lifestyle Studio" (কোনো পণ্যের নাম নেই)'
                      : 'Sender label: "Lifestyle Studio" only (zero product names or hints)'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#236348] shrink-0 mt-0.5" />
                  <span>
                    {lang === 'bn'
                      ? 'পার্সেলের ধরন: "Lifestyle Gift" — রাইডার বা দারোয়ান কিছুই বুঝতে পারবে না'
                      : 'Courier tag: "Lifestyle Gift" — riders, guards, or family never know'}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#236348] shrink-0 mt-0.5" />
                  <span>
                    {lang === 'bn'
                      ? 'বাসা বা অফিসে ক্যাশ অন ডেলিভারি (COD) বা বিকাশে নিশ্চিন্তে রিসিভ করুন'
                      : 'Safely receive at home or office with Cash on Delivery or bKash'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Slim Mobile Sticky Purchase Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FFF9F4]/95 backdrop-blur-md border-t border-[#E6CFC2] px-4 py-2.5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-[#683B49] truncate max-w-[170px]">{product.name}</p>
          <p className="text-base font-bold text-[#B31E43] tabular-nums">
            {formatBDT(product.price * quantity)}
          </p>
        </div>
        <button
          type="button"
          disabled={isOut}
          onClick={() => onOrderNow(product, quantity)}
          className="px-6 py-2.5 rounded-full bg-[#B31E43] text-[#FFF9F4] text-sm font-semibold disabled:opacity-45 whitespace-nowrap"
        >
          {t.orderNow}
        </button>
      </div>
    </div>
  );
}
