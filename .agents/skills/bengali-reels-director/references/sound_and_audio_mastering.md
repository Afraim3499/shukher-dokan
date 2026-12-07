# Sound Design, Bangla Voiceover & Audio Mastering Reference

## 1. Randy Thom's "Write for Sound" Checklist for Shukher Dokan

Before animating a story Reel, map 4 sonic layers:
1. **Voiceover (Narration):** Warm, unhurried, intimate Dhaka Bangla (slightly slower cadence `-8%` to `-10%` rate for emotional luxury).
2. **Ambient Bed (Room Tone / Mood):** Soft Rhodes / felt-piano warm chord pad in D-minor / F-major7 + gentle Dhaka monsoon rain whisper.
3. **Story Foley SFX (Emotional Anchors):** Quiet laptop keyboard clicks (office), soft ceramic/spoon clink (dinner), slow ticking clock (11:15 PM), crisp dark-chocolate snap / velvet box slide (product reveal), soft antique gold shimmer chime (CTA).
4. **Silence / Breath Pause:** Drop the office/kitchen noise cleanly for `0.35s` right before the emotional turn — silence makes the warm candlelit entrance feel twice as intimate.

---

## 2. Voiceover Providers (Modular — Zero Lock-In!)

### Default Free Engine: Microsoft Neural Bangladesh Bengali (`edge-tts`)
- **Female (Intimate / Warm):** `bn-BD-NabanitaNeural` (recommended `rate="-8%"`, `pitch="-2Hz"`)
- **Male (Calm / Caring Husband POV):** `bn-BD-PradeepNeural` (recommended `rate="-6%"`, `pitch="-3Hz"`)
- Emits exact **`WordBoundary`** millisecond timestamps (`Offset`, `Duration`) natively → saved as `captions.json` for frame-synced kinetic Bangla captions!

### Optional Upgrade Engine: ElevenLabs Direct API (`ELEVENLABS_API_KEY`)
- Can be enabled anytime without rewriting any Remotion code by placing `ELEVENLABS_API_KEY` in local gitignored `.env` and passing `--provider elevenlabs`.
- Uses `POST https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps` (`model_id: "eleven_multilingual_v2"` or `"eleven_v3"`) to receive both `.mp3` audio AND character/word alignment timestamps directly inside Antigravity!
- Also supports ElevenLabs Sound Effects API (`POST https://api.elevenlabs.io/v1/sound-generation`) for custom hyper-real Foley if desired later.

---

## 3. Social Media Mastering Targets (Meta Reels Standard)

| Parameter | Target | Why |
| :--- | :--- | :--- |
| **Integrated Loudness** | **−14 LUFS** | Prevents Instagram/Facebook harsh limiter compression |
| **True Peak Ceiling** | **−1.0 dBTP** (`0.89` linear) | Zero digital clipping on mobile phone speakers |
| **Sample Rate / Bitrate** | **48 kHz · AAC 256 kbps** | Crisp voice sibilance & warm low-end |
| **Music Ducking Under VO** | **−18 dB to −22 dB** | Keeps whispered Bangla narration effortless to hear without headphones |
| **Fade-In / Fade-Out** | `0.3s` in / `0.8s` out | Zero pops or abrupt digital cuts |
