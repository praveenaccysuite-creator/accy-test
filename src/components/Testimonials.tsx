"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials } from "@/content/site";
import { Icon, SectionLabel } from "./ui";

export default function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-slide]");
    const step = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="testimonials" className="overflow-hidden pb-24 sm:pb-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SectionLabel>{testimonials.label}</SectionLabel>
            <h2 data-split className="heading-xl mt-5 text-[clamp(2rem,4.2vw,3rem)]">
              {testimonials.title}
            </h2>
            <p data-reveal className="mt-4 text-[14px] text-muted">
              {testimonials.subtitle}
            </p>
          </div>
          <div data-reveal className="flex gap-2">
            {([-1, 1] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => go(d)}
                disabled={d === -1 ? edge.start : edge.end}
                aria-label={d === -1 ? "Previous testimonial" : "Next testimonial"}
                className="grid h-9 w-9 place-items-center rounded-lg bg-shell transition-colors hover:bg-lime disabled:opacity-40 disabled:hover:bg-shell"
              >
                <Icon name="arrow" className={`h-4 w-4 ${d === -1 ? "-rotate-[135deg]" : "rotate-45"}`} />
              </button>
            ))}
          </div>
        </div>

        <div
          ref={track}
          onScroll={update}
          className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2"
          tabIndex={0}
          aria-label="Testimonials"
          role="region"
        >
          {testimonials.items.map((t) => (
            <figure
              key={t.name}
              data-slide
              data-reveal
              className="group relative h-[26rem] w-[82%] shrink-0 snap-start overflow-hidden rounded-[var(--radius-card)] bg-ink sm:w-[22rem]"
            >
              <Image
                src={t.image}
                alt={`Portrait of ${t.name}`}
                fill
                sizes="(min-width: 640px) 352px, 82vw"
                className="object-cover grayscale transition-transform duration-700 group-hover:scale-105"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <span className="absolute left-5 top-5 font-mono text-xs font-semibold tracking-[0.2em] text-white/80">{t.logo}</span>
              <div className="absolute inset-x-5 bottom-5 text-white">
                <span aria-hidden="true" className="block font-serif text-3xl leading-none text-lime">
                  &ldquo;
                </span>
                <blockquote className="mt-1 text-[14px] leading-relaxed text-white/90">{t.quote}</blockquote>
                <figcaption className="mt-4 text-[12px] text-white/60">
                  <span className="text-white">{t.name}</span> · {t.role}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
