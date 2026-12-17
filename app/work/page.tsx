import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/seo";
import { inProgress, work } from "@/data/work";
import WorkIndex, { type WorkRow } from "./WorkIndex";
import styles from "./work.module.css";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/work") },
  title: "Selected Work",
  description: "Websites, business tools and mobile apps by Kaesar Adam Rafano. Browse the projects, visit the live sites or read the source code.",
};

// Send only the fields needed by the interactive list to the browser.
const items: WorkRow[] = [
  ...work.map(({ name, slug, category, role, summary, img, year }) => ({
    name, slug, category, role, summary, img, year, status: "completed" as const,
  })),
  { ...inProgress, status: "building" },
];

export default function WorkPage() {
  return (
    <main className={`wrap ${styles.page}`}>
      <h1>Selected Work</h1>
      <p className={styles.lede}>
        Websites, online stores and apps I’ve worked on, from my first
        freelance site in Jakarta to a travel planner built in a 48-hour sprint.
      </p>
      <WorkIndex items={items} />
    </main>
  );
}
