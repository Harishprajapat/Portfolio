"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { toolkitContent } from "@/data/portfolio";

type IconName = "layout" | "server" | "database" | "sparkles" | "terminal" | "layers";

function CategoryIcon({ name, className }: { name: IconName; className?: string }) {
  const cls = className ?? "h-4 w-4";
  if (name === "layout") return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" />
    </svg>
  );
  if (name === "server") return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
      <rect x="2" y="2" width="20" height="8" rx="2" /><rect x="2" y="14" width="20" height="8" rx="2" /><line x1="6" x2="6.01" y1="6" y2="6" /><line x1="6" x2="6.01" y1="18" y2="18" />
    </svg>
  );
  if (name === "database") return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
      <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );
  if (name === "sparkles") return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
      <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" /><path d="M5 17l.75 2.25L8 20l-2.25.75L5 23l-.75-2.25L2 20l2.25-.75L5 17z" />
    </svg>
  );
  if (name === "terminal") return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
      <polyline points="4 17 10 11 4 5" /><line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  );
  // layers
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
      <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
    </svg>
  );
}

export function Toolkit() {
  const [openId, setOpenId] = useState<string>("frontend");

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? "" : id));

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.05 } },
  } as const;
  const itemVariants = {
    hidden: { opacity: 0, y: 6 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" as const } },
  } as const;

  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-heading"
      className="bg-[#F5F1E8] py-20 text-[#171717] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 grid grid-cols-1 items-end gap-6 border-b border-[#D8D2C7] pb-10 lg:mb-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <span className="mb-3 block font-mono text-xs tracking-[0.18em] text-[#88847E]">
              {toolkitContent.eyebrow}
            </span>
            <h2
              id="toolkit-heading"
              className="font-display text-[clamp(2.3rem,5.5vw,4.75rem)] font-normal uppercase leading-[0.92] tracking-[-0.03em] text-[#171717]"
            >
              {toolkitContent.heading}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md font-sans text-base leading-relaxed text-[#171717]/75">
              {toolkitContent.supportingText}
            </p>
          </div>
        </motion.div>

        {/* Interactive Accordion Categories */}
        <div className="border-t border-[#D8D2C7]">
          {toolkitContent.categories.map((cat, catIdx) => {
            const isOpen = openId === cat.id;
            const panelId = `toolkit-panel-${cat.id}`;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.38, delay: catIdx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-[#D8D2C7]"
              >
                <button
                  type="button"
                  onClick={() => toggle(cat.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group flex w-full items-center justify-between gap-5 py-6 text-left transition-colors duration-150 hover:bg-[#F0EBE0] sm:py-7"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    {/* Number + Icon */}
                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        className={`font-mono text-xs tracking-[0.16em] transition-colors ${
                          isOpen ? "text-[#E65336]" : "text-[#88847E]"
                        }`}
                      >
                        {cat.number}
                      </span>
                      <span
                        className={`flex h-8 w-8 items-center justify-center border transition-colors ${
                          isOpen
                            ? "border-[#E65336] bg-[#E65336] text-white"
                            : "border-[#D8D2C7] bg-[#FAF9F6] text-[#88847E] group-hover:border-[#171717] group-hover:text-[#171717]"
                        }`}
                      >
                        <CategoryIcon name={cat.icon as IconName} className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    {/* Title + Summary */}
                    <div>
                      <span
                        className={`font-display text-lg uppercase tracking-tight sm:text-2xl lg:text-3xl transition-colors ${
                          isOpen ? "text-[#171717]" : "text-[#171717]"
                        }`}
                      >
                        {cat.title}
                      </span>
                      <p className="mt-0.5 font-sans text-sm text-[#88847E]">
                        {cat.summary}
                      </p>
                    </div>
                  </div>

                  {/* Toggle indicator */}
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-200 ${
                      isOpen
                        ? "border-[#E65336] bg-[#E65336] text-white"
                        : "border-[#D8D2C7] bg-[#FAF9F6] text-[#88847E]"
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </span>
                </button>

                {/* Expandable Items Grid */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-label={`${cat.title} technologies`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.ul
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-2 gap-2.5 pb-8 pt-2 sm:grid-cols-3 lg:grid-cols-4 lg:pl-16"
                      >
                        {cat.items.map((item) => (
                          <motion.li
                            key={item}
                            variants={itemVariants}
                            className="group/item flex items-center gap-2.5 border border-[#D8D2C7] bg-[#FAF9F6] px-3.5 py-3 transition-all duration-150 hover:border-[#E65336] hover:bg-[#FDF9F5]"
                          >
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8D2C7] transition-colors group-hover/item:bg-[#E65336]"
                              aria-hidden="true"
                            />
                            <span className="font-mono text-xs tracking-[0.08em] text-[#171717] group-hover/item:text-[#E65336] transition-colors">
                              {item}
                            </span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
