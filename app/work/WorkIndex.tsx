"use client";

import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { useProjectFilter } from "@/components/ProjectFilters";
import type { ProjectSummary, WorkItem } from "@/data/work";
import styles from "./work.module.css";

export type WorkRow = ProjectSummary & Pick<WorkItem, "img" | "staging">;

function followPreview(event: PointerEvent<HTMLOListElement>) {
  if (event.pointerType === "touch") return;
  const node = event.currentTarget;
  const width = Math.min(window.innerWidth * .24, 400);
  const placeLeft = event.clientX + width + 48 > window.innerWidth;
  const top = Math.max(60, Math.min(event.clientY - width / 3.2, window.innerHeight - width / 1.6 - 12));
  node.style.setProperty("--px", (event.clientX + (placeLeft ? -width - 36 : 36)) + "px");
  node.style.setProperty("--py", top + "px");
  node.dataset.ready = "true";
}

function ProjectRow({ item, index }: { item: WorkRow; index: number }) {
  return (
    <li>
      <Link href={`/work/${item.slug}`} className={styles.row} data-title={item.name}
        data-cursor="dot">
        <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
        <div className={styles.text}>
          <h3>{item.name}</h3>
          <p>{item.summary}</p>
        </div>
        <span className={styles.role}>{item.role}</span>
        <span className={styles.status}>{item.year}</span>
        <FiArrowUpRight className={styles.arrow} aria-hidden />
        <span className={styles.preview} data-project-preview>
          <Image src={item.img} fill alt="" loading={index < 2 ? "eager" : "lazy"}
            sizes="(max-width: 760px) 92vw, 26vw" />
        </span>
      </Link>
    </li>
  );
}

function ProjectList({ title, items }: { title: string; items: WorkRow[] }) {
  if (items.length === 0) return null;
  return (
    <>
      <h2 className={styles.section}>{title}</h2>
      <ol className={styles.list} onPointerMove={followPreview}>
        {items.map((item, i) => <ProjectRow key={item.slug} item={item} index={i} />)}
      </ol>
    </>
  );
}

export default function WorkIndex({ items }: { items: WorkRow[] }) {
  const { filters, visible } = useProjectFilter(items, "project");

  return (
    <>
      {filters}
      <ProjectList title="Completed" items={visible.filter(item => !item.staging)} />
      <ProjectList title="In staging" items={visible.filter(item => item.staging)} />
    </>
  );
}
