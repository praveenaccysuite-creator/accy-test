"use client";

import { useEffect } from "react";

/**
 * Motion layer: Lenis smooth scroll + GSAP ScrollTrigger / SplitText.
 *
 * - Loaded with dynamic import after hydration, so GSAP and Lenis are not on the critical
 *   path. The page is fully readable before this runs.
 * - Purely attribute-driven: sections stay as server components and just add data-* hooks:
 *     data-reveal       fade + rise in on scroll (batched)
 *     data-popup        scale from 0 to 100%; "lead" plays first, the rest follow
 *     data-split        heading words slide up from a mask
 *     data-count        number counts up from 0
 *     data-hero-cards / data-depth   hero card parallax
 *     data-hero-col     hero showcase columns drift "down" / "up" (lg+ only)
 *     data-hero-bg, data-cta-bg      background parallax
 *     data-float        gentle scroll-linked drift
 *     data-grow / data-bar           chart bars grow in
 *     data-footer / data-footer-ambient / data-footer-mark   footer curtain build-up (scrubbed)
 *     data-fx           footer entrance, one style per group (see Footer.tsx)
 *     data-magnetic     pill leans toward the pointer (fine pointers only)
 * - prefers-reduced-motion: no smooth scroll and no animation; content is shown immediately.
 */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;

    // The footer is fixed under a clipping wrapper (curtain reveal), so the browser can't scroll a
    // keyboard-focused footer link into view on its own. Jump to the end of the page instead.
    const footerWrap = document.querySelector<HTMLElement>("[data-footer]");
    const onFooterFocus = (e: FocusEvent) => {
      if (!footerWrap || !(e.target as Element).matches(":focus-visible")) return;
      if (footerWrap.getBoundingClientRect().bottom > window.innerHeight + 1) {
        window.scrollTo({ top: root.scrollHeight, behavior: "instant" });
      }
    };
    footerWrap?.addEventListener("focusin", onFooterFocus);
    const offFooterFocus = () => footerWrap?.removeEventListener("focusin", onFooterFocus);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      root.classList.remove("js");
      return offFooterFocus;
    }

    let cleanup = () => {};
    let cancelled = false;

    (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }, { SplitText }, { default: Lenis }] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("gsap/SplitText"),
          import("lenis"),
        ]);
        if (cancelled) return;

        gsap.registerPlugin(ScrollTrigger, SplitText);

        /* ---------- Smooth scroll ---------- */
        const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, autoRaf: false });
        lenis.on("scroll", ScrollTrigger.update);
        const raf = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        // In-page anchor links go through Lenis so they ease instead of jumping.
        const onClick = (e: MouseEvent) => {
          if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
          const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
          if (!a) return;
          const hash = a.getAttribute("href") ?? "#";
          e.preventDefault();
          if (hash === "#") return;
          const target = hash === "#top" ? 0 : document.querySelector<HTMLElement>(hash);
          if (target === null) return;
          lenis.scrollTo(target, { offset: -90, duration: 1.4 });
          history.replaceState(null, "", hash);
        };
        document.addEventListener("click", onClick);

        /* ---------- Animations ---------- */
        const mm = gsap.matchMedia();
        const ctx = gsap.context(() => {
          // Reveal on scroll, batched for performance
          ScrollTrigger.batch("[data-reveal]", {
            start: "top 88%",
            once: true,
            onEnter: (els) =>
              gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
          });

          // About only: heading scales 0 → 100 first, then the cards follow. No fade.
          const about = document.querySelector("#about");
          if (about) {
            const lead = about.querySelector("[data-popup='lead']");
            const cards = about.querySelectorAll("[data-popup]:not([data-popup='lead'])");
            const popup = gsap.timeline({
              scrollTrigger: { trigger: about, start: "top 78%", once: true },
            });
            if (lead) {
              popup.fromTo(lead, { scale: 0 }, { scale: 1, duration: 0.85, ease: "power3.out" });
            }
            if (cards.length) {
              popup.fromTo(
                cards,
                { scale: 0 },
                { scale: 1, duration: 0.75, ease: "power3.out", stagger: 0.12 },
                lead ? "-=0.35" : 0,
              );
            }
          }

          // Split headings: words rise out of a mask
          gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
            SplitText.create(el, {
              type: "words",
              mask: "words",
              autoSplit: true,
              onSplit: (self) =>
                gsap.from(self.words, {
                  yPercent: 110,
                  duration: 1,
                  ease: "expo.out",
                  stagger: 0.045,
                  scrollTrigger: { trigger: el, start: "top 88%", once: true },
                }),
            });
          });

          // Counters
          gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
            const end = Number(el.dataset.count) || 0;
            const state = { v: 0 };
            el.textContent = "0";
            gsap.to(state, {
              v: end,
              duration: 1.8,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
              onUpdate: () => {
                el.textContent = Math.round(state.v).toLocaleString("en-US");
              },
            });
          });

          // Hero: background zoom + card parallax by depth
          const hero = document.querySelector("[data-hero]");
          if (hero) {
            const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
            gsap.to("[data-hero-bg]", { scale: 1.12, ease: "none", scrollTrigger: st });
            gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((el) => {
              const depth = Number(el.dataset.depth) || 1;
              gsap.to(el, { y: -90 * depth, ease: "none", scrollTrigger: st });
            });
            // The showcase grid is display:none below lg, so only animate it where it is shown.
            mm.add("(min-width: 1024px)", () => {
              gsap.to("[data-hero-col='down']", { y: 140, ease: "none", scrollTrigger: st });
              gsap.to("[data-hero-col='up']", { y: -140, ease: "none", scrollTrigger: st });
            });
          }

          // CTA background parallax
          const ctaBg = document.querySelector("[data-cta-bg]");
          if (ctaBg) {
            gsap.fromTo(
              ctaBg,
              { yPercent: -6 },
              { yPercent: 6, ease: "none", scrollTrigger: { trigger: "[data-cta]", start: "top bottom", end: "bottom top", scrub: true } },
            );
          }

          // Gentle drift on floating UI cards
          gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el) => {
            gsap.fromTo(
              el,
              { y: 24 },
              { y: -24, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } },
            );
          });

          // Charts grow in
          const charts = new Set(gsap.utils.toArray<HTMLElement>("[data-grow]").map((b) => b.parentElement?.parentElement));
          charts.forEach((chart) => {
            if (!chart) return;
            gsap.from(chart.querySelectorAll("[data-grow]"), {
              scaleY: 0,
              duration: 1,
              ease: "expo.out",
              stagger: 0.06,
              scrollTrigger: { trigger: chart, start: "top 90%", once: true },
            });
          });
          gsap.utils.toArray<HTMLElement>("[data-bar]").forEach((bar) => {
            gsap.from(bar, {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.2,
              ease: "expo.out",
              scrollTrigger: { trigger: bar, start: "top 92%", once: true },
            });
          });

          // Idle bob on the logo hub
          gsap.to("[data-spin-slow]", { y: -6, duration: 2, ease: "sine.inOut", repeat: -1, yoyo: true });

          // Footer. While the curtain lifts, the ambient light comes up and the wordmark's letters
          // rise from the centre outward, both tied to the scroll. Once most of the footer is
          // uncovered, the content plays a one-shot entrance, each group in its own style and
          // at its own moment. Scrolling back up rewinds it quickly so it plays again next time.
          if (footerWrap) {
            const lift = (start: string, end = "bottom bottom") => ({ trigger: footerWrap, start, end, scrub: 1.2 });
            const one = (sel: string) => footerWrap.querySelector<HTMLElement>(sel);
            const kids = (sel: string) => Array.from(one(sel)?.children ?? []);

            gsap.fromTo(
              "[data-footer-ambient]",
              { opacity: 0 },
              { opacity: 1, ease: "none", scrollTrigger: lift("top bottom", "top 35%") },
            );

            const mark = one("[data-footer-mark]");
            if (mark) {
              const { chars } = SplitText.create(mark, { type: "chars", charsClass: "footer-char" });
              gsap.fromTo(mark, { y: "8vh", scale: 0.92 }, { y: 0, scale: 1, ease: "power1.out", scrollTrigger: lift("top 85%") });
              gsap.fromTo(
                chars,
                { yPercent: 115, opacity: 0 },
                {
                  yPercent: 0,
                  opacity: 1,
                  ease: "power2.out",
                  stagger: { each: 0.09, from: "center" },
                  scrollTrigger: lift("top 85%"),
                },
              );
            }

            const title = one("[data-fx='title']");
            const titleChars = title ? SplitText.create(title, { type: "words,chars", charsClass: "footer-char" }).chars : [];

            // CSS keeps [data-fx] hidden until here; the start states below take over in the same frame.
            gsap.set("[data-fx]", { opacity: 1 });

            const tl = gsap.timeline({ paused: true });
            tl
              // Title: letters flip up out of the baseline, one after another
              .fromTo(
                titleChars,
                { yPercent: 120, rotateX: -100, opacity: 0, transformPerspective: 600, transformOrigin: "50% 100%" },
                { yPercent: 0, rotateX: 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: 0.03 },
                0,
              )
              // Primary buttons pop in with overshoot; their icons spin into place just after
              .fromTo(
                kids("[data-fx='actions']"),
                { y: 40, scale: 0.6, opacity: 0 },
                { y: 0, scale: 1, opacity: 1, duration: 1, ease: "back.out(1.7)", stagger: 0.12 },
                0.4,
              )
              .fromTo(
                one("[data-fx='actions']")?.querySelectorAll("svg") ?? [],
                { rotate: -180, scale: 0 },
                { rotate: 0, scale: 1, duration: 0.9, ease: "back.out(2.2)", stagger: 0.12 },
                0.55,
              )
              // Link pills swing down on a top hinge, from the centre outward
              .fromTo(
                kids("[data-fx='links']"),
                { rotateX: -90, y: -10, opacity: 0, transformPerspective: 500, transformOrigin: "50% 0%" },
                { rotateX: 0, y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: { each: 0.07, from: "center" } },
                0.7,
              )
              // Social icons spin in
              .fromTo(
                kids("[data-fx='socials']"),
                { scale: 0, rotate: -135, opacity: 0 },
                { scale: 1, rotate: 0, opacity: 1, duration: 0.8, ease: "back.out(2)", stagger: 0.08 },
                0.95,
              )
              // About text and contact slide in from the right
              .fromTo(
                kids("[data-fx='info']"),
                { x: 32, opacity: 0 },
                { x: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.12 },
                1.05,
              )
              // Copyright is wiped on, left to right
              .fromTo(
                one("[data-fx='copy']"),
                { clipPath: "inset(0% 100% 0% 0%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power2.inOut" },
                1.1,
              )
              // Back-to-top bounces up last
              .fromTo(
                one("[data-fx='top']"),
                { y: 60, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.4, ease: "elastic.out(1, 0.5)" },
                1.3,
              );

            ScrollTrigger.create({
              trigger: footerWrap,
              start: "top 30%",
              onEnter: () => {
                tl.timeScale(1).play();
              },
              onLeaveBack: () => {
                tl.timeScale(2.5).reverse();
              },
            });
          }

          // Magnetic pills: lean toward the pointer, spring back on leave (mouse and trackpad only)
          mm.add("(hover: hover) and (pointer: fine)", () => {
            const offs = gsap.utils.toArray<HTMLElement>("[data-magnetic]").map((el) => {
              gsap.set(el, { transformPerspective: 600 });
              const move = (e: PointerEvent) => {
                const r = el.getBoundingClientRect();
                const x = e.clientX - r.left - r.width / 2;
                const y = e.clientY - r.top - r.height / 2;
                gsap.to(el, {
                  x: x * 0.4,
                  y: y * 0.4,
                  rotationX: -y * 0.15,
                  rotationY: x * 0.15,
                  scale: 1.05,
                  duration: 0.4,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              };
              const leave = () =>
                gsap.to(el, {
                  x: 0,
                  y: 0,
                  rotationX: 0,
                  rotationY: 0,
                  scale: 1,
                  duration: 1.2,
                  ease: "elastic.out(1, 0.3)",
                  overwrite: "auto",
                });
              el.addEventListener("pointermove", move);
              el.addEventListener("pointerleave", leave);
              return () => {
                el.removeEventListener("pointermove", move);
                el.removeEventListener("pointerleave", leave);
              };
            });
            return () => offs.forEach((off) => off());
          });
        });

        // Recalculate positions once late images/fonts settle
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        document.fonts?.ready.then(refresh);

        // The page also changes height while scrolling: the demo video grows from 800px to 1200px
        // as it enters view, pushing everything below it ~225px down. Re-measure once it settles,
        // or triggers further down (the footer especially) fire that much too early.
        let settle = 0;
        const heightWatch = new ResizeObserver(() => {
          window.clearTimeout(settle);
          settle = window.setTimeout(refresh, 200);
        });
        heightWatch.observe(document.body);

        cleanup = () => {
          heightWatch.disconnect();
          window.clearTimeout(settle);
          window.removeEventListener("load", refresh);
          document.removeEventListener("click", onClick);
          ctx.revert();
          mm.revert();
          gsap.ticker.remove(raf);
          lenis.destroy();
        };
      } catch (err) {
        // If anything fails to load, never leave content hidden.
        root.classList.remove("js");
        console.error("[motion] disabled:", err);
      }
    })();

    return () => {
      cancelled = true;
      cleanup();
      offFooterFocus();
    };
  }, []);

  return null;
}
