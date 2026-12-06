"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItemData } from "@/data/portfolio";
import { ProjectGallery } from "@/components/ProjectGallery";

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
}

export function ProjectItem({ project }: ProjectItemProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-[#2E2D2B] py-14 sm:py-20"
    >
      {/* Top Metadata Strip */}
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4 sm:gap-6">
          <span className="font-serif italic text-3xl text-[#E65336] sm:text-5xl">
            {project.number}
          </span>
          <span className="font-mono text-xs tracking-[0.16em] text-[#88847E]">
            {project.role}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border border-[#FAF9F6] bg-[#FAF9F6] px-4 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-[#171717] transition-colors duration-200 hover:border-[#E65336] hover:bg-[#E65336] hover:text-[#FAF9F6]"
          >
            <span>LIVE DEMO</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border border-[#2E2D2B] bg-[#1F1E1D] px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-[#FAF9F6] transition-colors duration-200 hover:border-[#FAF9F6]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GITHUB</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#88847E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FAF9F6]" />
          </a>
        </div>
      </div>

      {/* Main 12-Column Editorial Presentation */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Title, Description, Tech Stack, Engineering Contributions */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h3 className="font-display text-3xl font-normal tracking-tight text-[#FAF9F6] sm:text-4xl lg:text-[42px] lg:leading-[1.06]">
              {project.name}
            </h3>
            <p className="mt-2 font-serif italic text-xl text-[#FAF9F6]/75 sm:text-2xl">
              {project.tagline}
            </p>

            <p className="mt-5 font-sans text-base leading-[1.68] text-[#FAF9F6]/80">
              {project.description}
            </p>

            {/* Technology Stack */}
            <div className="mt-6">
              <span className="mb-2.5 block font-mono text-[10px] tracking-[0.18em] text-[#88847E]">
                STACK
              </span>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#2E2D2B] bg-[#1F1E1D] px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-[#FAF9F6]/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Engineering Contributions */}
            <div className="mt-7 border-t border-[#2E2D2B] pt-5">
              <span className="mb-3 block font-mono text-[10px] tracking-[0.18em] text-[#88847E]">
                ENGINEERING CONTRIBUTIONS
              </span>
              <ul className="space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-sans text-sm leading-relaxed text-[#FAF9F6]/80"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E65336]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right: Authentic Application Screenshots */}
        <div className="lg:col-span-7">
          <ProjectGallery
            projectName={project.name}
            screenshots={project.screenshots}
          />
        </div>
      </div>
    </motion.article>
  );
}
