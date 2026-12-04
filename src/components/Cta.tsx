import Image from "next/image";
import { cta } from "@/content/site";
import { PillLink } from "./ui";

export default function Cta() {
  return (
    <section className="px-3 sm:px-5">
      <div data-cta className="relative isolate overflow-hidden rounded-[1.25rem] sm:rounded-[1.75rem]">
        <Image src={cta.image} alt="" fill sizes="100vw" className="-z-10 scale-110 object-cover" data-cta-bg />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0f4f8a]/90 via-[#1a6bb0]/60 to-transparent" />
        <div className="container-x py-20 text-white sm:py-28">
          <div className="max-w-xl">
            <div data-reveal className="flex items-center gap-3 text-[13px] text-white/90">
              {cta.trusted}
              <span className="flex -space-x-1.5" aria-hidden="true">
                {["bg-amber-200", "bg-sky-200", "bg-emerald-200"].map((c) => (
                  <span key={c} className={`h-7 w-7 rounded-full border-2 border-white/80 ${c}`} />
                ))}
              </span>
            </div>
            <h2 data-split className="heading-xl mt-5 text-[clamp(2rem,4.2vw,3rem)]">
              {cta.titleTop}
              <br />
              {cta.titleBottom}
            </h2>
            <p data-reveal className="mt-5 max-w-md text-[13px] leading-relaxed text-white/85">
              {cta.text}
            </p>
            <div data-reveal className="mt-8">
              <PillLink href={cta.button.href}>{cta.button.label}</PillLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
