"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { useProjectFilter } from "@/components/ProjectFilters";
import { inProgress, type WorkItem } from "@/data/work";
import styles from "./work.module.css";

type Row = Pick<WorkItem, "name" | "slug" | "category" | "role" | "summary" | "img" | "year">;

export default function WorkIndex({ items }: { items: Row[] }) {
  const { filters, visible } = useProjectFilter([...items, inProgress], "project");
  const finished = visible.filter(item => "img" in item);
  const list = useRef<HTMLOListElement>(null);

  function follow(event: PointerEvent<HTMLOListElement>) {
    const node = list.current;
    if (!node || event.pointerType === "touch") return;
    const width = Math.min(window.innerWidth * .24, 400);
    const placeLeft = event.clientX + width + 48 > window.innerWidth;
    const top = Math.max(60, Math.min(event.clientY - width / 3.2, window.innerHeight - width / 1.6 - 12));
    node.style.setProperty("--px", (event.clientX + (placeLeft ? -width - 36 : 36)) + "px");
    node.style.setProperty("--py", top + "px");
    node.dataset.ready = "true";
  }

  return (
    <>
      {filters}
      <h2 className={styles.section}>Completed</h2>
      <ol className={styles.list} ref={list} onPointerMove={follow}>
        {finished.map((item, i) => (
          <li key={item.slug}>
            <Link href={`/work/${item.slug}`} className={styles.row} data-title={item.name} data-cursor="dot">
              <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
              <div className={styles.text}>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </div>
              <span className={styles.role}>{item.role}</span>
              <span className={styles.status}>{item.year}</span>
              <FiArrowUpRight className={styles.arrow} aria-hidden />
              <span className={styles.preview} data-project-preview>
                <Image src={item.img} fill alt="" loading={i < 2 ? "eager" : "lazy"}
                  sizes="(max-width: 760px) 92vw, 26vw" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
      {visible.includes(inProgress) && (
        <>
          <h2 className={styles.section}>Currently building</h2>
          <ol className={styles.list}>
            <li className={styles.building}>
              <Link href="/work/seni-religi" data-title={inProgress.name} className={styles.row}>
                <span className={styles.number}>01</span>
                <div className={styles.text}>
                  <h3>{inProgress.name}<small>In development</small></h3>
                  <p>{inProgress.summary}</p>
                </div>
                <span className={styles.role}>{inProgress.role}</span>
                <span className={styles.status}>{inProgress.year}</span>
                <FiArrowUpRight className={styles.arrow} aria-hidden />
              </Link>
            </li>
          </ol>
        </>
      )}
    </>
  );
}
