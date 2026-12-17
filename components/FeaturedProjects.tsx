import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { WorkItem } from "@/data/work";
import styles from "./Home.module.css";

export function FeaturedProjects({ items }: { items: WorkItem[] }) {
  return (
    <div className={styles.featured}>
      <ol aria-label="Selected work">
        {items.map((project, index) => (
          <li key={project.slug} style={{ "--tint": project.tint } as CSSProperties}>
            <Link className={styles.row} href={`/work/${project.slug}`} data-cursor="project">
              <span className={styles.number}>0{index + 1}</span>
              <svg aria-hidden className={styles.brace} width="7" height="36" viewBox="0 0 7 36">
                <path d="M.5 1Q4 1 4 5V15Q4 18 6.5 18Q4 18 4 21V31Q4 35 .5 35"
                  fill="none" stroke="currentColor" strokeWidth=".7" />
              </svg>
              <span className={styles.name}>{project.name}</span>
              <span className={styles.summary}><span>{project.summary}</span></span>
              <span className={styles.meta}>
                <span>{project.kind}</span>
                <span>{project.role}<span className={styles.stack}> · {project.stack[0]}</span></span>
              </span>
              <span className={styles.preview} data-project-preview>
                <Image src={project.img} alt="" fill loading={index < 2 ? "eager" : "lazy"}
                  sizes="(max-width: 760px) 94vw, 32vw" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
