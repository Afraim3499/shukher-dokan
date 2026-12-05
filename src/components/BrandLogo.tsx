interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'emblem';
  discreetMode?: boolean;
  className?: string;
}

export const BRAND_LOGO_FULL = '/src/assets/brand/logo_full.png';
export const BRAND_LOGO_COMPACT = '/src/assets/brand/logo_compact.png';
export const BRAND_LOGO_EMBLEM = '/src/assets/brand/logo_emblem.png';

/**
 * Official Shukher Dokan (সুখের দোকান) Calligraphic Bangla Logo
 * Option 1 — Joyful Embrace Smile & Spark
 */
export function BrandLogo({
  variant = 'header',
  discreetMode = false,
  className = '',
}: BrandLogoProps) {
  // In Discreet Mode, show only the refined standalone emblem + neutral "SD Studio" text
  if (discreetMode && variant === 'header') {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <img
          src={BRAND_LOGO_EMBLEM}
          alt="SD Studio"
          className="h-8 w-auto object-contain select-none"
        />
        <span className="en-title text-[20px] text-[#421422] tracking-tight">
          SD Studio
        </span>
      </span>
    );
  }

  if (variant === 'emblem') {
    return (
      <img
        src={BRAND_LOGO_EMBLEM}
        alt="সুখের দোকান — Shukher Dokan emblem"
        className={`object-contain select-none ${className || 'h-10 w-auto'}`}
      />
    );
  }

  if (variant === 'footer') {
    return (
      <img
        src={BRAND_LOGO_FULL}
        alt="সুখের দোকান — Shukher Dokan"
        className={`h-14 sm:h-16 w-auto object-contain select-none ${className}`}
      />
    );
  }

  // Primary Header Calligraphic Bangla Lockup (সুখের [◡✦] দোকান)
  return (
    <img
      src={BRAND_LOGO_COMPACT}
      alt="সুখের দোকান — Shukher Dokan"
      className={`h-9 sm:h-11 w-auto object-contain select-none ${className}`}
    />
  );
}
