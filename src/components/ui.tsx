import type { ReactNode } from "react";
import Image from "next/image";
import logo from "@/assets/accybooks-logo.png";
import { brand } from "@/content/site";

/* ---------- Logo ---------- */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" aria-label={`${brand.name} home`} className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-8" />
      <span className="text-[17px] font-medium tracking-tight">{brand.name}</span>
    </a>
  );
}

export function LogoMark({ className = "h-8" }: { className?: string }) {
  return <Image src={logo} alt="" aria-hidden className={`w-auto object-contain ${className}`} />;
}

/* ---------- Icons ---------- */
type IconName =
  | "arrow"
  | "arrowUp"
  | "spark"
  | "pie"
  | "bars"
  | "rocket"
  | "star"
  | "drop"
  | "check"
  | "trend"
  | "chevron"
  | "bulb"
  | "clock"
  | "plus"
  | "briefcase"
  | "mail"
  | "linkedin"
  | "facebook"
  | "instagram";

const paths: Record<IconName, ReactNode> = {
  arrow: <path d="M7 17 17 7M9 7h8v8" />,
  arrowUp: <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />,
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 7.4 5.6a1.8 1.8 0 0 0 2.2 0l7.4-5.6" />
    </>
  ),
  linkedin: (
    <>
      <path d="M4 10v10M4 5.5v.01" />
      <path d="M9 20V10m0 4.5a4.5 4.5 0 0 1 9 0V20" />
    </>
  ),
  facebook: <path d="M14 21v-8h3l.5-3.5H14V7.8c0-1 .4-1.8 1.9-1.8h1.7V3.2A20 20 0 0 0 15.1 3C12.5 3 10.5 4.5 10.5 7.4v2.1H7.5V13h3v8" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <path d="M17 7v.01" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />,
  pie: (
    <>
      <path d="M21 12a9 9 0 1 1-9-9v9h9Z" />
      <path d="M15 3.5A9 9 0 0 1 20.5 9H15V3.5Z" />
    </>
  ),
  bars: <path d="M5 20V10M12 20V4M19 20v-7" />,
  rocket: (
    <>
      <path d="M12 2c3 2.5 4.5 6 4.5 10l-2 4h-5l-2-4C7.5 8 9 4.5 12 2Z" />
      <path d="M9.5 16 8 21l4-2 4 2-1.5-5" />
    </>
  ),
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />,
  drop: <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  trend: <path d="m3 17 6-6 4 4 8-8M15 7h6v6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  bulb: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
};

export function Icon({ name, className = "h-4 w-4", strokeWidth = 2 }: { name: IconName | string; className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name as IconName] ?? paths.spark}
    </svg>
  );
}

/* ---------- Pill button with rotating arrow ---------- */
type Variant = "lime" | "dark" | "glass";

const variants: Record<Variant, { btn: string; dot: string }> = {
  lime: { btn: "bg-lime text-ink hover:bg-lime-hover", dot: "bg-ink text-white" },
  dark: { btn: "bg-ink text-lime hover:bg-black", dot: "bg-lime text-ink" },
  glass: { btn: "bg-white/15 text-white backdrop-blur-md ring-1 ring-white/25 hover:bg-white/25", dot: "" },
};

export function PillLink({
  href,
  children,
  variant = "lime",
  arrow = true,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  const v = variants[variant];
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full font-mono text-[12px] font-medium uppercase tracking-[0.14em] transition-[background-color,transform] duration-200 active:scale-[0.97] ${
        arrow ? "py-1.5 pl-5 pr-1.5" : "px-5 py-3"
      } ${v.btn} ${className}`}
    >
      <span>{children}</span>
      {arrow && (
        <span className={`grid h-7 w-7 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${v.dot}`}>
          <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2.2} />
        </span>
      )}
    </a>
  );
}

/* ---------- Section header pieces ---------- */
export function SectionLabel({ children, className = "", reveal = true }: { children: ReactNode; className?: string; reveal?: boolean }) {
  return (
    <p {...(reveal ? { "data-reveal": true } : {})} className={`font-mono text-[11px] uppercase tracking-[0.2em] text-ink ${className}`}>
      <span aria-hidden="true">• </span>
      {children}
    </p>
  );
}

export function SectionTitle({ top, bottom, className = "" }: { top: string; bottom?: string; className?: string }) {
  return (
    <h2 data-split className={`heading-xl text-[clamp(2rem,4.2vw,3rem)] ${className}`}>
      {top}
      {bottom && (
        <>
          <br />
          {bottom}
        </>
      )}
    </h2>
  );
}

/** Light grey rounded "tray" that holds a row/grid of white cards, as in the original. */
export function Shell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[var(--radius-shell)] bg-shell p-1.5 sm:p-2 ${className}`}>{children}</div>;
}
