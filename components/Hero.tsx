"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { heroContent, siteConfig } from "@/data/portfolio";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, { stiffness: 180, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 180, damping: 24 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(xPct * 4.5);
    rotateX.set(-yPct * 4.5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between bg-[#F5F1E8] pt-24 pb-8 text-[#171717] sm:pt-28 sm:pb-10 lg:pt-28 lg:pb-10"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Editorial Two-Zone Grid (Desktop) / Intentional Vertical Stack (Mobile) */}
        <div className="grid grid-cols-1 gap-y-8 md:grid-cols-12 md:gap-x-8 md:gap-y-10 lg:gap-x-12 lg:gap-y-10">
          {/* Mobile-Only Top Identifier (Step 1 on Mobile) */}
          <div className="order-1 flex items-center gap-2.5 border-b border-[#D8D2C7] pb-3 md:hidden">
            <span className="h-2 w-2 bg-[#E65336]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#5C5852]">
              {heroContent.identifierLabel}
            </span>
          </div>

          {/* UPPER-LEFT: Oversized Role Heading + Understated Tech Labels (Step 2 on Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 md:col-span-7 md:col-start-1 md:row-start-1 lg:col-span-6"
          >
            <h1 className="font-display text-[clamp(2.85rem,7.2vw,6.1rem)] font-normal uppercase leading-[0.88] tracking-[-0.04em] text-[#171717]">
              <span className="block">{heroContent.roleLine1}</span>
              <span className="block text-[#171717]">{heroContent.roleLine2}</span>
            </h1>

            {/* Understated Technology Label Row */}
            <ul
              aria-label="Core technologies"
              className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#D8D2C7] pt-3.5 font-mono text-[11px] tracking-[0.16em] text-[#5C5852]"
            >
              {heroContent.techLabels.map((label, idx) => (
                <li key={label} className="inline-flex items-center gap-4">
                  <span>{label}</span>
                  {idx < heroContent.techLabels.length - 1 && (
                    <span className="text-[#D8D2C7]" aria-hidden="true">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* LOWER-LEFT: Editorial Profile Portrait (Step 3 on Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 md:col-span-5 md:col-start-1 md:row-start-2 md:self-end lg:col-span-5"
          >
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: 900 }}
              className="mx-auto max-w-[320px] sm:max-w-[350px] md:mx-0 md:max-w-[320px] lg:max-w-[350px]"
            >
              <motion.figure
                style={
                  prefersReducedMotion
                    ? undefined
                    : { rotateX: smoothRotateX, rotateY: smoothRotateY }
                }
                className="group relative border border-[#D8D2C7] bg-[#FAF9F6] p-2.5 shadow-[0_18px_45px_-28px_rgba(23,23,23,0.22)] transition-colors duration-300 hover:border-[#171717]/40"
              >
                {/* Small Vermilion Editorial Corner Accent */}
                <span
                  aria-hidden="true"
                  className="absolute -top-px -right-px z-10 h-4 w-4 border-t-2 border-r-2 border-[#E65336]"
                />

                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#ECE6DA]">
                  <Image
                    src={siteConfig.profileImage.src}
                    alt={siteConfig.profileImage.alt}
                    fill
                    priority
                    sizes="(max-width: 640px) 320px, (max-width: 1024px) 320px, 350px"
                    className="object-cover object-[50%_15%] grayscale-[20%] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0 motion-reduce:group-hover:scale-100"
                  />
                </div>

                <figcaption className="mt-2.5 flex items-center justify-between border-t border-[#D8D2C7] pt-2.5 font-mono text-[10px] tracking-[0.14em] text-[#5C5852]">
                  <span className="text-[#171717]">{siteConfig.shortLocation}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 bg-[#E65336]" aria-hidden="true" />
                    ENGINEER
                  </span>
                </figcaption>
              </motion.figure>
            </div>
          </motion.div>

          {/* UPPER-RIGHT: Availability Metadata + Concise Introduction (Step 5 & 6 on Mobile via inner order, or separate blocks) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="order-5 flex flex-col gap-5 md:order-none md:col-span-5 md:col-start-8 md:row-start-1 md:justify-self-end lg:col-span-5 lg:col-start-8"
          >
            {/* Availability & Location Metadata */}
            <div className="order-2 flex flex-col gap-1.5 border-l-2 border-[#E65336] pl-4 md:order-1">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E65336] opacity-50 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E65336]" />
                </span>
                <span className="font-mono text-[11px] font-medium tracking-[0.15em] text-[#171717]">
                  {heroContent.availabilityStatus}
                </span>
              </div>
              <span className="font-mono text-[11px] tracking-[0.15em] text-[#5C5852]">
                {heroContent.locationLabel}
              </span>
              <span className="font-mono text-[11px] tracking-[0.15em] text-[#5C5852]">
                {heroContent.relocationLabel}
              </span>
            </div>

            {/* Concise Professional Introduction */}
            <p className="order-1 max-w-md font-sans text-base leading-[1.68] text-[#171717]/85 sm:text-lg md:order-2">
              {heroContent.supportingCopy}
            </p>
          </motion.div>

          {/* LOWER-RIGHT: Large Editorial Name + CTAs (Step 4 & 7 on Mobile — separated cleanly with responsive flex/contents or dedicated order) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="order-4 md:order-none md:col-span-7 md:col-start-6 md:row-start-2 md:flex md:flex-col md:items-end md:justify-end md:text-right lg:col-span-6 lg:col-start-7"
          >
            {/* Large Editorial Name */}
            <div className="md:mb-7">
              <span className="mb-2 hidden font-mono text-[11px] tracking-[0.18em] text-[#5C5852] md:block">
                00 / IDENTITY
              </span>
              <p className="font-display text-[clamp(2.75rem,6.4vw,5.5rem)] font-normal uppercase leading-[0.88] tracking-[-0.035em] text-[#171717]">
                <span className="block">{heroContent.firstName}</span>
                <span className="block font-serif italic font-normal tracking-[-0.02em] text-[#E65336]">
                  {heroContent.lastName}
                </span>
              </p>
            </div>

            {/* Desktop & Tablet CTAs */}
            <div className="hidden flex-wrap items-center justify-end gap-3.5 md:flex">
              <a
                href={heroContent.primaryCta.href}
                className="group inline-flex items-center gap-3 border border-[#171717] bg-[#171717] px-6 py-3.5 font-mono text-xs font-medium tracking-[0.15em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#E65336] hover:bg-[#E65336]"
              >
                <span>{heroContent.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={heroContent.secondaryCta.href}
                download={siteConfig.resumeFileName}
                className="group inline-flex items-center gap-2.5 border border-[#D8D2C7] bg-[#FAF9F6] px-5 py-3.5 font-mono text-xs font-medium tracking-[0.15em] text-[#171717] transition-colors duration-200 hover:border-[#171717]"
              >
                <span>{heroContent.secondaryCta.label}</span>
                <ArrowDown className="h-4 w-4 text-[#E65336] transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Mobile-Only CTAs (Step 7 on Mobile) */}
          <div className="order-7 flex flex-wrap items-center gap-3 pt-1 md:hidden">
            <a
              href={heroContent.primaryCta.href}
              className="group inline-flex items-center gap-2.5 border border-[#171717] bg-[#171717] px-5 py-3.5 font-mono text-xs font-medium tracking-[0.15em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#E65336] hover:bg-[#E65336]"
            >
              <span>{heroContent.primaryCta.label}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={heroContent.secondaryCta.href}
              download={siteConfig.resumeFileName}
              className="group inline-flex items-center gap-2 border border-[#D8D2C7] bg-[#FAF9F6] px-5 py-3.5 font-mono text-xs font-medium tracking-[0.15em] text-[#171717] transition-colors duration-200 hover:border-[#171717]"
            >
              <span>{heroContent.secondaryCta.label}</span>
              <ArrowDown className="h-4 w-4 text-[#E65336]" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="mx-auto mt-8 flex w-full max-w-[1440px] items-center justify-between border-t border-[#D8D2C7]/80 px-5 pt-4 sm:px-8 lg:px-12">
        <a
          href="#work"
          className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#5C5852] transition-colors hover:text-[#171717]"
        >
          <span>{heroContent.scrollLabel}</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#E65336] transition-transform duration-200 group-hover:translate-y-0.5" />
        </a>
        <span className="hidden font-mono text-[11px] tracking-[0.16em] text-[#5C5852] sm:inline">
          SELECTED WORK · 01–02
        </span>
      </div>
    </section>
  );
}
