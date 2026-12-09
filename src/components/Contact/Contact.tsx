"use client";

import { useRef, useState } from "react";
import { CONTACT } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";
import ContactModal from "./ContactModal";
import styles from "./Contact.module.css";

const NO_TEXT = ["No", "Sure?", "Really?", "Come on…", "ok :(", "·"];
const YES_TEXT = ["Write me", "Write me!", "Just write me", "Go on, write me", "WRITE ME", "WRITE ME"];
const MAX_NOS = 6;

/** Scatter a handful of green pixels out of an element. */
function burst(el: HTMLElement) {
  if (prefersReducedMotion()) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 26; i++) {
    const d = document.createElement("i");
    d.className = styles.px;
    d.style.left = r.left + Math.random() * r.width + "px";
    d.style.top = r.top + Math.random() * r.height + "px";
    document.body.appendChild(d);
    requestAnimationFrame(() => {
      d.style.transform = `translate(${(Math.random() - 0.5) * 160}px,${(Math.random() - 0.2) * 140}px) scale(${Math.random() * 0.8})`;
      d.style.opacity = "0";
    });
    setTimeout(() => d.remove(), 800);
  }
}

/** The final question: every "No" shrinks itself and grows "Write me". */
export default function Contact() {
  const [nos, setNos] = useState(0);
  const [open, setOpen] = useState(false);
  const yesRef = useRef<HTMLButtonElement>(null);

  const step = Math.min(nos, YES_TEXT.length - 1);
  const grow = 1 + 0.3 * nos;
  const shrink = Math.pow(0.72, nos);

  const close = () => {
    setOpen(false);
    yesRef.current?.focus();
  };

  return (
    <section id="contact" className={styles.contact} aria-labelledby="ct">
      <div className="wrap">
        <p className="mono" style={{ marginBottom: 14, color: "var(--g)" }}>
          Last question · Open to Frontend &amp; AI Engineer roles
        </p>
        <h2 id="ct">
          So… want to
          <br />
          <em>work with me?</em>
        </h2>
        <div className={styles.game}>
          <button
            ref={yesRef}
            type="button"
            className={styles.yes}
            style={{ fontSize: Math.round(26 * grow), padding: `${Math.round(12 * grow)}px ${Math.round(32 * grow)}px` }}
            onClick={() => setOpen(true)}
          >
            {YES_TEXT[step]}
          </button>
          <button
            type="button"
            className={styles.no}
            style={{
              fontSize: Math.max(6, Math.round(22 * shrink)),
              padding: `${Math.max(2, Math.round(10 * shrink))}px ${Math.max(4, Math.round(24 * shrink))}px`,
            }}
            onClick={(e) => {
              burst(e.currentTarget);
              setNos((n) => Math.min(n + 1, MAX_NOS));
            }}
          >
            {NO_TEXT[step]}
          </button>
        </div>
        <p className={`mono ${styles.links}`}>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener">
            LinkedIn ↗
          </a>
          <a href={CONTACT.github} target="_blank" rel="noopener">
            GitHub ↗
          </a>
          <a href={CONTACT.cv} download>
            Download CV ↓
          </a>
        </p>
      </div>
      {open && <ContactModal onClose={close} />}
    </section>
  );
}
