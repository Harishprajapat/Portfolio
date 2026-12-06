"use client";

import { motion } from "framer-motion";
import { projectsContent } from "@/data/portfolio";
import { ProjectItem } from "@/components/ProjectItem";

export function Projects() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="dark-section bg-[#171717] py-20 text-[#FAF9F6] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 grid grid-cols-1 items-end gap-6 lg:mb-16 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <span className="mb-4 block font-mono text-xs tracking-[0.18em] text-[#88847E]">
              {projectsContent.eyebrow}
            </span>
            <h2
              id="work-heading"
              className="font-display text-[clamp(2.5rem,6vw,5.25rem)] font-normal uppercase leading-[0.92] tracking-[-0.03em] text-[#FAF9F6]"
            >
              {projectsContent.heading}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md font-sans text-base leading-relaxed text-[#FAF9F6]/75 sm:text-lg">
              {projectsContent.supportingText}
            </p>
          </div>
        </motion.div>

        {/* Project Showcase Rows */}
        <div className="border-b border-[#2E2D2B]">
          {projectsContent.items.map((project, index) => (
            <ProjectItem key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
