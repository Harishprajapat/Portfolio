"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Download, Mail } from "lucide-react";
import { contactContent, siteConfig } from "@/data/portfolio";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Contact() {
  const hasLinkedin = Boolean(
    siteConfig.socials.linkedin && siteConfig.socials.linkedin.trim().length > 0
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="dark-section bg-[#171717] pb-16 pt-20 text-[#FAF9F6] sm:pb-24 sm:pt-28 lg:pb-28 lg:pt-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mb-5 block font-mono text-xs tracking-[0.18em] text-[#88847E]">
            {contactContent.eyebrow}
          </span>

          <h2
            id="contact-heading"
            className="font-display text-[clamp(2.6rem,7.5vw,6.75rem)] font-normal uppercase leading-[0.9] tracking-[-0.04em] text-[#FAF9F6]"
          >
            <span className="block">{contactContent.headlineLine1}</span>
            <span className="block font-serif italic normal-case tracking-[-0.025em] text-[#E65336]">
              {contactContent.headlineLine2}
            </span>
          </h2>

          <p className="mt-7 max-w-xl font-sans text-base leading-relaxed text-[#FAF9F6]/70 sm:text-lg">
            {contactContent.supportingText}
          </p>

          {/* Primary Email CTA */}
          <div className="mt-12 border-t border-[#2E2D2B] pt-10">
            <span className="mb-3 block font-mono text-[11px] tracking-[0.16em] text-[#88847E]">
              EMAIL DIRECTLY
            </span>
            <a
              href={`mailto:${contactContent.email}`}
              className="group inline-flex max-w-full flex-wrap items-center gap-3 font-display text-xl font-normal tracking-tight text-[#FAF9F6] transition-colors duration-200 hover:text-[#E65336] sm:text-2xl lg:text-3xl"
            >
              <Mail
                className="h-6 w-6 shrink-0 text-[#E65336] sm:h-7 sm:w-7"
                aria-hidden="true"
              />
              <span className="break-all underline decoration-[#2E2D2B] underline-offset-8 transition-colors duration-200 group-hover:decoration-[#E65336]">
                {contactContent.email}
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#88847E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E65336]" />
            </a>
          </div>

          {/* Social Links + Resume + Back to Top */}
          <div className="mt-10 flex flex-col justify-between gap-6 border-t border-[#2E2D2B] pt-8 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3">
              {/* GitHub — always present */}
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#2E2D2B] bg-[#1F1E1D] px-5 py-3 font-mono text-xs tracking-[0.14em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#FAF9F6]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GITHUB</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#88847E]" />
              </a>

              {/* LinkedIn — shown only when URL is configured */}
              {hasLinkedin ? (
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#2E2D2B] bg-[#1F1E1D] px-5 py-3 font-mono text-xs tracking-[0.14em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#FAF9F6]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LINKEDIN</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#88847E]" />
                </a>
              ) : (
                <span
                  title="Configure NEXT_PUBLIC_LINKEDIN_URL in .env or data/portfolio.ts"
                  className="inline-flex items-center gap-2 border border-[#2E2D2B]/70 bg-[#1A1918]/60 px-5 py-3 font-mono text-xs tracking-[0.14em] text-[#88847E]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LINKEDIN — URL PENDING</span>
                </span>
              )}

              {/* Resume download */}
              <a
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFileName}
                className="group inline-flex items-center gap-2 border border-[#E65336] bg-[#E65336] px-5 py-3 font-mono text-xs font-medium tracking-[0.14em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#FAF9F6] hover:bg-transparent hover:text-[#FAF9F6]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>DOWNLOAD RESUME</span>
              </a>
            </div>

            {/* Back to top */}
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex w-fit items-center gap-2.5 border border-[#2E2D2B] bg-[#1F1E1D] px-5 py-3 font-mono text-xs tracking-[0.14em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#FAF9F6] hover:text-[#FAF9F6]"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
