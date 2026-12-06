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

  const smoothRotateX = useSpring(rotateX, { stiffness: 180, damping: 22 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 180, damping: 22 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(xPct * 5);
    rotateX.set(-yPct * 5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-center bg-[#F5F1E8] pt-24 pb-14 text-[#171717] sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-16"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Identifier, Headline, Bio, CTAs, Availability */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:col-span-7"
          >
            {/* Small Professional Identifier */}
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#D8D2C7] pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-[#171717]">
                <span className="h-2 w-2 bg-[#E65336]" aria-hidden="true" />
                {heroContent.nameLabel}
              </span>
              <span className="hidden sm:inline text-[#D8D2C7]" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-xs tracking-[0.16em] text-[#5C5852]">
                {heroContent.designationLabel}
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="font-display text-[clamp(2.5rem,5.8vw,5.4rem)] uppercase leading-[0.94] tracking-[-0.035em] text-[#171717]">
              <span className="block font-normal">{heroContent.headlineLine1}</span>
              <span className="mt-1 block font-normal">
                {heroContent.headlineLine2Prefix}
                <span className="font-serif italic font-normal tracking-[-0.015em] text-[#E65336]">
                  {heroContent.headlineLine2Highlight}
                </span>
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="mt-6 max-w-xl font-sans text-base leading-[1.68] text-[#171717]/80 sm:text-lg sm:leading-[1.68]">
              {heroContent.supportingCopy}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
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
                className="group inline-flex items-center gap-3 border border-[#D8D2C7] bg-[#FAF9F6] px-6 py-3.5 font-mono text-xs font-medium tracking-[0.15em] text-[#171717] transition-colors duration-200 hover:border-[#171717]"
              >
                <span>{heroContent.secondaryCta.label}</span>
                <ArrowDown className="h-4 w-4 text-[#E65336] transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Availability Details */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#D8D2C7] pt-5">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E65336] opacity-50 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E65336]" />
                </span>
                <span className="font-mono text-[11px] font-medium tracking-[0.15em] text-[#171717]">
                  {heroContent.availabilityLine1}
                </span>
              </div>
              <span className="font-mono text-[11px] tracking-[0.15em] text-[#5C5852]">
                {heroContent.availabilityLine2}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Prominent Editorial Portrait with Subtle 3D Tilt & Vermilion Accent */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:col-span-5"
          >
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: 900 }}
              className="mx-auto max-w-sm sm:max-w-md lg:ml-auto lg:max-w-[440px]"
            >
              <motion.figure
                style={
                  prefersReducedMotion
                    ? undefined
                    : { rotateX: smoothRotateX, rotateY: smoothRotateY }
                }
                className="group relative border border-[#D8D2C7] bg-[#FAF9F6] p-3 shadow-[0_18px_50px_-28px_rgba(23,23,23,0.22)] transition-colors duration-300 hover:border-[#171717]/40"
              >
                {/* Vermilion Editorial Corner Accent */}
                <span
                  aria-hidden="true"
                  className="absolute -top-px -right-px z-10 h-5 w-5 border-t-2 border-r-2 border-[#E65336]"
                />

                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#ECE6DA] lg:aspect-[5/6] lg:max-h-[500px]">
                  <Image
                    src={siteConfig.profileImage.src}
                    alt={siteConfig.profileImage.alt}
                    fill
                    priority
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 448px, 38vw"
                    className="object-cover object-[50%_15%] transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                  />
                  {/* Subtle controlled warm highlight on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/20 via-transparent to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-15"
                  />
                </div>

                <figcaption className="mt-3 flex items-center justify-between border-t border-[#D8D2C7] pt-3 font-mono text-[11px] tracking-[0.14em] text-[#5C5852]">
                  <span className="text-[#171717]">{siteConfig.fullName}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 bg-[#E65336]" aria-hidden="true" />
                    MUMBAI
                  </span>
                </figcaption>
              </motion.figure>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
