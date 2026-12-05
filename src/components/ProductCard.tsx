import { Eye, Plus } from 'lucide-react';
import { getSensoryProfile } from '../i18n/sensoryData';
import { COPY, formatBDT, getCategoryLabel } from '../i18n/translations';
import type { Language, Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  lang: Language;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onOrderNow: (product: Product) => void;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({
  product,
  lang,
  onSelect,
  onQuickAdd,
  onOrderNow,
  onQuickView,
}: ProductCardProps) {
  const t = COPY[lang];
  const isOut = product.stock <= 0;
  const subtitle = lang === 'bn' ? product.subtitleBn : product.subtitleEn;
  const categoryLabel = getCategoryLabel(product.category, lang);
  const sensory = getSensoryProfile(product.slug, product.imageUrl);
  const hasSecondary =
    Boolean(sensory.secondaryImageUrl) && sensory.secondaryImageUrl !== product.imageUrl;

  return (
    <article className="group flex flex-col">
      {/* Uncluttered 4:5 Portrait Frame — ZERO badges covering the photograph */}
      <div className="relative aspect-[4/5] w-full rounded-[24px] overflow-hidden bg-[#F4E3D7] border border-[#E6CFC2] transition-all duration-300 ease-out group-hover:shadow-[0_24px_48px_-24px_rgba(179,30,67,0.3)] group-hover:-translate-y-1">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B31E43]"
        >
          <ResilientImage
            src={product.imageUrl}
            alt={`${product.name} — ${categoryLabel}`}
            fallbackTitle={product.name}
            width={538}
            height={720}
            className={`sensual-media w-full h-full object-cover transition-all duration-700 ease-out ${
              hasSecondary ? 'md:group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-105'
            }`}
          />

          {hasSecondary && (
            <ResilientImage
              src={sensory.secondaryImageUrl}
              alt=""
              fallbackTitle={product.name}
              width={538}
              height={720}
              className="sensual-media hidden md:block absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
            />
          )}
        </button>

        {/* Mobile-Visible + Desktop-Hover Quick Actions */}
        {!isOut && (
          <div className="absolute bottom-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2 pointer-events-none">
            {onQuickView ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickView(product);
                }}
                aria-label={lang === 'bn' ? `${product.name} দ্রুত দেখুন` : `Quick view ${product.name}`}
                className="pointer-events-auto opacity-95 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 transition-all duration-300 w-9 h-9 rounded-full bg-[#FFF9F4]/92 backdrop-blur-sm text-[#421422] hover:bg-[#B31E43] hover:text-[#FFF9F4] inline-flex items-center justify-center shadow-md border border-[#E6CFC2]/70"
              >
                <Eye className="w-4 h-4" />
              </button>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickAdd(product);
              }}
              className="pointer-events-auto opacity-95 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 transition-all duration-300 inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[#FFF9F4]/95 backdrop-blur-sm text-[#421422] hover:bg-[#B31E43] hover:text-[#FFF9F4] text-[13px] font-bold shadow-md border border-[#E6CFC2]/70"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.quickAdd}</span>
            </button>
          </div>
        )}
      </div>

      {/* Crisp, Bold, Readable Editorial Caption Below */}
      <div className="pt-4 sm:pt-5 px-1 flex flex-col flex-1">
        <p className="text-[13px] font-bold tracking-wide text-[#8A4F14]">
          {categoryLabel} · {lang === 'bn' ? sensory.onsetBn : sensory.onsetEn}
        </p>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="text-left mt-1.5 focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="en-title text-[24px] sm:text-[26px] text-[#421422] group-hover:text-[#B31E43] transition-colors">
            {product.name}
          </h3>
        </button>

        <p className="mt-2 text-[15px] leading-relaxed text-[#683B49] line-clamp-2 flex-1">
          {subtitle}
        </p>

        <div className="mt-4 pt-3.5 border-t border-[#E6CFC2]/80 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[20px] font-bold text-[#B31E43] tabular-nums">
              {formatBDT(product.price)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-[13.5px] text-[#683B49]/70 line-through tabular-nums">
                {formatBDT(product.compareAtPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={isOut}
            onClick={() => onOrderNow(product)}
            className="text-[14.5px] font-bold text-[#B31E43] hover:text-[#921636] underline-offset-4 hover:underline disabled:opacity-40 whitespace-nowrap py-1"
          >
            {isOut ? t.outOfStock : t.orderNow} →
          </button>
        </div>
      </div>
    </article>
  );
}
