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
          <span className="mb-3 block font-mono text-xs tracking-[0.18em] text-[#5C5852]">
            {aboutContent.eyebrow}
          </span>
          <h2
            id="about-heading"
            className="font-display text-[clamp(2.2rem,5.2vw,4.5rem)] font-normal uppercase leading-[0.95] tracking-[-0.03em] text-[#171717]"
          >
            <span className="block">{aboutContent.headlineLine1}</span>
            <span className="block font-serif italic normal-case tracking-[-0.02em] text-[#E65336]">
              {aboutContent.headlineLine2}
            </span>
          </h2>
        </motion.div>

        {/* Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Concise Intro, Philosophy, 4 Info Blocks */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="max-w-2xl font-sans text-lg leading-[1.68] text-[#171717]/85 sm:text-xl sm:leading-[1.65]">
              {aboutContent.intro}
            </p>

            {/* Engineering Philosophy Statement */}
            <blockquote className="mt-7 border-l-2 border-[#E65336] bg-[#FAF9F6]/80 px-5 py-4 font-serif italic text-xl leading-relaxed text-[#171717] sm:text-2xl">
              &ldquo;{aboutContent.philosophy}&rdquo;
            </blockquote>

            {/* Four Compact Information Blocks */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {aboutContent.details.map((detail, idx) => (
                <motion.div
                  key={detail.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border border-[#D8D2C7] bg-[#FAF9F6] px-4 py-3.5 transition-colors hover:border-[#171717]/40"
                >
                  <span className="block font-mono text-[10px] tracking-[0.18em] text-[#5C5852]">
                    {detail.label}
                  </span>
                  <span className="mt-1 block font-sans text-sm font-medium text-[#171717]">
                    {detail.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Smaller Portrait — Grayscale to Color on Hover + Vermilion Border Detail */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.09, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <figure className="group relative mx-auto max-w-[360px] border border-[#D8D2C7] bg-[#FAF9F6] p-2.5 lg:ml-auto lg:mr-0">
              {/* Restrained Vermilion Corner Detail */}
              <span
                aria-hidden="true"
                className="absolute -bottom-px -left-px z-10 h-5 w-5 border-b-2 border-l-2 border-[#E65336]"
              />

              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE6DA]">
                <Image
                  src={siteConfig.profileImage.src}
                  alt={siteConfig.profileImage.alt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 360px"
                  className="object-cover object-[50%_22%] grayscale-[75%] transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:grayscale-0 motion-reduce:group-hover:scale-100"
                />
              </div>

              <figcaption className="mt-2.5 flex items-center justify-between border-t border-[#D8D2C7] pt-2.5 font-mono text-[10px] tracking-[0.14em] text-[#5C5852]">
                <span className="text-[#171717]">HARISH PRAJAPAT</span>
                <span>MUMBAI, IN</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
