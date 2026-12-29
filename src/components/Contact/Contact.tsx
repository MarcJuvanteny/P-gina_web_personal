"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { CONTACT, mailto } from "@/lib/content";
import { delay } from "@/lib/motion";
import InView from "../InView/InView";
import styles from "./Contact.module.css";

/** How long a Copy button says "Copied" before going back. */
const COPIED_MS = 1500;
/** "No" labels, one per click; the last one stays, and further clicks do nothing. */
const NO_STEPS = ["No", "Sure?", "Really?", "Last chance", "Ok :("];
/** Per click on "No": "Yes" grows by this factor, "No" shrinks by this one. */
const GROW = 1.25;
const SHRINK = 0.75;

/**
 * Last section: "Want to work with me?" with a Yes/No joke. Every "No" makes "Yes" bigger
 * and "No" smaller until it settles on "Ok :("; "Yes" opens a popup with every way to reach Marc.
 * The basic details stay visible at the bottom at all times, no clicks needed.
 */
export default function Contact() {
  const [nos, setNos] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const last = nos === NO_STEPS.length - 1;
  // at most 1.25⁴: the room reserved for "Yes" (and a 375px screen) fits that size
  const yesScale = GROW ** nos;
  const noScale = SHRINK ** nos;

  // on the last label ("Ok :(") a click changes nothing: it just stays there
  const no = () => setNos((n) => Math.min(n + 1, NO_STEPS.length - 1));

  // native modal: top layer, Esc to close, focus kept inside and given back to "Yes" on close
  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <section id="contact" className={styles.contact} aria-labelledby="ct">
      <InView at={0.7} />
      <div className={`wrap ${styles.inner}`}>
        <p className="mono inUp" style={{ color: "var(--g)" }}>
          Contact · Open to Frontend &amp; AI Engineer roles
        </p>
        <h2 id="ct">
          <span className="inLine" style={delay("0.15s")}>
            <span>Every portfolio has an AI chat now.</span>
          </span>{" "}
          <span className="inLine" style={delay("0.45s")}>
            <em>This one has Marc.</em>
          </span>
        </h2>

        <p className={`inUp ${styles.ask}`} id="ask" style={delay("0.85s")}>
          Want to work with me?
        </p>
        {/* fixed height = the biggest "Yes", so nothing below jumps while it grows */}
        <div className={styles.choice} role="group" aria-labelledby="ask">
          <button
            type="button"
            className={`mono ${styles.yes}`}
            style={{ "--s": yesScale, "--d": "1.15s" } as CSSProperties}
            aria-haspopup="dialog"
            onClick={open}
          >
            Yes
          </button>
          <button
            type="button"
            className={`mono ${styles.no}`}
            style={{ "--s": noScale, "--d": "1.35s" } as CSSProperties}
            aria-disabled={last}
            onClick={no}
          >
            {NO_STEPS[nos]}
          </button>
        </div>

        {/* always visible, for recruiters in a hurry */}
        <p className={`mono inUp ${styles.quick}`} style={delay("1.6s")}>
          <a href={mailto()}>{CONTACT.email}</a>
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <span>Olot, Spain</span>
        </p>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="ct-pop"
        // a click on the backdrop lands on the <dialog> itself, outside the card
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className={styles.card}>
          <button type="button" className={styles.x} onClick={close} aria-label="Close">
            ×
          </button>
          <p className={`mono ${styles.good}`}>Good choice.</p>
          <h3 id="ct-pop">Let&apos;s talk.</h3>

          <dl className={styles.rows}>
            <div>
              <dt className="mono">Email</dt>
              <dd>
                <a href={mailto()}>{CONTACT.email}</a>
              </dd>
              <CopyButton text={CONTACT.email} label="Copy email" />
            </div>
            <div>
              <dt className="mono">Phone</dt>
              <dd>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </dd>
              <CopyButton text={CONTACT.phone} label="Copy phone" />
            </div>
            <div>
              <dt className="mono">LinkedIn</dt>
              <dd>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener">
                  LinkedIn profile <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="mono">Based in</dt>
              <dd>{CONTACT.location}</dd>
            </div>
          </dl>

          <div className={styles.actions}>
            <a className={`mono ${styles.btn} ${styles.primary}`} href={mailto()}>
              Email
            </a>
            <a className={`mono ${styles.btn}`} href={CONTACT.whatsapp} target="_blank" rel="noopener">
              WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <a className={`mono ${styles.btn}`} href={CONTACT.phoneHref}>
              Call
            </a>
            <a className={`mono ${styles.btn}`} href={CONTACT.cv} target="_blank" rel="noopener">
              CV <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </dialog>
    </section>
  );
}

/** Copies a value, says "Copied" for 1.5 s, then goes back to its label. */
function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), COPIED_MS);
  };

  return (
    <button type="button" onClick={copy} className={`mono ${styles.copy} ${state === "copied" ? styles.copied : ""}`} aria-live="polite">
      {state === "copied" ? "Copied" : state === "failed" ? "Select & copy" : label}
    </button>
  );
}
