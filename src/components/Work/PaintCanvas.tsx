"use client";

import { useEffect, useRef } from "react";
import { isTouch } from "@/lib/motion";
import { pointer, trackPointer } from "@/lib/pointer";
import styles from "./Work.module.css";

const SRC_W = 1200;
const SRC_H = 627;
const CELL = 16; // CSS px per heat cell
const RADIUS = 110;

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

/**
 * Draws the black & white image, then copies colour cells from the colour version wherever the cursor has "heated" them.
 * Colour and B/W are two files (`x.jpg`, `x-bw.jpg`): no pixel reading, so it works on any host.
 * Only animates while on screen. Touch screens have no hover, so they get the colour image, static.
 */
export default function PaintCanvas({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    trackPointer();
    const touch = isTouch();

    let colour: HTMLCanvasElement | null = null;
    let grey: HTMLCanvasElement | null = null;
    let cols = 0, rows = 0, heat = new Float32Array(0);
    let raf = 0, visible = false, disposed = false;

    const size = () => {
      raf = 0;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      cols = Math.ceil(canvas.clientWidth / CELL);
      rows = Math.ceil(canvas.clientHeight / CELL);
      heat = new Float32Array(cols * rows);
    };

    const draw = () => {
      if (touch) {
        raf = 0;
        if (colour) ctx.drawImage(colour, 0, 0, canvas.width, canvas.height);
        return;
      }
      raf = visible ? requestAnimationFrame(draw) : 0;
      if (!colour || !grey) return;
      const r = canvas.getBoundingClientRect();
      const w = canvas.width, h = canvas.height, cw = w / cols, ch = h / rows;
      ctx.drawImage(grey, 0, 0, w, h);
      const { x: mx, y: my } = pointer;
      const inside = mx > r.left && mx < r.right && my > r.top && my < r.bottom;
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          if (inside) {
            const d = Math.hypot(r.left + (i + 0.5) * CELL - mx, r.top + (j + 0.5) * CELL - my);
            if (d < RADIUS) heat[k] = Math.min(1, heat[k] + (1 - d / RADIUS) * 0.35);
            heat[k] *= 0.995;
          } else heat[k] *= 0.97; // colour drains back slowly
          const v = heat[k];
          if (v < 0.05) continue;
          const z = Math.min(1, v * 1.2);
          const sw = cw * z, sh = ch * z, sx = i * cw + (cw - sw) / 2, sy = j * ch + (ch - sh) / 2;
          ctx.drawImage(colour, (sx / w) * SRC_W, (sy / h) * SRC_H, (sw / w) * SRC_W, (sh / h) * SRC_H, sx, sy, sw, sh);
        }
    };

    // draw images into fixed-size buffers so source coordinates are resolution-independent
    const toBuffer = (img: HTMLImageElement) => {
      const c = document.createElement("canvas");
      c.width = SRC_W;
      c.height = SRC_H;
      c.getContext("2d")!.drawImage(img, 0, 0, SRC_W, SRC_H);
      return c;
    };

    Promise.all([loadImage(src), loadImage(src.replace(/\.jpg$/, "-bw.jpg"))])
      .then(([c, g]) => {
        if (disposed) return;
        colour = toBuffer(c);
        grey = toBuffer(g);
        if (visible && !raf) draw();
      })
      .catch(() => {
        /* missing image: leave the dark placeholder */
      });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) draw();
    });
    io.observe(canvas);

    const onResize = () => {
      cancelAnimationFrame(raf);
      size();
      if (visible) draw();
    };

    size();
    window.addEventListener("resize", onResize);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [src]);

  return <canvas ref={ref} className={styles.canvas} role="img" aria-label={label} />;
}
