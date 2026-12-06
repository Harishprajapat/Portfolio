"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Download, Mail } from "lucide-react";
import { contactContent, siteConfig } from "@/data/portfolio";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Contact() {
  const reduceMotion = useReducedMotion();
  const directionalArrow = reduceMotion ? "" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5";
  const backToTopArrow = reduceMotion ? "" : "group-hover:-translate-y-0.5";
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="dark-section border-t border-[#353330] bg-[#171717] py-16 text-[#FAF9F6] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.45, ease: revealEase }}
        >
          <span className="mb-4 block font-mono text-[10px] tracking-[0.16em] text-[#A7A29A] sm:text-[11px]">
            {contactContent.eyebrow}
          </span>

          <h2
            id="contact-heading"
            className="max-w-[1080px] font-display text-[clamp(2.45rem,6.9vw,5.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.06em] text-[#FAF9F6]"
          >
            <span className="block">{contactContent.headlineLine1}</span>
            <span className="mt-1 block font-serif text-[1.04em] font-normal italic leading-[1.05] tracking-[-0.045em] text-[#E65336]">
              {contactContent.headlineLine2}
            </span>
          </h2>

          <div className="mt-5 space-y-1 text-[14px] leading-[1.7] text-[#FAF9F6]/70 sm:mt-6 sm:text-base">
            {contactContent.supportingText.map((line) => <p key={line}>{line}</p>)}
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.12 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.09, delayChildren: 0.03 } },
          }}
          className="mt-9 grid grid-cols-1 gap-8 border-y border-[#353330] py-7 sm:mt-10 sm:py-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: revealEase } } }}
            className="min-w-0"
          >
            <h3 className="mb-4 font-mono text-[10px] tracking-[0.15em] text-[#A7A29A] sm:text-[11px]">
              CONTACT DIRECTLY
            </h3>
            <a
              href={`mailto:${contactContent.email}`}
              className="group inline-flex max-w-full items-center gap-2.5 font-display text-[clamp(1rem,2.5vw,1.75rem)] font-medium leading-tight tracking-[-0.025em] text-[#FAF9F6] transition-colors duration-200 hover:text-[#E65336] focus-visible:outline-[#E65336] sm:gap-3"
            >
              <Mail className="h-5 w-5 shrink-0 text-[#E65336] sm:h-6 sm:w-6" aria-hidden="true" />
              <span className="min-w-0 break-all underline decoration-[#47443F] underline-offset-4 transition-colors duration-200 group-hover:decoration-[#E65336] sm:break-normal">
                {contactContent.email}
              </span>
              <ArrowUpRight className={`h-4 w-4 shrink-0 text-[#A7A29A] transition-transform duration-200 group-hover:text-[#E65336] sm:h-5 sm:w-5 ${directionalArrow}`} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: revealEase } } }}
            className="lg:border-l lg:border-[#353330] lg:pl-10"
          >
            <h3 className="mb-3 font-mono text-[10px] tracking-[0.15em] text-[#A7A29A] sm:text-[11px]">
              PROFESSIONAL DETAILS
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1">
              {contactContent.professionalDetails.map((detail) => (
                <div key={detail.label} className="flex items-baseline justify-between gap-4 border-b border-[#353330] py-2.5 first:pt-1 last:border-0 sm:pr-4 lg:pr-0">
                  <dt className="shrink-0 font-mono text-[9px] tracking-[0.13em] text-[#88847E] sm:text-[10px]">{detail.label}</dt>
                  <dd className="text-right text-sm text-[#E7E2DA]">{detail.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.38, delay: 0.08, ease: revealEase }}
          className="mt-6 flex flex-col gap-5 sm:mt-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 flex-1 items-center justify-center gap-2 border border-[#47443F] px-3.5 py-2.5 font-mono text-[10px] tracking-[0.12em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#FAF9F6] focus-visible:outline-[#E65336] sm:flex-none sm:px-4 sm:text-[11px]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GITHUB</span>
              <ArrowUpRight className={`h-3.5 w-3.5 text-[#A7A29A] transition-transform duration-200 ${directionalArrow}`} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 flex-1 items-center justify-center gap-2 border border-[#47443F] px-3.5 py-2.5 font-mono text-[10px] tracking-[0.12em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#FAF9F6] focus-visible:outline-[#E65336] sm:flex-none sm:px-4 sm:text-[11px]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LINKEDIN</span>
              <ArrowUpRight className={`h-3.5 w-3.5 text-[#A7A29A] transition-transform duration-200 ${directionalArrow}`} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.resumeUrl}
              download={siteConfig.resumeFileName}
              className="group inline-flex min-h-11 flex-1 items-center justify-center gap-2 border border-[#E65336] bg-[#E65336] px-3.5 py-2.5 font-mono text-[10px] font-medium tracking-[0.1em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#FAF9F6] hover:bg-transparent focus-visible:outline-[#E65336] sm:flex-none sm:px-4 sm:text-[11px]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>DOWNLOAD RESUME</span>
              <ArrowUpRight className={`h-3.5 w-3.5 transition-transform duration-200 ${directionalArrow}`} aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex w-fit items-center gap-2 self-end font-mono text-[10px] tracking-[0.13em] text-[#A7A29A] transition-colors hover:text-[#FAF9F6] focus-visible:outline-[#E65336] sm:self-auto sm:text-[11px]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className={`h-3.5 w-3.5 transition-transform duration-200 ${backToTopArrow}`} aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
