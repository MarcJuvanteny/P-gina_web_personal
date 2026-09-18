"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n/LangContext";
import { pachel } from "@/lib/fonts";
import { ParticleField, SETTLE_REVEAL_DELAY_MS } from "./ParticleField";

export function Hero() {
  const { t } = useLang();
  const textRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  const lines = [
    t("hero_title_line1"),
    t("hero_title_line2"),
    t("hero_title_line3"),
  ];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timeout = setTimeout(
      () => setRevealed(true),
      prefersReducedMotion ? 0 : SETTLE_REVEAL_DELAY_MS,
    );
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-bg px-6 text-center sm:px-10">
      <ParticleField avoidRef={textRef} className="absolute inset-0" />

      <div
        ref={textRef}
        className={`relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center rounded-[3rem] bg-bg px-8 py-12 transition-[opacity,transform] duration-[1800ms] ease-in-out sm:px-14 sm:py-14 ${
          revealed ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <h1
          className={`${pachel.className} text-3xl font-semibold leading-[1.1] text-fg sm:text-4xl md:text-5xl xl:text-6xl`}
        >
          {lines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}
