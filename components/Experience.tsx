"use client";

import { motion } from "framer-motion";
import { experienceContent } from "@/data/portfolio";

export function Experience() {
  const { experience, education } = experienceContent;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="dark-section bg-[#171717] py-20 text-[#FAF9F6] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 grid grid-cols-1 items-end gap-6 border-b border-[#2E2D2B] pb-10 lg:mb-16 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <span className="mb-3 block font-mono text-xs tracking-[0.18em] text-[#88847E]">
              {experienceContent.eyebrow}
            </span>
            <h2
              id="experience-heading"
              className="font-display text-[clamp(2.3rem,5.5vw,4.75rem)] font-normal uppercase leading-[0.92] tracking-[-0.03em] text-[#FAF9F6]"
            >
              {experienceContent.heading}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md font-sans text-base leading-relaxed text-[#FAF9F6]/70">
              {experienceContent.supportingText}
            </p>
          </div>
        </motion.div>

        {/* Dual-Column Editorial Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Professional Experience */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex flex-col justify-between border border-[#2E2D2B] bg-[#1C1B1A] p-6 transition-colors duration-200 hover:border-[#E65336]/50 sm:p-9 lg:col-span-7"
          >
            <div>
              {/* Top Timeline Strip */}
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#2E2D2B] pb-5">
                <div className="flex items-center gap-3">
                  <span className="font-serif italic text-2xl text-[#E65336]">
                    01
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#88847E]">
                    PROFESSIONAL EXPERIENCE
                  </span>
                </div>
                <span className="border border-[#2E2D2B] bg-[#141414] px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-[#FAF9F6]/85">
                  {experience.duration}
                </span>
              </div>

              {/* Role & Company */}
              <h3 className="font-display text-3xl font-normal tracking-tight text-[#FAF9F6] sm:text-4xl">
                {experience.role}
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-sans text-lg font-medium text-[#FAF9F6]/85 sm:text-xl">
                  {experience.company}
                </span>
                <span className="text-[#88847E]" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-xs tracking-[0.14em] text-[#88847E]">
                  {experience.location}
                </span>
              </div>

              {/* Description */}
              <p className="mt-5 font-sans text-base leading-[1.7] text-[#FAF9F6]/75">
                {experience.description}
              </p>

              {/* Key Areas */}
              <div className="mt-7 border-t border-[#2E2D2B] pt-6">
                <span className="mb-4 block font-mono text-[10px] tracking-[0.18em] text-[#88847E]">
                  KEY AREAS
                </span>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {experience.keyAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-[#FAF9F6]/80"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E65336]"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Subtle Bottom Accent */}
            <div className="mt-8 h-px w-12 bg-[#E65336]/60 transition-all duration-300 group-hover:w-20 group-hover:bg-[#E65336]" aria-hidden="true" />
          </motion.article>

          {/* RIGHT COLUMN: Education */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex flex-col justify-between border border-[#2E2D2B] bg-[#1C1B1A] p-6 transition-colors duration-200 hover:border-[#E65336]/50 sm:p-9 lg:col-span-5"
          >
            <div>
              {/* Top Timeline Strip */}
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#2E2D2B] pb-5">
                <div className="flex items-center gap-3">
                  <span className="font-serif italic text-2xl text-[#E65336]">
                    02
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#88847E]">
                    EDUCATION
                  </span>
                </div>
                <span className="border border-[#2E2D2B] bg-[#141414] px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-[#FAF9F6]/85">
                  {education.duration}
                </span>
              </div>

              {/* Degree & Institution */}
              <h3 className="font-display text-3xl font-normal tracking-tight text-[#FAF9F6] sm:text-[34px] sm:leading-[1.12]">
                {education.degree}
              </h3>

              <p className="mt-4 font-sans text-lg font-medium leading-snug text-[#FAF9F6]/85">
                {education.institution}
              </p>

              {/* Metadata */}
              <div className="mt-8 space-y-3 border-t border-[#2E2D2B] pt-6">
                <div className="flex items-center justify-between font-mono text-xs tracking-[0.14em]">
                  <span className="text-[#88847E]">LOCATION</span>
                  <span className="text-[#FAF9F6]/85">{education.location}</span>
                </div>
                <div className="flex items-center justify-between font-mono text-xs tracking-[0.14em]">
                  <span className="text-[#88847E]">TIMELINE</span>
                  <span className="text-[#FAF9F6]/85">{education.duration}</span>
                </div>
              </div>
            </div>

            {/* Subtle Bottom Accent */}
            <div className="mt-8 h-px w-12 bg-[#E65336]/60 transition-all duration-300 group-hover:w-20 group-hover:bg-[#E65336]" aria-hidden="true" />
          </motion.article>
        </div>
      </div>
    </section>
  );
}
