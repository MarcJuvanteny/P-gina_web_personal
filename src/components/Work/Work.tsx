import { WORK } from "@/lib/content";
import SectionHead from "../SectionHead/SectionHead";
import PaintCanvas from "./PaintCanvas";
import styles from "./Work.module.css";

/** Selected work: three cards, black & white until the cursor paints them. */
export default function Work() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-t">
      <div className="wrap">
        <SectionHead id="work-t" lead="Selected" highlight="work" meta="Built by me · hover to colour" />
        <div className={styles.cards}>
          {WORK.map((p) => (
            <a
              key={p.name}
              className={styles.card}
              href={p.href}
              {...(p.external ? { target: "_blank", rel: "noopener" } : {})}
            >
              <div className={styles.media}>
                <span className={`mono ${styles.tag}`}>{p.tag}</span>
                <PaintCanvas src={p.image} label={p.alt} />
              </div>
              <div className={styles.row}>
                <div>
                  <h3>{p.name}</h3>
                  <p className={`mono ${styles.sub}`}>{p.sub}</p>
                </div>
                <span className={styles.arrow} aria-hidden="true">
                  {p.external ? "↗" : "→"}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
