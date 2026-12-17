import type { MetadataRoute } from "next";
import { pages } from "@/data/navigation";
import { articles } from "@/data/notes";
import { inProgress, work } from "@/data/work";
import { canonicalUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pages.map(([path]) => path),
    ...[...work, inProgress].map(({ slug }) => `/work/${slug}`),
    ...articles.map(({ slug }) => `/notes/${slug}`),
  ];

  return paths.map(path => ({ url: canonicalUrl(path) }));
}
