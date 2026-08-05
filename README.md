# xanshi.net

A sleek, dark-mode landing experience built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- **Animated star-trail background** — long-exposure circular arcs simulating Earth's rotation
- **Coordinates HUD** — live mouse (X, Y) readout in the bottom-right
- **Fluid cursor blob** — glowing overlay that stretches with motion and springs back to a circle
- **RGB animated title** with live local time and moon phase indicators
- **Slide content** that cycles through messages
- **Vertical Next control** along the card edge to advance content
- **Canvas oscilloscope** with smooth frequency transitions (432 Hz base, +200 Hz per slide)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command       | Description              |
| ------------- | ------------------------ |
| `npm run dev` | Start development server |
| `npm run build` | Production build       |
| `npm start`   | Run production server    |
| `npm run lint` | Lint the project        |

## Project Structure

```
app/
  layout.tsx       # Root layout & fonts
  page.tsx         # Main page composition
  globals.css      # Global styles & RGB animations
components/
  StarTrailsBackground.tsx
  MouseProvider.tsx
  FluidCursor.tsx
  CoordinatesTracker.tsx
  GlassCard.tsx
  Header.tsx
  SlideContent.tsx
  NextControl.tsx
  Oscilloscope.tsx
hooks/
  useClock.ts
  useMoonPhase.ts
lib/
  content.ts       # Rich slide content (paragraphs, quotes, bullets, links)
```

## Customization

Edit slides in `lib/content.ts`:

```typescript
{
  id: "home",
  title: "xanshiii",           // optional display name
  quote: "custom status text", // optional Discord-style quote
  paragraphs: [                // displayed as separate paragraphs
    "first paragraph",
    "second paragraph",
  ],
  bullets: ["optional", "list"], // optional bullet points
  links: [                       // optional social/link pills
    { label: "Discord", url: "https://discord.com" },
  ],
}
```
- Tune glass/card styling in `components/GlassCard.tsx`
