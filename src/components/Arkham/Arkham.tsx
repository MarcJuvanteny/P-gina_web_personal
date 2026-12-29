"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ARKHAM, type ArkhamProject, type ProjectDetailData } from "@/lib/content";
import { pointer, trackPointer } from "@/lib/pointer";
import SectionHead from "../SectionHead/SectionHead";
import ProjectDetail from "../ProjectDetail/ProjectDetail";
import styles from "./Arkham.module.css";

const toDetail = (a: ArkhamProject): ProjectDetailData => ({
  name: a.name,
  meta: `${a.tag} · ${a.dateLabel ?? "Released"} ${a.year}`,
  cover: a.cover,
  about: a.about,
  mine: a.mine,
  links: [{ label: "Visit the project", href: a.url }],
});

const COVERS = ARKHAM.map((a) => a.cover);

/** Arkham: big names, the cover follows the cursor on hover, full detail on click. */
export default function Arkham() {
  const sectionRef = useRef<HTMLElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  // The floating cover eases towards the cursor; only animates while the section is on screen.
  useEffect(() => {
    trackPointer();
    const el = floatRef.current!;
    let fx = 0, fy = 0, raf = 0;
    const tick = () => {
      fx += (pointer.x + 180 - fx) * 0.15;
      fy += (pointer.y - fy) * 0.15;
      el.style.left = fx + "px";
      el.style.top = fy + "px";
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      raf = e.isIntersecting ? requestAnimationFrame(tick) : 0;
    });
    io.observe(sectionRef.current!);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const openDetail = (i: number, trigger: HTMLElement) => {
    opener.current = trigger;
    setHovered(null);
    setSelected(i);
    setOpen(true);
  };

  const closeDetail = () => {
    setOpen(false);
    opener.current?.focus();
  };

  return (
    <>
      <section id="arkham" ref={sectionRef} className={styles.arkham} aria-labelledby="ark-t">
        <div className="wrap">
          <SectionHead
            id="ark-t"
            lead="Agency"
            highlight="years"
            tone="light"
            meta={
              <>
                Arkham Studio · 2022 – 2024
                <span className={styles.note}>Clients incl. 3Cat, Government of Catalonia, Barcelona City Council</span>
                <span className={styles.note}>Years show when each project came out</span>
              </>
            }
          />
          <ul className={styles.list}>
            {ARKHAM.map((a, i) => (
              <li key={a.name}>
                <button
                  type="button"
                  className={styles.item}
                  aria-haspopup="dialog"
                  onPointerEnter={() => setHovered(i)}
                  onPointerLeave={() => setHovered(null)}
                  onClick={(e) => openDetail(i, e.currentTarget)}
                >
                  <span className="mono">
                    <span className={styles.rel}>{a.dateLabel ?? "Released"}</span> {a.year}
                  </span>
                  <span className={styles.nm}>
                    <b>{a.name}</b>
                    <span className={`mono ${styles.box}`}>{a.tag}</span>
                  </span>
                  <span className={`mono ${styles.ds}`}>{a.ds}</span>
                  <span className={styles.go} aria-hidden="true">
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div ref={floatRef} className={`${styles.float} ${hovered !== null ? styles.on : ""}`} aria-hidden="true">
        {/* every cover is loaded up front and only the hovered one is shown, so hover is instant */}
        {ARKHAM.map((a, i) => (
          <Image
            key={a.name}
            src={a.cover.src}
            width={a.cover.width}
            height={a.cover.height}
            sizes="(max-width: 1350px) 34vw, 460px"
            loading="eager"
            alt=""
            hidden={hovered !== i}
          />
        ))}
      </div>

      <ProjectDetail project={toDetail(ARKHAM[selected])} open={open} onClose={closeDetail} preload={COVERS} />
    </>
  );
}
