import Image from "next/image";
import SkillsColumns from "../SkillsColumns/SkillsColumns";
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
          <p className={`mono ${styles.facts}`}>
            <span>Catalonia → Australia → Remote</span>
            <span>AI Engineering · 4Geeks Academy (completed Nov 2026)</span>
          </p>
          <SkillsColumns />
        </div>
      </section>
      {/* cushion: Design·Build·Tell stays put a little longer before the green About rises */}
      <div className={styles.cushion} aria-hidden="true" />

      <section id="about" className={`hold ${styles.aboutHold}`} aria-labelledby="about-t">
        <div className={`holdPin ${styles.about}`}>
          <div className={`wrap ${styles.grid}`}>
            <div className={styles.photo}>
              <Image src="/img/marc-duo.jpg" alt="Marc Juvanteny, Juve" fill sizes="(max-width: 820px) 280px, 40vw" />
              <Image className={styles.col} src="/img/marc.jpg" alt="" aria-hidden="true" fill sizes="(max-width: 820px) 280px, 40vw" />
            </div>
            <div>
              <p className="mono" style={{ marginBottom: 12 }}>
                About me
              </p>
              <h2 id="about-t">
                The person
                <br />
                behind the
                <br />
                process.
              </h2>
              <div className={styles.body}>
                <p>
                  I started as a designer in Catalonia: from 2022 to 2024 I designed web and apps for real clients at Arkham Studio, plus
                  audiovisual work that aired on Catalan TV and podcasts for 3Cat, from script to delivery.
                </p>
                <p>
                  Then a year in Australia (Jan 2025 – Feb 2026), the other side of the world, all in English. Now I build: AI Engineering
                  at 4Geeks Academy (completed Nov 2026), and products with React, Next.js, Supabase and the OpenAI and Anthropic APIs.
                </p>
                <p>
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
