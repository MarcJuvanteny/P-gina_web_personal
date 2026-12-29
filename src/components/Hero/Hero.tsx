"use client";

import { useEffect, useRef } from "react";
import { GREEN, clamp01, delay, isTouch, loadDisplayFont, prefersReducedMotion, smoothstep } from "@/lib/motion";
import { CONTACT, HERO, mailto } from "@/lib/content";
import { pointer, trackPointer } from "@/lib/pointer";
import styles from "./Hero.module.css";

/** 4×4 ordered-dither thresholds. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const WORD = "JUVE";
/** Opacity of the resting name, before the cursor paints it. */
const GHOST = 0.18;

/**
 * Hero: "JUVE" lives in the background as a dithered, soft-edged field of green dots.
 * It glows in once, then rests at GHOST opacity (always readable) and the cursor paints it back to full.
 * Touch screens: it glows in and stays filled. Reduced motion: filled from the start. Scrolling bursts the dots upwards.
 */
export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const riseRef = useRef<HTMLSpanElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const baseRef = useRef<HTMLElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const hero = heroRef.current!;
    const canvas = canvasRef.current!;
    const wrap = wrapRef.current!;
    const line = lineRef.current!;
    const rise = riseRef.current!;
    const slot = slotRef.current!;
    const base = baseRef.current!;
    const hint = hintRef.current!;
    const ctx = canvas.getContext("2d")!;
    trackPointer();

    const reduce = prefersReducedMotion();
    const touch = isTouch();

    let family = "sans-serif";
    let fontReady = false;
    let risen = reduce; // with reduced motion there is no rise animation to wait for
    let disposed = false;
    let hinted = false; // the name has been explored at least once: the hint never comes back

    let W = 0, H = 0, DPR = 1, fs = 0, t0: number | null = null;
    let D = 3, gx0 = 0, gy0 = 0, gw = 0, gh = 0;
    let shape: Float32Array | null = null;
    let heat: Float32Array | null = null;
    let hash: Float32Array | null = null;

    /** Rasterises the word into a low-res field: a sharp core plus two blurred halos. */
    function build() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      const hr = canvas.getBoundingClientRect();
      fs = parseFloat(getComputedStyle(slot).fontSize);
      const font = `${fs}px ${family}`;

      // optical alignment: pull "I'm" left by the I's side bearing so it lines up with the text below
      const mm = document.createElement("canvas").getContext("2d")!;
      mm.font = font;
      line.style.marginLeft = Math.min(0, mm.measureText("I").actualBoundingBoxLeft) + "px";

      const sr = slot.getBoundingClientRect();
      const by = base.getBoundingClientRect().top;
      hint.style.left = sr.left - hr.left + "px";
      hint.style.top = sr.top - hr.top - 8 + "px";
      D = W < 700 ? 2.5 : 3;
      const pad = fs * 0.4; // room for the halo, so it never meets the edge of the grid
      gx0 = sr.left - hr.left - pad;
      gy0 = sr.top - hr.top - pad;
      gw = Math.ceil((sr.right - hr.left + pad - gx0) / D);
      gh = Math.ceil((sr.bottom - hr.top + pad - gy0) / D);

      // small renders scaled up = a cheap, portable blur
      const field = (scale: number) => {
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(gw * scale));
        c.height = Math.max(1, Math.round(gh * scale));
        const x = c.getContext("2d")!;
        x.scale(c.width / (gw * D), c.height / (gh * D));
        x.font = font;
        x.fillStyle = "#fff";
        x.textBaseline = "alphabetic";
        x.fillText(WORD, sr.left - hr.left - gx0, by - hr.top - gy0);
        const o = document.createElement("canvas");
        o.width = gw;
        o.height = gh;
        const ox = o.getContext("2d", { willReadFrequently: true })!;
        ox.imageSmoothingEnabled = true;
        ox.imageSmoothingQuality = "high";
        ox.drawImage(c, 0, 0, gw, gh);
        return ox.getImageData(0, 0, gw, gh).data;
      };
      const sharp = field(0.22), soft = field(0.09), softer = field(0.045);

      const n = gw * gh;
      shape = new Float32Array(n);
      heat = new Float32Array(n);
      hash = new Float32Array(n);
      // a slow, lumpy noise makes the halo irregular instead of an even glow
      const ph1 = Math.random() * 9, ph2 = Math.random() * 9, ph3 = Math.random() * 9;
      const lump = (i: number, j: number) =>
        0.5 + 0.22 * Math.sin(i * 0.09 + ph1) * Math.cos(j * 0.13 + ph2) + 0.18 * Math.sin((i * 0.5 + j) * 0.07 + ph3) + 0.1 * Math.sin(i * 0.31 - j * 0.23);
      for (let j = 0; j < gh; j++)
        for (let i = 0; i < gw; i++) {
          const k = j * gw + i;
          const a = sharp[k * 4 + 3] / 255, b = soft[k * 4 + 3] / 255, c = softer[k * 4 + 3] / 255;
          const nn = lump(i, j);
          const edge = smoothstep(0, 10, Math.min(i, j, gw - 1 - i, gh - 1 - j)); // fades out well before the border
          const halo = Math.max(b * (0.35 + 0.75 * nn), c * 0.55 * nn * nn);
          shape[k] = Math.min(1, Math.max(Math.pow(a, 1.4) * 1.08, halo)) * edge;
          hash[k] = Math.random();
        }
    }

    function draw(t: number) {
      if (!shape || !heat || !hash || canvas.getBoundingClientRect().bottom < 0) return;
      if (t0 === null) t0 = t;
      const intro = reduce ? 9 : (t - t0) / 1000;
      // progress over the whole cushioned hero: the burst starts while it is pinned and ends as it leaves
      const hp = clamp01(window.scrollY / hero.offsetHeight);
      const burst = smoothstep(0.12, 0.85, hp);

      // parallax + fade of the hero copy
      wrap.style.transform = `translateY(${(-hp * H * 0.25).toFixed(1)}px)`;
      wrap.style.opacity = (1 - smoothstep(0.35, 0.8, hp)).toFixed(3);

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = GREEN;

      const r0 = canvas.getBoundingClientRect();
      const lx = (pointer.x - r0.left - gx0) / D;
      const ly = (pointer.y - r0.top - gy0) / D;
      const sig = Math.max(14, fs * 0.14) / D;
      // intro: the name glows in once, then fades back into the black
      const glowIn = smoothstep(0.1, 1.4, intro);
      const io = glowIn * (1 - smoothstep(3, 4.4, intro));
      // touch has no cursor to paint with: the name glows in and stays filled; reduced motion shows it filled from the start
      const glob = Math.max(io, reduce ? 1 : touch ? glowIn : 0, smoothstep(0, 0.18, hp));
      // the name never disappears: once the glow fades, a faint copy of the whole word stays for the cursor to fill in
      const ghost = GHOST * smoothstep(2.6, 4.2, intro);
      const fade = burst > 0.6 ? 1 - smoothstep(0.6, 1, burst) : 1;
      const near = lx > -sig * 3 && ly > -sig * 3 && lx < gw + sig * 3 && ly < gh + sig * 3 && intro > 3.6;

      // hint: shown once the intro glow has faded, gone for good after the first pass over the name
      if (!hinted && near && lx > 0 && ly > 0 && lx < gw && ly < gh) hinted = true;
      hint.classList.toggle(styles.show, !touch && !reduce && !hinted && intro > 4.4 && hp < 0.05);
      const tt = reduce ? 0 : t / 1000;
      const dotMax = D * 0.78;
      const sig2 = sig * sig;

      for (let j = 0; j < gh; j++)
        for (let i = 0; i < gw; i++) {
          const k = j * gw + i;
          const sh = shape[k];
          if (sh < 0.03) continue;
          if (near) {
            const dx = i - lx, dy = j - ly, d2 = dx * dx + dy * dy;
            if (d2 < sig2 * 9) {
              const g = Math.exp(-d2 / (2 * sig2));
              if (g > heat[k]) heat[k] = Math.min(1, heat[k] * 0.2 + g * 1.05); // paint stays painted
            }
          }
          let v = sh * Math.max(heat[k], glob);
          // ordered dither + a slow shimmer, so the halo fizzes
          const thr = BAYER[(j & 3) * 4 + (i & 3)] * 0.85 + 0.08 + 0.07 * Math.sin(tt * 1.7 + hash[k] * 40);
          let alpha = fade;
          if (v < thr) {
            // not painted yet: draw the dot from the full shape, faint
            if (ghost < 0.01 || sh < thr) continue;
            v = sh;
            alpha = fade * ghost;
          }
          const z = dotMax * (1 - 0.5 * burst) * (0.45 + 0.55 * Math.min(1, v * 1.1)); // dots shrink towards the edge
          const ox = (hash[k] - 0.5) * W * 0.5 * burst * burst;
          const oy = -(0.2 + hash[k] * 0.9) * H * 0.7 * burst * burst;
          ctx.globalAlpha = alpha;
          ctx.fillRect(gx0 + i * D + (D - z) / 2 + ox, gy0 + j * D + (D - z) / 2 + oy, z, z);
        }
      ctx.globalAlpha = 1;
    }

    // JUVE is measured once the font is loaded and "I'm" has finished rising into place
    const tryBuild = () => {
      if (fontReady && risen && !disposed) build();
    };
    const onRise = () => {
      risen = true;
      tryBuild();
    };
    rise.addEventListener("animationend", onRise);
    window.addEventListener("resize", tryBuild);
    loadDisplayFont(slot).then((f) => {
      family = f;
      fontReady = true;
      tryBuild();
    });

    let raf = requestAnimationFrame(function loop(t) {
      draw(t);
      raf = requestAnimationFrame(loop);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      rise.removeEventListener("animationend", onRise);
      window.removeEventListener("resize", tryBuild);
    };
  }, []);

  return (
    <header id="hero" ref={heroRef} className="hold">
      <div className={`holdPin ${styles.stage}`}>
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
        <p ref={hintRef} className={`mono ${styles.hint}`} aria-hidden="true">
          Move your mouse over the name
        </p>
        <div ref={wrapRef} className={`wrap ${styles.wrap}`}>
          <h1 className={styles.title}>
            <span ref={lineRef} className={styles.line}>
              <span ref={riseRef} className="rise" style={delay(".15s")}>
                I&apos;m{" "}
                <span ref={slotRef} className={styles.slot} aria-label="Juve">
                  {WORD}
                </span>
                <i ref={baseRef} className={styles.baseline} aria-hidden="true" />
              </span>
            </span>
          </h1>
          <p className={`fade ${styles.intro}`} style={delay(".3s")}>
            {HERO.name}
          </p>
          <p className={`mono fade ${styles.role}`} style={delay(".6s")}>
            {HERO.role}
          </p>
          <p className={`mono fade ${styles.facts}`} style={delay(".7s")}>
            {HERO.facts.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </p>
          <div className={`fade ${styles.actions}`} style={delay(".8s")}>
            <a className={`mono ${styles.btn} ${styles.primary}`} href={mailto()}>
              Email
            </a>
            <a className={`mono ${styles.btn}`} href={CONTACT.cv} target="_blank" rel="noopener">
              CV <span aria-hidden="true">↗</span>
            </a>
            <a className={`mono ${styles.btn}`} href="#work">
              See work
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
