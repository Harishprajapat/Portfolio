"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import type { ProjectItemData } from "@/data/portfolio";

interface ProjectItemProps {
  project: ProjectItemData;
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function ProjectItem({ project }: ProjectItemProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { screenshot } = project;
  const screenshotMaxWidth = Math.min(900, (450 * screenshot.width) / screenshot.height);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  return (
    <>
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-labelledby={`project-${project.id}`}
        className="border-b border-[#353330] py-12 sm:py-14 lg:py-16"
      >
        <div className="mx-auto max-w-[900px]">
          <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] tracking-[0.13em] text-[#A7A29A] sm:text-[11px]">
            <span className="text-[#E65336]">{project.number.padStart(2, "0")}</span>
            <span aria-hidden="true">/</span>
            <span>{project.role}</span>
          </div>

          <div className="max-w-[760px]">
            <h3
              id={`project-${project.id}`}
              className="font-display text-[clamp(2.8rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-[#FAF9F6]"
            >
              {project.name}
            </h3>
            <p className="mt-4 max-w-[680px] text-[15px] leading-[1.75] text-[#FAF9F6]/75 sm:text-[17px]">
              {project.description}
            </p>
          </div>

          <div className="mt-7 grid gap-3 md:grid-cols-2">
            <div className="border-l border-[#E65336]/70 bg-[#1D1C1A] px-4 py-4 sm:px-5">
              <h4 className="font-mono text-[10px] tracking-[0.13em] text-[#A7A29A]">THE PROBLEM</h4>
              <p className="mt-2 text-sm leading-[1.7] text-[#FAF9F6]/80">{project.problem}</p>
            </div>
            <div className="border-l border-[#625D55] bg-[#1D1C1A] px-4 py-4 sm:px-5">
              <h4 className="font-mono text-[10px] tracking-[0.13em] text-[#A7A29A]">WHY IT&apos;S USEFUL</h4>
              <p className="mt-2 text-sm leading-[1.7] text-[#FAF9F6]/80">{project.userValue}</p>
            </div>
          </div>

          <div className="mt-7">
            <h4 className="mb-3 font-mono text-[10px] tracking-[0.14em] text-[#A7A29A]">KEY FEATURES</h4>
            <motion.ul
              initial={reduceMotion ? false : "hidden"}
              whileInView={reduceMotion ? undefined : "visible"}
              viewport={{ once: true, amount: 0.15 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.055, delayChildren: 0.04 } },
              }}
              className="grid gap-x-8 gap-y-3 sm:grid-cols-2"
            >
              {project.features.map((feature) => (
                <motion.li
                  key={feature.title}
                  variants={{
                    hidden: { opacity: 0, y: 7 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.28 } },
                  }}
                  className="flex gap-3 text-[13px] leading-[1.65] text-[#FAF9F6]/70 sm:text-sm"
                >
                  <span aria-hidden="true" className="mt-[0.58em] h-1.5 w-1.5 shrink-0 bg-[#E65336]" />
                  <span><strong className="font-medium text-[#FAF9F6]">{feature.title}</strong> — {feature.description}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <div className="mt-7 flex flex-col gap-5 border-t border-[#353330] pt-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h4 className="mb-3 font-mono text-[10px] tracking-[0.14em] text-[#A7A29A]">BUILT WITH</h4>
              <ul aria-label={`${project.name} technology stack`} className="flex flex-wrap gap-2">
                {project.techStack.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-sm border border-[#47443F] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.03em] text-[#E8E4DC]/85 transition-colors duration-200 [@media(hover:hover)]:hover:border-[#E65336]/70 [@media(hover:hover)]:hover:text-[#FAF9F6] sm:text-[11px]"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center justify-center gap-2.5 border border-[#FAF9F6] bg-[#FAF9F6] px-4 py-3 font-mono text-[10px] font-medium tracking-[0.12em] text-[#171717] transition-colors duration-200 hover:border-[#E65336] hover:bg-[#E65336] hover:text-[#FAF9F6] focus-visible:outline-[#E65336]"
              >
                <span>LIVE DEMO</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center justify-center gap-2.5 border border-[#47443F] bg-transparent px-4 py-3 font-mono text-[10px] font-medium tracking-[0.12em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#FAF9F6] focus-visible:outline-[#E65336]"
              >
                <GitHubMark />
                <span>GITHUB</span>
                <ArrowUpRight className="h-4 w-4 text-[#A7A29A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FAF9F6]" />
              </a>
            </div>
          </div>

          <div className="mx-auto mt-8 w-full max-w-[900px] sm:mt-9" style={{ maxWidth: screenshotMaxWidth }}>
            <div className="group/shot overflow-hidden rounded-sm border border-[#353330] bg-[#111110] transition-colors duration-300 [@media(hover:hover)]:hover:border-[#E65336]/55">
              <div className="flex items-center justify-between border-b border-[#353330] px-3 py-2.5 sm:px-4">
                <span className="font-mono text-[9px] tracking-[0.13em] text-[#A7A29A] sm:text-[10px]">
                  {project.name.toUpperCase()} / {screenshot.label}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Expand ${project.name} screenshot`}
                  className="inline-flex min-h-8 items-center gap-1.5 font-mono text-[9px] tracking-[0.1em] text-[#A7A29A] transition-colors hover:text-[#FAF9F6] focus-visible:outline-[#E65336]"
                >
                  <span>EXPAND</span><Maximize2 className="h-3 w-3" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`View full-size ${project.name} screenshot`}
                className="block w-full cursor-zoom-in focus-visible:outline-[#E65336]"
              >
                <div className="relative aspect-[2.1/1] w-full overflow-hidden bg-[#0B0B0B]" style={{ aspectRatio: `${screenshot.width} / ${screenshot.height}` }}>
                  <Image
                    src={screenshot.src}
                    alt={screenshot.alt}
                    fill
                    sizes={`(max-width: 640px) 90vw, (max-width: 1024px) 84vw, ${Math.round(screenshotMaxWidth)}px`}
                    className="object-contain transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover/shot:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover/shot:scale-100"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.article>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/95 p-3 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} enlarged screenshot`}
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-5xl overflow-hidden rounded-sm border border-[#47443F] bg-[#111110]"
            >
              <div className="flex items-center justify-between border-b border-[#353330] px-4 py-2.5 sm:px-5">
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#FAF9F6]">{project.name.toUpperCase()} / {screenshot.label}</span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close enlarged screenshot"
                  className="flex h-9 w-9 items-center justify-center text-[#FAF9F6] transition-colors hover:text-[#E65336] focus-visible:outline-[#E65336]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative mx-auto max-h-[82vh] w-full" style={{ aspectRatio: `${screenshot.width} / ${screenshot.height}` }}>
                <Image src={screenshot.src} alt={screenshot.alt} fill sizes="92vw" className="object-contain" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
