# Film Director Master Syllabus (18 Masters & 22-Shot Blueprint Standard)

> **MANDATORY DIRECTING LAW FOR SHUKHER DOKAN:**
> Never make a flat 4-shot tripod cartoon. Every narrative animated Reel (`30–55s`) MUST be directed like a **real theatrical short film** with **16–24 distinct camera setups** (`1.5s–2.8s` average shot length), multi-angle character acting, B-roll inserts, 3-layer parallax depth, J/L-cut audio bridges, and a deliberate Kelvin lighting Color Script.

---

## 1. The 6-Module Master Directing Canon

### Module 1 — Camera Grammar & Shot Scales (Steven Katz *Shot by Shot*, Mascelli *Five C's*, Kenworthy *Master Shots*, Marcos Mateu-Mestre *Framed Ink*)
- **Rotate Shot Scales Purposefully:** `EWS` (Establishing world) → `WS` (Full body + negative space) → `MS` (Waist-up action) → `OTS` (Over-the-Shoulder intimacy) → `CU` (Face acting) → `ECU` (Hands, eyes, watch, boiling pot, chocolate snap!).
- **180° Axis & Motivated Movement:** Keep characters facing each other consistently across dialogue cuts; only push the camera in when emotional intimacy or tension rises.
- **Angle Psychology:** High-angle = overwhelmed/exhausted; eye-level = warmth/equality; low-angle = dignity/reveal; doorway frame-within-a-frame = crossing emotional thresholds (Bong Joon-ho).

### Module 2 — Blocking, Entrances & 3-Layer Depth (Mackendrick *On Film-Making*, Lumet *Making Movies*, Bruce Block *Visual Story*, Spielberg *Oner*)
- **Characters ENTER through space:** Never teleport characters onto screen. Show a doorway silhouette stepping across light, footsteps approaching, or a foreground curtain parting.
- **3-Layer Parallax Depth:** Every wide/medium shot MUST separate:
  1. **Foreground (`1.3×` parallax + soft blur):** window raindrops, blurred cup/jar, bedpost, sheer curtain, or character's shoulder.
  2. **Midground (`1.0×` sharp):** Hero acting & props.
  3. **Background (`0.75×` parallax):** Dhaka skyline, kitchen wall/clock, glowing doorway, bedside lamp.
- **Spielberg Face Push-In:** On the emotional realization beat (e.g., wife seeing her husband's care), hold a slow push-in CU showing a 3-stage expression shift (surprised blink → eyebrow tension melting → touched smile + blush).

### Module 3 — Animated Acting & Living Environments (Ed Hooks *Acting for Animators*, Walt Stanchfield *Drawn to Life*, Satyajit Ray *Charulata*, Hayao Miyazaki *Ma*, Akira Kurosawa)
- **Animate the THOUGHT, Not the Pose:** Eyes dart `4–6 frames` BEFORE the head turns; eyebrows shift before lips move; shoulders drop before a sigh leaves the mouth.
- **Silhouette & Subtext (Ray + Stanchfield):** Slumped exhaustion vs. lifted radiant warmth must read in silhouette alone.
- ***Ma* (Intentional Silence):** Insert `1.2s–1.8s` of quiet stillness (rain + faint lamp hum, ZERO voice!) right before Act III's emotional turn so the climax lands 3× harder.
- **Weather as Emotion (Kurosawa):** Rain streaks (mental pressure) → rising steam (domestic fatigue) → calm stillness → rising golden candlelight dust (release & romance).

### Module 4 — Kinetic B-Roll Inserts, Match Cuts & Audio Bridges (Edgar Wright, Pixar *Up*, Walter Murch)
- **Edgar Wright Micro-Cut B-Roll (`0.6s–1.4s`):** Replace long static "working/cooking" shots with crisp ECU insert bursts (*typing fingers → `99+` notifications → spinning clock → gas flame ignition → tap turning off → light switch click → dark chocolate snap!*).
- **Pixar Graphic Match Cuts:** Link scenes via matching shapes (e.g., top-down round office tea cup → top-down round steaming curry pot → round glowing bedside lamp).
- **Walter Murch J-Cuts & L-Cuts:** Start next scene's Foley (`0.5s–0.8s`) BEFORE the visual cut (J-Cut) so audio glues every scene seamlessly.

### Module 5 — Pixar Color Script (Lighting Temperature Arc)
- **Act I (Office Pressure):** Cool rainy slate-blue + pale monitor glow (`5600K`).
- **Act II (Domestic Heat):** Heavy warm amber kitchen tungsten + steam (`3600K`).
- **Act III (11 PM Quiet Exhaustion):** Dim muted indigo-maroon shadows (`2800K`) with large negative space.
- **Act IV (Care + Bite Me Slowly Magic):** Radiant golden candlelight + velvet crimson bloom (`2200K`).

### Module 6 — Non-Robotic Cinema Audio (ElevenLabs Official SDK)
- **NEVER use robotic `edge-tts` for dramatic cinema Reels.**
- Use `video-studio/scripts/elevenlabs-cinema.mjs` (backed by gitignored root `.env` `ELEVENLABS_API_KEY`):
  - **Voice Acting:** `eleven_v4` (`languageCode: "bn"`, premade voices `EXAVITQu4vr4xnSDxMaL` Sarah / `JBFqnCBsd6RMkjVDRZzb` George, `stability: 0.35`, inline cues `[sighs]`, `[whispers]`, `[warmly]`, plus `previousText`/`nextText` request stitching).
  - **Foley SFX:** `eleven_text_to_sound_v3` for authentic rain, keyboard clacks, stove sizzle, clock ticks, footsteps, lamp click, velvet box slide, and dark chocolate snap.
  - **Film Score:** `music_v2_5` (`music.compose` or `music.videoToMusic`) for bespoke zero-copyright cinema music.
- **Visual-First Restraint:** Let camera acting, B-roll, Foley, and music carry 70%+ of the film; keep spoken Bangla lines short, poetic, and whispered like real Bengali cinema (Satyajit Ray style!).
