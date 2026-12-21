# Babygirl 2026

A mobile-first, 8-slide scroll story celebrating 2026 and three years together.

## Setup

```bash
npm install
npm run dev
npm run build
```

## Adding Photos & Audio

1. **Photos** (`public/images/`):
   - `up-1.jpg` ... `up-4.jpg`: Milestone photos on Slide 3 (4:5 portrait, >= 800px wide, JPEG/WebP).
   - `us-1.jpg`, `us-2.jpg`: Optional square candids on Slide 6.
   - `letter.jpg`: Optional small square portrait on Slide 7 (omitted gracefully if missing).
   - Missing milestone/candid files automatically display a warm gradient placeholder.

2. **Audio** (`public/audio/`):
   - Place a looping track at `public/audio/song.mp3` (recommended <= 5 MB).
   - Playback starts muted by default and fades in when tapping **tap to begin** or the top-right mute button.
   - If the file is missing, the mute button renders in a disabled state.

3. **Copy**:
   - All text, stats, image paths, and audio settings live in `src/content.ts`.

## Deploy to Vercel

`vercel.json` is already configured for the Vite static build (`dist/`), immutable asset caching, and safe `404` handling for optional media files.

```bash
npm run build
npx vercel --prod
```

Or push to GitHub/GitLab/Bitbucket and import the repository directly in Vercel.

## Pre-Send Checklist

- [ ] Test on an actual phone in portrait mode (iOS Safari / Android Chrome)
- [ ] Verify vertical scroll-snap and ensure no horizontal overflow
- [ ] Confirm audio starts on hero tap and mute button toggles cleanly
- [ ] Replace photo placeholders in `public/images/`
- [ ] Read Slide 7 aloud to verify wording
- [ ] Test all 5 easter eggs (ups heart tap, kintsugi midpoint dot, "Babygirl" flip, end heart confetti, long-press signature)
- [ ] Test with OS `prefers-reduced-motion` enabled
