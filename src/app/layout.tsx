import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { brand } from "@/content/site";
import "./globals.css";

// Self-hosted at build time by next/font: no layout shift, no third-party font request.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});
const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: `${brand.name} | ${brand.tagline}`,
  description:
    "Invoicing, expenses, payroll and taxes in one place. Accybooks keeps your books balanced and your business tax-ready all year.",
  openGraph: {
    title: `${brand.name} | ${brand.tagline}`,
    description: "Invoicing, expenses, payroll and taxes in one place.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c63b4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before paint: enables scroll-reveal styles only when JS is available. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
