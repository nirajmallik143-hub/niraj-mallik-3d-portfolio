# Niraj Mallik — 3D Developer Portfolio

Portfolio website for **Niraj Mallik**, Founder of **Mallik Group**, independent developer, AI builder, and open-source innovator building directly from a **Xiaomi Redmi 12 (23077RABDC, Android 13)**.

**Core philosophy:** `PROBLEM → SOLVE → SUCCESS` · `P > S = SUCCESS` · `THINK = DO.`

## Tech Stack

- React 19 + TypeScript + Vite
- Three.js (interactive 3D digital planet, Redmi 12 smartphone studio, and project galaxy)
- Tailwind CSS v4
- Lucide Icons
- Progressive Web App (`vite-plugin-pwa`, offline caching, install prompt, PNG icons)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Unit Tests & Type Check

```bash
npx --yes tsx --test src/utils/portfolioLogic.test.ts
npm run lint
```

## Production Build

```bash
npm run build
npm run preview
```

## Redmi 12 Performance & Accessibility Notes

- **Rendering mode switcher** in the hero strip lets visitors choose `Balanced 3D`, `Redmi 12 Saver` (1x pixel ratio, reduced particle count, no shadows), or `2D Fallback` (zero WebGL usage).
- Low-memory devices (`navigator.deviceMemory <= 4`) default automatically to `Redmi 12 Saver`.
- Honors `prefers-reduced-motion`, handles `webglcontextlost`, and provides a complete non-WebGL accessible project grid and gallery.
- Zero external image hosts are referenced; generated images are bundled locally.

## Deployment (Optional)

The built `dist/` folder can be deployed to Vercel, Netlify, or GitHub Pages when you are ready:

- **Vercel CLI**: `vercel --prod`
- **Netlify**: Publish directory `dist`, build command `npm run build`

No API keys are required by this application.
