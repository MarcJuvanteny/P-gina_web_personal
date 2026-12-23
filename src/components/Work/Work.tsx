import { WORK } from "@/lib/content";
import SectionHead from "../SectionHead/SectionHead";
import DemoAccess from "./DemoAccess";
import PaintCanvas from "./PaintCanvas";
import styles from "./Work.module.css";

/**
 * Selected work: three cards, black & white until the cursor paints them.
 * Cover and title open the project's first link; every link also gets its own button below.
 */
export default function Work() {
  return (
    <section id="work" className="hold" aria-labelledby="work-t">
      <div className={`holdPin ${styles.work}`}>
        <div className="wrap">
          <SectionHead id="work-t" lead="Selected" highlight="work" meta="Built by me · hover to colour" />
          <div className={styles.cards}>
            {WORK.map((p) => {
              const main = p.links[0];
              const head = (
                <>
                  <div className={styles.media}>
                    <span className={`mono ${styles.tag}`}>{p.tag}</span>
                    <PaintCanvas src={p.image} label={p.alt} />
                  </div>
                  <div className={styles.row}>
                    <div>
                      <h3>{p.name}</h3>
                      <p className={`mono ${styles.sub}`}>{p.sub}</p>
                    </div>
                    {main && (
                      <span className={styles.arrow} aria-hidden="true">
                        ↗
                      </span>
                    )}
                  </div>
                </>
              );
              return (
                <article key={p.name} className={styles.card}>
                  {main ? (
                    <a className={styles.main} href={main.href} target="_blank" rel="noopener">
                      {head}
                    </a>
                  ) : (
                    <div className={styles.main}>{head}</div>
                  )}
                  {p.links.length > 0 && (
                    <ul className={styles.links} aria-label={`${p.name} links`}>
                      {p.links.map((l) => (
                        <li key={l.href}>
                          <a className={`mono ${styles.pill}`} href={l.href} target="_blank" rel="noopener">
                            {l.label} <span aria-hidden="true">↗</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  {p.demo && <DemoAccess demo={p.demo} />}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
