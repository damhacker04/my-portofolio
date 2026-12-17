"use client";

import Image from "next/image";
import Link from "next/link";
import { useProjectFilter } from "@/components/ProjectFilters";
import type { Article } from "@/data/notes";
import styles from "./notes.module.css";

export default function NoteList({ articles }: { articles: Article[] }) {
  const { filters, visible } = useProjectFilter(articles, "note");

  return (
    <>
      {filters}
      <ul className={styles.list} aria-label="Field notes">
        {visible.map(({ slug, title, img, name, year, minutes, excerpt, topics }, i) => (
          <li key={slug}>
            <Link href={`/notes/${slug}`} data-title={title} className={styles.story}>
              <div className={styles.cover}>
                <Image src={img} alt="" fill loading={i < 2 ? "eager" : "lazy"}
                  sizes={`(max-width: 700px) 92vw, ${i === 0 ? "51vw" : "(max-width: 980px) 45vw, 30vw"}`} />
              </div>
              <div className={styles.copy}>
                <p className={styles.meta}>{name} · {year} · {minutes} min read</p>
                <h2>{title}</h2>
                <p className={styles.excerpt}>{excerpt}</p>
                <ul className={styles.topics} aria-label="Topics">
                  {topics.map(topic => <li key={topic}>{topic}</li>)}
                </ul>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
