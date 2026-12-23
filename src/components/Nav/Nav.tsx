import styles from "./Nav.module.css";

/** Fixed top bar on a solid (blurred, 90 % black) background, so it never sits on top of text. */
export default function Nav() {
  return (
    <nav className={styles.nav} aria-label="Main">
      <div className={`wrap mono ${styles.inner}`}>
        <a className={styles.logo} href="#hero">
          JUVE
        </a>
        <ul>
          <li className={styles.nl}>
            <a href="#work">Work</a>
          </li>
          <li className={styles.nl}>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#contact-details">Contact</a>
          </li>
          <li className={styles.nl}>
            <span className="dot" />
            Open to work
          </li>
        </ul>
      </div>
    </nav>
  );
}
