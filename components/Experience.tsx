"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experienceContent } from "@/data/portfolio";

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Experience() {
  const reduceMotion = useReducedMotion();
  const { experience, education } = experienceContent;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="dark-section bg-[#171717] py-16 text-[#FAF9F6] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: revealEase }}
          className="mb-8 grid grid-cols-1 items-end gap-4 border-b border-[#353330] pb-6 sm:mb-9 sm:pb-7 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12"
        >
          <div>
            <span className="mb-3 block font-mono text-[10px] tracking-[0.16em] text-[#A7A29A] sm:text-[11px]">
              {experienceContent.eyebrow}
            </span>
            <h2
              id="experience-heading"
              className="font-display text-[clamp(2.45rem,5vw,4.35rem)] font-bold uppercase leading-[0.93] tracking-[-0.06em] text-[#FAF9F6]"
            >
              {experienceContent.heading}
            </h2>
          </div>
          <p className="max-w-[440px] text-[14px] leading-[1.7] text-[#FAF9F6]/70 sm:text-base lg:justify-self-end">
            {experienceContent.supportingText}
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.12 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.09, delayChildren: 0.03 } },
          }}
          className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_0.8fr] lg:gap-5"
        >
          <motion.article
            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: revealEase } } }}
            className="group/experience relative border border-[#3B3935] bg-[#1D1C1A] p-5 transition-colors duration-300 [@media(hover:hover)]:hover:border-[#E65336]/55 sm:p-7 lg:p-8"
          >
            <div className="absolute bottom-7 left-0 top-7 w-[2px] bg-[#E65336] transition-all duration-300 [@media(hover:hover)]:group-hover/experience:top-5 [@media(hover:hover)]:group-hover/experience:bottom-5 motion-reduce:transition-none" aria-hidden="true" />
            <div className="pl-3 sm:pl-4">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[#393733] pb-4">
                <span className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-[#A7A29A] sm:text-[11px]">
                  <span className="font-serif text-xl italic text-[#E65336]">01</span>
                  PROFESSIONAL EXPERIENCE
                </span>
                <span className="font-mono text-[10px] tracking-[0.07em] text-[#C7C1B8] sm:text-[11px]">
                  {experience.duration}
                </span>
              </div>

              <h3 className="font-display text-[clamp(1.8rem,3.5vw,2.7rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[#FAF9F6]">
                {experience.role}
              </h3>
              <p className="mt-2 font-sans text-base font-medium text-[#E7E2DA] sm:text-lg">
                {experience.company}
              </p>
              <p className="mt-5 max-w-[690px] text-sm leading-[1.75] text-[#FAF9F6]/70 sm:text-[15px]">
                {experience.description}
              </p>

              <div className="mt-6 border-t border-[#393733] pt-5">
                <h4 className="mb-3 font-mono text-[10px] tracking-[0.14em] text-[#A7A29A]">KEY AREAS</h4>
                <ul className="flex flex-wrap gap-2">
                  {experience.keyAreas.map((area) => (
                    <li
                      key={area}
                      className="border border-[#47443F] px-2.5 py-1.5 text-[11px] leading-snug text-[#E7E2DA] sm:text-xs"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>

          <motion.article
            variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: revealEase } } }}
            className="group/education relative flex flex-col border border-[#3B3935] bg-[#1D1C1A] p-5 transition-colors duration-300 [@media(hover:hover)]:hover:border-[#E65336]/45 sm:p-7 lg:p-8"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[#393733] pb-4">
              <span className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-[#A7A29A] sm:text-[11px]">
                <span className="font-serif text-xl italic text-[#E65336]/80 transition-colors [@media(hover:hover)]:group-hover/education:text-[#E65336]">02</span>
                EDUCATION
              </span>
              <span className="font-mono text-[10px] tracking-[0.07em] text-[#C7C1B8] sm:text-[11px]">
                {education.duration}
              </span>
            </div>

            <div className="flex-1">
              <h3 className="font-display text-2xl font-semibold leading-[1.12] tracking-[-0.035em] text-[#FAF9F6] sm:text-[28px]">
                {education.degree}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#E7E2DA]/85 sm:text-base">
                {education.institution}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-[#393733] pt-4 font-mono text-[10px] tracking-[0.08em] text-[#A7A29A] sm:text-[11px]">
              <span>LOCATION</span>
              <span className="text-[#E7E2DA]">{education.location}</span>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
