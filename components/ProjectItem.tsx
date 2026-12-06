"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import type { ProjectItemData } from "@/data/portfolio";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

interface ProjectItemProps {
  project: ProjectItemData;
  index: number;
}

export function ProjectItem({ project, index }: ProjectItemProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { screenshot } = project;
  // Project 01 (index 0): Screenshot first, info underneath
  // Project 02 (index 1): Info first, screenshot underneath
  const screenshotFirst = index % 2 === 0;

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  const screenshotBlock = (
    <div className="mx-auto w-full max-w-[960px]">
      <div className="group/shot relative overflow-hidden rounded-sm border border-[#2E2D2B] bg-[#0E0E0E] transition-colors duration-300 hover:border-[#E65336]/55">
        {/* Subtle Top Metadata Bar */}
        <div className="flex items-center justify-between border-b border-[#2E2D2B] bg-[#141414] px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#E65336]"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#FAF9F6]/85">
              {project.name.toUpperCase()} — {screenshot.label}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Expand ${project.name} screenshot`}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#88847E] transition-colors hover:text-[#FAF9F6]"
          >
            <span>EXPAND</span>
            <Maximize2 className="h-3 w-3" />
          </button>
        </div>

        {/* Single Centered Overview Screenshot */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`View full-size ${project.name} application screenshot`}
          className="block w-full cursor-zoom-in text-left focus-visible:outline-none"
        >
          <div
            className="relative w-full overflow-hidden bg-[#0B0B0B]"
            style={{ aspectRatio: `${screenshot.width} / ${screenshot.height}` }}
          >
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              fill
              sizes="(max-width: 768px) 94vw, (max-width: 1200px) 88vw, 960px"
              className="object-contain transition-transform duration-700 ease-out group-hover/shot:scale-[1.02] motion-reduce:group-hover/shot:scale-100"
            />
          </div>
        </button>
      </div>
    </div>
  );

  const infoBlock = (
    <div className="mx-auto w-full max-w-[960px]">
      <div className="flex flex-col gap-6">
        {/* Project Name & Description */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="max-w-2xl">
            <h3 className="font-display text-3xl font-normal tracking-tight text-[#FAF9F6] sm:text-4xl lg:text-[44px] lg:leading-[1.05]">
              {project.name}
            </h3>
            <p className="mt-4 font-sans text-base leading-[1.7] text-[#FAF9F6]/80 sm:text-lg">
              {project.description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex shrink-0 flex-wrap items-center gap-3 lg:pt-1">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-sm border border-[#FAF9F6] bg-[#FAF9F6] px-5 py-3 font-mono text-xs font-medium tracking-[0.14em] text-[#171717] transition-colors duration-200 hover:border-[#E65336] hover:bg-[#E65336] hover:text-[#FAF9F6]"
            >
              <span>LIVE DEMO</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-sm border border-[#2E2D2B] bg-[#1F1E1D] px-5 py-3 font-mono text-xs tracking-[0.14em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#FAF9F6]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GITHUB</span>
              <ArrowUpRight className="h-4 w-4 text-[#88847E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FAF9F6]" />
            </a>
          </div>
        </div>

        {/* Technology Badges */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#2E2D2B] pt-5">
          <span className="mr-2 font-mono text-[10px] tracking-[0.18em] text-[#88847E]">
            STACK
          </span>
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-sm border border-[#2E2D2B] bg-[#1F1E1D] px-3 py-1.5 font-mono text-xs tracking-[0.06em] text-[#FAF9F6]/90 transition-colors hover:border-[#E65336]/60"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="py-14 sm:py-20 lg:py-24"
      >
        {/* Top Metadata Strip (Centered Container) */}
        <div className="mx-auto mb-8 flex w-full max-w-[960px] flex-wrap items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-4 sm:gap-5">
            <span className="font-serif italic text-3xl text-[#E65336] sm:text-4xl">
              {project.number}
            </span>
            <span className="font-mono text-xs tracking-[0.16em] text-[#88847E]">
              {project.role}
            </span>
          </div>

          <span className="font-mono text-[11px] tracking-[0.16em] text-[#88847E]">
            {project.tagline.toUpperCase()}
          </span>
        </div>

        {/* Alternating Centered Composition */}
        <div className="space-y-9 sm:space-y-10">
          {screenshotFirst ? (
            <>
              {screenshotBlock}
              {infoBlock}
            </>
          ) : (
            <>
              {infoBlock}
              {screenshotBlock}
            </>
          )}
        </div>
      </motion.article>

      {/* Full-Resolution Screenshot Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/95 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} enlarged screenshot`}
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-5xl flex-col rounded-sm border border-[#2E2D2B] bg-[#0F0F0F]"
            >
              <div className="flex items-center justify-between border-b border-[#2E2D2B] px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 bg-[#E65336]" aria-hidden="true" />
                  <span className="font-mono text-xs tracking-[0.15em] text-[#FAF9F6]">
                    {project.name.toUpperCase()} — {screenshot.label}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close enlarged screenshot"
                  className="flex h-9 w-9 items-center justify-center border border-[#2E2D2B] text-[#FAF9F6] transition-colors hover:border-[#E65336] hover:text-[#E65336]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative overflow-auto p-3 sm:p-5">
                <div
                  className="relative mx-auto w-full"
                  style={{ aspectRatio: `${screenshot.width} / ${screenshot.height}` }}
                >
                  <Image
                    src={screenshot.src}
                    alt={screenshot.alt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
