import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/seo";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { email, github, instagram, linkedin, resume } from "@/data/profile";
import { ContactForm } from "./ContactForm";
import { CopyEmail } from "@/components/email/EmailDraft";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/contact") },
  title: "Contact",
  description: "Contact Kaesar Adam Rafano in Jakarta about a web development role, freelance project or collaboration.",
};

export default function ContactPage() {
  return (
    <main className={`wrap ${styles.page}`}>
      <section className={styles.contact} aria-label="Get in touch">
        <div className={styles.intro}>
          <h1>Contact</h1>
          <p>Tell me about the role or the part of your project you’d like me to build.</p>
        </div>
        <ContactForm />
      </section>

      <footer className={styles.footer}>
        <div className={styles.details}>
          <div>
            <h2>Hiring a web developer?</h2>
            <p>I’m open to remote roles and freelance work.</p>
            <a href={resume} download>Download CV <FiArrowUpRight aria-hidden /></a>
          </div>
          <div>
            <h3>Direct contact</h3>
            <div className={styles.email}>
              <a href={`mailto:${email}`}>{email}</a>
              <CopyEmail />
            </div>
            <p>Jakarta, Indonesia · UTC+7</p>
            <Link href="/partner">Project collaborations <FiArrowUpRight aria-hidden /></Link>
          </div>
          <div>
            <h3>Elsewhere</h3>
            <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight aria-hidden /></a>
            <a href={github} target="_blank" rel="noreferrer">GitHub <FiArrowUpRight aria-hidden /></a>
            <a href={instagram} target="_blank" rel="noreferrer">Instagram <FiArrowUpRight aria-hidden /></a>
          </div>
        </div>
        <div className={styles.meta}>
          <Link href="/">Back to index <FiArrowUpRight aria-hidden /></Link>
          <ThemeSwitch />
        </div>
        <Link href="/" className={styles.signature}>Kaesar Adam Rafano</Link>
      </footer>
    </main>
  );
}
