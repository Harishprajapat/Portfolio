import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Toolkit } from "@/components/Toolkit";
import { Experience } from "@/components/Experience";
import { About } from "@/components/About";
import { Exploring } from "@/components/Exploring";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingConnect } from "@/components/FloatingConnect";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#171717]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:border focus:border-[#E65336] focus:bg-[#FAF9F6] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#171717]"
      >
        SKIP TO CONTENT
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Projects />
        <Toolkit />
        <Experience />
        <About />
        <Exploring />
        <Contact />
      </main>

      <Footer />
      <FloatingConnect />
    </div>
  );
}
