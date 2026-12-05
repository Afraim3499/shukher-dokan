import { useState } from 'react';
import { BRAND_LOGO_EMBLEM } from './BrandLogo';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  width?: number;
  height?: number;
  fetchPriority?: 'high' | 'low' | 'auto';
  srcSet?: string;
  sizes?: string;
}

function toOptimizedSrc(url: string): string {
  if (!url) return url;
  return url.replace(/^(\/src\/assets\/images\/.+)\.jpg$/i, '$1.webp');
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
  width,
  height,
  fetchPriority,
  srcSet,
  sizes,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = toOptimizedSrc(src);

  if (!resolvedSrc || failed) {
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
          width={140}
          height={131}
          loading="lazy"
          decoding="async"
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
      src={resolvedSrc}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={loading === 'eager' ? 'sync' : 'async'}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
