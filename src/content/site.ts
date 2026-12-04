/**
 * All landing-page copy and image URLs live here.
 * To rebrand, change `brand` and edit the text below; no component changes needed.
 *
 * Numbers (users, ratings, stats) are placeholders. Replace them with your real figures
 * before launch.
 */

import type { StaticImageData } from "next/image";
import dashboardClouds from "@/assets/dashboardUI.png";
import dashboardAi from "@/assets/Elegant AI Accounting Dashboard.png";
import blogAccountant from "@/assets/blog/accountant-partnership.jpg";
import blogBankRec from "@/assets/blog/bank-reconciliation.jpg";
import blogCardPayments from "@/assets/blog/card-payments.jpg";
import blogCashReserve from "@/assets/blog/cash-reserve.jpg";
import blogEstimatedTaxes from "@/assets/blog/estimated-taxes.jpg";
import blogFeatured from "@/assets/blog/featured-pl-analytics.jpg";
import blogMonthEnd from "@/assets/blog/month-end-close.jpg";

const img = (id: string) => `https://lh3.googleusercontent.com/aida-public/${id}`;

// Photos shared across sections (hero showcase, features, testimonials).
const profitPhoto = img(
  "AB6AXuBnRK4OfkXFOlSt-vx0UZjWicEyPP57q--d11XYqC7YF-GDRlnJfL621UFaMx1uBicdKuaD2KAoZU3nC3GdfMAgN6Tfbt4avaCvlXVzVZSQul44bG0mX2YZC_8q7I5bHCnFgC-fMpH9Weuyv4evnAOEyGV34Fg2nzXUYdi3oZdFXeUFvzwHW2_5RgscQdS147nLFE3tpJEpNVyTThK4mcLHm46YiN2j4zegZZNkdxON",
);
const receiptsPhoto = img(
  "AB6AXuCPIgpoQQ_zyN1hELCv6oweb4sCDKv007Vo4XzzGhNEl61i1BadK6bS1hwuRUPJLdO7hGrWSzkCS3vt1AzdH8fwp8JyLxwJHNTqYEWM6jAiUfQr3LGIJNkIRlZfKvJioy3fk73C2Fap2CSvzQOzp7h1qWY_fbNxcfsMcuJ7Ms1qmfxlrPeO6zFa-HcjmdbOqa-l2OlY3CuLmnzQ46cTnDxohOhrnQBvemIeJ0M901o6",
);
const payrollPhoto = img(
  "AB6AXuCqyCufwANTkX1-vEPA6yCfSgwI5tfrYBjx1lJBXJCvuxwoZAoG9pYlS22HYzhyx7pe9qbn0Gdj9MzWiKE7OQ2TzGs8ko1IkPaHDqVxWPmWh0xCs-c-q5IqZaMrYSVSA9m75Aapp5GxpCyDoMHmSn7ZanKD_kpFNTFTmw8Ral7KudgJOF7ok8sOduz4AvSkdeJ6PoF9PFhVaCECB9IjiNeusa0TCi1f8gXYIWTNsUuk",
);

export const brand = {
  name: "𝑨𝒄𝒄𝒚𝒃𝒐𝒐𝒌𝒔",
  tagline: "Accounting software for small businesses",
  url: "https://example.com",
};

export const nav = {
  links: [
    { label: "Home", href: "#top" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "About us", href: "#about" },
    { label: "Contact us", href: "#" },
  ],
  more: {
    label: "Resources",
    links: [
      { label: "Why Accybooks", href: "#about" },
      { label: "Platform", href: "#platform" },
      { label: "Customer stories", href: "#testimonials" },
      { label: "Blog", href: "#blog" },
    ],
  },
  support: { label: "Support", href: "#" },
  cta: { label: "Start free trial", href: "#pricing" },
};

export const hero = {
  titleTop: "Your books, balanced",
  titleBottom: "and done for you",
  subtitle:
    "Send invoices, track expenses, run payroll and get tax-ready in one place, so you always know exactly where your money stands.",
  primary: { label: "Start free trial", href: "#pricing" },
  secondary: { label: "See how it works", href: "#platform" },
  rating: "Rated 4.8/5 by 12,000+ small businesses",
};

export const logos = ["Northwind", "Brightline", "Kestrel", "Oakfield", "Lumen & Co", "Harbor", "Fernway", "Atlas Goods"];

export const about = {
  label: "Why Accybooks",
  // Rendered as: line1 / line2 [icon] word1 / "and" [icon] word2
  line1: "Accounting software built",
  line2: "to keep you",
  word1: "organized",
  word2: "always tax-ready",
  stats: {
    apps: { value: 750, suffix: "+", text: "Apps that connect, from payment gateways to e-commerce and payroll." },
    hours: {
      label: "Hours saved every month",
      value: 10,
      suffix: "+",
      quote: "“Month-end close used to eat a whole week. Now it’s done before lunch on the first.”",
    },
    transactions: {
      label: "Transactions synced",
      value: 2,
      suffix: "M+",
      text: "Imported from bank feeds and auto-categorized every month.",
    },
    currencies: { label: "Currencies supported", value: 150, suffix: "+" },
  },
};

export const features = {
  label: "Features",
  titleTop: "Everything you need to",
  titleBottom: "manage your money",
  subtitle: "From the first invoice to year-end filing, Accybooks handles the busywork so you can run the business.",
  cta: { label: "Explore features", href: "#platform" },
  items: [
    {
      title: "Invoicing & payments",
      text: "Create branded invoices in seconds, accept card and bank payments, and send automatic reminders.",
      image: img(
        "AB6AXuDy5A6zUu75cuqiS4yX_p_pNR1MzXvyPV2xhZwUiw7o0LwcDntkwAoqhpXNMfPKPoqY8LK2LgOp5BNIVPDImVsf5OQWQ0mjYGu_PWLQaFUrxPAlRE9VB4LHIneO_OqGUE9tFk4xn9JQ4-rfultEU83hevbjllHvstx8LfGj8X2I4rmSrztQr-2GwySNuk4lkMnFZtAiaxn43nw6HjGmAsqtMHlgAIdM05Ch6A-_Lxot",
      ),
      imageAlt: "Business owner reviewing invoices on a tablet",
      icon: "spark",
    },
    {
      title: "Expense tracking",
      text: "Snap receipts, connect bank accounts and let smart rules categorize spending for you.",
      image: receiptsPhoto,
      imageAlt: "Business owner photographing a receipt with a phone beside a laptop",
      icon: "pie",
    },
    {
      title: "Payroll & contractors",
      text: "Pay your team on time, file payroll taxes automatically and manage contractor payments.",
      image: payrollPhoto,
      imageAlt: "Operations lead standing in an office with the team at work behind",
      position: "50% 25%",
      icon: "bars",
    },
  ],
};

export const platform = {
  label: "Platform",
  titleTop: "Where your numbers meet",
  titleBottom: "intelligent automation",
  subtitle: "Automation handles the data entry, so you get time back for the decisions only you can make.",
  items: [
    {
      title: "Automated bookkeeping",
      text: "Bank transactions are imported, matched and categorized daily, with fewer errors and no manual entry.",
    },
    {
      title: "Reports & insights",
      text: "Profit and loss, balance sheet and cash-flow reports update in real time, with forecasts built in.",
    },
    {
      title: "Tax-ready all year",
      text: "Track sales tax, GST or VAT, set aside estimates automatically and hand your accountant clean books.",
    },
    {
      title: "Built for collaboration",
      text: "Invite your accountant, bookkeeper or team with role-based access, and everyone works from the same numbers.",
    },
  ],
  transactions: [
    { name: "Office supplies", date: "Nov 14, 2026", amount: "$120" },
    { name: "Software subscription", date: "Nov 12, 2026", amount: "$49" },
    { name: "Client lunch", date: "Nov 10, 2026", amount: "$86" },
  ],
  chartYears: ["2019", "2020", "2021", "2022", "2023", "2024", "2025"],
  chartValues: [18, 22, 30, 38, 46, 78, 62],
  taxChips: ["Sales tax", "GST", "VAT", "1099s", "Mileage", "Deductions", "Estimates"],
  collaborators: [
    { name: "Priya Shah", role: "Accountant", delta: "+6%", pos: "left-[6%] top-[28%]" },
    { name: "Daniel Ortiz", role: "Owner", delta: "+5%", pos: "left-[2%] bottom-[22%]" },
    { name: "Mia Chen", role: "Bookkeeper", delta: "+2.5%", pos: "right-[2%] top-[56%]" },
  ],
};

export const pricing = {
  label: "Pricing",
  titleTop: "Simple plans built for",
  titleBottom: "every stage of growth",
  subtitle: "Start with a 30-day free trial. No credit card required, and you can cancel anytime.",
  yearlyDiscount: 0.2,
  plans: [
    {
      name: "Starter",
      icon: "rocket",
      text: "For freelancers and sole traders getting their books in order.",
      monthly: 15,
      features: ["Invoices & quotes", "Expense & receipt capture", "1 bank connection", "Email support"],
    },
    {
      name: "Growth",
      icon: "star",
      popular: true,
      text: "For growing businesses that need bills, inventory and more users.",
      monthly: 35,
      features: ["Everything in Starter", "Bills & recurring payments", "Unlimited bank connections", "5 users + accountant access"],
    },
    {
      name: "Pro",
      icon: "drop",
      text: "For established teams that need payroll, projects and advanced reports.",
      monthly: 70,
      features: ["Everything in Growth", "Payroll for up to 25 people", "Project profitability", "Priority 24/7 support"],
    },
  ],
};

export const testimonials = {
  label: "Customer stories",
  title: "What they say about us?",
  subtitle: "Here's what business owners shared about running their finances with Accybooks.",
  items: [
    {
      quote: "We stopped chasing payments. Automatic reminders got our average collection time down from 40 days to 12.",
      name: "Arjun Mehta",
      role: "Founder, Kestrel Studio",
      logo: "KESTREL",
      image: img(
        "AB6AXuBDW5FxN5fprMQKklGt_EKJEY3DUQOOtqHo64CsuvSAniNVdzxBuaD2ulJgczZmAqLcp5b2JLtmnawOAuwgvPV-IxFi_dnRm9p1sbwbv9YXpSRb9DzmEGiwaqsQvkvDGYnRilz1YnKQDOWlskjsbGZyhCiBMDJ0M2xfqSEsiCllV0Uw1TlyKc2MEoEwTDOzkA1110UMFuJ8DrhaXzRpwk6RMBIlLT80O139ERQRd8Do",
      ),
    },
    {
      quote: "My accountant logs in directly now. Tax season went from three weeks of panic to a single afternoon.",
      name: "Sara Lindqvist",
      role: "Owner, Fernway Goods",
      logo: "FERNWAY",
      image: img(
        "AB6AXuBoo2QskLoGyhaXHbOtRmqckNaekzsVB0XPfyIpusaRdIiHYwsCMWPNBobHCXA6cvoKH9s94vhdxEiNqOJ57nuyO6KQ1c00Z2g6qckmFpc6vN15Ul8ExW_wSJqliLk645SThFYx3LPA-YBE3dAG6pVDolvSP2H7iMbW4SJNtUaiUMFDfp5BX5Yv-F1DJINtgcAHEMJQxziEpY4K_yUQC8l-hh8HeUzwLRegh5jU9Cc5",
      ),
    },
    {
      quote: "Payroll for 18 people takes ten minutes. The cash-flow forecast alone has paid for the subscription.",
      name: "Marcus Bell",
      role: "COO, Harbor Logistics",
      logo: "HARBOR",
      image: payrollPhoto,
    },
    {
      quote: "Receipts used to live in a shoebox. Now I snap a photo and it's matched to the right transaction automatically.",
      name: "Lena Novak",
      role: "Designer, Lumen & Co",
      logo: "LUMEN",
      image: img(
        "AB6AXuDy5A6zUu75cuqiS4yX_p_pNR1MzXvyPV2xhZwUiw7o0LwcDntkwAoqhpXNMfPKPoqY8LK2LgOp5BNIVPDImVsf5OQWQ0mjYGu_PWLQaFUrxPAlRE9VB4LHIneO_OqGUE9tFk4xn9JQ4-rfultEU83hevbjllHvstx8LfGj8X2I4rmSrztQr-2GwySNuk4lkMnFZtAiaxn43nw6HjGmAsqtMHlgAIdM05Ch6A-_Lxot",
      ),
    },
  ],
};

export type BlogPost = {
  title: string;
  /** ISO date (YYYY-MM-DD). Rendered as e.g. "November 18, 2026". */
  date: string;
  href: string;
  image: string | StaticImageData;
  excerpt?: string;
};

export const blog: {
  label: string;
  title: string;
  subtitle: string;
  featured: BlogPost & { cta: string };
  recent: { label: string; title: string; subtitle: string; posts: BlogPost[] };
} = {
  label: "Blog and articles",
  title: "Latest insights and trends",
  subtitle: "Whether you’re closing this month or planning next year, our guides help you manage money with confidence.",
  featured: {
    title: "Turning Your P&L into Strategy: The Power of Financial Analytics",
    date: "2026-11-20",
    href: "#blog",
    image: blogFeatured,
    excerpt:
      "Your profit and loss statement is more than a compliance report. Learn how to read your margins, spot cost creep early and forecast cash flow, so every decision is backed by real numbers.",
    cta: "Learn more",
  },
  recent: {
    label: "Published",
    title: "Recently published",
    subtitle: "Practical advice on bookkeeping, payroll, invoicing and taxes from our team of accountants.",
    posts: [
      {
        title: "A Small-Business Guide to Quarterly Estimated Taxes",
        date: "2026-11-18",
        href: "#blog",
        image: blogEstimatedTaxes,
      },
      {
        title: "5 Ways to Get Clients to Pay Your Invoices on Time",
        date: "2026-11-10",
        href: "#blog",
        image: blogCardPayments,
      },
      {
        title: "Month-End Close: How to Finish Your Books in a Single Day",
        date: "2026-10-28",
        href: "#blog",
        image: blogMonthEnd,
      },
      {
        title: "Owner + Accountant: Building a Partnership That Pays Off",
        date: "2026-10-14",
        href: "#blog",
        image: blogAccountant,
      },
      {
        title: "How Much Cash Reserve Does Your Business Really Need?",
        date: "2026-10-02",
        href: "#blog",
        image: blogCashReserve,
      },
      {
        title: "Bank Reconciliation, Explained Without the Jargon",
        date: "2026-09-22",
        href: "#blog",
        image: blogBankRec,
      },
    ],
  },
};

export type ShowcaseCard = {
  query: string;
  title: string;
  text: string;
  image: string | StaticImageData;
  /** CSS aspect-ratio of the image, e.g. "4 / 5". Varying it gives the masonry rhythm. */
  ratio: string;
  position?: string;
};

/** Hero right-side grid: a customer problem and the Accybooks feature that solves it. */
export const heroShowcase: { left: ShowcaseCard[]; right: ShowcaseCard[] } = {
  left: [
    {
      query: "“Payroll eats my whole Friday.”",
      title: "Payroll in ten minutes",
      text: "Pay your team, file payroll taxes and pay contractors on schedule.",
      image: testimonials.items[2].image,
      ratio: "3 / 4",
    },
    {
      query: "“Our bank feeds never match.”",
      title: "Reconciled every morning",
      text: "Transactions are imported, matched and categorized for you daily.",
      image: testimonials.items[1].image,
      ratio: "3 / 4",
      position: "72% 50%",
    },
    {
      query: "“Tax season is pure panic.”",
      title: "Tax-ready all year",
      text: "GST, VAT and sales tax tracked as you go, so filing takes an afternoon.",
      image: testimonials.items[1].image,
      ratio: "4 / 5",
      position: "50% 25%",
    },
    {
      query: "“Are we actually profitable?”",
      title: "Live P&L and cash flow",
      text: "Reports update in real time, with forecasts built in.",
      image: profitPhoto,
      ratio: "1 / 1",
      position: "60% 50%",
    },
  ],
  right: [
    {
      query: "“Clients pay us 40 days late.”",
      title: "Paid in 12 days, not 40",
      text: "Branded invoices, card and bank payments, and automatic reminders.",
      image: testimonials.items[0].image,
      ratio: "4 / 5",
      position: "50% 20%",
    },
    {
      query: "“Receipts live in a shoebox.”",
      title: "Snap it, and it’s matched",
      text: "Photograph a receipt and it lands on the right transaction.",
      image: receiptsPhoto,
      ratio: "4 / 5",
      position: "62% 50%",
    },
    {
      query: "“Can my accountant just log in?”",
      title: "Your accountant, invited in",
      text: "Role-based access, so everyone works from the same numbers.",
      image: testimonials.items[3].image,
      ratio: "1 / 1",
    },
    {
      query: "“I juggle five different tools.”",
      title: "Everything in one dashboard",
      text: "Invoices, bills, bank feeds, reports and tax in a single view.",
      image: dashboardAi,
      ratio: "4 / 5",
      position: "80% 50%",
    },
  ],
};

export const cta = {
  trusted: "Trusted by 5,000+ businesses",
  titleTop: "Spend less time on books,",
  titleBottom: "more time on business",
  text: "Join thousands of owners who let Accybooks handle invoicing, expenses, payroll and taxes, and see the full picture of their finances in minutes.",
  button: { label: "Start free trial", href: "#pricing" },
  image: img(
    "AB6AXuBX0SO0wakXDHMXW7FrTe1iwbze_v-7shh_q1G2LMgQH1qx3vg0VA2gt1CN-BOOwcPjHZ4zRVOIlQsxVfBeIl8FGsTnkDgOYDiHYqNGBX6QJcqvT-qWGJ2OTOS1bHB91oDiqvSoRkog_KdHM3_zrxCc1tBRptzQJzxzvtRRUFnqVZUjwo_nGWuYB90clRaflIC3R0ih8D6DiCozWKzErPIt1znhu62wpxyKE5GuqZGG",
  ),
};

/**
 * Cinematic footer. It is revealed from under the page as the last section scrolls away.
 * The giant background word uses `wordmark`; keep it short (about 10 characters or fewer).
 */
export const footer = {
  title: "Let’s get started.",
  actions: [
    { label: "Get Started", href: "#pricing", icon: "arrow" },
    { label: "View Our Work", href: "#features", icon: "briefcase" },
  ],
  links: [
    { label: "About Us", href: "#about" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Support", href: "#" },
  ],
  socials: [
    { label: "LinkedIn", href: "#", icon: "linkedin" },
    { label: "Facebook", href: "#", icon: "facebook" },
    { label: "Instagram", href: "#", icon: "instagram" },
    { label: "Email", href: "mailto:business@accysuite.in", icon: "mail" },
  ],
  about: ["AI-first technology partner for forward-thinking enterprises.", "Building intelligent solutions since 2018."],
  phone: "+1 1234567890",
  email: "business@accysuite.in",
  company: "Accysuite — Canadian Accounting software",
  wordmark: "Accysuite",
};
