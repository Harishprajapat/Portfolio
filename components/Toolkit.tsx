"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Network,
  Send,
  Server,
  Sparkles,
  Terminal,
  Webhook,
} from "lucide-react";
import { toolkitContent } from "@/data/portfolio";

type IconName =
  | "layout"
  | "server"
  | "database"
  | "sparkles"
  | "terminal"
  | "layers";

function CategoryIcon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const cls = className ?? "h-4 w-4";
  if (name === "layout") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cls}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    );
  }
  if (name === "server") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cls}
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="8" rx="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" />
        <line x1="6" x2="6.01" y1="6" y2="6" />
        <line x1="6" x2="6.01" y1="18" y2="18" />
      </svg>
    );
  }
  if (name === "database") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cls}
        aria-hidden="true"
      >
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    );
  }
  if (name === "sparkles") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cls}
        aria-hidden="true"
      >
        <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
        <path d="M5 17l.75 2.25L8 20l-2.25.75L5 23l-.75-2.25L2 20l2.25-.75L5 17z" />
      </svg>
    );
  }
  if (name === "terminal") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cls}
        aria-hidden="true"
      >
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" x2="20" y1="19" y2="19" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cls}
      aria-hidden="true"
    >
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}

function TechIcon({ name, className }: { name: string; className?: string }) {
  const cls = className ?? "h-4 w-4";

  switch (name) {
    case "React.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "JavaScript (ES6+)":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M10 10v5a2 2 0 0 1-2 2h-.5" />
          <path d="M17 10.5c-.5-.4-1.2-.5-1.8-.3-.8.2-1.2.8-1 1.5.2.6.8.9 1.6 1.2.9.3 1.4.8 1.4 1.6 0 1-.8 1.7-2 1.7-.9 0-1.6-.3-2.1-.9" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={cls} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M8 10h4.5M10.25 10v7" />
          <path d="M17.5 11.2c-.5-.4-1.1-.5-1.7-.3-.7.2-1.1.7-.9 1.4.2.5.7.8 1.5 1.1.8.3 1.3.7 1.3 1.5 0 .9-.7 1.6-1.8 1.6-.8 0-1.5-.3-1.9-.8" />
        </svg>
      );
    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M4 3l1.5 15.5L12 21l6.5-2.5L20 3H4z" />
          <path d="M8 8h8l-.4 4H8.5l.3 3.5L12 16.5l3.2-1 .3-2.5" />
        </svg>
      );
    case "CSS3":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M4 3l1.5 15.5L12 21l6.5-2.5L20 3H4z" />
          <path d="M8 8h8l-3.5 3.5h3.2l-.4 4-3.3 1-3.2-1" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M7.5 10.5C8.5 7.5 10.5 6.5 13 7c2.5.5 3.2 2.2 5 2 1.2-.1 2-.7 2.5-1.5-1 3-3 4-5.5 3.5-2.5-.5-3.2-2.2-5-2-1.2.1-2 .7-2.5 1.5z" />
          <path d="M3.5 16.5C4.5 13.5 6.5 12.5 9 13c2.5.5 3.2 2.2 5 2 1.2-.1 2-.7 2.5-1.5-1 3-3 4-5.5 3.5-2.5-.5-3.2-2.2-5-2-1.2.1-2 .7-2.5 1.5z" />
        </svg>
      );
    case "Bootstrap":
      return <Code2 className={cls} aria-hidden="true" />;
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M12 2l8.5 4.9v10.2L12 22l-8.5-4.9V6.9L12 2z" />
          <path d="M9 15V9l6 6V9" />
        </svg>
      );
    case "Express.js":
      return <Server className={cls} aria-hidden="true" />;
    case "REST APIs":
      return <Webhook className={cls} aria-hidden="true" />;
    case "JWT Authentication":
      return <KeyRound className={cls} aria-hidden="true" />;
    case "Middleware Architecture":
      return <Layers className={cls} aria-hidden="true" />;
    case "bcrypt":
      return <Lock className={cls} aria-hidden="true" />;
    case "MongoDB":
    case "MongoDB Atlas":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M12 2c3.5 4.2 5.5 7.7 5.5 11.2 0 3.2-2.1 5.8-5.5 7.3-3.4-1.5-5.5-4.1-5.5-7.3C6.5 9.7 8.5 6.2 12 2z" />
          <path d="M12 12v10" />
        </svg>
      );
    case "SQL":
    case "Oracle SQL":
      return <Database className={cls} aria-hidden="true" />;
    case "Google Gemini API":
    case "OpenAI API":
    case "Claude API":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "Prompt Engineering":
      return <Cpu className={cls} aria-hidden="true" />;
    case "Third-party API Integration":
      return <Globe className={cls} aria-hidden="true" />;
    case "Git":
      return <GitBranch className={cls} aria-hidden="true" />;
    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case "Postman":
      return <Send className={cls} aria-hidden="true" />;
    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" className={cls} aria-hidden="true">
          <path d="M12 4L21 19H3L12 4z" />
        </svg>
      );
    case "Render":
    case "Railway":
    case "Oracle Integration Cloud":
      return <Cloud className={cls} aria-hidden="true" />;
    case "BI Publisher":
      return <FileSpreadsheet className={cls} aria-hidden="true" />;
    case "Oracle Fusion Integrations":
      return <Network className={cls} aria-hidden="true" />;
    default:
      return <Terminal className={cls} aria-hidden="true" />;
  }
}

export function Toolkit() {
  const [openId, setOpenId] = useState<string>("frontend");

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? "" : id));

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.045 } },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.28, ease: "easeOut" as const },
    },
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
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 grid grid-cols-1 items-end gap-6 border-b border-[#D8D2C7] pb-10 lg:mb-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <span className="mb-3 block font-mono text-xs tracking-[0.18em] text-[#5C5852]">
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
            <p className="max-w-md font-sans text-base leading-relaxed text-[#171717]/80">
              {toolkitContent.supportingText}
            </p>
          </div>
        </motion.div>

        {/* Primary Stack Highlight Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-4 border border-[#D8D2C7] bg-[#FAF9F6] px-5 py-4 sm:flex-row sm:items-center sm:px-6"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-[#E65336]" aria-hidden="true" />
            <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#171717]">
              {toolkitContent.primaryStackLabel}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs tracking-[0.08em] text-[#171717]">
            {toolkitContent.primaryStack.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-3">
                <span className="font-medium">{item}</span>
                {idx < toolkitContent.primaryStack.length - 1 && (
                  <span className="text-[#E65336]" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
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
                transition={{
                  duration: 0.38,
                  delay: catIdx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`border-b border-[#D8D2C7] transition-colors ${
                  isOpen ? "bg-[#FAF9F6]/60" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(cat.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group flex w-full items-center justify-between gap-5 px-2 py-6 text-left transition-colors duration-150 hover:bg-[#F0EBE0]/70 sm:px-4 sm:py-7"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    {/* Number + Category Icon */}
                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        className={`font-mono text-xs tracking-[0.16em] transition-colors ${
                          isOpen ? "font-medium text-[#E65336]" : "text-[#5C5852]"
                        }`}
                      >
                        {cat.number}
                      </span>
                      <span
                        className={`flex h-9 w-9 items-center justify-center border transition-colors ${
                          isOpen
                            ? "border-[#E65336] bg-[#E65336] text-[#FAF9F6]"
                            : "border-[#D8D2C7] bg-[#FAF9F6] text-[#5C5852] group-hover:border-[#171717] group-hover:text-[#171717]"
                        }`}
                      >
                        <CategoryIcon
                          name={cat.icon as IconName}
                          className="h-4 w-4"
                        />
                      </span>
                    </div>

                    {/* Title + Summary */}
                    <div>
                      <span className="font-display text-lg uppercase tracking-tight text-[#171717] sm:text-2xl lg:text-[28px]">
                        {cat.title}
                      </span>
                      <p className="mt-0.5 font-sans text-sm text-[#5C5852]">
                        {cat.summary}
                      </p>
                    </div>
                  </div>

                  {/* Count + Toggle Indicator */}
                  <div className="flex shrink-0 items-center gap-4">
                    <span className="hidden font-mono text-[11px] tracking-[0.14em] text-[#5C5852] sm:inline">
                      {cat.items.length} TOOLS
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center border transition-all duration-200 ${
                        isOpen
                          ? "border-[#E65336] bg-[#E65336] text-[#FAF9F6]"
                          : "border-[#D8D2C7] bg-[#FAF9F6] text-[#5C5852] group-hover:border-[#171717] group-hover:text-[#171717]"
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </div>
                </button>

                {/* Interactive Technology Grid */}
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
                        className="grid grid-cols-1 gap-3 px-2 pb-8 pt-2 sm:grid-cols-2 sm:px-4 md:grid-cols-3 lg:grid-cols-4 lg:pl-20"
                      >
                        {cat.items.map((item) => (
                          <motion.li
                            key={item}
                            variants={itemVariants}
                            className="group/item flex items-center gap-3.5 border border-[#D8D2C7] bg-[#FAF9F6] px-4 py-3.5 transition-all duration-200 hover:border-[#E65336] hover:bg-[#FDF8F4]"
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#D8D2C7]/80 bg-[#F5F1E8] text-[#171717] transition-all duration-200 group-hover/item:-translate-y-0.5 group-hover/item:border-[#E65336]/40 group-hover/item:text-[#E65336]">
                              <TechIcon name={item} className="h-4 w-4" />
                            </span>
                            <span className="font-mono text-xs font-medium tracking-[0.06em] text-[#171717] transition-colors duration-200 group-hover/item:text-[#E65336]">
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
