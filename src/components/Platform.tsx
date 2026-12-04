import type { ReactNode } from "react";
import { platform } from "@/content/site";
import { Icon, LogoMark, SectionLabel, SectionTitle, Shell } from "./ui";

export default function Platform() {
  const visuals = [<Bookkeeping key="1" />, <Reports key="2" />, <Tax key="3" />, <Collaboration key="4" />];
  return (
    <section id="platform" className="pb-24 sm:pb-32">
      <div className="container-x">
        <header className="mx-auto max-w-2xl text-center">
          <SectionLabel>{platform.label}</SectionLabel>
          <SectionTitle top={platform.titleTop} bottom={platform.titleBottom} className="mt-5" />
          <p data-reveal className="mx-auto mt-5 max-w-md text-[14px] leading-relaxed text-muted">
            {platform.subtitle}
          </p>
        </header>

        <Shell className="mt-14">
          <div className="grid gap-1.5 sm:gap-2 md:grid-cols-2">
            {platform.items.map((item, i) => (
              <article key={item.title} data-reveal className="flex flex-col rounded-[var(--radius-card)] bg-white px-5 pb-8 pt-6">
                <div className="relative grid h-[250px] place-items-center overflow-hidden sm:h-[270px]" aria-hidden="true">
                  {visuals[i]}
                </div>
                <h3 className="mt-6 text-center text-xl font-medium tracking-tight">{item.title}</h3>
                <p className="mx-auto mt-2 max-w-sm text-center text-[13px] leading-relaxed text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </Shell>
      </div>
    </section>
  );
}

/* ---------------- Visuals (pure HTML/CSS, no images) ---------------- */

function DarkCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`absolute rounded-xl bg-ink p-3.5 text-white shadow-[var(--shadow-float)] ${className}`}>{children}</div>;
}

function Bookkeeping() {
  return (
    <div className="relative h-full w-full max-w-[20rem]">
      <DarkCard className="left-0 top-6 w-40 -rotate-6 sm:left-2">
        <div className="flex items-center justify-between text-[11px]">
          <span>Auto-matched</span>
          <Icon name="trend" className="h-3.5 w-3.5" />
        </div>
        <p className="text-[8px] text-white/50">in the past 7 days</p>
        <p className="mt-4 text-3xl font-light">
          <span data-count="50">50</span>+
        </p>
        <p className="text-[8px] text-white/50">transactions</p>
      </DarkCard>
      <div data-float className="absolute bottom-2 right-0 w-52 rounded-xl bg-white p-3 shadow-[var(--shadow-float)] ring-1 ring-black/5 sm:right-2">
        <p className="text-[10px] text-ink/70">Monthly expenses</p>
        <p className="mt-0.5 text-lg font-medium">
          $4,900 <span className="text-ink/30">/ $10,000</span>
        </p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-shell">
          <div data-bar className="h-full w-[49%] rounded-full bg-sky" />
        </div>
        <ul className="mt-2.5 space-y-1.5">
          {platform.transactions.map((t) => (
            <li key={t.name} className="flex items-center justify-between rounded-lg bg-shell px-2 py-1.5">
              <span className="flex items-center gap-2">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-ink text-lime">
                  <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
                <span>
                  <span className="block text-[9px] font-medium">{t.name}</span>
                  <span className="block text-[7px] text-ink/45">{t.date}</span>
                </span>
              </span>
              <span className="text-[9px] font-medium">{t.amount}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Reports() {
  const max = Math.max(...platform.chartValues);
  return (
    <div className="relative h-full w-full max-w-[20rem]">
      <DarkCard className="left-2 top-6 w-40 -rotate-6">
        <p className="text-[13px] leading-snug">
          Profit &amp; loss <span className="text-white/40">balance sheet, cash flow and</span> forecasts
        </p>
      </DarkCard>
      <div data-float className="absolute bottom-4 right-0 w-48 rotate-[8deg] rounded-xl bg-white p-3.5 shadow-[var(--shadow-float)] ring-1 ring-black/5 sm:right-4">
        <p className="text-[13px] leading-tight">
          Revenue growth
          <br />
          by year
        </p>
        <div className="mt-3 flex h-24 items-end gap-1.5">
          {platform.chartValues.map((v, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <span
                data-grow
                className={`w-full origin-bottom rounded-sm ${i === platform.chartValues.length - 1 ? "bg-sky" : "bg-shell"}`}
                style={{ height: `${(v / max) * 72}px` }}
              />
              <span className="text-[5.5px] text-ink/40">{platform.chartYears[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Tax() {
  const chips = platform.taxChips;
  return (
    <div className="relative h-full w-full max-w-[20rem]">
      <DarkCard className="right-4 top-4 h-24 w-40 rotate-[18deg]">
        <div className="flex -space-x-1.5">
          {["bg-amber-200", "bg-sky-200", "bg-rose-200"].map((c) => (
            <span key={c} className={`h-4 w-4 rounded-full border border-ink ${c}`} />
          ))}
        </div>
        <p className="mt-3 text-[11px] text-white/40">Quarterly estimates</p>
      </DarkCard>
      <div data-float className="absolute bottom-6 left-6 w-44 rounded-xl bg-white p-1.5 shadow-[var(--shadow-float)] ring-1 ring-black/5">
        <div className="flex items-center justify-between rounded-lg bg-ink px-2.5 py-2 text-white">
          <div>
            <p className="text-[10px]">Tax set aside</p>
            <p className="text-[7px] text-white/50">in the past 7 days</p>
          </div>
          <Icon name="trend" className="h-3.5 w-3.5" />
        </div>
        <p className="mt-2 px-1.5 text-2xl font-light">
          49% <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 align-middle text-[8px] text-emerald-700">+2.5%</span>
        </p>
        <p className="px-1.5 text-[7px] text-ink/45">of estimated liability</p>
        <div className="mt-2 space-y-1 overflow-hidden pb-1">
          {[0, 1].map((row) => (
            <div key={row} className="flex w-max gap-1 animate-marquee" style={{ animationDuration: row ? "18s" : "14s", animationDirection: row ? "reverse" : "normal" }}>
              {[...chips, ...chips].map((c, i) => (
                <span key={i} className="rounded-full bg-shell px-2 py-1 text-[8px]">
                  {c}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Collaboration() {
  return (
    <div className="relative grid h-full w-full max-w-[22rem] place-items-center">
      {[100, 72, 44].map((s) => (
        <span key={s} className="absolute rounded-full border border-ink/[0.07]" style={{ width: `${s}%`, aspectRatio: "1" }} />
      ))}
      <span data-spin-slow className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white shadow-[var(--shadow-float)]">
        <LogoMark className="h-10" />
      </span>
      {platform.collaborators.map((p, i) => (
        <span
          key={p.name}
          data-float
          className={`absolute flex items-center gap-1.5 rounded-full bg-white py-1 pl-1 pr-2 shadow-[var(--shadow-card)] ring-1 ring-black/5 ${p.pos}`}
        >
          <span className={`grid h-5 w-5 place-items-center rounded-full text-[7px] font-bold ${["bg-amber-200", "bg-sky-200", "bg-rose-200"][i]}`}>
            {p.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </span>
          <span className="text-[9px] font-medium">{p.name}</span>
          <span className="rounded-full bg-emerald-100 px-1 text-[7px] text-emerald-700">{p.delta}</span>
        </span>
      ))}
    </div>
  );
}
