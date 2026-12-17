import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { work } from "@/data/work";
import { cases } from "@/data/cases";
import { galleries } from "@/data/galleries";
import { notes } from "@/data/notes";
import { findWithNext } from "@/lib/collection";
import { canonicalUrl } from "@/lib/seo";
import Preview from "./Preview";
import styles from "./case.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

function getProject(slug: string) {
  return findWithNext(work, slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { current: project } = getProject(slug);
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: canonicalUrl(`/work/${project.slug}`) },
  };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const { current: project, next } = getProject(slug);
  const note = notes[project.slug];
  const story = cases[project.slug];
  const gallery = galleries[project.slug];
  const desktop = [
    { src: project.img, caption: story.cover },
    ...gallery.desktop,
  ];

  return (
    <main className={styles.page}>
      <article>
        <Preview key={project.slug} name={project.name} desktop={desktop} mobile={gallery.mobile}>
          <header className={styles.intro} data-case-copy>
            <h1>{project.name}</h1>
            <p className={styles.summary}>{project.summary}</p>
            <p className={styles.context}>{project.intro}</p>
            <dl className={styles.details}>
              <div><dt>Product</dt><dd>{project.kind}</dd></div>
              <div><dt>Year</dt><dd>{project.year}</dd></div>
              <div><dt>Role</dt><dd>{project.role}</dd></div>
              <div><dt>Built with</dt><dd>{project.stack.join(", ")}</dd></div>
              {project.liveUrl && (
                <div><dt>Website</dt><dd>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    {project.staging ? "Visit staging site" : "Visit live site"} <FiArrowUpRight aria-hidden />
                  </a>
                </dd></div>
              )}
              {project.githubLink && <div><dt>Source</dt><dd>
                <a href={project.githubLink} target="_blank" rel="noreferrer">
                  {project.githubPrivate ? "GitHub (private)" : "GitHub"} <FiArrowUpRight aria-hidden />
                </a>
              </dd></div>}
            </dl>
          </header>
        </Preview>
        <div className={`wrap ${styles.story}`}>
          <div className={styles.columns}>
            <section><h2>The challenge</h2><p>{story.challenge}</p></section>
            <section><h2>The approach</h2><p>{story.approach}</p></section>
            <section><h2>The result</h2><p>{story.result}</p></section>
          </div>
          {note && (
            <Link className={styles.note} href={`/notes/${project.slug}`} data-title={note.title}>
              <span>Read project notes <FiArrowUpRight aria-hidden /></span>
              <h2>{note.title}</h2>
            </Link>
          )}
        </div>
      </article>
      <nav className={styles.navigation} aria-label="Project navigation">
        <Link href={`/work/${next.slug}`} className={`wrap ${styles.next}`}>
          <span className={styles.label}>Next project</span>
          <span className={styles.meta}>{next.kind} · {next.year}</span>
          <h2>{next.name}</h2>
          <span className={styles.thumbnail} data-project-preview>
            <Image src={next.img} alt="" width={1440} height={810} sizes="(max-width:900px) 92vw, 55vw" />
          </span>
          <span className={styles.visit}>View case <FiArrowUpRight aria-hidden /></span>
        </Link>
        <Link href="/work" className={styles.all}>
          <span>All work <FiArrowUpRight aria-hidden /></span>
          <small>{work.length} projects</small>
        </Link>
      </nav>
    </main>
  );
}
