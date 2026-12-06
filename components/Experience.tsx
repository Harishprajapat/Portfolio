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
          className="mb-14 border-b border-[#2E2D2B] pb-10 lg:mb-16"
        >
          <span className="mb-3 block font-mono text-xs tracking-[0.18em] text-[#88847E]">
            {experienceContent.eyebrow}
          </span>
          <h2
            id="experience-heading"
            className="font-display text-[clamp(2.3rem,5.5vw,4.75rem)] font-normal uppercase leading-[0.92] tracking-[-0.03em] text-[#FAF9F6]"
          >
            {experienceContent.heading}
          </h2>
          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-[#FAF9F6]/65">
            {experienceContent.supportingText}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Experience Entry */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Type Badge + Period */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 border border-[#2E2D2B] bg-[#1F1E1D] px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] text-[#88847E]">
                PROFESSIONAL EXPERIENCE
              </span>
              <span className="font-mono text-xs tracking-[0.14em] text-[#88847E]">
                {experience.duration}
              </span>
            </div>

            {/* Role + Company */}
            <h3 className="font-display text-3xl font-normal tracking-tight text-[#FAF9F6] sm:text-4xl lg:text-5xl">
              {experience.role}
            </h3>
            <p className="mt-2 font-sans text-xl font-medium text-[#FAF9F6]/80 sm:text-2xl">
              {experience.company}
            </p>
            <p className="mt-1 font-mono text-xs tracking-[0.14em] text-[#88847E]">
              {experience.location}
            </p>

            {/* Responsibilities */}
            <div className="mt-8 border-t border-[#2E2D2B] pt-6">
              <span className="mb-4 block font-mono text-[10px] tracking-[0.18em] text-[#88847E]">
                RESPONSIBILITIES
              </span>
              <ul className="space-y-3">
                {experience.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-sans text-base leading-relaxed text-[#FAF9F6]/80"
                  >
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#E65336]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="border border-[#2E2D2B] bg-[#1A1918] p-6 sm:p-8">
              {/* Education Badge */}
              <span className="mb-6 inline-flex items-center gap-2 border border-[#2E2D2B] px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] text-[#88847E]">
                EDUCATION
              </span>

              <h3 className="font-display text-2xl font-normal tracking-tight text-[#FAF9F6] sm:text-3xl">
                {education.degree}
              </h3>
              <p className="mt-3 font-sans text-base font-medium leading-snug text-[#FAF9F6]/80">
                {education.institution}
              </p>
              <p className="mt-1 font-mono text-xs tracking-[0.12em] text-[#88847E]">
                {education.location}
              </p>

              <div className="mt-6 border-t border-[#2E2D2B] pt-5">
                <div className="flex items-center justify-between font-mono text-xs tracking-[0.14em]">
                  <span className="text-[#88847E]">DURATION</span>
                  <span className="text-[#FAF9F6]/80">{education.duration}</span>
                </div>
              </div>

              {/* Vermilion accent line */}
              <div className="mt-6 h-px w-12 bg-[#E65336]" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
