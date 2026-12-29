"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Entrance trigger for its parent element (renders an empty, hidden span).
 * Sets `data-armed` on the parent when it is still out of view, then `data-shown` once its top crosses `at`
 * (a fraction of the screen height from the top). Works for sections of any height, even taller than the screen.
 * CSS hides children only under `[data-armed]:not([data-shown])`, so without JS, with reduced motion,
 * or when the section is already on screen (a reload mid-page), everything is simply visible.
 */
export default function InView({ at = 0.75 }: { at?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * at && r.bottom > 0) return; // already on screen: no entrance
    el.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.setAttribute("data-shown", "");
        io.disconnect();
      },
      { rootMargin: `0px 0px -${Math.round((1 - at) * 100)}% 0px` },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [at]);

  return <span ref={ref} hidden />;
}
