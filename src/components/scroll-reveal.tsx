"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
};

export function ScrollReveal({ children, className }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    element.classList.add(
      "transition-[opacity,transform]",
      "duration-[480ms]",
      "ease-out",
      "opacity-0",
      "translate-y-3",
      "motion-reduce:opacity-100",
      "motion-reduce:translate-y-0",
      "motion-reduce:transition-none",
    );
    const reveal = () => {
      element.classList.remove("opacity-0", "translate-y-3");
    };
    const fallback = window.setTimeout(reveal, 2400);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
          window.clearTimeout(fallback);
          observer.disconnect();
        }
      },
      { rootMargin: "120px 0px", threshold: 0.01 },
    );

    observer.observe(element);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={className || ""}>
      {children}
    </div>
  );
}
