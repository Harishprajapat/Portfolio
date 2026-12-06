"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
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
  const reduceMotion = useReducedMotion();
  const primaryIconHover = reduceMotion ? "" : "[@media(hover:hover)]:group-hover/primary:-translate-y-0.5";
  const technologyIconHover = reduceMotion ? "" : "[@media(hover:hover)]:group-hover/technology:-translate-y-0.5";
  const arrowHover = reduceMotion
    ? "[@media(hover:hover)]:group-hover/category:text-[#E65336]"
    : "[@media(hover:hover)]:group-hover/category:translate-x-0.5 [@media(hover:hover)]:group-hover/category:-translate-y-0.5 [@media(hover:hover)]:group-hover/category:text-[#E65336]";
  const cardVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
  } as const;
  const gridVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.075, delayChildren: 0.03 } },
  } as const;

  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-heading"
      className="bg-[#F5F1E8] py-16 text-[#171717] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 grid grid-cols-1 items-end gap-4 border-b border-[#D8D2C7] pb-6 sm:mb-9 sm:pb-7 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12"
        >
          <div>
            <span className="mb-3 block font-mono text-[10px] tracking-[0.16em] text-[#69645C] sm:text-[11px]">
              {toolkitContent.eyebrow}
            </span>
            <h2
              id="toolkit-heading"
              className="font-display text-[clamp(2.5rem,5.1vw,4.6rem)] font-bold uppercase leading-[0.92] tracking-[-0.06em]"
            >
              {toolkitContent.heading}
            </h2>
          </div>
          <p className="max-w-[430px] text-[14px] leading-[1.7] text-[#4B4740] sm:text-base lg:justify-self-end">
            {toolkitContent.supportingText}
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-8 overflow-hidden border border-[#D8D2C7] bg-[#FAF9F6] p-5 sm:mb-9 sm:p-6"
        >
          <span aria-hidden="true" className="absolute left-0 top-0 h-1 w-16 bg-[#E65336]" />
          <div className="mb-4 flex flex-col gap-1 sm:mb-5 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#5C5852] sm:text-[11px]">
              {toolkitContent.primaryStackLabel}
            </h3>
            <p className="text-xs text-[#777168]">The tools at the core of my work</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-4 sm:gap-x-8 lg:gap-x-11">
            {toolkitContent.primaryStack.map((technology) => (
              <li key={technology} className="group/primary inline-flex min-h-10 items-center gap-2.5 sm:gap-3">
                <span className={`flex h-9 w-9 items-center justify-center text-[#26231F] transition-transform duration-200 motion-reduce:transition-none ${primaryIconHover}`}>
                  <TechIcon name={technology} className="h-5 w-5" />
                </span>
                <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-[#171717] sm:text-base">
                  {technology}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={gridVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5"
        >
          {toolkitContent.categories.map((category) => (
            <motion.article
              key={category.id}
              variants={cardVariants}
              className="group/category border border-[#D8D2C7] bg-[#FAF9F6] p-5 transition-colors duration-300 [@media(hover:hover)]:hover:border-[#E65336]/70 [@media(hover:hover)]:hover:bg-[#FDFBF7] sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
                  <span className="pt-1 font-mono text-[11px] tracking-[0.12em] text-[#8A8379] transition-colors duration-200 [@media(hover:hover)]:group-hover/category:text-[#E65336]">
                    {category.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold uppercase leading-tight tracking-[-0.025em] sm:text-xl">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-[1.55] text-[#69645C] sm:text-[13px]">
                      {category.summary}
                    </p>
                  </div>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E3DDD2] text-[#575149] transition-colors duration-200 [@media(hover:hover)]:group-hover/category:border-[#E65336]/40 [@media(hover:hover)]:group-hover/category:text-[#E65336]">
                  <CategoryIcon name={category.icon as IconName} className="h-4 w-4" />
                </span>
              </div>

              <ul
                aria-label={`${category.title} technologies`}
                className="mt-5 flex flex-wrap gap-2 border-t border-[#E7E1D7] pt-4"
              >
                {category.items.map((technology) => (
                  <li
                    key={technology}
                    className="group/technology inline-flex min-h-9 max-w-full items-center gap-2 border border-[#E5DFD5] bg-[#F5F1E8]/55 px-2.5 py-1.5 text-[11px] leading-tight text-[#38342E] transition-colors duration-200 [@media(hover:hover)]:hover:border-[#E65336]/45 [@media(hover:hover)]:hover:text-[#171717] sm:text-xs"
                  >
                    <span className={`shrink-0 text-[#5C5852] transition-transform duration-200 motion-reduce:transition-none ${technologyIconHover}`}>
                      <TechIcon name={technology} className="h-3.5 w-3.5" />
                    </span>
                    <span>{technology}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center justify-end border-t border-[#E7E1D7] pt-3 text-[#8A8379]">
                <ArrowUpRight className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${arrowHover}`} aria-hidden="true" />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
