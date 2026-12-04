"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { features } from "@/content/site";
import { Icon, PillLink, SectionLabel, SectionTitle, Shell } from "./ui";

/** Cards sit side by side from this width up (Tailwind `md`); only there does hovering expand them. */
const ROW_QUERY = "(min-width: 48rem)";

export default function Features() {
  // Index of the expanded card. The first card (Invoicing & payments) starts open.
  // Hover drives it for mouse/pen in the row layout; leaving the row returns to the first card.
  // Everywhere else (touch, or the stacked small-screen layout) a tap/click toggles it.
  const [active, setActive] = useState<number | null>(0);
  const lastPointer = useRef("mouse");

  const isHover = (e: PointerEvent) => e.pointerType !== "touch" && window.matchMedia(ROW_QUERY).matches;

  const toggle = (i: number) => {
    if (lastPointer.current === "touch" || !window.matchMedia(ROW_QUERY).matches) {
      setActive((cur) => (cur === i ? null : i));
    }
  };

  return (
    <section id="features" className="pb-24 sm:pb-32">
      <div className="container-x">
        <header className="mx-auto max-w-2xl text-center">
          <SectionLabel>{features.label}</SectionLabel>
          <SectionTitle top={features.titleTop} bottom={features.titleBottom} className="mt-5" />
          <p data-reveal className="mx-auto mt-5 max-w-md text-[14px] leading-relaxed text-muted">
            {features.subtitle}
          </p>
          <div data-reveal className="mt-7">
            <PillLink href={features.cta.href} variant="dark">
              {features.cta.label}
            </PillLink>
          </div>
        </header>

        <Shell className="mt-14">
          {/* Collapse only when the pointer leaves the whole row, so crossing the gaps
              between cards never snaps everything back (no flicker). */}
          <div
            className="fx-row"
            style={{ "--fx-n": features.items.length } as CSSProperties}
            onPointerLeave={(e) => {
              if (isHover(e)) setActive(0);
            }}
          >
            {features.items.map((f, i) => (
              <article
                key={f.title}
                data-reveal
                data-active={active === i ? "" : undefined}
                className="fx-card rounded-[var(--radius-card)] bg-white"
                onPointerDown={(e) => {
                  lastPointer.current = e.pointerType;
                }}
                onPointerEnter={(e) => {
                  if (isHover(e)) setActive(i);
                }}
                onClick={() => toggle(i)}
              >
                <div className="fx-body flex min-h-[300px] flex-col justify-between p-5">
                  <FeatureIcon name={f.icon} />
                  <div className="mt-10">
                    <h3 className="text-xl font-medium tracking-tight">{f.title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{f.text}</p>
                  </div>
                </div>

                <div className="fx-media">
                  <div className="fx-clip">
                    <div className="fx-frame relative overflow-hidden rounded-xl bg-shell">
                      <Image
                        src={f.image}
                        alt={f.imageAlt}
                        fill
                        sizes="(min-width: 768px) 25vw, 100vw"
                        // Hidden photos are clipped, which lazy loading treats as off-screen; load them
                        // up front (at low priority) so the first reveal never shows an empty frame.
                        loading="eager"
                        fetchPriority="low"
                        className="object-cover transition-transform duration-700 hover:scale-105"
                        style={f.position ? { objectPosition: f.position } : undefined}
                      />
                    </div>
                  </div>
                </div>

                {/* Tap affordance; shown only where the card is tapped/clicked rather than hovered. */}
                <span aria-hidden="true" className="fx-toggle absolute right-5 top-5 z-10 h-8 w-8 place-items-center rounded-full bg-shell text-ink">
                  <Icon name="plus" className="h-4 w-4" strokeWidth={2.2} />
                </span>
              </article>
            ))}
          </div>
        </Shell>
      </div>
    </section>
  );
}

function FeatureIcon({ name }: { name: string }) {
  return (
    <span className="grid h-8 w-8 place-items-center rounded-lg bg-lime text-ink">
      <Icon name={name} className="h-4 w-4" strokeWidth={2.4} />
    </span>
  );
}
