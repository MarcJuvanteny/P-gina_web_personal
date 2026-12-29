"use client";

import { useEffect, useRef, useState } from "react";
import { GREEN, INTRO_KEY, prefersReducedMotion, smoothstep } from "@/lib/motion";
import styles from "./Intro.module.css";

interface Step {
  text: string;
  color: string;
  /** Start time (s). */
  at: number;
  inDur: number;
  hold: number;
  outDur: number;
}

/** One quick greeting: the whole intro, overlay fade included, stays under 0.6 s. */
const STEPS: Step[] = [{ text: "Good to see you!", color: GREEN, at: 0, inDur: 0.18, hold: 0.14, outDur: 0.16 }];
const LAST = STEPS[STEPS.length - 1];
const END = LAST.at + LAST.inDur + LAST.hold + LAST.outDur;
/** Overlay fade-out after the last frame (matches `.intro` transition in the CSS). */
const LEAVE_MS = 100;

/**
 * Black screen; the greeting is solid text uncovered and covered again by a mask of black squares.
 * When it ends it adds `body.ready`, which starts every entrance animation on the page.
 * Plays at most once a day (shared by every tab) and never with reduced motion: then it renders nothing.
 */
export default function Intro() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skipRef = useRef<() => void>(() => {});
  const [phase, setPhase] = useState<"playing" | "leaving" | "gone">("playing");

  useEffect(() => {
    const finish = () => {
      document.body.classList.add("ready");
      document.documentElement.style.overflow = "";
    };

    // Already seen this session, or reduced motion: the overlay is hidden by CSS; just release the page.
    if (prefersReducedMotion() || document.documentElement.classList.contains("intro-seen")) {
      return finish();
    }

    // Mark it seen as soon as it starts: a reload mid-intro must not play it again.
    try {
      localStorage.setItem(INTRO_KEY, String(Date.now()));
    } catch {}

    const txt = textRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    document.documentElement.style.overflow = "hidden";

    const W = window.innerWidth;
    const H = window.innerHeight;
    const C = W < 700 ? 4 : 5;
    const cols = Math.ceil(W / C);
    const rows = Math.ceil(H / C);
    const order = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) order[j * cols + i] = Math.random() * 0.75 + (i / cols) * 0.25;
    canvas.width = W;
    canvas.height = H;

    // The timeline starts at page load (performance.now() counts from navigation), not at hydration,
    // so a slow script never makes the intro longer; the CSS hides the overlay at 0.6 s regardless.
    let raf = 0;
    let done = false;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;

    const end = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      finish();
      setPhase("leaving");
      removeTimer = setTimeout(() => setPhase("gone"), LEAVE_MS);
    };

    const frame = (now: number) => {
      const t = now / 1000;
      let step: Step | null = null;
      for (const s of STEPS) if (t >= s.at - 0.05) step = s;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#000";
      if (!step) {
        ctx.fillRect(0, 0, W, H);
      } else {
        if (txt.textContent !== step.text) {
          txt.textContent = step.text;
          txt.style.color = step.color;
        }
        const pin = smoothstep(step.at, step.at + step.inDur, t);
        const outStart = step.at + step.inDur + step.hold;
        const pout = smoothstep(outStart, outStart + step.outDur, t);
        for (let k = 0; k < order.length; k++) {
          const r = order[k];
          if (!(pin > r) || pout > r) ctx.fillRect((k % cols) * C, Math.floor(k / cols) * C, C + 0.5, C + 0.5);
        }
      }
      if (t > END) return end();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    skipRef.current = end;
    window.addEventListener("keydown", end, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(removeTimer);
      window.removeEventListener("keydown", end);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div className={`${styles.intro} ${phase === "leaving" ? styles.gone : ""}`} aria-hidden="true" onClick={() => skipRef.current()}>
      <p ref={textRef} className={styles.text} />
      <canvas ref={canvasRef} className={styles.mask} />
      <p className={`mono ${styles.skip}`}>Click to skip</p>
    </div>
  );
}
