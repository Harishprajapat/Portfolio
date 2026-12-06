"use client";

import { motion } from "framer-motion";
import { exploringContent } from "@/data/portfolio";

export function Exploring() {
  return (
    <section
      id="exploring"
      aria-labelledby="exploring-heading"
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
            {exploringContent.eyebrow}
          </span>
          <h2
            id="exploring-heading"
            className="font-display text-[clamp(2.3rem,5.5vw,4.75rem)] font-normal uppercase leading-[0.92] tracking-[-0.03em] text-[#FAF9F6]"
          >
            {exploringContent.heading}
          </h2>
          <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-[#FAF9F6]/65">
            {exploringContent.supportingText}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {exploringContent.items.map((item, idx) => (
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
              className="group flex flex-col border border-[#2E2D2B] bg-[#1A1918] p-6 transition-colors duration-200 hover:border-[#E65336]/50 sm:p-7"
            >
              <div className="mb-5 flex items-baseline justify-between">
                <span className="font-serif italic text-3xl text-[#E65336]/60 group-hover:text-[#E65336] transition-colors">
                  {item.number}
                </span>
                <span className="border border-[#2E2D2B] px-2 py-1 font-mono text-[9px] tracking-[0.14em] text-[#88847E]">
                  {item.focusTag}
                </span>
              </div>

              <h3 className="font-display text-lg font-normal uppercase tracking-tight text-[#FAF9F6] sm:text-xl">
                {item.title}
              </h3>

              <p className="mt-4 font-sans text-sm leading-relaxed text-[#FAF9F6]/70">
                {item.detail}
              </p>

              {/* Accent line */}
              <div
                className="mt-auto pt-6"
                aria-hidden="true"
              >
                <div className="h-px w-8 bg-[#E65336]/40 transition-all duration-300 group-hover:w-16 group-hover:bg-[#E65336]" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
