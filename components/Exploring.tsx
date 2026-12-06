"use client";

import { motion } from "framer-motion";
import { engineeringFocusContent } from "@/data/portfolio";

export function Exploring() {
  return (
    <section
      id="engineering-focus"
      aria-labelledby="focus-heading"
      className="dark-section bg-[#171717] py-20 text-[#FAF9F6] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 grid grid-cols-1 items-end gap-6 border-b border-[#2E2D2B] pb-10 lg:mb-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <span className="mb-3 block font-mono text-xs tracking-[0.18em] text-[#88847E]">
              {engineeringFocusContent.eyebrow}
            </span>
            <h2
              id="focus-heading"
              className="font-display text-[clamp(2.3rem,5.5vw,4.75rem)] font-normal uppercase leading-[0.92] tracking-[-0.03em] text-[#FAF9F6]"
            >
              {engineeringFocusContent.heading}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md font-sans text-base leading-relaxed text-[#FAF9F6]/70">
              {engineeringFocusContent.supportingText}
            </p>
          </div>
        </motion.div>

        {/* Three Technical Focus Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {engineeringFocusContent.items.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col border border-[#2E2D2B] bg-[#1C1B1A] p-6 transition-colors duration-200 hover:border-[#E65336]/55 sm:p-7"
            >
              <div className="mb-5 flex items-baseline justify-between border-b border-[#2E2D2B] pb-4">
                <span className="font-serif italic text-3xl text-[#E65336]/80 transition-colors group-hover:text-[#E65336]">
                  {item.number}
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#88847E]">
                  FOCUS AREA
                </span>
              </div>

              <h3 className="font-display text-xl font-normal uppercase tracking-tight text-[#FAF9F6] sm:text-2xl">
                {item.category}
              </h3>

              <p className="mt-3 font-sans text-sm leading-relaxed text-[#FAF9F6]/75">
                {item.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#2E2D2B] pt-4">
                {item.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2.5 font-sans text-xs text-[#FAF9F6]/80 sm:text-sm"
                  >
                    <span
                      className="h-1 w-1 shrink-0 bg-[#E65336]"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>

              {/* Technology Labels */}
              <div className="mt-auto pt-6">
                <div className="flex flex-wrap gap-2">
                  {item.techLabels.map((label) => (
                    <span
                      key={label}
                      className="border border-[#2E2D2B] bg-[#141414] px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-[#88847E] transition-colors group-hover:border-[#E65336]/30 group-hover:text-[#FAF9F6]/85"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
