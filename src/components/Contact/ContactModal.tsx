"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/lib/content";
import { useDialog } from "@/lib/useDialog";
import styles from "./Contact.module.css";

/** Mounted only while open, so its state (copy label) starts fresh every time. */
export default function ContactModal({ onClose }: { onClose: () => void }) {
  const copyRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [copyLabel, setCopyLabel] = useState("Copy email");

  useDialog(boxRef, true, onClose);
  useEffect(() => copyRef.current?.focus(), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopyLabel("Copied ✓");
    } catch {
      setCopyLabel("Select & copy");
    }
  };

  return (
    <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="mt" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={boxRef} className={styles.box}>
        <p className="mono">Good choice</p>
        <h3 id="mt">Let&apos;s talk.</h3>
        <a className={styles.em} href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
        <a className={styles.tel} href={CONTACT.phoneHref}>
          {CONTACT.phone}
        </a>
        <div className={styles.btns}>
          <button ref={copyRef} type="button" className={styles.on} onClick={copy}>
            {copyLabel}
          </button>
          <a className={styles.b} href={CONTACT.linkedin} target="_blank" rel="noopener">
            LinkedIn ↗
          </a>
          <a className={styles.b} href={CONTACT.github} target="_blank" rel="noopener">
            GitHub ↗
          </a>
          <a className={styles.b} href={CONTACT.cv} download>
            Download CV ↓
          </a>
        </div>
        <p style={{ marginTop: 16 }}>Write to Marc. Or Juve. Both answer.</p>
        <div className={styles.btns}>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
