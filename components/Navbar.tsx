"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, siteConfig } from "@/data/portfolio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "top",
      ...navLinks.slice(0, 4).map((link) => link.id),
      "engineering-focus",
      navLinks[4].id,
    ];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const footer = document.querySelector<HTMLElement>("footer");
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const readingLine = 64 + 8;
      const currentSection = [...sections, ...(footer ? [footer] : [])].find(
        (section) => {
          const rect = section.getBoundingClientRect();
          return rect.top <= readingLine && rect.bottom > readingLine;
        }
      );
      const nextActiveId = navLinks.some((link) => link.id === currentSection?.id)
        ? currentSection?.id ?? ""
        : "";

      setActiveSection((current) => current === nextActiveId ? current : nextActiveId);
    };

    const scheduleUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateActiveSection);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("popstate", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      window.removeEventListener("popstate", scheduleUpdate);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#F5F1E8]/95 backdrop-blur-md border-b border-[#D8D2C7]"
            : "bg-[#F5F1E8]/85 backdrop-blur-sm border-b border-[#D8D2C7]/70"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Mark: HP. */}
          <a
            href="#top"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="Harish Prajapat — Back to top"
          >
            <span className="font-display text-xl font-semibold tracking-tight text-[#171717]">
              {siteConfig.brandText}
              <span className="text-[#E65336]">{siteConfig.brandDot}</span>
            </span>
            <span className="hidden sm:inline-block h-3.5 w-px bg-[#D8D2C7]" aria-hidden="true" />
            <span className="hidden sm:inline-block font-mono text-[11px] tracking-[0.16em] text-[#5C5852] transition-colors group-hover:text-[#171717]">
              {siteConfig.fullName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-1 font-mono text-xs tracking-[0.16em] transition-colors duration-200 ${
                    isActive
                      ? "text-[#171717] font-medium"
                      : "text-[#5C5852] hover:text-[#171717]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#E65336]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{link.label}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#E65336] transition-all duration-200 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex md:hidden h-10 w-10 items-center justify-center border border-[#D8D2C7] bg-[#FAF9F6] text-[#171717] transition-colors hover:border-[#171717]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#F5F1E8] px-5 pt-24 pb-8 md:hidden"
          >
            <div className="flex flex-col border-t border-[#D8D2C7] pt-4">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#E65336]" aria-hidden="true" />
                <span className="font-mono text-[11px] tracking-[0.14em] text-[#5C5852]">
                  {siteConfig.availability}
                </span>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col">
                {navLinks.map((link, index) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => {
                        setActiveSection(link.id);
                        setMobileOpen(false);
                      }}
                      aria-current={isActive ? "location" : undefined}
                      className="group flex items-baseline justify-between border-b border-[#D8D2C7] py-4"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs ${
                            isActive ? "text-[#E65336]" : "text-[#5C5852]"
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <span className="font-display text-3xl font-normal tracking-tight text-[#171717] transition-transform duration-200 group-hover:translate-x-2">
                          {link.label}
                        </span>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-[#5C5852] transition-colors group-hover:text-[#E65336]" />
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-2 border-t border-[#D8D2C7] pt-5">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#5C5852]">
                DIRECT CONTACT
              </span>
              <a
                href={`mailto:${siteConfig.email}`}
                onClick={() => setMobileOpen(false)}
                className="font-sans text-base font-medium text-[#171717] underline decoration-[#D8D2C7] underline-offset-4"
              >
                {siteConfig.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
