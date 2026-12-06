"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { aboutContent, experienceContent, siteConfig } from "@/data/portfolio";

const information = [
  {
    label: "BACKGROUND",
    title: experienceContent.education.degree,
    detail: "Shivajirao S. Jondhale College of Engineering & Technology",
    note: experienceContent.education.duration,
  },
  {
    label: "EXPERIENCE",
    title: experienceContent.experience.role,
    detail: experienceContent.experience.company,
    note: experienceContent.experience.duration,
  },
  {
    label: "ENGINEERING FOCUS",
    items: ["Full Stack Development", "Backend APIs", "Database Design", "AI Integrations"],
  },
];

const revealEase = [0.22, 1, 0.36, 1] as const;

export function About() {
  const reduceMotion = useReducedMotion();
  const initialReveal = reduceMotion ? false : { opacity: 0, y: 14 };
  const revealInView = reduceMotion ? undefined : { opacity: 1, y: 0 };
  const backFrameHover = reduceMotion
    ? ""
    : "[@media(hover:hover)]:group-hover:translate-x-1 [@media(hover:hover)]:group-hover:translate-y-1 [@media(hover:hover)]:group-hover:rotate-[1deg]";
  const frontFrameHover = reduceMotion
    ? ""
    : "[@media(hover:hover)]:group-hover:-translate-x-1 [@media(hover:hover)]:group-hover:translate-y-2 [@media(hover:hover)]:group-hover:-rotate-1";
  const photoFrameHover = reduceMotion ? "" : "[@media(hover:hover)]:group-hover:rotate-0";
  const photoHover = reduceMotion ? "" : "[@media(hover:hover)]:group-hover/photo:scale-[1.025]";

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F5F1E8] py-16 text-[#171717] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-11 md:grid-cols-[1.1fr_0.9fr] md:gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <motion.span
              initial={initialReveal}
              whileInView={revealInView}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, ease: revealEase }}
              className="mb-4 block font-mono text-[10px] tracking-[0.16em] text-[#69645C] sm:text-[11px]"
            >
              {aboutContent.eyebrow}
            </motion.span>

            <motion.h2
              id="about-heading"
              initial={initialReveal}
              whileInView={revealInView}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.04, ease: revealEase }}
              className="max-w-[600px] font-display text-[clamp(2.8rem,5.4vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.065em]"
            >
              A little bit
              <br />
              about me<span className="text-[#E65336]">.</span>
            </motion.h2>

            <motion.div
              initial={initialReveal}
              whileInView={revealInView}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.45, delay: 0.1, ease: revealEase }}
              className="mt-6 max-w-[620px] space-y-3 text-[15px] leading-[1.75] text-[#393630] sm:mt-7 sm:text-base"
            >
              <p>
                I&apos;m Harish, a Computer Engineering graduate and Full Stack Developer passionate about building complete digital products.
              </p>
              <p>
                I enjoy working across the stack, from creating responsive React interfaces and developing backend APIs to designing databases and integrating AI-powered features.
              </p>
            </motion.div>

            <motion.blockquote
              initial={initialReveal}
              whileInView={revealInView}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.45, delay: 0.15, ease: revealEase }}
              className="mt-6 max-w-[590px] border-t border-[#D8D2C7] pt-5 font-serif text-[21px] italic leading-[1.45] text-[#4B453E] sm:mt-7 sm:text-2xl"
            >
              &ldquo;{aboutContent.philosophy}&rdquo;
            </motion.blockquote>
          </div>

          <motion.div
            initial={initialReveal}
            whileInView={revealInView}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: revealEase }}
            className="mx-auto w-full max-w-[390px] md:ml-auto md:mr-3"
          >
            <div className="group relative px-2 pb-3 pt-2 sm:px-3">
              <div
                aria-hidden="true"
                className={`absolute inset-3 translate-x-2 translate-y-2 rotate-[3deg] rounded-sm border border-[#D8D2C7] bg-[#EDE7DC] shadow-[0_16px_30px_-26px_rgba(23,23,23,0.5)] transition-transform duration-500 motion-reduce:transition-none ${backFrameHover}`}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-3 -translate-x-2 translate-y-3 -rotate-[2deg] rounded-sm border border-[#E0D9CD] bg-[#FAF9F6] transition-transform duration-500 motion-reduce:transition-none ${frontFrameHover}`}
              />

              <figure className={`group/photo relative z-10 rotate-[0.7deg] overflow-hidden rounded-sm border border-[#D8D2C7] bg-[#FAF9F6] p-2.5 shadow-[0_20px_45px_-32px_rgba(23,23,23,0.45)] transition-transform duration-500 motion-reduce:transition-none sm:p-3 ${photoFrameHover}`}>
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#ECE6DA]">
                  <Image
                    src={siteConfig.profileImage.src}
                    alt={siteConfig.profileImage.alt}
                    fill
                    sizes="(max-width: 767px) 88vw, (max-width: 1200px) 38vw, 390px"
                    className={`object-cover object-[50%_15%] transition-transform duration-700 ease-out motion-reduce:transition-none ${photoHover}`}
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-1 pt-3 font-mono text-[9px] tracking-[0.1em] text-[#69645C] sm:text-[10px]">
                  <span className="font-medium text-[#171717]">{siteConfig.fullName}</span>
                  <span>{siteConfig.shortLocation}</span>
                  <span className="basis-full border-t border-[#E5DFD5] pt-2 text-[#69645C] sm:text-right">{siteConfig.relocation}</span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.12 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
          }}
          className="mt-14 grid grid-cols-1 border-t border-[#D8D2C7] sm:grid-cols-3 sm:divide-x sm:divide-[#D8D2C7] lg:mt-16"
        >
          {information.map((item) => (
            <motion.article
              key={item.label}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: revealEase } },
              }}
              className="border-b border-[#D8D2C7] py-5 sm:border-b-0 sm:px-5 sm:py-1 sm:first:pl-0 sm:last:pr-0 lg:px-7"
            >
              <h3 className="font-mono text-[10px] tracking-[0.15em] text-[#69645C]">{item.label}</h3>
              {"title" in item ? (
                <>
                  <p className="mt-3 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-[#171717]">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-[1.6] text-[#4B4740]">{item.detail}</p>
                  <p className="mt-2 font-mono text-[10px] tracking-[0.08em] text-[#777168]">{item.note}</p>
                </>
              ) : (
                <ul className="mt-3 space-y-1.5 text-sm leading-[1.5] text-[#393630]">
                  {item.items.map((focus) => <li key={focus}>{focus}</li>)}
                </ul>
              )}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
