"use client";

import type { PointerEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { heroContent, siteConfig } from "@/data/portfolio";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 180, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 180, damping: 24 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 3.5);
    rotateX.set(-((event.clientY - rect.top) / rect.height - 0.5) * 3.5);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="flex min-h-[100svh] flex-col bg-[#F5F1E8] pt-16 text-[#171717]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-stretch gap-x-8 gap-y-5 px-5 py-5 sm:px-8 sm:py-7 md:items-center md:grid-cols-[minmax(0,1.48fr)_minmax(260px,0.82fr)] md:gap-y-0 md:px-10 md:py-6 lg:grid-cols-[minmax(0,1.52fr)_minmax(320px,0.8fr)] lg:gap-x-14 lg:px-12 lg:py-7">
        <div className="contents md:block">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 mb-1 flex items-center gap-2.5 border-b border-[#D8D2C7] pb-3 md:mb-5 md:border-0 md:pb-0"
          >
            <span className="h-2 w-2 rounded-full bg-[#E65336]" aria-hidden="true" />
            <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#5C5852] sm:text-[11px]">
              {heroContent.availabilityStatus}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 md:mb-5"
          >
            <h1 className="font-display text-[clamp(3.35rem,8.25vw,7.4rem)] font-bold uppercase leading-[0.79] tracking-[-0.075em] text-[#171717] md:text-[clamp(4rem,7.5vw,7.2rem)] lg:text-[clamp(5rem,7.25vw,7.5rem)]">
              <span className="block whitespace-nowrap">{heroContent.roleLine1}</span>
              <span className="mt-2 block whitespace-nowrap">{heroContent.roleLine2}</span>
            </h1>
            <ul aria-label="Core technologies" className="mt-5 flex flex-wrap gap-x-3 gap-y-1 border-t border-[#D8D2C7] pt-3 font-mono text-[9px] tracking-[0.11em] text-[#5C5852] sm:text-[10px] md:mt-4">
              {heroContent.techLabels.map((label, index) => (
                <li key={label} className="flex items-center gap-3">
                  <span>{label}</span>
                  {index < heroContent.techLabels.length - 1 && <span aria-hidden="true" className="text-[#B9B1A5]">/</span>}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 md:mb-4"
          >
            <p className="font-display text-[clamp(2.15rem,4.35vw,3.65rem)] font-bold uppercase tracking-[-0.055em]">
              <span className="block leading-[0.94]">{heroContent.firstName}</span>
              <span className="mt-[0.1em] ml-[0.13em] block font-serif font-normal italic leading-[1.02] tracking-[-0.035em] text-[#E65336]">{heroContent.lastName}</span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="order-4 max-w-[38rem] text-[14px] leading-[1.6] text-[#403D38] sm:text-base md:mb-5 md:max-w-[34rem]"
          >
            {heroContent.supportingCopy}
          </motion.p>

          <div className="order-7 flex flex-wrap gap-2 border-t border-[#D8D2C7] pt-3 font-mono text-[9px] tracking-[0.12em] text-[#5C5852] md:mb-6 md:border-0 md:pt-0">
            <span>{heroContent.locationLabel}</span>
            <span aria-hidden="true">/</span>
            <span>{heroContent.relocationLabel}</span>
          </div>

          <div className="order-6 flex flex-wrap items-center gap-2.5 sm:gap-3 md:gap-3.5">
            <a
              href={heroContent.primaryCta.href}
              className="group inline-flex min-h-12 items-center gap-2.5 border border-[#171717] bg-[#171717] px-4 py-3 font-mono text-[10px] font-medium tracking-[0.1em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#E65336] hover:bg-[#E65336] sm:px-5 sm:text-[11px]"
            >
              <span>{heroContent.primaryCta.label}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={heroContent.secondaryCta.href}
              download={siteConfig.resumeFileName}
              className="group inline-flex min-h-12 items-center gap-2 border border-[#D8D2C7] bg-[#FAF9F6] px-4 py-3 font-mono text-[10px] font-medium tracking-[0.08em] text-[#171717] transition-colors duration-200 hover:border-[#171717] sm:gap-2.5 sm:px-5 sm:text-[11px]"
            >
              <span>{heroContent.secondaryCta.label}</span>
              <ArrowDown className="h-4 w-4 text-[#E65336] transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="order-5 mx-auto w-full max-w-[330px] md:order-none md:max-w-none"
        >
          <div onPointerMove={handlePointerMove} onPointerLeave={resetTilt} style={{ perspective: 900 }}>
            <motion.figure
              style={prefersReducedMotion ? undefined : { rotateX: smoothRotateX, rotateY: smoothRotateY }}
              className="group relative border border-[#D8D2C7] bg-[#FAF9F6] p-2.5 shadow-[0_20px_50px_-34px_rgba(23,23,23,0.4)] transition-colors duration-300 [@media(hover:hover)]:hover:border-[#171717]/40 sm:p-3 md:mx-auto md:max-w-[360px] lg:max-w-[400px] xl:max-w-[420px]"
            >
              <span aria-hidden="true" className="absolute -right-px -top-px z-10 h-7 w-7 border-r-2 border-t-2 border-[#E65336] transition-all duration-300 [@media(hover:hover)]:group-hover:h-9 [@media(hover:hover)]:group-hover:w-9 [@media(hover:hover)]:group-hover:border-r-[3px] [@media(hover:hover)]:group-hover:border-t-[3px]" />
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#ECE6DA]">
                <Image
                  src={siteConfig.profileImage.src}
                  alt={siteConfig.profileImage.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 767px) 330px, (max-width: 1100px) 36vw, 420px"
                  className="object-cover object-[50%_15%] grayscale-[12%] transition-all duration-700 ease-out [@media(hover:hover)]:group-hover:scale-[1.04] [@media(hover:hover)]:group-hover:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between border-t border-[#D8D2C7] pt-2.5 font-mono text-[9px] tracking-[0.12em] text-[#5C5852] sm:text-[10px]">
                <span>{siteConfig.shortLocation}</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[#E65336]" aria-hidden="true" />FULL STACK DEVELOPER</span>
              </figcaption>
            </motion.figure>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[#D8D2C7]/80 px-5 py-3 sm:px-8 md:px-10 lg:px-12">
        <a href="#work" className="group inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-[#5C5852] transition-colors hover:text-[#171717] sm:text-[10px]">
          <span>{heroContent.scrollLabel}</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#E65336] transition-transform duration-200 group-hover:translate-y-0.5" />
        </a>
        <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#5C5852] sm:inline">SELECTED WORK · 01–02</span>
      </div>
    </section>
  );
}
