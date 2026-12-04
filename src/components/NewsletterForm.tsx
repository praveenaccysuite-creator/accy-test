"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./ui";

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterForm({ label }: { label: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <label htmlFor="newsletter-email" className="text-[13px] text-white">
        {label}
      </label>
      <form onSubmit={onSubmit} noValidate className="mt-3 flex max-w-sm items-center rounded-full bg-white/10 p-1 ring-1 ring-white/10 focus-within:ring-white/30">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle" && status !== "loading") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby="newsletter-status"
          className="min-w-0 flex-1 bg-transparent px-4 text-[13px] text-white placeholder:text-white/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="group flex items-center gap-2 rounded-full bg-lime py-1 pl-3 pr-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-lime-hover disabled:opacity-60"
        >
          {status === "loading" ? "Sending" : "Submit"}
          <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-white transition-transform group-hover:rotate-45">
            <Icon name="arrow" className="h-3 w-3" strokeWidth={2.4} />
          </span>
        </button>
      </form>
      <p id="newsletter-status" role="status" className="mt-2 min-h-5 text-[12px]">
        {status === "success" && <span className="text-lime">Thanks! You&apos;re on the list.</span>}
        {status === "error" && <span className="text-red-300">Please enter a valid email and try again.</span>}
      </p>
    </div>
  );
}
