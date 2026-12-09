"use client";

import { useEffect, useRef } from "react";
import styles from "./Nav.module.css";

/** Sections with a light background: the nav switches to black over them. */
const LIGHT_SECTIONS = ["about", "arkham"];
const PROBE_Y = 36;

export default function Nav() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const dark = LIGHT_SECTIONS.some((id) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return !!r && r.top < PROBE_Y && r.bottom > PROBE_Y;
      });
      nav.classList.toggle(styles.dark, dark);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <nav ref={ref} className={styles.nav} aria-label="Main">
      <div className={`wrap mono ${styles.inner}`}>
        <a className={styles.logo} href="#hero">
          JUVE
        </a>
        <ul>
          <li className={styles.nl}>
            <a href="#work">Work</a>
          </li>
          <li className={styles.nl}>
            <a href="#about">About</a>
          </li>
          <li className={styles.nl}>
            <a href="#contact">Contact</a>
          </li>
          <li className={styles.nl}>
            <span className={`dot ${styles.dot}`} />
            Open to work
          </li>
          <li>
            EN · <span className={styles.muted}>CA · ES</span>
          </li>
        </ul>
      </div>
    </nav>
  );
}
