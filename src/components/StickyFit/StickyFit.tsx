"use client";

import { useEffect } from "react";

/**
 * A pinned block taller than the screen (e.g. stacked columns on a phone) would hide its bottom with `top: 0`.
 * Give each `.holdPin` a negative top equal to its overflow, so it pins once its bottom reaches the screen's bottom.
 * Renders nothing; mounted once per page.
 */
export default function StickyFit() {
  useEffect(() => {
    const pins = [...document.querySelectorAll<HTMLElement>(".holdPin")];
    const fit = () => {
      const vh = window.innerHeight;
      for (const el of pins) el.style.top = Math.min(0, vh - el.offsetHeight) + "px";
    };
    const ro = new ResizeObserver(fit);
    pins.forEach((el) => ro.observe(el));
    window.addEventListener("resize", fit);
    fit();
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  return null;
}
