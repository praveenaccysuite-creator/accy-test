# Accybooks: accounting software landing page

Next.js 15 (App Router), React 19, Tailwind CSS v4, GSAP 3.13 (ScrollTrigger + SplitText), Lenis smooth scroll.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Where things are

| What | File |
| --- | --- |
| **All text, prices, image URLs** | `src/content/site.ts` (rebrand here) |
| Colors, fonts, radii | `src/app/globals.css` → `@theme` |
| Fonts (Plus Jakarta Sans + Geist Mono, self-hosted) | `src/app/layout.tsx` |
| Sections | `src/components/*.tsx` |
| All animation + smooth scroll | `src/components/Motion.tsx` |
| Newsletter endpoint (connect your email provider) | `src/app/api/subscribe/route.ts` |

## Animations

Sections are server components. They only add `data-*` attributes, and `Motion.tsx` wires them up:

- `data-reveal`: fade/rise on scroll (batched)
- `data-split`: heading words slide up from a mask (SplitText)
- `data-count="750"`: number counts up
- `data-depth="1.4"`: hero card parallax (higher = moves more)
- `data-float`, `data-grow`, `data-bar`: UI widget drift and chart growth

Add the attribute to any element to animate it.

## Performance notes

- GSAP and Lenis are dynamically imported after hydration, so they are not on the critical path.
- The hero image is a local 25 KB WebP with a blur placeholder and `priority`. Hero text uses a CSS entrance (no JS), which keeps LCP fast.
- Fonts are self-hosted by `next/font`, so there is no layout shift.
- Only 5 small client components: Navbar, Pricing toggle, Testimonials slider, Newsletter, Motion.
- `prefers-reduced-motion` disables smooth scroll and all animation.
- Content is never hidden without JS. The reveal styles apply only when the inline script adds `.js`.

## Before launch

1. Replace the placeholder photos. They load from `lh3.googleusercontent.com` (from your HTML file), and those URLs can expire.
   Put your own images in `/public/images/`, point `site.ts` at `/images/...`, and remove `remotePatterns` from `next.config.ts`.
2. Replace the placeholder stats, ratings and testimonials in `site.ts` with real ones.
3. Set `brand.url` in `site.ts` (used for metadata / Open Graph).
4. Connect `/api/subscribe` to your email tool.
