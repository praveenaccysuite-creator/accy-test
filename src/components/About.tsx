import Image from "next/image";
import skyCard from "@/assets/sky-card.webp";
import { about } from "@/content/site";
import { Icon, SectionLabel } from "./ui";

function Counter({ value, suffix, className = "" }: { value: number; suffix: string; className?: string }) {
  // Server renders the final number (good for SEO / no-JS); GSAP counts up from 0 on scroll.
  return (
    <span className={className}>
      <span data-count={value}>{value.toLocaleString("en-US")}</span>
      {suffix}
    </span>
  );
}

const avatarColors = ["bg-amber-200 text-amber-900", "bg-sky-200 text-sky-900", "bg-rose-200 text-rose-900", "bg-emerald-200 text-emerald-900"];

export default function About() {
  const s = about.stats;
  return (
    <section id="about" className="bg-white pb-24 pt-6 sm:pb-32 sm:pt-8">
      <div className="container-x">
        <div data-popup="lead" className="text-center">
          <SectionLabel reveal={false}>{about.label}</SectionLabel>
          <h2 className="heading-xl mx-auto mt-5 max-w-3xl text-[clamp(2rem,4.2vw,3rem)]">
            {about.line1}
            <br />
            {about.line2}{" "}
            <span className="mx-1 inline-grid h-[0.9em] w-[0.9em] translate-y-[0.08em] place-items-center rounded-full bg-sky align-baseline text-white">
              <Icon name="pie" className="h-[0.5em] w-[0.5em]" strokeWidth={2.6} />
            </span>{" "}
            {about.word1}
            <br />
            <span className="text-ink/45">
              and{" "}
              <span className="mx-1 inline-grid h-[0.9em] w-[0.9em] translate-y-[0.08em] place-items-center rounded-full bg-lime align-baseline text-ink">
                <Icon name="bulb" className="h-[0.5em] w-[0.5em]" strokeWidth={2.6} />
              </span>{" "}
              {about.word2}
            </span>
          </h2>
        </div>

        <div className="mt-16 grid gap-2.5 md:grid-cols-3">
          {/* Card 1: image card with white stat panel */}
          <article data-popup className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-3">
            <Image src={skyCard} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" placeholder="blur" className="object-cover" />
            <div className="relative flex items-start justify-between p-2 text-white">
              <span className="font-mono text-sm font-semibold uppercase tracking-[0.18em]">Integrations</span>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-ink">
                <Icon name="bars" className="h-4 w-4" strokeWidth={2.6} />
              </span>
            </div>
            <div className="relative rounded-xl bg-white p-4 shadow-[var(--shadow-card)]">
              <Counter value={s.apps.value} suffix={s.apps.suffix} className="block text-5xl font-light tracking-[-0.04em]" />
              <p className="mt-2 max-w-[16rem] text-[13px] leading-snug text-ink/80">{s.apps.text}</p>
            </div>
          </article>

          {/* Card 2: grey quote card */}
          <article data-popup className="flex min-h-[290px] flex-col justify-between rounded-[var(--radius-card)] bg-shell p-5">
            <div>
              <p className="text-[13px] text-ink/80">{s.hours.label}</p>
              <Counter value={s.hours.value} suffix={s.hours.suffix} className="mt-2 block text-4xl font-light tracking-[-0.04em]" />
            </div>
            <div>
              <div className="mb-4 flex -space-x-2">
                {["AM", "SL", "MB", "LN"].map((t, i) => (
                  <span key={t} className={`grid h-8 w-8 place-items-center rounded-full border-2 border-shell text-[10px] font-bold ${avatarColors[i]}`}>
                    {t}
                  </span>
                ))}
              </div>
              <p className="text-[13px] leading-relaxed text-ink/85">{s.hours.quote}</p>
            </div>
          </article>

          {/* Card 3 + 4 stacked */}
          <div className="flex flex-col gap-2.5">
            <article data-popup className="flex flex-1 flex-col justify-between rounded-[var(--radius-card)] bg-lime p-5">
              <div>
                <p className="text-[13px] text-ink/80">{s.transactions.label}</p>
                <Counter value={s.transactions.value} suffix={s.transactions.suffix} className="mt-2 block text-4xl font-light tracking-[-0.04em]" />
              </div>
              <p className="mt-6 text-[13px] leading-snug text-ink/85">{s.transactions.text}</p>
            </article>
            <article data-popup className="flex items-center justify-between rounded-[var(--radius-card)] bg-ink px-5 py-5 text-white">
              <p className="text-[13px] text-white/80">{s.currencies.label}</p>
              <Counter value={s.currencies.value} suffix={s.currencies.suffix} className="text-3xl font-light tracking-[-0.04em]" />
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
