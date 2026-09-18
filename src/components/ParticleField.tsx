"use client";

import { useEffect, useRef, useSyncExternalStore, type RefObject } from "react";

// Vivid, saturated versions of the brand accents — used only for these
// particles, which read as bright motes rather than flat UI color.
const PARTICLE_COLORS = ["#ff5a36", "#18e6ab", "#ffbe3d"];

const STIFFNESS = 0.011;
const DAMPING = 0.9;

// Particles spawn off-screen on the left and spring toward a moving
// target: a point on an ellipse around the text that keeps rotating in
// one direction while the rotation itself decays to a stop (exponential
// ease-out), so they sweep in, circle once or twice, and settle — no
// separate "roam" vs "settle" phases needed, it's one continuous curve.
const ENTRY_OFFSET = 140;
const BASE_ANGLE_CENTER = Math.PI; // left side of the ellipse
const BASE_ANGLE_SPREAD = 1.3;
const SWEEP_MIN = Math.PI * 1.1;
const SWEEP_RANGE = Math.PI * 1.6;
const TAU_MIN = 750;
const TAU_RANGE = 600;
// Kept tight so the final formation reads as one compact ring, not a
// wide scattered band.
const RADIUS_SCALE_MIN = 1.02;
const RADIUS_SCALE_RANGE = 0.4;

// Particles enter in an ordered top-to-bottom cascade rather than all at
// once, so the sweep-in reads as orderly rather than a chaotic burst.
const ENTRY_STAGGER_MS = 900;

// Text should fade in well after the spin, once particles have mostly
// whitened and settled.
export const SETTLE_REVEAL_DELAY_MS = 3400;

const REPEL_RADIUS = 90;
const REPEL_STRENGTH = 6;

// Clearance kept between the avoided element's box and the orbit's inner edge.
const OVAL_PAD_X = 26;
const OVAL_PAD_Y = 22;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const WHITE: [number, number, number] = [255, 255, 255];

type Oval = { cx: number; cy: number; rx: number; ry: number };

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  colorRgb: [number, number, number];
  radius: number;
  glow: number;
  driftAmp: number;
  driftSpeed: number;
  phase: number;
  baseAngle: number;
  sweep: number;
  tau: number;
  radiusScale: number;
  startDelay: number;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function particleCountFor(width: number) {
  if (width < 640) return 140;
  if (width < 1024) return 260;
  return 420;
}

type Props = {
  avoidRef: RefObject<HTMLElement | null>;
  className?: string;
};

export function ParticleField({ avoidRef, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 });
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let rebuildTimeout: ReturnType<typeof setTimeout> | null = null;

    function measureOval(): Oval | null {
      const target = avoidRef.current;
      const canvasEl = canvasRef.current;
      if (!target || !canvasEl) return null;
      const targetRect = target.getBoundingClientRect();
      const canvasRect = canvasEl.getBoundingClientRect();
      return {
        cx: targetRect.left - canvasRect.left + targetRect.width / 2,
        cy: targetRect.top - canvasRect.top + targetRect.height / 2,
        rx: targetRect.width / 2 + OVAL_PAD_X,
        ry: targetRect.height / 2 + OVAL_PAD_Y,
      };
    }

    function buildParticles() {
      const canvasEl = canvasRef.current;
      if (!canvasEl) return;
      const width = canvasEl.clientWidth;
      const height = canvasEl.clientHeight;
      canvasEl.width = width;
      canvasEl.height = height;
      if (width === 0 || height === 0) return;

      const count = particleCountFor(width);

      particlesRef.current = Array.from({ length: count }, (_, i) => {
        // Evenly spread top-to-bottom (with a little jitter) and staggered
        // to match, so the entrance reads as an ordered sweep rather than
        // everyone bursting in from random heights at once.
        const order = (i + 0.5) / count;
        return {
          x: -ENTRY_OFFSET,
          y: order * height + (Math.random() - 0.5) * height * 0.05,
          vx: 0,
          vy: 0,
          colorRgb: hexToRgb(
            PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
          ),
          radius: 1.2 + Math.random() * 1.4,
          glow: 7 + Math.random() * 5,
          driftAmp: 1.2 + Math.random() * 1,
          driftSpeed: 0.0004 + Math.random() * 0.0006,
          phase: Math.random() * Math.PI * 2,
          baseAngle: BASE_ANGLE_CENTER + (Math.random() - 0.5) * 2 * BASE_ANGLE_SPREAD,
          sweep: SWEEP_MIN + Math.random() * SWEEP_RANGE,
          tau: TAU_MIN + Math.random() * TAU_RANGE,
          radiusScale: RADIUS_SCALE_MIN + Math.random() * RADIUS_SCALE_RANGE,
          startDelay: order * ENTRY_STAGGER_MS + Math.random() * 120,
        };
      });
    }

    function tick(now: number) {
      const canvasEl = canvasRef.current;
      const ctx = canvasEl?.getContext("2d");
      if (!canvasEl || !ctx) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const elapsed = now - startTimeRef.current;
      const oval = measureOval();
      const cx = oval?.cx ?? canvasEl.width / 2;
      const cy = oval?.cy ?? canvasEl.height / 2;
      const rx = oval?.rx ?? 100;
      const ry = oval?.ry ?? 100;
      ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);

      for (const p of particlesRef.current) {
        const localElapsed = elapsed - p.startDelay;
        if (localElapsed < 0) continue; // hasn't entered yet, parked off-screen

        const driftX = Math.sin(now * p.driftSpeed + p.phase) * p.driftAmp;
        const driftY = Math.cos(now * p.driftSpeed * 1.3 + p.phase) * p.driftAmp;

        // Same fraction drives the rotation's ease-out and the color fade,
        // so particles visibly whiten as they brake, not on a separate clock.
        const decay = 1 - Math.exp(-localElapsed / p.tau);

        const angle = p.baseAngle + p.sweep * decay;
        const targetX = cx + rx * p.radiusScale * Math.cos(angle) + driftX;
        const targetY = cy + ry * p.radiusScale * Math.sin(angle) + driftY;

        const dx = targetX - p.x;
        const dy = targetY - p.y;
        p.vx = (p.vx + dx * STIFFNESS) * DAMPING;
        p.vy = (p.vy + dy * STIFFNESS) * DAMPING;

        const mouse = mouseRef.current;
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < REPEL_RADIUS && mdist > 0.01) {
          const falloff = 1 - mdist / REPEL_RADIUS;
          const force = falloff * falloff * REPEL_STRENGTH;
          p.vx += (mdx / mdist) * force;
          p.vy += (mdy / mdist) * force;
        }

        p.x += p.vx;
        p.y += p.vy;

        const [ar, ag, ab] = p.colorRgb;
        const r = Math.round(ar + (WHITE[0] - ar) * decay);
        const g = Math.round(ag + (WHITE[1] - ag) * decay);
        const b = Math.round(ab + (WHITE[2] - ab) * decay);
        const color = `rgb(${r}, ${g}, ${b})`;
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = p.glow;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    function handleVisibility() {
      if (document.visibilityState === "hidden") {
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      } else if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }

    function handlePointerMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    function handlePointerLeave() {
      mouseRef.current = { x: -9999, y: -9999 };
    }

    function scheduleRebuild() {
      if (rebuildTimeout) clearTimeout(rebuildTimeout);
      rebuildTimeout = setTimeout(() => {
        if (cancelled) return;
        buildParticles();
      }, 150);
    }

    buildParticles();
    startTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);

    const resizeObserver = new ResizeObserver(scheduleRebuild);
    resizeObserver.observe(canvas);
    if (avoidRef.current) resizeObserver.observe(avoidRef.current);

    document.addEventListener("visibilitychange", handleVisibility);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      if (rebuildTimeout) clearTimeout(rebuildTimeout);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [avoidRef, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  );
}
