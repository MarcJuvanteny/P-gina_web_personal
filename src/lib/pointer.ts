/**
 * A single, passive pointer listener shared by every canvas effect.
 * Reading a mutable object inside rAF loops avoids React re-renders on every mouse move.
 */
export const pointer = { x: -1e4, y: -1e4 };

let bound = false;

export function trackPointer() {
  if (bound || typeof window === "undefined") return;
  bound = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    },
    { passive: true },
  );
}
