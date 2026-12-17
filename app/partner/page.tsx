import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { work } from "@/data/work";
import { PartnerForm } from "./PartnerForm";
import styles from "./partner.module.css";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/partner") },
  title: "Become a partner",
  description: "Work with Kaesar Adam Rafano on a freelance website or the front end of a React or Next.js project.",
};

// Fill the two-column, five-row backdrop and keep the app shots behind the heading.
const screens = work.filter(project => project.category !== "Apps");
const gallery = [
  ...screens.slice(0, 2),
  ...work.filter(project => project.category === "Apps"),
  ...screens.slice(2),
].slice(0, 10);

export default function PartnerPage() {
  return (
    <main className={styles.page}>
      <div className={styles.intro}>
        <div className={styles.gallery} aria-hidden>
          {gallery.map((project, index) => (
            <div key={index}>
              <Image
                src={project.img}
                alt=""
                fill
                sizes="(max-width: 800px) 62vw, 33vw"
                loading={index < 4 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
        <h1>Become<br />a partner</h1>
        <Link href="/work">Selected work <FiArrowUpRight aria-hidden /></Link>
      </div>
      <div className={styles.content}>
        <div className={styles.offer}>
          <p>
            I’m a web developer in Jakarta. I take on freelance websites for
            small businesses and front-end work for teams that already have
            a design or an API.
          </p>
          <p>
            For a first website, I can take the project from layout to launch.
            On <Link href="/work/saritama">Saritama</Link>, that meant helping
            customers check service coverage across eight cities and reach the
            team on WhatsApp.
          </p>
          <p>
            If your product is already live, I can work on a single part of it,
            like a dashboard in React or a <Link href="/work/ai-ceo-circle">bilingual
            page</Link> in Next.js.
          </p>
        </div>
        <section className={styles.process}>
          <h2>How it goes</h2>
          <ol>
            <li>Send a link, a sketch or a few lines about the project.</li>
            <li>Tell me what’s ready and where you need a hand.</li>
            <li>We’ll agree on a first feature and a timeline.</li>
            <li>I’ll share a working version for your team to try.</li>
          </ol>
        </section>
        <p className={styles.aside}>
          Have a question first? <Link href="/contact?topic=collaboration">
            Get in touch <FiArrowUpRight aria-hidden />
          </Link>
        </p>
        <PartnerForm />
      </div>
    </main>
  );
}
