"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { isTouch, prefersReducedMotion } from "@/lib/motion";
import styles from "./Path.module.css";

/** Pixel blocks across and down (3:4, square blocks). */
const COLS = 12;
const ROWS = 16;
/** Size of the procedural card's buffer. */
const PW = 480;
const PH = 640;
const SIZES = "(max-width: 640px) 42vw, (max-width: 1100px) 260px, 180px";

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new window.Image(); // `Image` here is next/image
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

/** Stand-in for a stage without a photo: a field of green pixels rising from the bottom and a `</>`. Grey when not coloured. */
function pixelCard(colour: boolean) {
  const c = document.createElement("canvas");
  c.width = PW;
  c.height = PH;
  const x = c.getContext("2d")!;
  x.fillStyle = "#0b0b0b";
  x.fillRect(0, 0, PW, PH);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const g = 16;
  for (let y = 0; y < PH; y += g)
    for (let xx = 0; xx < PW; xx += g) {
      const t = 1 - y / PH;
      if (rnd() < t * t * 0.55) {
        const bright = rnd() < 0.8;
        x.fillStyle = colour ? (bright ? "#C6F432" : "#7f9c20") : bright ? "#8a8a8a" : "#4a4a4a";
        x.fillRect(xx + 1, y + 1, g - 2, g - 2);
      }
    }
  x.font = '700 92px "Roboto Mono", ui-monospace, monospace';
  x.fillStyle = colour ? "#C6F432" : "#9a9a9a";
  x.textAlign = "center";
  x.fillText("</>", PW / 2, PH * 0.72);
  return c;
}

/**
 * A stage's photo. The B/W version sits underneath as a lazy `<img alt="">` (decorative: the text carries the meaning);
 * while `active`, colour blocks appear over it in random order, the pixel reveal used elsewhere on the site.
 * Touch screens show the colour `<img>` instead (CSS), so nothing animates there.
 * Without an image, the canvas draws the green pixel card itself.
 */
export default function PathPic({ image, active }: { image?: string; active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const kick = useRef<() => void>(() => {});

  useEffect(() => {
    activeRef.current = active;
    kick.current();
  }, [active]);

  useEffect(() => {
    const touch = isTouch();
    if (image && touch) return; // the colour <img> is already showing
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = prefersReducedMotion();
    const order = Array.from({ length: COLS * ROWS }, (_, k) => k).sort(() => Math.random() - 0.5);
    let colour: HTMLImageElement | HTMLCanvasElement | null = null;
    let grey: HTMLCanvasElement | null = null;
    let level = touch ? 1 : 0;
    let raf = 0;
    let disposed = false;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    };

    const paint = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      if (!colour) return;
      if (grey) ctx.drawImage(grey, 0, 0, w, h);
      const sw = colour.width / COLS, sh = colour.height / ROWS;
      const n = Math.round(level * order.length);
      for (let q = 0; q < n; q++) {
        const k = order[q], c = k % COLS, r = Math.floor(k / COLS);
        // whole-pixel edges, so neighbouring blocks never leave a hairline gap
        const dx = Math.round((c * w) / COLS), dy = Math.round((r * h) / ROWS);
        const dw = Math.round(((c + 1) * w) / COLS) - dx, dh = Math.round(((r + 1) * h) / ROWS) - dy;
        ctx.drawImage(colour, c * sw, r * sh, sw, sh, dx, dy, dw, dh);
      }
    };

    const step = () => {
      raf = 0;
      const target = touch || activeRef.current ? 1 : 0;
      const speed = reduce ? 1 : 1 / 18; // about 0.3 s from grey to colour
      level = Math.abs(target - level) <= speed ? target : level + Math.sign(target - level) * speed;
      paint();
      if (level !== target) raf = requestAnimationFrame(step);
    };
    kick.current = () => {
      if (!raf && !disposed) raf = requestAnimationFrame(step);
    };

    size();
    let io: IntersectionObserver | null = null;
    if (image) {
      // fetch the colour file only when the card gets close to the screen
      io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          io?.disconnect();
          loadImage(image)
            .then((img) => {
              if (disposed) return;
              colour = img;
              kick.current();
            })
            .catch(() => {});
        },
        { rootMargin: "300px" },
      );
      io.observe(canvas);
    } else {
      colour = pixelCard(true);
      grey = pixelCard(false);
      paint();
    }

    const ro = new ResizeObserver(() => {
      size();
      paint();
    });
    ro.observe(canvas);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io?.disconnect();
      ro.disconnect();
      kick.current = () => {};
    };
  }, [image]);

  if (!image) return <canvas ref={ref} className={styles.canvas} aria-hidden="true" />;

  return (
    <>
      <Image className={styles.bw} src={image.replace(/\.jpg$/, "-bw.jpg")} alt="" fill sizes={SIZES} />
      <Image className={styles.colour} src={image} alt="" fill sizes={SIZES} />
      <canvas ref={ref} className={`${styles.canvas} ${styles.reveal}`} aria-hidden="true" />
    </>
  );
}
