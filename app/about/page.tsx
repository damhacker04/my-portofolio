import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowDown, FiArrowUpRight, FiDownload } from "react-icons/fi";
import { workExperience } from "@/data/experience";
import { email, github, linkedin, portrait, resume } from "@/data/profile";
import { canonicalUrl } from "@/lib/seo";
import PersonJsonLd from "@/components/PersonJsonLd";
import { work } from "@/data/work";
import styles from "./about.module.css";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/about") },
  title: "About",
  description: "Kaesar Adam Rafano, a Jakarta-based web developer studying Informatics Engineering at Brawijaya University. Experience, projects and CV.",
};

const outcomes = [
  ["ai-ceo-circle", "Program details in English and Indonesian"],
  ["klinik", "A patient queue that updates every 30 seconds"],
  ["maxy", "Employee reviews across six departments"],
  ["saritama", "Service coverage for eight cities"],
];

const toolkit = [
  ["Front end", "React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Three.js"],
  ["Back end", "PHP, Laravel, Livewire, Node.js, REST APIs"],
  ["Mobile", "Flutter, Dart, Kotlin, Jetpack Compose"],
  ["Data", "PostgreSQL, Supabase, Firebase, Firestore"],
  ["Deployment", "Git, Docker, GitHub Actions, Nginx"],
  ["Integrations", "Claude Sonnet, Gemini 2.5 Flash, Groq, Midtrans"],
];

export default function AboutPage() {
  return (
    <main className={`wrap ${styles.page}`}>
      <div className={styles.intro}>
        <h1>I’m Kaesar Adam Rafano, a web developer based in Jakarta, Indonesia.</h1>
        <div className={styles.portrait}>
          <Link href="/work" aria-label="View Kaesar Adam Rafano’s work">
            <Image
              src={portrait}
              alt="Kaesar Adam Rafano"
              fill
              priority
              sizes="(max-width: 700px) 68vw, (max-width: 900px) 30vw, 24vw"
            />
            <span>View work <FiArrowUpRight aria-hidden /></span>
          </Link>
        </div>
      </div>

      <section className={styles.bio} aria-label="About me">
        <div className={styles.column}>
          <div>
            <h2 className={styles.label}>About</h2>
            <p>
              I study Informatics Engineering at Brawijaya University. My first freelance client
              was a pest control company in Jakarta. I built their site in Next.js so people
              could check if the team covers their area and ask about a service on WhatsApp.
            </p>
            <p>
              I spend most of my time on the front end, usually in React. For Tripaw, one of
              the biggest decisions about the interface came down to a timer on the server.
              I gave three AI providers a shared 45-second window to plan a trip so travelers
              wouldn’t start the wait all over again if a request failed.
            </p>
          </div>
          <div className={styles.outcomes}>
            <div>
              <h2 className={styles.label}>Location</h2>
              <p>Jakarta, Indonesia<br />UTC+7</p>
            </div>
            <div className={styles.links}>
              <h2 className={styles.label}>Project outcomes</h2>
              {outcomes.map(([slug, outcome]) => (
                <Link key={slug} href={`/work/${slug}`}>
                  {outcome} <FiArrowUpRight aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.column}>
          <div>
            <h2 className={styles.label}>Role</h2>
            <p>Web Developer<br />Open to remote work</p>
          </div>
          <div className={styles.links}>
            <h2 className={styles.label}>Contact</h2>
            <a href={`mailto:${email}`}>{email}</a>
            <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight aria-hidden /></a>
            <a href={github} target="_blank" rel="noreferrer">GitHub <FiArrowUpRight aria-hidden /></a>
          </div>
          <a href={resume} download>Download CV <FiDownload aria-hidden /></a>
        </div>
        <div className={styles.column}>
          <div className={styles.links}>
            <h2 className={styles.label}>Selected work</h2>
            {work.map((item) => (
              <Link key={item.slug} href={`/work/${item.slug}`}>{item.name}</Link>
            ))}
          </div>
          <div className={styles.links}>
            <a href="#experience">Experience <FiArrowDown aria-hidden /></a>
            <a href="#toolkit">Toolkit <FiArrowDown aria-hidden /></a>
          </div>
        </div>
      </section>

      <section id="experience" className={styles.section}>
        <h2>Experience</h2>
        <ol className={styles.experience}>
          {workExperience.map((item) => (
            <li key={item.organization} id={item.anchor}>
              <span className={styles.label}>{item.start} – {item.end}</span>
              <div>
                <h3>{item.role}</h3>
                <p>{item.organization}</p>
              </div>
              <p>{item.highlight}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="toolkit" className={`${styles.section} ${styles.toolkit}`}>
        <h2>Toolkit</h2>
        <dl>
          {toolkit.map(([area, tools]) => (
            <div key={area}>
              <dt className={styles.label}>{area}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
      </section>
      <PersonJsonLd />
    </main>
  );
}
