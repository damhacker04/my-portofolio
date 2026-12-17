"use client";

import { useState } from "react";
import type { WorkItem } from "@/data/work";
import styles from "./ProjectFilters.module.css";

const categories = ["All", "Websites", "Stores", "Platforms", "Apps", "Experiments"] as const;
type Category = (typeof categories)[number];

export function useProjectFilter<T extends Pick<WorkItem, "category">>(items: T[], label: string) {
  const [active, setActive] = useState<Category>("All");
  const filter = (value: Category) =>
    value === "All" ? items : items.filter(item => item.category === value);
  const visible = filter(active);
  const filters = (
    <div className={styles.filters} role="group" aria-label={`Filter ${label}s by project type`}>
      {categories.map(category => (
        <button key={category} type="button" aria-pressed={active === category}
          onClick={() => setActive(category)}>
          {category}<sup>{filter(category).length}</sup>
        </button>
      ))}
      <span role="status" className="sr-only">
        {visible.length} {label}{visible.length === 1 ? "" : "s"} shown
      </span>
    </div>
  );
  return { filters, visible };
}
