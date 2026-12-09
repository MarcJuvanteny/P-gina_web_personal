import type { CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { getSkills } from "@/lib/skills";
import styles from "./SkillsColumns.module.css";

/** Per-line stagger, column by column, left to right. */
const STEP_MS = 40;

/**
 * DESIGN. | BUILD. | TELL. — each word is a column heading with its skills listed below.
 * Items stay hidden until an ancestor gets `data-revealed` (set by PixelReveal as the mask clears).
 */
export default function SkillsColumns({ locale }: { locale?: Locale }) {
  const columns = getSkills(locale);
  let line = 0;

  return (
    <div className={styles.columns}>
      {columns.map((col) => (
        <div key={col.id} className={styles.col}>
          <h3 id={`skills-${col.id}`} className={styles.title}>
            {col.title}
          </h3>
          <ul className={`mono ${styles.list}`} aria-labelledby={`skills-${col.id}`}>
            {col.items.map((item) => (
              <li key={item} className={styles.item} style={{ "--delay": `${line++ * STEP_MS}ms` } as CSSProperties}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
