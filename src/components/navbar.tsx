"use client";

import { useEffect, useState } from "react";
import { PortfolioIcon } from "@/components/portfolio-icon";

const links = [
  { label: "/about", href: "#top" },
  { label: "/projects", href: "#projects" },
  { label: "/skills", href: "#skills" },
  { label: "/experience", href: "#experience" },
  { label: "/certifications", href: "#certifications" },
  { label: "/contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="relative z-20 mx-auto mt-3 flex min-h-14 w-[calc(100%-24px)] max-w-[1180px] items-center justify-between rounded-xl border border-white/10 bg-[#111827]/95 px-3 py-2 shadow-lg shadow-black/15 backdrop-blur md:mt-6 md:min-h-16 md:w-[calc(100%-48px)] md:px-4">
      <a className="flex items-center gap-4 text-slate-100 max-[560px]:gap-2" href="#top" aria-label="Millat Sarker home">
        <strong className="whitespace-nowrap text-sm font-bold tracking-wide">MILLAT SARKER</strong>
        <span className="whitespace-nowrap rounded-full border border-white/10 bg-[#111827] px-2.5 py-1 font-mono text-[0.61rem] text-slate-400 max-[560px]:hidden"><i className="mr-1.5 inline-block size-1.5 rounded-full bg-cyan-300" />available_for_opportunities</span>
      </a>
      <button
        className="hidden size-10 place-items-center rounded-md border border-white/10 bg-[#111827] text-slate-200 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-cyan-300 max-[900px]:grid motion-reduce:transform-none motion-reduce:transition-none"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="primary-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <PortfolioIcon name={open ? "close" : "menu"} />
      </button>
      <nav
        id="primary-menu"
        className={`flex items-center gap-[clamp(12px,1.65vw,24px)] font-mono text-[0.72rem] text-slate-300 max-[900px]:gap-1 ${open ? "max-[900px]:absolute max-[900px]:left-0 max-[900px]:right-0 max-[900px]:top-[calc(100%+8px)] max-[900px]:grid max-[900px]:rounded-xl max-[900px]:border max-[900px]:border-white/10 max-[900px]:bg-[#0c131f] max-[900px]:p-2 max-[900px]:shadow-xl" : "max-[900px]:hidden"}`}
        aria-label="Primary navigation"
      >
        {links.map(({ label, href }) => <a className="relative whitespace-nowrap px-0.5 py-2 text-slate-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-cyan-300 after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100 max-[900px]:flex max-[900px]:min-h-10 max-[900px]:items-center max-[900px]:px-2" key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-white/10 px-3 text-cyan-300 transition-colors hover:border-cyan-300/40 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-cyan-300 max-[900px]:mt-1 max-[900px]:justify-between" href="#" aria-disabled="true" onClick={(event) => event.preventDefault()}>
          get_resume.pdf <PortfolioIcon name="arrowUpRight" size={16} />
        </a>
      </nav>
    </header>
  );
}
