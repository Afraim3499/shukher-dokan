import { ArrowRight, Clock, Flame, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getSensoryProfile } from '../i18n/sensoryData';
import { COPY, formatBDT, getCategoryLabel } from '../i18n/translations';
import type { Language, Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface QuickViewModalProps {
  product: Product | null;
  lang: Language;
  onClose: () => void;
  onViewFull: (product: Product) => void;
  onAddToBag: (product: Product, qty: number) => void;
  onOrderNow: (product: Product, qty: number) => void;
}

export function QuickViewModal({
  product,
  lang,
  onClose,
  onViewFull,
  onAddToBag,
  onOrderNow,
}: QuickViewModalProps) {
  const t = COPY[lang];
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const sensory = getSensoryProfile(product.slug, product.imageUrl);
  const isOut = product.stock <= 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#421422]/35 backdrop-blur-[3px]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#FBF2EA] border border-[#E6CFC2] shadow-[0_28px_70px_-20px_rgba(66,20,34,0.35)] grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-[#FFF9F4]/92 border border-[#E6CFC2] inline-flex items-center justify-center text-[#421422] hover:bg-[#B31E43] hover:text-[#FFF9F4] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image Left */}
        <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-[#F4E3D7] overflow-hidden">
          <ResilientImage
            src={product.imageUrl}
            alt={product.name}
            className="sensual-media w-full h-full object-cover"
          />
        </div>

        {/* Details Right */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-wider text-[#B9722A]">
              <Flame className="w-3.5 h-3.5 text-[#B31E43]" />
              <span>
                {getCategoryLabel(product.category, lang)} ·{' '}
                {lang === 'bn' ? sensory.audienceBn : sensory.audienceEn}
              </span>
            </p>

            <h2 className="en-title text-[28px] sm:text-[32px] text-[#421422] mt-1.5">
              {product.name}
            </h2>

            <p className="mt-2.5 text-[15px] text-[#5D303E] leading-relaxed">
              {lang === 'bn' ? product.subtitleBn : product.subtitleEn}
            </p>

            {/* Quick Sensory Strip */}
            <div className="mt-4 rounded-2xl bg-[#FFF9F4] border border-[#E6CFC2] p-3.5 flex flex-wrap items-center justify-between gap-3 text-[13.5px]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#421422]">
                <Clock className="w-4 h-4 text-[#B9722A]" />
                {lang === 'bn' ? sensory.onsetBn : sensory.onsetEn}
              </span>
              <span className="text-[#683B49] font-medium">
                {lang === 'bn' ? sensory.sensationBn : sensory.sensationEn}
              </span>
            </div>

            {/* Price & Qty */}
            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[26px] font-bold text-[#B31E43] tabular-nums">
                  {formatBDT(product.price)}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <span className="text-sm text-[#683B49]/70 line-through tabular-nums">
                    {formatBDT(product.compareAtPrice)}
                  </span>
                )}
              </div>

              <div className="inline-flex items-center border border-[#E6CFC2] rounded-full bg-[#FFF9F4]">
                <button
                  type="button"
                  disabled={qty <= 1}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#421422] disabled:opacity-40"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-bold tabular-nums">{qty}</span>
                <button
                  type="button"
                  disabled={isOut || qty >= product.stock}
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  aria-label="Increase quantity"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#421422] disabled:opacity-40"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-[#E6CFC2]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={isOut}
                onClick={() => {
                  onClose();
                  onOrderNow(product, qty);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#B31E43] hover:bg-[#921636] text-[#FFF9F4] text-[14.5px] font-semibold transition-colors disabled:opacity-45"
              >
                <span>{t.orderNow}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                disabled={isOut}
                onClick={() => {
                  onAddToBag(product, qty);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-full border border-[#E6CFC2] bg-[#FFF9F4] hover:bg-[#F4E3D7] text-[#421422] text-[14.5px] font-semibold transition-colors disabled:opacity-45"
              >
                <Plus className="w-4 h-4" />
                <span>{t.quickAdd}</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 text-[13px]">
              <span className="inline-flex items-center gap-1.5 text-[#236348] font-medium">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                {lang === 'bn' ? '১০০% প্লেইন বক্স · ক্যাশ অন ডেলিভারি' : '100% Plain Box · COD & bKash'}
              </span>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewFull(product);
                }}
                className="font-bold text-[#B31E43] hover:underline whitespace-nowrap"
              >
                {lang === 'bn' ? 'সম্পূর্ণ বিবরণ →' : 'Full Story →'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
