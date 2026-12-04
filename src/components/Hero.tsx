import type React from "react";
import Image from "next/image";
import heroSky from "@/assets/HeroBackground.png";
import { hero, heroShowcase, type ShowcaseCard } from "@/content/site";
import { Icon, PillLink } from "./ui";

export default function Hero() {
  return (
    <section id="top" className="px-3 py-3">
      <div
        data-hero
        className="relative isolate flex h-[min(52.5rem,calc(100svh-1.5rem))] flex-col items-center overflow-hidden rounded-[1.25rem] bg-sky-deep text-white sm:rounded-[1.75rem]"
      >
        <Image
          src={heroSky}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="-z-10 object-cover object-[center_72%]"
          data-hero-bg
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-sky-deep/25 via-transparent to-sky-deep/10" />

        <div className="container-x relative z-10 flex h-full flex-col items-center px-4 pb-8 pt-28 text-center sm:mt-22 sm:items-start sm:pb-10 sm:text-left">
          <h1 className="heading-xl text-[clamp(2.5rem,6.4vw,4.4rem)]">
            <span className="rise block" style={{ animationDelay: "140ms" }}>
              {hero.titleTop}
            </span>
            <span className="rise block text-white/75" style={{ animationDelay: "300ms" }}>
              <HeroTitleBottom text={hero.titleBottom} />
            </span>
          </h1>

          <p className="rise mt-5 max-w-[34rem] text-[15px] leading-relaxed text-white/90" style={{ animationDelay: "480ms" }}>
            {hero.subtitle}
          </p>

          <div className="rise mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start" style={{ animationDelay: "680ms" }}>
            <PillLink href={hero.secondary.href}  arrow={false}>
              {hero.secondary.label}
            </PillLink>
            <PillLink href={hero.primary.href} variant="glass">{hero.primary.label}</PillLink>
          </div>

          <HeroCards />

          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}

/** Second headline line, with the marker sketch under "done for you". */
function HeroTitleBottom({ text }: { text: string }) {
  const mark = "done for you";
  const at = text.indexOf(mark);
  if (at === -1) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className="relative inline-block font-bold text-white">
        {mark}
        <SketchUnderline />
      </span>
      {text.slice(at + mark.length)}
    </>
  );
}

/** Hand-drawn lime stroke. Stretches to the phrase width; the shape is a filled brush, so the stretch stays smooth. */
function SketchUnderline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 36"
      preserveAspectRatio="none"
      className="pointer-events-none hidden absolute top-[4.3rem] left-[-3%] h-[0.8rem] w-[75%] overflow-visible sm:block"
    >
      <path
        fill="#b6ef55"
        d="M3 16C22 8 48 20 78 13c32-8 58 10 92 6 28-3 46 6 64 4 4 6-6 14-22 16-28 4-52-2-84 2-34 4-62-4-92 0C18 44 6 28 3 16Z"
      />
      <path
        fill="#8ed43a"
        d="M8 20c24-8 46 6 74 1 30-6 54 8 86 4 22-2 42 5 62 3-2 7-16 12-36 11-30-2-50 6-82 3-34-3-58 2-86-1-8-1-16-4-18-8 2-4 8-8 14-13 6 2 10 4 14 0Z"
      />
    </svg>
  );
}

/** Floating product UI cards in a straight row, alternating up and down. GSAP adds scroll parallax. */
function HeroCards() {
  return (
    <div className="relative mt-14 w-full sm:mt-20" aria-hidden="true">
      {/* Below sm the full row is wider than the screen, so it is zoomed to fit rather than hiding cards. */}
      <div
        data-hero-cards
        className="flex items-center justify-center gap-3 max-[740px]:[zoom:0.8] max-[430px]:[zoom:0.72] max-[390px]:[zoom:0.66] sm:justify-start sm:gap-4"
      >
        <FloatCard depth={1.4} delay={900} className="w-32 -translate-y-8 md:w-45">
          <p className="text-[10px] font-medium uppercase tracking-wider text-muted">Cash in bank</p>
          <p className="mt-1 text-xl font-semibold tracking-tight">$84,210</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-sky/15">
            <div className="h-full w-4/5 rounded-full bg-sky" />
          </div>
          <p className="mt-4 text-[9px] text-muted">4 accounts synced today</p>
        </FloatCard>

        <FloatCard depth={1} delay={1040} className="w-36 translate-y-2 md:w-54">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-ink/70">Net profit</span>
            <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-600">+12.4%</span>
          </div>
          <p className="mt-2 text-3xl font-light tracking-tight">32%</p>
          <div className="mt-6 flex gap-1">
            <span className="rounded bg-shell px-2 py-0.5 text-[9px] text-ink/70">Q3 margin</span>
            <span className="rounded bg-shell px-2 py-0.5 text-[9px] text-ink/70">YoY</span>
          </div>
        </FloatCard>

        <FloatCard depth={0.6} delay={760} className="w-50 -translate-y-6 md:w-66">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-lime">
                <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
              <div className="mt-4">
                <p className="text-xs font-semibold">Invoice #1042</p>
                <p className="text-[9px] text-muted">Brightline Co. · Paid</p>
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-lg font-semibold">$4,900</span>
            <span className="text-[10px] text-muted">/ $10,000 goal</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-shell">
            <div className="h-full w-[49%] rounded-full bg-lime" />
          </div>
          <div className="mt-1.5 flex justify-between text-[8px] text-muted">
            <span>Collected this month</span>
            <span>49%</span>
          </div>
        </FloatCard>

        
      </div>
    </div>
  );
}

/**
 * Right-side customer-query grid (lg+). Absolutely positioned so the left content keeps its layout.
 * GSAP moves the columns in opposite directions on scroll; the mask fades every edge into the sky.
 */
function HeroShowcase() {
  const columns = [
    { dir: "down", cards: heroShowcase.left, offset: "-mt-0" },
    { dir: "up", cards: heroShowcase.right, offset: "mt-36" },
  ];
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-4 hidden w-[min(35rem,calc(100%-42rem))] overflow-hidden mask-t-from-75% mask-b-from-70% mask-x-from-94% lg:block"
    >
      <div className="grid grid-cols-2 gap-6 px-2">
        {columns.map((col, c) => (
          <div key={col.dir} data-hero-col={col.dir} className={`flex flex-col gap-4 will-change-transform ${col.offset}`}>
            {col.cards.map((card, i) => (
              <QueryCard key={card.title} card={card} delay={560 + (i * 2 + c) * 90} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function QueryCard({ card, delay }: { card: ShowcaseCard; delay: number }) {
  return (
    <div
      className="rise relative overflow-hidden rounded-[1.15rem] bg-white/10 shadow-[0_24px_50px_-28px_rgb(6_40_84/0.65)] ring-1 ring-white/15"
      style={{ animationDelay: `${delay}ms`, aspectRatio: card.ratio }}
    >
      <Image
        src={card.image}
        alt=""
        fill
        sizes="(min-width: 1280px) 260px, 160px"
        placeholder={typeof card.image === "string" ? "empty" : "blur"}
        className="object-cover"
        style={card.position ? { objectPosition: card.position } : undefined}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30" />
      <div className="absolute inset-x-0 bottom-0 p-3 text-white [text-shadow:0_1px_10px_rgb(0_0_0/0.35)] xl:p-4">
        <p className="mb-1.5 hidden text-[11px] italic leading-snug text-white/80 xl:block">{card.query}</p>
        <p className="text-[15px] font-medium leading-snug tracking-tight">{card.title}</p>
        <p className="mt-1 hidden text-[11px] leading-relaxed text-white/70 xl:block">{card.text}</p>
      </div>
    </div>
  );
}

function FloatCard({
  depth,
  delay,
  className,
  children,
}: {
  depth: number;
  delay: number;
  className: string;
  children: React.ReactNode;
}) {
  // Outer div: GSAP parallax target. Inner div: CSS entrance + vertical offset (no transform conflicts).
  return (
    <div data-depth={depth} className={`shrink-0 ${depth < 1 ? "relative z-10" : ""}`}>
      <div
        className={`rise rounded-2xl bg-white/95 p-3.5 text-left text-ink shadow-[var(--shadow-float)] ring-1 ring-white/70 backdrop-blur-md ${className}`}
        style={{ animationDelay: `${delay}ms` }}
      >
        {children}
      </div>
    </div>
  );
}
