"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import { PATH, type PathStage } from "@/lib/content";
import { delay, isTouch } from "@/lib/motion";
import InView from "../InView/InView";
import PathPic from "./PathPic";
import styles from "./Path.module.css";

/**
 * "The path": seven stops from art school to now.
 * Desktop: one staggered row under a line that draws itself; hover or focus colours the photo and reveals place + description.
 * Tablet: a swipe row. Phone: a vertical timeline where a tap opens a stage. Touch screens get the photos in colour.
 */
export default function Path() {
  return (
    <section id="path" className={styles.path} aria-labelledby="path-t">
      <InView at={0.8} />
      <div className="wrap">
        <p className={`mono inUp ${styles.label}`}>The path</p>
        <div className={styles.head}>
          <h2 id="path-t">
            <span className="inLine" style={delay("0.1s")}>
              <span>How I got</span>
            </span>{" "}
            <span className="inLine" style={delay("0.28s")}>
              <span>here.</span>
            </span>
          </h2>
          <p className={`inUp ${styles.intro}`} style={delay("0.5s")}>
            From ink and paper to AI products. Every stop added something I still use.
          </p>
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

        <p className={`mono ${styles.hint} ${styles.hintSwipe}`}>Swipe →</p>
        <p className={`mono ${styles.hint} ${styles.hintTap}`}>Tap a stage for details</p>
      </div>
    </section>
  );
}

// smooth scroll to the contact section (a plain jump with reduced motion); never toggles the stage
function goContact(e: MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  e.stopPropagation();
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("contact")?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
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
        if (e.target !== e.currentTarget) return; // let Enter on the "Now" link follow it
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen((o) => !o);
        }
      }}
    >
      {s.now ? (
        // the last stop has no photo: a card that takes you to the contact section
        <a href="#contact" className={`${styles.pic} ${styles.nowCard}`} onClick={goContact}>
          <span className={`${styles.year} ${styles.nowBig}`}>NOW</span>
          <span className={`mono ${styles.nowTag}`}>Frontend &amp; AI Engineer · Open to work</span>
          <span className={`mono ${styles.nowCta}`}>
            Let&apos;s talk <span className={styles.arrow}>→</span>
          </span>
        </a>
      ) : (
        <div className={styles.pic}>
          <PathPic image={s.image} active={hover || focus || open} />
          <span className={styles.year} aria-hidden="true">
            {s.big}
          </span>
        </div>
      )}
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
