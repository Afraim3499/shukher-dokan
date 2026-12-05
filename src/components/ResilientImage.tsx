import { useState } from 'react';
import { BRAND_LOGO_EMBLEM } from './BrandLogo';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FBF2EA] via-[#F4E3D7] to-[#EED5C8] text-[#B31E43]/80 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <img
          src={BRAND_LOGO_EMBLEM}
          alt=""
          aria-hidden="true"
          className="h-10 w-auto mb-2.5 opacity-85 object-contain"
        />
        <span className="font-editorial text-lg font-semibold text-[#421422]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
