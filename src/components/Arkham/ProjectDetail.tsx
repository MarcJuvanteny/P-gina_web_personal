"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ArkhamProject } from "@/lib/content";
import { useDialog } from "@/lib/useDialog";
import styles from "./Arkham.module.css";

interface Props {
  project: ArkhamProject;
  open: boolean;
  onClose: () => void;
}

/** Modal card with the project cover, what it is, my part and a link out. */
export default function ProjectDetail({ project: a, open, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useDialog(cardRef, open, onClose);
  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  return (
    <div
      className={`${styles.detail} ${open ? styles.open : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dt"
      aria-hidden={!open}
      inert={!open}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div ref={cardRef} className={styles.card}>
        <button ref={closeRef} type="button" className={styles.x} aria-label="Close" onClick={onClose}>
          ✕
        </button>
        <Image
          key={a.cover.src}
          className={styles.cover}
          src={a.cover.src}
          width={a.cover.width}
          height={a.cover.height}
          sizes="620px"
          alt={a.name}
        />
        <div className={styles.in}>
          <p className="mono">
            {a.tag} · Released {a.year}
          </p>
          <h2 id="dt">{a.name}</h2>
          <p className={`mono ${styles.lab}`}>The project</p>
          <p className={styles.text}>{a.about}</p>
          <p className={`mono ${styles.lab}`}>My part</p>
          <p className={styles.text}>{a.mine}</p>
          <a className={styles.live} href={a.url} target="_blank" rel="noopener">
            Visit the project ↗
          </a>
        </div>
      </div>
    </div>
  );
}
