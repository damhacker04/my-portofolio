import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/seo";
import { articles } from "@/data/notes";
import NoteList from "./NoteList";
import styles from "./notes.module.css";

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl("/notes") },
  title: "Field notes",
  description: "Short notes from Kaesar Adam Rafano on building web and mobile apps, from planning API requests to picking a moving planet in Three.js.",
};

export default function NotesPage() {
  return (
    <main className={`wrap ${styles.page}`}>
      <h1 className={styles.title}>How I built<br />these projects.</h1>
      <p className={styles.lede}>
        Short notes on decisions I made along the way, from fitting two languages
        into one layout to keeping a travel planner running when an API fails.
      </p>
      <NoteList articles={articles} />
    </main>
  );
}
