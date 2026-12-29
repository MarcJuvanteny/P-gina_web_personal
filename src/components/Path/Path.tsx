"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PATH, type PathStage } from "@/lib/content";
import { isTouch, prefersReducedMotion } from "@/lib/motion";
import PathPic from "./PathPic";
import styles from "./Path.module.css";

/**
 * "The path": seven stops from art school to now.
 * Desktop: one staggered row under a line that draws itself; hover or focus colours the photo and reveals place + description.
 * Tablet: a swipe row. Phone: a vertical timeline where a tap opens a stage. Touch screens get the photos in colour.
 */
export default function Path() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = ref.current!;
    if (prefersReducedMotion()) return; // no line drawing, no staggered entrance
    // hide the stages only once JS can show them again, and only if the section is still below the fold
    if (sec.getBoundingClientRect().top < window.innerHeight * 0.75) return;
    sec.classList.add(styles.armed);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        sec.classList.add(styles.shown);
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  return (
    <section id="path" ref={ref} className={styles.path} aria-labelledby="path-t">
      <div className="wrap">
        <p className={`mono ${styles.label}`}>The path</p>
        <div className={styles.head}>
          <h2 id="path-t">
            How I got
            <br />
            here.
          </h2>
          <p className={styles.intro}>From ink and paper to AI products. Every stop added something I still use.</p>
        </div>

        <div className={styles.rowWrap}>
          <span className={styles.track} aria-hidden="true">
            <i />
          </span>
          <ol className={styles.row}>
            {PATH.map((s, i) => (
              <Stage key={s.big} stage={s} i={i} />
            ))}
          </ol>
        </div>

        <p className={`mono ${styles.hint} ${styles.hintHover}`}>Hover a stage for colour and details</p>
        <p className={`mono ${styles.hint} ${styles.hintSwipe}`}>Swipe →</p>
        <p className={`mono ${styles.hint} ${styles.hintTap}`}>Tap a stage for details</p>
      </div>
    </section>
  );
}

function Stage({ stage: s, i }: { stage: PathStage; i: number }) {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [open, setOpen] = useState(false);

  // a tap opens the details on touch screens and in the phone layout; mouse users get them on hover
  const toggle = () => {
    if (isTouch() || window.matchMedia("(max-width: 640px)").matches) setOpen((o) => !o);
  };

  return (
    <li
      className={`${styles.stage} ${s.now ? styles.now : ""} ${open ? styles.open : ""}`}
      style={{ "--i": i } as CSSProperties}
      tabIndex={0}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen((o) => !o);
        }
      }}
    >
      <div className={styles.pic}>
        <PathPic image={s.image} active={hover || focus || open} />
        <span className={styles.year} aria-hidden="true">
          {s.big}
        </span>
      </div>
      <div className={styles.txt}>
        <p className={`mono ${styles.range}`}>{s.years}</p>
        <h3 className={styles.title}>{s.title}</h3>
        <div className={styles.more}>
          <p className={`mono ${styles.place}`}>{s.place}</p>
          <p className={styles.desc}>{s.desc}</p>
        </div>
        <span className={styles.plus} aria-hidden="true">
          +
        </span>
      </div>
    </li>
  );
}
