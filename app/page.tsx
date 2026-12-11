import styles from "./page.module.css";

export default function Portfolio() {
  return (
    <main className={styles.page}>
      <article>
        <header>
          <h1>Timothy Le</h1>
          <p>I’m a software engineer focused on backend systems and artificial intelligence. I spent three summers working on identity systems at Uber. Away from the keyboard, I’m usually behind a camera. Reach out at tleprojectcs [at] gmail [dot] com.</p>
        </header>
        <section>
          <h2>Selected work</h2>
          <p><strong>Fraud detection at Uber.</strong> I built a real-time pipeline that compares incoming support tickets with past fraud cases and flags likely matches for agents to review. It processes 100,000+ tickets a day.</p>
          <p><strong>University Collaboration Portal at Microsoft.</strong> I designed the architecture and built the project-matching feature for a portal used by 25+ university partners. Presented at UC Irvine’s 2026 ICS Project Expo.</p>
          <p><strong>AutoResearch at Uber.</strong> Co-built a machine learning research pipeline that proposes experiments, implements them, and checks the results. Runs on CPUs and cut experiment turnaround from 20 hours to under an hour.</p>
        </section>
        <section>
          <h2>Experience</h2>
          <ul>
            <li>Uber · Software Engineering Intern <small>Summers 2024–2026</small></li>
            <li>Microsoft · Software Engineering Capstone <small>Jan–Jun 2026</small></li>
            <li>UC Berkeley · Undergraduate Researcher <small>Aug 2023–May 2024</small></li>
            <li>Open Energy Dashboard · Software Engineering Intern <small>Nov–Dec 2023</small></li>
            <li>Refer Me · Software Engineering Intern <small>May–Aug 2023</small></li>
          </ul>
        </section>
        <section>
          <h2>Education</h2>
          <p>University of California, Irvine<br />B.S. in Software Engineering · 2026</p>
          <p>De Anza College<br />A.S. in Computer Science and A.S. in Mathematics · 2024</p>
        </section>
      </article>
    </main>
  );
}
