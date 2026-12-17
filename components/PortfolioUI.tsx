import Link from "next/link";
import { featured } from "@/data/work";
import { FeaturedProjects } from "./FeaturedProjects";
import styles from "./Home.module.css";

export default function PortfolioUI() {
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
    </main>
  );
}
