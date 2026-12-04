import type { CSSProperties } from "react";
import { footer } from "@/content/site";
import { Icon } from "./ui";

/*
 * Cinematic footer with a curtain reveal.
 *
 * `.footer-curtain` stays in normal flow and clips everything inside it, while `.footer-stage`
 * is fixed to the bottom of the viewport. As the last section scrolls away, the footer is
 * uncovered in place rather than scrolling up with the page. That part is pure CSS (globals.css).
 *
 * Motion.tsx adds the rest through data attributes:
 *   data-footer          scroll trigger for the reveal
 *   data-footer-ambient  light, grid and stars fade up as the curtain lifts (scrubbed)
 *   data-footer-mark     wordmark letters rise from the centre outward (scrubbed)
 *   data-fx="…"          one-shot entrance, each group with its own style and delay:
 *                        title (3D letter flip), actions (pop + icon spin), links (hinge down
 *                        from the centre), socials (spin in), info (slide in), copy (wipe), top
 *                        (elastic rise). Hidden by CSS until the motion layer is ready.
 *   data-magnetic        pill leans toward the pointer and springs back. Entrance animations
 *                        run on a wrapper, so the two never fight over the same transform.
 */

/* Background stars. Seeded, so the server and the browser render identical markup. */
const stars = (() => {
  let seed = 2018;
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: 28 }, (_, i) => {
    const size = rand() > 0.8 ? 3 : 2;
    return {
      key: i,
      accent: i % 3 === 0,
      style: {
        left: `${(rand() * 100).toFixed(2)}%`,
        top: `${(rand() * 100).toFixed(2)}%`,
        width: size,
        height: size,
        animationDelay: `${(-rand() * 6).toFixed(2)}s`,
      } satisfies CSSProperties,
    };
  });
})();

export default function Footer() {
  const year = new Date().getFullYear();
  const tel = footer.phone.replace(/[^\d+]/g, "");

  return (
    <div data-footer className="footer-curtain">
      <footer className="footer-stage">
        {/* Ambient light, grid and stars */}
        <div aria-hidden="true" data-footer-ambient className="absolute inset-0 -z-10">
          <div className="footer-aurora" />
          <div className="footer-grid" />
          {stars.map((s) => (
            <span key={s.key} className="footer-star" data-accent={s.accent || undefined} style={s.style} />
          ))}
        </div>

        {/* Giant wordmark, sized to the stage width by its character count */}
        <div
          aria-hidden="true"
          data-footer-mark
          className="footer-wordmark"
          style={{ "--chars": footer.wordmark.length } as CSSProperties}
        >
          {footer.wordmark}
        </div>

        {/* Main */}
        <div className="footer-main">
          <h2 data-fx="title" className="footer-title">
            {footer.title}
          </h2>

          <nav aria-label="Footer" className="flex flex-col items-center gap-[clamp(1rem,3vh,1.75rem)]">
            <div data-fx="actions" className="flex flex-wrap justify-center gap-2 sm:gap-4">
              {footer.actions.map((a) => (
                <div key={a.label} className="flex">
                  <a
                    href={a.href}
                    data-magnetic
                    className="footer-pill group gap-2 px-4 py-3.5 text-[13.5px] font-semibold min-[400px]:px-5 min-[400px]:text-[14px] sm:gap-2.5 sm:px-9 sm:py-[1.15rem] sm:text-[16px]"
                  >
                    <Icon
                      name={a.icon}
                      className="h-[17px] w-[17px] transition-colors duration-300 sm:h-5 sm:w-5"
                    />
                    {a.label}
                  </a>
                </div>
              ))}
            </div>

            <ul data-fx="links" className="flex max-w-3xl flex-wrap justify-center gap-1.5 min-[400px]:gap-2 sm:gap-x-5 sm:gap-y-3">
              {footer.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    data-magnetic
                    className="footer-pill px-3.5 py-2 text-[12.5px] min-[400px]:px-4 sm:px-7 sm:py-3 sm:text-[14.5px]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul data-fx="socials" aria-label="Social links" className="flex gap-2.5 sm:gap-3.5">
            {footer.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  data-magnetic
                  className="footer-pill h-10 w-10 sm:h-12 sm:w-12"
                >
                  <Icon name={s.icon} className="h-[17px] w-[17px]" strokeWidth={1.7} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-5 px-5 pb-5 sm:px-10 sm:pb-8 md:gap-y-3">
          <div
            data-fx="info"
            className="col-span-2 text-center text-[12px] leading-relaxed sm:text-[13px] md:col-span-1 md:col-start-2 md:text-right"
          >
            <p className="text-white/55">
              {footer.about.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br className="max-sm:hidden" />}
                  {i > 0 && <span className="sm:hidden"> </span>}
                  {line}
                </span>
              ))}
            </p>
            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 font-medium text-white/85 md:justify-end">
              <a href={`tel:${tel}`} className="transition-colors hover:text-white">
                {footer.phone}
              </a>
              <span aria-hidden="true" className="text-white/35">
                •
              </span>
              <a href={`mailto:${footer.email}`} className="transition-colors hover:text-white">
                {footer.email}
              </a>
            </p>
          </div>

          <p
            data-fx="copy"
            className="text-[10px] font-semibold uppercase leading-relaxed tracking-[0.14em] text-white/50 sm:text-[11.5px] sm:tracking-[0.2em] md:row-start-2"
          >
            © {year} {footer.company}. All rights reserved.
          </p>

          <div data-fx="top" className="flex justify-self-end md:row-start-2">
            <a
              href="#top"
              aria-label="Back to top"
              data-magnetic
              className="footer-pill group h-11 w-11 sm:h-12 sm:w-12"
            >
              <Icon name="arrowUp" className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-translate-y-1" strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
