"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import type { ProjectScreenshot } from "@/data/portfolio";

interface ProjectGalleryProps {
  projectName: string;
  screenshots: ProjectScreenshot[];
}

export function ProjectGallery({
  projectName,
  screenshots,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const active = screenshots[activeIndex] ?? screenshots[0];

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

  return (
    <>
      <div className="space-y-3">
        {/* Main Screenshot Frame — preserves natural aspect ratio without cropping */}
        <div className="group/shot relative overflow-hidden border border-[#2E2D2B] bg-[#0E0E0E] transition-colors duration-300 hover:border-[#88847E]">
          {/* Subtle top metadata bar */}
          <div className="flex items-center justify-between border-b border-[#2E2D2B] bg-[#141414] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E65336]" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#FAF9F6]/85">
                {active.label}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Expand ${projectName} — ${active.label} screenshot`}
              className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#88847E] transition-colors hover:text-[#FAF9F6]"
            >
              <span>EXPAND</span>
              <Maximize2 className="h-3 w-3" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`View full-size ${projectName} ${active.label} screenshot`}
            className="block w-full cursor-zoom-in text-left focus-visible:outline-none"
          >
            <div
              className="relative w-full overflow-hidden bg-[#0B0B0B]"
              style={{ aspectRatio: `${active.width} / ${active.height}` }}
            >
              <Image
                key={active.src}
                src={active.src}
                alt={active.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-contain transition-transform duration-500 ease-out group-hover/shot:scale-[1.015] motion-reduce:group-hover/shot:scale-100"
              />
            </div>
          </button>
        </div>

        {/* Supporting Screenshot Switcher */}
        {screenshots.length > 1 && (
          <div
            className="grid grid-cols-2 gap-3 sm:grid-cols-4"
            role="tablist"
            aria-label={`${projectName} interface screenshots`}
          >
            {screenshots.map((shot, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={shot.src}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`group/thumb relative overflow-hidden border text-left transition-all duration-200 ${
                    isSelected
                      ? "border-[#E65336] bg-[#1F1E1D]"
                      : "border-[#2E2D2B] bg-[#141414] opacity-75 hover:border-[#88847E] hover:opacity-100"
                  }`}
                >
                  <div
                    className="relative w-full overflow-hidden bg-[#0B0B0B]"
                    style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 640px) 45vw, 14vw"
                      className="object-contain transition-transform duration-300 group-hover/thumb:scale-[1.03] motion-reduce:group-hover/thumb:scale-100"
                    />
                  </div>
                  <div className="border-t border-[#2E2D2B] px-2.5 py-1.5">
                    <span
                      className={`block truncate font-mono text-[10px] tracking-[0.12em] ${
                        isSelected ? "text-[#FAF9F6]" : "text-[#88847E]"
                      }`}
                    >
                      {shot.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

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
            aria-label={`${projectName} — ${active.label} enlarged preview`}
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-6xl flex-col border border-[#2E2D2B] bg-[#0F0F0F]"
            >
              <div className="flex items-center justify-between border-b border-[#2E2D2B] px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 bg-[#E65336]" aria-hidden="true" />
                  <span className="font-mono text-xs tracking-[0.15em] text-[#FAF9F6]">
                    {projectName.toUpperCase()} — {active.label}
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
                  style={{ aspectRatio: `${active.width} / ${active.height}` }}
                >
                  <Image
                    src={active.src}
                    alt={active.alt}
                    fill
                    sizes="92vw"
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
