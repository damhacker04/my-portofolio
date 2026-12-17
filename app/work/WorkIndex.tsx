"use client";

import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { useProjectFilter } from "@/components/ProjectFilters";
import type { ProjectSummary } from "@/data/work";
import styles from "./work.module.css";

export type WorkRow = ProjectSummary & (
  | { status: "completed"; img: string }
  | { status: "building" }
);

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
  const building = item.status === "building";
  return (
    <li className={building ? styles.building : undefined}>
      <Link href={`/work/${item.slug}`} className={styles.row} data-title={item.name}
        data-cursor={building ? undefined : "dot"}>
        <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
        <div className={styles.text}>
          <h3>{item.name}{building && <small>In development</small>}</h3>
          <p>{item.summary}</p>
        </div>
        <span className={styles.role}>{item.role}</span>
        <span className={styles.status}>{item.year}</span>
        <FiArrowUpRight className={styles.arrow} aria-hidden />
        {!building && (
          <span className={styles.preview} data-project-preview>
            <Image src={item.img} fill alt="" loading={index < 2 ? "eager" : "lazy"}
              sizes="(max-width: 760px) 92vw, 26vw" />
          </span>
        )}
      </Link>
    </li>
  );
}

export default function WorkIndex({ items }: { items: WorkRow[] }) {
  const { filters, visible } = useProjectFilter(items, "project");
  const finished = visible.filter(item => item.status === "completed");
  const building = visible.filter(item => item.status === "building");

  return (
    <>
      {filters}
      <h2 className={styles.section}>Completed</h2>
      <ol className={styles.list} onPointerMove={followPreview}>
        {finished.map((item, i) => <ProjectRow key={item.slug} item={item} index={i} />)}
      </ol>
      {building.length > 0 && (
        <>
          <h2 className={styles.section}>Currently building</h2>
          <ol className={styles.list}>
            {building.map((item, i) => <ProjectRow key={item.slug} item={item} index={i} />)}
          </ol>
        </>
      )}
    </>
  );
}
