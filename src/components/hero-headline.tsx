"use client";

import { useEffect, useState } from "react";

const STATIC_HEADLINE = "Building High-Performance Full-Stack Web Applications";
const PREFIX = "Building High-";
const PHRASES = [
  "Performance Full-Stack Web Applications",
  "Performance MERN Systems",
  "Performance Scalable APIs",
];
const TYPE_DELAY = 108;
const DELETE_DELAY = 75;
const PAUSE_DELAY = 1600;
const NEXT_PHRASE_DELAY = 240;
const START_DELAY = 350;

export function HeroHeadline() {
  const [typedText, setTypedText] = useState<string | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let stopped = reducedMotion.matches;
    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    const tick = () => {
      if (stopped || reducedMotion.matches) return;

      const phrase = PHRASES[phraseIndex];

      if (deleting) {
        characterIndex -= 1;
        setTypedText(phrase.slice(0, characterIndex));

        if (characterIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % PHRASES.length;
          timer = window.setTimeout(tick, NEXT_PHRASE_DELAY);
          return;
        }

        timer = window.setTimeout(tick, DELETE_DELAY);
        return;
      }

      characterIndex += 1;
      setTypedText(phrase.slice(0, characterIndex));

      if (characterIndex === phrase.length) {
        deleting = true;
        timer = window.setTimeout(tick, PAUSE_DELAY);
        return;
      }

      timer = window.setTimeout(tick, TYPE_DELAY);
    };

    const start = () => {
      stopped = false;
      phraseIndex = 0;
      characterIndex = 0;
      deleting = false;
      timer = window.setTimeout(() => {
        if (stopped || reducedMotion.matches) return;
        setTypedText("");
        timer = window.setTimeout(tick, TYPE_DELAY);
      }, START_DELAY);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;

      if (event.matches) {
        stopped = true;
        setTypedText(null);
      } else {
        start();
      }
    };

    if (!reducedMotion.matches) start();
    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      stopped = true;
      if (timer !== undefined) window.clearTimeout(timer);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, []);

  const isTyping = typedText !== null;

  return (
    <h1
      className="m-0 grid min-h-[2.16em] max-w-[720px] grid-cols-1 text-[clamp(2.5rem,5.3vw,4.25rem)] leading-[1.04] tracking-[-0.06em] text-slate-100 max-[768px]:text-[clamp(2.12rem,9.3vw,2.8rem)] max-[768px]:leading-[1.07]"
      aria-label={STATIC_HEADLINE}
    >
      <span className="invisible col-start-1 row-start-1 min-w-0" aria-hidden="true">
        <span>{PREFIX}</span>
        <code className="inline rounded-none border-0 bg-transparent p-0 font-mono text-[0.78em] font-medium leading-[1.35] tracking-[-0.035em] text-[#8bd5de] shadow-none">Performance Full-Stack Web Applications</code>
        <span className="ml-1 inline-block h-[0.72em] w-0.5 animate-pulse bg-cyan-300 align-[-0.02em] motion-reduce:animate-none" />
      </span>
      <span className={`col-start-1 row-start-1 min-w-0 ${isTyping ? "invisible" : ""}`} aria-hidden="true">{STATIC_HEADLINE}</span>
      {isTyping && (
        <span className="col-start-1 row-start-1 min-w-0" aria-hidden="true">
          <span>{PREFIX}</span>
          <code className="inline rounded-none border-0 bg-transparent p-0 font-mono text-[0.78em] font-medium leading-[1.35] tracking-[-0.035em] text-[#8bd5de] shadow-none">{typedText}</code>
          <span className="ml-1 inline-block h-[0.72em] w-0.5 animate-pulse bg-cyan-300 align-[-0.02em] motion-reduce:animate-none" />
        </span>
      )}
    </h1>
  );
}
