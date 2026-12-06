"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { aboutContent, siteConfig } from "@/data/portfolio";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F5F1E8] py-20 text-[#171717] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 border-b border-[#D8D2C7] pb-10 lg:mb-14"
        >
          <span className="mb-3 block font-mono text-xs tracking-[0.18em] text-[#88847E]">
            {aboutContent.eyebrow}
          </span>
          <h2
            id="about-heading"
            className="font-display text-[clamp(2.3rem,5.5vw,4.75rem)] font-normal uppercase leading-[0.94] tracking-[-0.03em] text-[#171717]"
          >
            <span className="block">{aboutContent.headlineLine1}</span>
            <span className="block font-serif italic normal-case tracking-[-0.02em] text-[#E65336]">
              {aboutContent.headlineLine2}
            </span>
          </h2>
        </motion.div>

        {/* Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Narrative Text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-7"
          >
            <div className="space-y-5 font-sans text-base leading-[1.72] text-[#171717]/80 sm:text-lg sm:leading-[1.72]">
              {aboutContent.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "text-xl font-medium leading-[1.55] text-[#171717] sm:text-2xl"
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Personal Details Grid */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#D8D2C7] pt-8 sm:grid-cols-2">
              {aboutContent.details.map((detail) => (
                <div key={detail.label}>
                  <span className="block font-mono text-[10px] tracking-[0.18em] text-[#88847E]">
                    {detail.label}
                  </span>
                  <span className="mt-1 block font-sans text-sm font-medium text-[#171717]">
                    {detail.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Portrait — tighter crop, different composition from Hero */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.09, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start justify-start lg:col-span-6 xl:col-span-5"
          >
            {/* Portrait — tighter square crop, face centred at ~35% from top */}
            <figure className="w-full">
              <div className="relative overflow-hidden border border-[#D8D2C7] bg-[#ECE6DA]" style={{ aspectRatio: "1/1" }}>
                <Image
                  src={siteConfig.profileImage.src}
                  alt={siteConfig.profileImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 36vw"
                  className="object-cover object-[50%_30%]"
                />
                {/* Warm editorial overlay — lighter than Hero */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#E65336]/5 via-transparent to-transparent"
                />
              </div>

              <figcaption className="mt-4 flex items-center justify-between border-t border-[#D8D2C7] pt-4 font-mono text-[11px] tracking-[0.14em] text-[#88847E]">
                <span>
                  <span className="text-[#171717]">HARISH PRAJAPAT</span>
                  {" · "}FULL STACK DEVELOPER
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-[#E65336]" aria-hidden="true" />
                  MUMBAI
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
