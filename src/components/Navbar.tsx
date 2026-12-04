"use client";

import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import { Icon, Logo, PillLink } from "./ui";

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  // Hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setHidden(y > 400 && y > last);
        last = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on outside click / Escape
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const linkCls =
    "whitespace-nowrap text-[13.5px] font-semibold tracking-[-0.01em] text-ink/85 transition-colors hover:text-ink";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 mt-4 transition-transform duration-500 sm:px-5 sm:pt-5 ${
        hidden && !menuOpen ? "-translate-y-[120%]" : "translate-y-0"
      }`}
    >
      <div className="nav-in mx-auto flex max-w-[85rem] items-center justify-between rounded-full bg-white/85 py-2 pl-5 pr-2 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)] backdrop-blur-xl">
        <Logo className="shrink-0 text-ink" />

        <nav aria-label="Main" className="hidden items-center gap-4 lg:flex lg:gap-6 xl:gap-7">
          {nav.links.map((l) => (
            <a key={l.label} href={l.href} className={linkCls}>
              {l.label}
            </a>
          ))}

          <div ref={moreRef} className="relative" onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
            <button
              type="button"
              className={`${linkCls} flex items-center gap-1`}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              onClick={() => setMoreOpen((o) => !o)}
            >
              {nav.more.label}
              <Icon name="chevron" className={`h-3.5 w-3.5 transition-transform ${moreOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              className={`absolute left-1/2 top-full w-56 -translate-x-1/2 pt-3 transition-all duration-200 ${
                moreOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
              }`}
            >
              <ul className="rounded-2xl bg-white p-2 shadow-[var(--shadow-float)] ring-1 ring-black/5">
                {nav.more.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      onClick={() => setMoreOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink/80 transition-colors hover:bg-shell hover:text-ink"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <a href={nav.support.href} className={`hidden lg:inline ${linkCls}`}>
            {nav.support.label}
          </a>
          <PillLink href={nav.cta.href} arrow={false} className="!whitespace-nowrap !px-4 !py-2.5 !text-[11px]">
            {nav.cta.label}
          </PillLink>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all ${menuOpen ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-[1.5px] w-4 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-[1.5px] w-4 bg-current transition-all ${menuOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`mx-auto mt-2 max-w-[85rem] overflow-hidden rounded-3xl bg-white shadow-[var(--shadow-float)] transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-[70vh] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col p-3">
          {[...nav.links, ...nav.more.links, nav.support].map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl px-4 py-3 text-base font-semibold text-ink/90 hover:bg-shell"
            >
              {l.label}
            </a>
          ))}
          <div onClick={() => setMenuOpen(false)} className="mt-2 flex">
            <PillLink href={nav.cta.href} className="w-full justify-between">
              {nav.cta.label}
            </PillLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
