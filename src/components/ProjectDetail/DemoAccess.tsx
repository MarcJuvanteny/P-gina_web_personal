"use client";

import { useEffect, useRef, useState } from "react";
import type { DemoAccess as Demo } from "@/lib/content";
import styles from "./DemoAccess.module.css";

const COPIED_MS = 1500;

/** Demo account under a Work card: an optional note, and each credential with its own Copy button. */
export default function DemoAccess({ demo }: { demo: Demo }) {
  return (
    <div className={`mono ${styles.demo}`}>
      {demo.note && <p>{demo.note}</p>}
      {demo.credentials && (
        <p className={styles.creds}>
          <span>Demo access</span>
          {demo.credentials.map((c) => (
            <span key={c.label} className={styles.cred}>
              {c.label}: <b>{c.value}</b>
              <CopyValue value={c.value} label={c.label} />
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

function CopyValue({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), COPIED_MS);
  };

  return (
    <button type="button" className={styles.copy} onClick={copy} aria-label={`Copy ${label.toLowerCase()}`}>
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Select & copy" : "Copy"}</span>
    </button>
  );
}
