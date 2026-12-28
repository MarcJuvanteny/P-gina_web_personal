"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import type { ProjectDetailData } from "@/lib/content";
import { useDialog } from "@/lib/useDialog";
import DemoAccess from "./DemoAccess";
import styles from "./ProjectDetail.module.css";

interface Props {
  project: ProjectDetailData;
  open: boolean;
  onClose: () => void;
}

/** Modal card with the project cover, what it is, my part, the stack and its links. Used by Work and Arkham. */
export default function ProjectDetail({ project: p, open, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [main, ...more] = p.links;

  useDialog(cardRef, open, onClose);
  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  return (
    <div
      className={`${styles.detail} ${open ? styles.open : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-hidden={!open}
      inert={!open}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div ref={cardRef} className={styles.card}>
        <button ref={closeRef} type="button" className={styles.x} aria-label="Close" onClick={onClose}>
          ✕
        </button>
        <Image
          key={p.cover.src}
          className={styles.cover}
          src={p.cover.src}
          width={p.cover.width}
          height={p.cover.height}
          sizes="620px"
          alt={p.name}
        />
        <div className={styles.in}>
          <p className="mono">{p.meta}</p>
          <h2 id={titleId}>{p.name}</h2>
          {/* the prototype first: every link (and demo access) right under the title, then the explanation */}
          {(main || p.demo) && (
            <div className={styles.top}>
              {main && (
                <div className={styles.actions}>
                  <a className={`mono ${styles.live}`} href={main.href} target="_blank" rel="noopener">
                    {main.label} <span aria-hidden="true">↗</span>
                  </a>
                  {more.map((l) => (
                    <a key={l.href} className={`mono ${styles.more}`} href={l.href} target="_blank" rel="noopener">
                      {l.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              )}
              {p.demo && (
                <div className={styles.demo}>
                  <DemoAccess demo={p.demo} />
                </div>
              )}
            </div>
          )}
          <p className={`mono ${styles.lab}`}>The project</p>
          <p className={styles.text}>{p.about}</p>
          <p className={`mono ${styles.lab}`}>My part</p>
          <p className={styles.text}>{p.mine}</p>
          {p.stack && (
            <>
              <p className={`mono ${styles.lab}`}>Stack</p>
              <p className={`mono ${styles.stack}`}>{p.stack}</p>
            </>
          )}
          {p.proof && (
            <>
              <p className={`mono ${styles.lab}`}>Key facts</p>
              <ul className={`mono ${styles.proof}`}>
                {p.proof.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
