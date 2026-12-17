import type { Metadata } from "next";
import Link from "next/link";
import { googleSiteVerification } from "@/data/profile";
import { featured } from "@/data/work";
import { canonicalUrl, googleVerificationToken } from "@/lib/seo";
import PersonJsonLd from "@/components/PersonJsonLd";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import styles from "@/components/Home.module.css";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/") },
  verification: {
    google: googleVerificationToken(process.env.GOOGLE_SITE_VERIFICATION ?? googleSiteVerification),
  },
};

export default function HomePage() {
  return (
    <main className="wrap">
      <div className={styles.intro}>
        <h1>
          <span>I build websites</span>{" "}
          <span>and apps, from</span>{" "}
          <span>trip planners</span>{" "}
          <span>to clinic tools.</span>
        </h1>
        <p>
          I’m Kaesar Adam Rafano, a web developer in Jakarta. I study Informatics
          at Brawijaya University and work mostly with React, Next.js and Laravel.
          I’m open to remote front-end roles.
        </p>
      </div>
      <FeaturedProjects items={featured} />
      <div className={styles.more}>
        <Link href="/work">View all projects</Link>
      </div>
      <PersonJsonLd />
    </main>
  );
}
