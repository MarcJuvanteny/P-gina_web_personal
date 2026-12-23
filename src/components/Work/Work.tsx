"use client";

import { useRef, useState } from "react";
import { type ProjectDetailData, WORK, type WorkProject } from "@/lib/content";
import DemoAccess from "../ProjectDetail/DemoAccess";
import ProjectDetail from "../ProjectDetail/ProjectDetail";
import SectionHead from "../SectionHead/SectionHead";
import PaintCanvas from "./PaintCanvas";
import styles from "./Work.module.css";

const toDetail = (p: WorkProject): ProjectDetailData => ({
  name: p.name,
  meta: p.tag,
  cover: { src: p.image, width: 1200, height: 627 },
  about: p.about,
  mine: p.mine,
  stack: p.stack,
  links: p.links,
  demo: p.demo,
});

/**
 * Selected work: three cards, black & white until the cursor paints them.
 * Cover and title open the project popup; every link also has its own button under the card.
 */
export default function Work() {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement | null>(null);

  const openDetail = (i: number, trigger: HTMLButtonElement) => {
    opener.current = trigger;
    setSelected(i);
    setOpen(true);
  };

  const closeDetail = () => {
    setOpen(false);
    opener.current?.focus();
  };

  return (
    <>
      <section id="work" className="hold" aria-labelledby="work-t">
        <div className={`holdPin ${styles.work}`}>
          <div className="wrap">
            <SectionHead
              id="work-t"
              lead="Selected"
              highlight="work"
              meta="Built by me · hover to colour"
            />
            <div className={styles.cards}>
              {WORK.map((p, i) => (
                <article key={p.name} className={styles.card}>
                  <p className={`mono ${styles.status} ${p.status.live ? styles.live : ""}`}>{p.status.label}</p>
                  <div className={styles.main}>
                    <div className={styles.media}>
                      <span className={`mono ${styles.tag}`}>{p.tag}</span>
                      <PaintCanvas src={p.image} label={p.alt} />
                    </div>
                    <div className={styles.row}>
                      <div>
                        <h3>
                          <button
                            type="button"
                            className={styles.open}
                            aria-haspopup="dialog"
                            onClick={(e) => openDetail(i, e.currentTarget)}
                          >
                            {p.name}
                          </button>
                        </h3>
                        <p className={`mono ${styles.sub}`}>{p.sub}</p>
                      </div>
                      <span className={styles.arrow} aria-hidden="true">
                        →
                      </span>
                    </div>
                  </div>
                  {p.proof && (
                    <ul className={`mono ${styles.proof}`} aria-label={`${p.name}: key facts`}>
                      {p.proof.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  )}
                  {p.links.length > 0 && (
                    <ul className={styles.links} aria-label={`${p.name} links`}>
                      {p.links.map((l, j) => (
                        <li key={l.href}>
                          <a
                            className={`mono ${styles.pill} ${j === 0 ? styles.primary : ""}`}
                            href={l.href}
                            target="_blank"
                            rel="noopener"
                          >
                            {l.label} <span aria-hidden="true">↗</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  {p.demo && <DemoAccess demo={p.demo} />}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* outside the sticky section, so the fixed popup is not trapped in its stacking context */}
      <ProjectDetail
        project={toDetail(WORK[selected])}
        open={open}
        onClose={closeDetail}
      />
    </>
  );
}
