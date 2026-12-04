import { hero, logos } from "@/content/site";

const shapes = [
  <path key="a" d="M12 2 4 13h6l-1 9 8-11h-6l1-9Z" />,
  <path key="b" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4 4 5-4 5-4-5 4-5Z" />,
  <path key="c" d="M3 9h18M3 13h18M5 17h14M7 5h10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" />,
  <path key="d" d="M12 2v5M12 17v5M2 12h5M17 12h5M4.9 4.9l3.5 3.5M15.6 15.6l3.5 3.5M4.9 19.1l3.5-3.5M15.6 8.4l3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />,
];

/** Rating chip and scrolling logos, in their own band under the hero. */
export default function LogoMarquee() {
  const item = (name: string, i: number, hidden = false) => (
    <li key={hidden ? `dup-${i}` : `${name}-${i}`} aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-2 text-ink/70">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        {shapes[i % shapes.length]}
      </svg>
      <span className="text-[14px] font-medium tracking-tight sm:text-[15px]">{name}</span>
    </li>
  );

  return (
    <section aria-label="Companies using our software" className="px-3 pb-3 bg-[linear-gradient(180deg,#e7f3fc_0%,#f4f9fd_52%,#ffffff_100%)]">
      <div className="flex items-center gap-2 rounded-[1.35rem]  ring-1 ring-white/50  sm:gap-4 sm:rounded-[1.6rem]">
       

        <div className="group p-4 relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_90%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-8 pr-8 group-hover:[animation-play-state:paused] sm:gap-12 sm:pr-12">
            {logos.map((name, i) => item(name, i))}
            {logos.map((name, i) => item(name, i, true))}
          </ul>
        </div>
      </div>
    </section>
  );
}
