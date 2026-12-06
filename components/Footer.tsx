"use client";

import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="dark-section border-t border-[#2E2D2B] bg-[#171717] py-10">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
        {/* Brand + Identity */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-display text-base font-semibold tracking-tight text-[#FAF9F6]">
            {siteConfig.brandText}
            <span className="text-[#E65336]">{siteConfig.brandDot}</span>
          </span>
          <span className="text-[#2E2D2B]" aria-hidden="true">
            |
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#FAF9F6]/85">
            {siteConfig.fullName}
          </span>
          <span className="text-[#2E2D2B]" aria-hidden="true">
            |
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#88847E]">
            {siteConfig.title}
          </span>
        </div>

        {/* Links + Year + Back to Top */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <nav aria-label="Footer links" className="flex items-center gap-5">
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-mono text-[11px] tracking-[0.14em] text-[#88847E] transition-colors hover:text-[#FAF9F6]"
            >
              EMAIL
            </a>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] tracking-[0.14em] text-[#88847E] transition-colors hover:text-[#FAF9F6]"
            >
              GITHUB
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] tracking-[0.14em] text-[#88847E] transition-colors hover:text-[#FAF9F6]"
            >
              LINKEDIN
            </a>
          </nav>

          <span className="hidden text-[#2E2D2B] sm:inline" aria-hidden="true">
            |
          </span>

          <p className="font-mono text-[11px] tracking-[0.14em] text-[#88847E]">
            © {year} Harish Prajapat
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-[#88847E] transition-colors hover:text-[#E65336]"
          >
            <span>TOP</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
