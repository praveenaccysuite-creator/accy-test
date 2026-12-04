"use client";

import { useState } from "react";
import { pricing } from "@/content/site";
import { Icon, PillLink, SectionLabel, SectionTitle, Shell } from "./ui";

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const price = (m: number) => (yearly ? Math.round(m * (1 - pricing.yearlyDiscount)) : m);

  return (
    <section id="pricing" className="pb-24 sm:pb-32">
      <div className="container-x">
        <header className="mx-auto max-w-2xl text-center">
          <SectionLabel>{pricing.label}</SectionLabel>
          <SectionTitle top={pricing.titleTop} bottom={pricing.titleBottom} className="mt-5" />
          <p data-reveal className="mx-auto mt-5 max-w-md text-[14px] leading-relaxed text-muted">
            {pricing.subtitle}
          </p>

          <div data-reveal className="mt-7 inline-flex items-center gap-1 rounded-full bg-shell p-1" role="radiogroup" aria-label="Billing period">
            {[
              { label: "Monthly", value: false },
              { label: `Yearly · save ${pricing.yearlyDiscount * 100}%`, value: true },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                role="radio"
                aria-checked={yearly === o.value}
                onClick={() => setYearly(o.value)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  yearly === o.value ? "bg-ink text-lime" : "text-ink/60 hover:text-ink"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </header>

        <Shell className="mt-12">
          <div className="grid gap-1.5 sm:gap-2 lg:grid-cols-3">
            {pricing.plans.map((plan) => {
              const hot = plan.popular;
              return (
                <article
                  key={plan.name}
                  data-reveal
                  className={`flex flex-col rounded-[var(--radius-card)] p-5 ${hot ? "bg-lime" : "bg-white"}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`grid h-8 w-8 place-items-center rounded-lg ${hot ? "bg-ink text-white" : "bg-lime text-ink"}`}>
                        <Icon name={plan.icon} className="h-4 w-4" strokeWidth={2.2} />
                      </span>
                      <h3 className="font-mono text-[12px] font-medium uppercase tracking-[0.18em]">{plan.name} plan</h3>
                    </div>
                    {hot && <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-lime">Popular</span>}
                  </div>

                  <p className={`mt-4 text-[13px] leading-relaxed ${hot ? "text-ink/80" : "text-muted"}`}>{plan.text}</p>

                  <p className="mt-5 flex items-baseline gap-2">
                    <span className="text-[2.6rem] font-light leading-none tracking-[-0.04em]" aria-live="polite">
                      ${price(plan.monthly)}
                    </span>
                    <span className={`text-[12px] ${hot ? "text-ink/60" : "text-muted"}`}>/month{yearly ? ", billed yearly" : ""}</span>
                  </p>

                  <ul className="mt-6 space-y-3 text-[13px]">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-ink text-white">
                          <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3.2} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-1 items-end">
                    <PillLink href="#top" variant="dark" arrow={false} className="w-full justify-center">
                      Start free trial
                    </PillLink>
                  </div>
                </article>
              );
            })}
          </div>
        </Shell>
      </div>
    </section>
  );
}
