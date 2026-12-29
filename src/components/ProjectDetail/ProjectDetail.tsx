"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { ProjectDetailData } from "@/lib/content";
import { useDialog } from "@/lib/useDialog";
import DemoAccess from "./DemoAccess";
import styles from "./ProjectDetail.module.css";

interface Props {
  project: ProjectDetailData;
  open: boolean;
  onClose: () => void;
  /** Every cover the popup may show: fetched once the page has settled, so a popup never opens half blank. */
  preload?: readonly ProjectDetailData["cover"][];
}

/** Wait this long after mounting before warming the covers, so they never compete with the first screen. */
const PRELOAD_AFTER_MS = 2500;

/** Modal card with the project cover, what it is, my part, the stack and its links. Used by Work and Arkham. */
export default function ProjectDetail({ project: p, open, onClose, preload }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [warm, setWarm] = useState(false);
  const [main, ...more] = p.links;
  // pages in another language, named once under the buttons ("In Catalan: Live app.")
  const foreign = p.links.filter((l) => l.lang);
  const langs = [...new Set(foreign.map((l) => l.lang))];

  useEffect(() => {
    if (!preload?.length) return;
    const t = setTimeout(() => setWarm(true), PRELOAD_AFTER_MS);
    return () => clearTimeout(t);
  }, [preload]);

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
        <div className={styles.coverWrap}>
          <Image
            key={p.cover.src}
            className={styles.cover}
            src={p.cover.src}
            width={p.cover.width}
            height={p.cover.height}
            sizes="620px"
            alt={p.name}
          />
          {p.caption && <span className={`mono ${styles.caption}`}>{p.caption}</span>}
        </div>
        {/* same image URLs as the visible cover (same sizes), so the browser cache serves them instantly */}
        {warm && (
          <div hidden>
            {preload!.map((c) => (
              <Image key={c.src} src={c.src} width={c.width} height={c.height} sizes="620px" alt="" loading="eager" />
            ))}
          </div>
        )}
        <div className={styles.in}>
          {p.status && <p className={`mono ${styles.status} ${p.status.live ? styles.statusLive : ""}`}>{p.status.label}</p>}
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
              {langs.length > 0 && (
                <p className={`mono ${styles.lang}`}>
                  In {langs.join(" & ")}: {foreign.map((l) => l.label).join(", ")}.
                </p>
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
