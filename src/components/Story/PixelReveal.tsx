"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, smoothstep } from "@/lib/motion";
import styles from "./Story.module.css";

/** Mask progress at which the skill lists start their staggered entrance. */
const REVEAL_AT = 0.7;

/**
 * A black mask of squares over its section that dissolves as the anchor element scrolls in.
 * The order is biased top-to-bottom (headings before lists) and slightly left-to-right.
 * Sets `data-revealed` on the section once it is mostly uncovered.
 * Redraws only on scroll/resize, not every frame.
 */
export default function PixelReveal({ anchorId }: { anchorId: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const section = canvas.parentElement!;
    const anchor = document.getElementById(anchorId);
    if (!anchor) return;
    const ctx = canvas.getContext("2d")!;
    const reduce = prefersReducedMotion();
    let cols = 0, C = 6, order = new Float32Array(0), frame = 0;

    const build = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      C = window.innerWidth < 700 ? 5 : 6;
      cols = Math.ceil(canvas.width / C);
      const rows = Math.ceil(canvas.height / C);
      order = new Float32Array(cols * rows);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) order[j * cols + i] = Math.random() * 0.55 + (j / rows) * 0.3 + (i / cols) * 0.15;
    };

    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      const p = reduce ? 1 : smoothstep(0, 1, (window.scrollY - (anchor.offsetTop - vh * 0.85)) / (vh * 0.8));
      section.toggleAttribute("data-revealed", p >= REVEAL_AT);
      canvas.hidden = p >= 1;
      if (p >= 1) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#000";
      for (let k = 0; k < order.length; k++)
        if (order[k] >= p) ctx.fillRect((k % cols) * C, Math.floor(k / cols) * C, C + 0.5, C + 0.5);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onResize = () => {
      build();
      schedule();
    };

    build();
    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, [anchorId]);

  return <canvas ref={ref} className={styles.mask} aria-hidden="true" />;
}
