"use client";

import { useState } from "react";

const DEFAULT_PORTRAIT_URL = "/images/portrait.jpg";

export function Portrait({ src }: { src?: string }) {
  const imageSrc = src || DEFAULT_PORTRAIT_URL;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  return (
    <div className="grid aspect-square w-[min(340px,86%)] place-items-center rounded-[20px] border border-white/10 bg-[#111827] max-[560px]:w-[min(230px,62vw)] max-[560px]:rounded-full">
      <div className="grid size-full place-items-center overflow-hidden rounded-[18px] bg-[#111827] max-[560px]:rounded-full">
        {failedSrc !== imageSrc ? (
          // The real portrait may be replaced at this exact public path.
          // eslint-disable-next-line @next/next/no-img-element
          <img className="block size-full object-cover object-center" src={imageSrc} alt="Portrait of Millat Sarker Himel" onError={() => setFailedSrc(imageSrc)} />
        ) : (
          <span className="grid size-full place-items-center bg-[#111827] text-6xl font-extrabold tracking-[-0.08em] text-slate-200/75" aria-label="Millat Sarker Himel monogram">MS</span>
        )}
      </div>
    </div>
  );
}
