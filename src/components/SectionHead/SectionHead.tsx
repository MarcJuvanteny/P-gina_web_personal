import type { ReactNode } from "react";
import styles from "./SectionHead.module.css";

interface Props {
  id: string;
  /** Plain lead word(s) before the highlighted word. */
  lead: string;
  highlight: string;
  meta: ReactNode;
  tone?: "dark" | "light";
  /** Smaller title, for sections that must fit one screen. */
  compact?: boolean;
}

/** Big section title with a highlighted word and a mono caption on the right. */
export default function SectionHead({ id, lead, highlight, meta, tone = "dark", compact = false }: Props) {
  return (
    <div className={`${styles.head} ${styles[tone]} ${compact ? styles.compact : ""}`}>
      <h2 id={id}>
        {`${lead} `}
        <span>{highlight}</span>
      </h2>
      <p className={`mono ${styles.meta}`}>{meta}</p>
    </div>
  );
}
