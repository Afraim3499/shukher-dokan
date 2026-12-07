# Motion Physics, Safe Zones & Remotion Engineering Reference

## 1. Exact `1080×1920` (9:16) Meta Reels Safe Zones

Instagram and Facebook overlay UI chrome on top of Reels. Never place headlines, captions, logos, or prices outside the safe box:

| Zone | Pixel Coordinates (`1080×1920`) | Rule |
| :--- | :--- | :--- |
| **Top Dead Zone** | `y: 0 .. 260` | Keep clear (status bar, Reels header, back icon) |
| **Bottom Dead Zone** | `y: 1440 .. 1920` (`480px`) | Keep clear (page handle, caption preview, audio marquee, CTA) |
| **Right Dead Zone** | `x: 940 .. 1080` (`140px`) | Keep clear (Like, Comment, Share/DM, Save, `...` icons) |
| **Left Margin** | `x: 0 .. 65` | Breathing margin |
| **Primary Hero Safe Box** | **`x: 65..940`, `y: 260..1440`** | Place all headlines, captions, product cards & CTAs here |
| **3:4 Profile Grid Cover Window** | `y: 240 .. 1680` | Keep Frame-0 hook centered so profile grid crops cleanly |

---

## 2. Luxury Easing & Spring Presets (Remotion TypeScript)

```ts
import { Easing, interpolate, spring } from 'remotion';

// Heavy Velvet Luxury Ease (Austin Shaw / Dior-style weighted deceleration)
export const VELVET_EASE = Easing.bezier(0.16, 1, 0.3, 1);

// Snappy Exit (2x faster than entrance)
export const EXIT_EASE = Easing.bezier(0.7, 0, 0.84, 0);

// Smooth Cinema Camera Drift (gentle S-curve)
export const CINEMA_DRIFT = Easing.bezier(0.37, 0, 0.63, 1);

// Controlled Luxury Spring (2% settle, zero cartoonish bounce)
export const LUXURY_SPRING = { damping: 18, stiffness: 110, mass: 1.1 };

// Safe clamped interpolation helper
export const clampInterp = (
  frame: number,
  input: [number, number],
  output: [number, number],
  easing = VELVET_EASE
) =>
  interpolate(frame, input, output, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
```

---

## 3. Shukher Dokan Cinema Palette (Zero Pure Black!)

```ts
export const BRAND = {
  silkCream: '#FBF2EA',
  roseBlush: '#F4E3D7',
  crimson: '#B31E43',
  antiqueGold: '#B9722A',
  champagneGold: '#E6BE8A',
  deepMaroon: '#421422',
  velvetUmber: '#260C14', // Deepest cinema cinema letterbox / night shadow (warm maroon-umber, NEVER #000000)
  warmText: '#FDF6F0',
};
```

---

## 4. Non-Negotiable `remotion-dev/skills` Rules

1. Always read `const { fps, durationInFrames, width, height } = useVideoConfig();` — never hardcode magic frame counts without `Math.round(seconds * fps)`.
2. Every `interpolate()` call MUST include `extrapolateLeft: 'clamp', extrapolateRight: 'clamp'`.
3. Never use raw `<audio>` HTML tags — always use Remotion `<Audio>` with frame-interpolated `volume` fade-ins (`10–15f`) and fade-outs (`15–25f`).
4. Load Bengali Google Fonts with `@remotion/google-fonts/NotoSerifBengali` and `@remotion/google-fonts/HindSiliguri` so headless Chromium blocks frame capture until fonts are 100% loaded.
5. Add subtle continuous motion (`Math.sin(frame / 28) * 4` float or `1.0 → 1.07` Ken Burns scale) on every scene lasting `> 1.5s` so no frame feels static.
