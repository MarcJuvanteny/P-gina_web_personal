import type { CSSProperties } from "react";

export const GREEN = "#C6F432";

/** sessionStorage key set when the intro has played; read by the inline script in layout.tsx before first paint. */
export const INTRO_KEY = "juve-intro-seen";

export const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);

/** Hermite smoothstep between edges a and b. */
export const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isTouch = () => typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

/** Inline style carrying the `--d` animation delay used by `.rise` / `.fade`. */
export const delay = (d: string) => ({ "--d": d }) as CSSProperties;

/**
 * Resolve the display font's real family name (next/font hashes it) from a rendered element
 * and wait until it is ready, so canvas drawing uses the same glyphs as the DOM.
 */
export async function loadDisplayFont(el: Element): Promise<string> {
  const family = getComputedStyle(el).fontFamily;
  await document.fonts.load(`40px ${family}`);
  return family;
}
