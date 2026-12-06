"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function FloatingConnect() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const scrolledPastHero = window.scrollY > 360;
      const contactEl = document.getElementById("contact");
      let contactInView = false;

      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        contactInView = rect.top < window.innerHeight * 0.75;
      }

      setVisible(scrolledPastHero && !contactInView);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 border border-[#D8D2C7] bg-[#171717] px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.15em] text-[#FAF9F6] shadow-[0_12px_30px_-10px_rgba(23,23,23,0.45)] transition-colors duration-200 hover:border-[#E65336] hover:bg-[#E65336] sm:right-6 sm:bottom-6 sm:px-5 sm:py-3"
          aria-label="Scroll to Contact section"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#E65336] transition-colors group-hover:bg-[#FAF9F6]"
            aria-hidden="true"
          />
          <span>LET&apos;S CONNECT</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
