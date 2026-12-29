"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { type ProjectDetailData, WORK, type WorkProject } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";
import ProjectDetail from "../ProjectDetail/ProjectDetail";
import SectionHead from "../SectionHead/SectionHead";
import PaintCanvas from "./PaintCanvas";
import styles from "./Work.module.css";

const toDetail = (p: WorkProject): ProjectDetailData => ({
  name: p.name,
  meta: p.tag,
  cover: { src: p.image, width: 1200, height: 627 },
  caption: p.caption,
  status: p.status,
  about: p.about,
  mine: p.mine,
  stack: p.stack,
  proof: p.proof,
  links: p.links,
  demo: p.demo,
});

const COVERS = WORK.map((p) => toDetail(p).cover);

/**
 * Selected work: three compact cards, black & white until the cursor paints them.
 * Desktop: one row, all three on one screen. Mobile: a swipe carousel with dots.
 * The card shows the essentials and the main link; the popup has everything else
 * (all links, demo credentials, key facts). Cards rise in, staggered, when the section comes into view.
 */
export default function Work() {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const opener = useRef<HTMLButtonElement | null>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  // Entrance: classes set on the DOM (no re-render). Without JS, or with reduced motion, cards are simply visible.
  useEffect(() => {
    const el = cardsRef.current!;
    if (prefersReducedMotion()) return;
    el.classList.add(styles.armed);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add(styles.shown);
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Carousel dots (mobile): which card is snapped into view
  const onScroll = () => {
    const el = cardsRef.current!;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    setActive(Math.max(0, Math.min(WORK.length - 1, Math.round(el.scrollLeft / step))));
  };

  // scroll the carousel itself, never the page
  const goTo = (i: number) => {
    const el = cardsRef.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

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
            <SectionHead id="work-t" lead="Selected" highlight="work" meta={
                <>
                  Built by me<span className="mouseOnly"> · hover to colour</span>
                </>
              } compact />
            <div ref={cardsRef} className={styles.cards} onScroll={onScroll}>
              {WORK.map((p, i) => {
                const main = p.links[0];
                return (
                  <article key={p.name} className={styles.card} style={{ "--i": i } as CSSProperties}>
                    <p className={`mono ${styles.status} ${p.status.live ? styles.live : ""}`}>{p.status.label}</p>
                    <div className={styles.main}>
                      <div className={styles.media}>
                        <span className={`mono ${styles.tag}`}>{p.tag}</span>
                        <PaintCanvas src={p.image} label={p.alt} />
                        {p.caption && <span className={`mono ${styles.caption}`}>{p.caption}</span>}
                      </div>
                      <div className={styles.row}>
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
                        <span className={styles.arrow} aria-hidden="true">
                          →
                        </span>
                      </div>
                      <p className={`mono ${styles.sub}`}>{p.sub}</p>
                    </div>
                    <div className={styles.links}>
                      {main && (
                        <a className={`mono ${styles.pill} ${styles.primary}`} href={main.href} target="_blank" rel="noopener">
                          {main.label} <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      <span className={`mono ${styles.more}`}>
                        {main?.lang ? `In ${main.lang} · ` : ""}
                        <span aria-hidden="true">+ details &amp; links</span>
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
            {/* mobile only */}
            <div className={styles.dots}>
              {WORK.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  className={i === active ? styles.on : ""}
                  aria-label={`Show ${p.name}`}
                  aria-current={i === active}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* outside the sticky section, so the fixed popup is not trapped in its stacking context */}
      <ProjectDetail project={toDetail(WORK[selected])} open={open} onClose={closeDetail} preload={COVERS} />
    </>
  );
}
