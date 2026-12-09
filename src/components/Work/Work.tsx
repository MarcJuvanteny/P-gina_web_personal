import type { ReactNode } from "react";
import { WORK, type WorkProject } from "@/lib/content";
import SectionHead from "../SectionHead/SectionHead";
import PaintCanvas from "./PaintCanvas";
import styles from "./Work.module.css";

/** A card links out only when the project has a public URL; otherwise it is plain content with no arrow. */
function Card({ project: p, children }: { project: WorkProject; children: ReactNode }) {
  return p.href ? (
    <a className={styles.card} href={p.href} target="_blank" rel="noopener">
      {children}
    </a>
  ) : (
    <article className={styles.card}>{children}</article>
  );
}

/** Selected work: three cards, black & white until the cursor paints them. */
export default function Work() {
  return (
    <section id="work" className="hold" aria-labelledby="work-t">
      <div className={`holdPin ${styles.work}`}>
        <div className="wrap">
          <SectionHead id="work-t" lead="Selected" highlight="work" meta="Built by me · hover to colour" />
          <div className={styles.cards}>
            {WORK.map((p) => (
              <Card key={p.name} project={p}>
                <div className={styles.media}>
                  <span className={`mono ${styles.tag}`}>{p.tag}</span>
                  <PaintCanvas src={p.image} label={p.alt} />
                </div>
                <div className={styles.row}>
                  <div>
                    <h3>{p.name}</h3>
                    <p className={`mono ${styles.sub}`}>{p.sub}</p>
                  </div>
                  {p.href && (
                    <span className={styles.arrow} aria-hidden="true">
                      ↗
                    </span>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
