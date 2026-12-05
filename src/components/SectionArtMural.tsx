interface SectionArtMuralProps {
  src: string;
  /** Background tone of the host section so the soft center halo blends seamlessly */
  tone?: 'champagne' | 'blush';
  /** Desktop opacity class (default: 'md:opacity-75') */
  desktopOpacityClass?: string;
  /** Whether to also show a subtle anchored bottom ribbon on tall mobile sections */
  mobileBottomRibbon?: boolean;
}

/**
 * Responsive Fine-Art Mural Framing:
 * - Desktop (md+): Full-bleed edge-framing 16:9 mural with soft radial center halo so copy stays crisp.
 * - Mobile (<md): Renders full-aspect-ratio (non-cropped!) top artwork framing (and optional soft bottom
 *   echo) so the left & right Picasso/Matisse figures remain 100% visible instead of being cropped to the
 *   empty desktop center by `object-cover`.
 */
export function SectionArtMural({
  src,
  tone = 'champagne',
  desktopOpacityClass = 'md:opacity-75',
  mobileBottomRibbon = true,
}: SectionArtMuralProps) {
  const rgb = tone === 'blush' ? '244, 227, 215' : '251, 242, 234';

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
    >
      {/* MOBILE (<md): Uncropped full-width art framing at top & soft bottom echo */}
      <div className="md:hidden absolute inset-x-0 top-0 mural-mobile-top">
        <img
          src={src}
          alt=""
          width={1100}
          height={614}
          loading="lazy"
          decoding="async"
          className="w-full h-auto object-contain opacity-85"
        />
      </div>

      {mobileBottomRibbon && (
        <div className="md:hidden absolute inset-x-0 bottom-0 mural-mobile-bottom">
          <img
            src={src}
            alt=""
            width={1100}
            height={614}
            loading="lazy"
            decoding="async"
            className="w-full h-auto object-contain opacity-75 scale-x-[-1]"
          />
        </div>
      )}

      {/* Soft mobile center veil so typography stays effortlessly readable while top/bottom art shines */}
      <div
        className="md:hidden absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, rgba(${rgb}, 0.08) 0%, rgba(${rgb}, 0.52) 22%, rgba(${rgb}, 0.86) 44%, rgba(${rgb}, 0.86) 62%, rgba(${rgb}, 0.45) 82%, rgba(${rgb}, 0.12) 100%)`,
        }}
      />

      {/* DESKTOP (md+): Full-bleed edge-to-edge gallery framing with luminous center halo */}
      <div className="hidden md:block absolute inset-0 mural-edge-fade">
        <img
          src={src}
          alt=""
          width={1100}
          height={614}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover object-center ${desktopOpacityClass}`}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 60% 78% at 50% 50%, rgba(${rgb}, 0.91) 0%, rgba(${rgb}, 0.58) 58%, rgba(${rgb}, 0.1) 100%)`,
          }}
        />
      </div>
    </div>
  );
}
