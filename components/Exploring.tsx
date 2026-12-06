"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { engineeringFocusContent } from "@/data/portfolio";

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Exploring() {
  const reduceMotion = useReducedMotion();
  const arrowHover = reduceMotion ? "" : "[@media(hover:hover)]:group-hover/card:translate-x-0.5 [@media(hover:hover)]:group-hover/card:-translate-y-0.5";

  return (
    <section
      id="engineering-focus"
      aria-labelledby="focus-heading"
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
              {engineeringFocusContent.eyebrow}
            </span>
            <h2
              id="focus-heading"
              className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-bold uppercase leading-[0.93] tracking-[-0.06em] text-[#FAF9F6]"
            >
              {engineeringFocusContent.heading}
            </h2>
          </div>
          <p className="max-w-[440px] text-[14px] leading-[1.7] text-[#FAF9F6]/70 sm:text-base lg:justify-self-end">
            {engineeringFocusContent.supportingText}
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.03 } },
          }}
          className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-5"
        >
          {engineeringFocusContent.items.map((item) => (
            <motion.article
              key={item.number}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: revealEase } },
              }}
              className="group/card flex h-full flex-col border border-[#3B3935] bg-[#1D1C1A] p-5 transition-colors duration-300 [@media(hover:hover)]:hover:border-[#E65336]/55 [@media(hover:hover)]:hover:bg-[#201F1D] sm:p-6 lg:p-7"
            >
              <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#393733] pb-4">
                <span className="font-serif text-[2.7rem] italic leading-none tracking-[-0.06em] text-[#E65336]/80 transition-colors duration-200 [@media(hover:hover)]:group-hover/card:text-[#E65336]">
                  {item.number}
                </span>
                <div className="flex items-center gap-3 pt-1">
                  <span className="font-mono text-[9px] tracking-[0.14em] text-[#A7A29A] sm:text-[10px]">
                    ENGINEERING DOMAIN
                  </span>
                  <ArrowUpRight className={`h-4 w-4 text-[#777168] transition-transform duration-200 motion-reduce:transition-none ${arrowHover}`} aria-hidden="true" />
                </div>
              </div>

              <h3 className="max-w-[330px] font-display text-[19px] font-semibold uppercase leading-[1.15] tracking-[-0.03em] text-[#FAF9F6] sm:text-xl">
                {item.category}
              </h3>

              <p className="mt-3 min-h-[4.8em] text-sm leading-[1.7] text-[#E7E2DA]/80 sm:text-[15px]">
                {item.description}
              </p>

              <div className="mt-5 border-t border-[#393733] pt-4">
                <h4 className="mb-3 font-mono text-[9px] tracking-[0.14em] text-[#A7A29A] sm:text-[10px]">
                  KEY AREAS
                </h4>
                <ul className="space-y-2.5">
                  {item.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#E7E2DA]/85 sm:text-sm">
                      <span className="mt-[0.57em] h-1.5 w-1.5 shrink-0 bg-[#E65336]" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto border-t border-[#393733] pt-4">
                <h4 className="mb-3 font-mono text-[9px] tracking-[0.14em] text-[#A7A29A] sm:text-[10px]">
                  TECHNOLOGIES
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {item.techLabels.map((label) => (
                    <li
                      key={label}
                      className="border border-[#47443F] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.04em] text-[#E7E2DA]/80 transition-colors duration-200 [@media(hover:hover)]:hover:border-[#E65336]/55 [@media(hover:hover)]:hover:text-[#FAF9F6] sm:text-[11px]"
                    >
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
