import Image from "next/image";
import { delay } from "@/lib/motion";
import SkillsColumns from "../SkillsColumns/SkillsColumns";
import InView from "../InView/InView";
import PixelReveal from "./PixelReveal";
import styles from "./Story.module.css";

/** "Design. Build. Tell." and the skills that prove it, pinned while the green About curtain slides up over it. */
export default function Story() {
  return (
    <div id="story" className={styles.story}>
      <section className={`holdPin ${styles.dbt}`} aria-labelledby="dbt-t">
        <PixelReveal anchorId="story" />
        <div className="wrap">
          <p className="mono" style={{ color: "var(--g)" }}>
            01 — About · the process
          </p>
          <h2 id="dbt-t" className={styles.srOnly}>
            Design. Build. Tell.
          </h2>
          <p className={styles.lead}>
            I design the interface, build it with React and Next.js, wire AI into it, and tell the story of what I made.
          </p>
          <SkillsColumns />
        </div>
      </section>
      {/* cushion: Design·Build·Tell stays put a little longer before the green About rises */}
      <div className={styles.cushion} aria-hidden="true" />

      <section id="about" className={`hold ${styles.aboutHold}`} aria-labelledby="about-t">
        <div className={`holdPin ${styles.about}`}>
          <InView at={0.55} />
          <div className={`wrap ${styles.grid}`}>
            <div className={styles.photo}>
              <Image src="/img/marc-duo.jpg" alt="Marc Juvanteny, Juve" fill sizes="(max-width: 820px) 280px, 40vw" />
              <Image className={styles.col} src="/img/marc.jpg" alt="" aria-hidden="true" fill sizes="(max-width: 820px) 280px, 40vw" />
            </div>
            <div>
              <p className="mono inUp" style={{ marginBottom: 12, ...delay("0.1s") }}>
                About me
              </p>
              <h2 id="about-t">
                <span className="inLine" style={delay("0.2s")}>
                  <span>The person</span>
                </span>{" "}
                <span className="inLine" style={delay("0.38s")}>
                  <span>behind the</span>
                </span>{" "}
                <span className="inLine" style={delay("0.56s")}>
                  <span>process.</span>
                </span>
              </h2>
              <div className={styles.body}>
                <p className="inUp" style={delay("0.85s")}>I can&apos;t stay in one lane. Design, code, video, podcasts: if a project needs it, I&apos;ll figure it out.</p>
                <p className="inUp" style={delay("1.05s")}>
                  I started as a designer at Arkham Studio (2022–2024), designing web and apps for real clients and producing work that aired on
                  Catalan TV and podcasts for 3Cat.
                </p>
                <p className="inUp" style={delay("1.25s")}>
                  Then I spent a year in Australia, all in English. Back home, I completed the AI Engineering programme at 4Geeks Academy. What I
                  don&apos;t know yet, I learn. Now I build AI into the products I design.
                </p>
                <p className="inUp" style={delay("1.45s")}>
                  <b>One person. The whole process.</b>
                </p>
              </div>
            </div>
          </div>
          </div>
        </section>
    </div>
  );
}
