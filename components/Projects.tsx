"use client";

import { motion } from "framer-motion";
import { projectsContent } from "@/data/portfolio";
import { ProjectItem } from "@/components/ProjectItem";

export function Projects() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="dark-section bg-[#171717] py-16 text-[#FAF9F6] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-2 flex flex-col justify-between gap-4 border-b border-[#353330] pb-6 sm:mb-3 sm:pb-7 lg:flex-row lg:items-end"
        >
          <div>
            <span className="mb-3 block font-mono text-[10px] tracking-[0.17em] text-[#A7A29A] sm:text-[11px]">
              {projectsContent.eyebrow}
            </span>
            <h2
              id="work-heading"
              className="font-display text-[clamp(2.8rem,6.5vw,5.25rem)] font-bold uppercase leading-[0.88] tracking-[-0.06em] text-[#FAF9F6]"
            >
              {projectsContent.heading}
            </h2>
          </div>

          <p className="max-w-sm font-sans text-sm leading-[1.65] text-[#FAF9F6]/70 sm:text-base lg:pb-1">
            {projectsContent.supportingText}
          </p>
        </motion.div>

        {/* Centered Project Showcases */}
        <div>
          {projectsContent.items.map((project) => (
            <ProjectItem key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
