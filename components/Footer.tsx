import { siteConfig } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2E2D2B] bg-[#171717] py-8 dark-section">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <span className="font-display text-sm font-semibold tracking-tight text-[#FAF9F6]">
            {siteConfig.brandText}
            <span className="text-[#E65336]">{siteConfig.brandDot}</span>
          </span>
          <span className="hidden sm:inline text-[#2E2D2B]" aria-hidden="true">|</span>
          <span className="hidden sm:inline font-mono text-[11px] tracking-[0.14em] text-[#88847E]">
            {siteConfig.fullName}
          </span>
          <span className="hidden sm:inline text-[#2E2D2B]" aria-hidden="true">|</span>
          <span className="hidden sm:inline font-mono text-[11px] tracking-[0.14em] text-[#88847E]">
            {siteConfig.title}
          </span>
        </div>

        {/* Mobile name */}
        <div className="flex sm:hidden flex-col gap-0.5">
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#88847E]">
            {siteConfig.fullName}
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#88847E]">
            {siteConfig.title}
          </span>
        </div>

        <p className="font-mono text-[11px] tracking-[0.14em] text-[#88847E]">
          © {year} Harish Prajapat
        </p>
      </div>
    </footer>
  );
}
