"use client";

import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="dark-section border-t border-[#353330] bg-[#171717] text-[#FAF9F6]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 border-b border-[#353330] py-6 sm:flex-row sm:items-center sm:justify-between sm:py-7">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <a
              href="#top"
              aria-label="HP. — Back to top"
              className="font-display text-xl font-semibold tracking-tight text-[#FAF9F6] focus-visible:outline-[#E65336]"
            >
              {siteConfig.brandText}<span className="text-[#E65336]">{siteConfig.brandDot}</span>
            </a>
            <span className="h-4 w-px bg-[#47443F]" aria-hidden="true" />
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
              <span className="font-mono text-[10px] font-medium tracking-[0.13em] text-[#E7E2DA] sm:text-[11px]">
                {siteConfig.fullName}
              </span>
              <span className="hidden h-3 w-px bg-[#47443F] sm:block" aria-hidden="true" />
              <span className="font-mono text-[9px] tracking-[0.12em] text-[#88847E] sm:text-[10px]">
                {siteConfig.title}
              </span>
            </div>
          </div>

          <a
            href="#top"
            className="group inline-flex w-fit items-center gap-2 font-mono text-[10px] font-medium tracking-[0.13em] text-[#E7E2DA] transition-colors hover:text-[#FAF9F6] focus-visible:outline-[#E65336] sm:text-[11px]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:py-5">
          <div className="flex flex-col gap-1 font-mono text-[9px] tracking-[0.08em] text-[#88847E] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:text-[10px]">
            <span>© {year} Harish Prajapat.</span>
            <span className="hidden text-[#47443F] sm:inline" aria-hidden="true">/</span>
            <span>Designed &amp; Developed by Harish.</span>
          </div>

          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-mono text-[10px] tracking-[0.12em] text-[#A7A29A] transition-colors hover:text-[#FAF9F6] focus-visible:outline-[#E65336]"
            >
              EMAIL
            </a>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] tracking-[0.12em] text-[#A7A29A] transition-colors hover:text-[#FAF9F6] focus-visible:outline-[#E65336]"
            >
              GITHUB
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] tracking-[0.12em] text-[#A7A29A] transition-colors hover:text-[#FAF9F6] focus-visible:outline-[#E65336]"
            >
              LINKEDIN
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
