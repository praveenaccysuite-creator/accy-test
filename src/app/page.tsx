import About from "@/components/About";
import Blog from "@/components/Blog";
import Cta from "@/components/Cta";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import DemoVideoSection from "@/components/DemoVideoSection";
import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";
import Motion from "@/components/Motion";
import Navbar from "@/components/Navbar";
import Platform from "@/components/Platform";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <LogoMarquee />
        <DemoVideoSection />
        <About />
        <Features />
        <Platform />
        <Pricing />
        <Testimonials />
        <Blog />
        <Cta />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
