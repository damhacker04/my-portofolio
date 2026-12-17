import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { galleries } from "@/data/galleries";
import { work } from "@/data/work";
import { articles, notes, type Article } from "../articles";
import styles from "../notes.module.css";
import layout from "./article.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

function getArticle(slug: string) {
  const index = articles.findIndex((article) => article.slug === slug);
  if (index < 0) notFound();
  return {
    article: articles[index],
    project: work[index],
    next: articles[(index + 1) % articles.length],
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { article } = getArticle((await params).slug);
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article", title: article.title, description: article.excerpt,
      images: [article.img], tags: article.topics,
    },
  };
}

function Illustration({ slug }: { slug: string }) {
  const { desktop, mobile } = galleries[slug];
  const { steps, caption } = notes[slug];
  const screen = desktop[0] ?? (mobile.length < 3 ? mobile[0] : undefined);

  if (screen) {
    const portrait = !desktop.length;
    return (
      <figure className={layout.figure}>
        <Image className={portrait ? layout.mobile : layout.desktop}
          src={screen.src} alt="" unoptimized width={portrait ? 390 : 1280} height={portrait ? 844 : 720}
          sizes={portrait ? "(max-width: 500px) 78vw, 340px" : "(max-width: 1000px) 92vw, 920px"} />
        <figcaption>{screen.caption}</figcaption>
      </figure>
    );
  }

  return (
    <figure className={layout.figure}>
      <ol className={layout.steps}>
        {steps.map((step, i) => (
          <li key={step}>{step}{i < steps.length - 1 && <FiArrowRight aria-hidden />}</li>
        ))}
      </ol>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function MobileScreens({ article: { slug, name } }: { article: Article }) {
  const screens = galleries[slug].mobile;
  if (screens.length < 3) return null;
  const sequence = [screens[0], screens[1], screens[screens.length - 1]];
  return (
    <figure className={layout.figure}>
      <div className={layout.phones}>
        {sequence.map(({ src, caption }) => (
          <Image key={src} src={src} alt={caption} unoptimized width={390} height={844}
            sizes="(max-width: 1000px) 29vw, 290px" />
        ))}
      </div>
      <figcaption>{notes[slug].mobileCaption ?? `${name} on mobile.`}</figcaption>
    </figure>
  );
}

export default async function ArticlePage({ params }: Props) {
  const { article, project, next } = getArticle((await params).slug);
  const { opening, quote } = notes[article.slug];
  return (
    <main className={`wrap ${styles.page}`}>
      <article>
        <header className={layout.header}>
          <div className={`${layout.byline} ${styles.meta}`}>
            <Link href="/notes" data-title="Field notes"><FiArrowLeft aria-hidden /> All notes</Link>
            <p>{article.name} · {article.year} · {article.minutes} min read</p>
            <p className={layout.topics}>{article.topics.join(" · ")}</p>
          </div>
          <h1>{article.title}</h1>
          <p className={styles.lede}>{article.excerpt}</p>
        </header>
        <Image className={layout.cover} src={article.img} alt={`${project.name}, ${project.kind}`}
          width={1600} height={900} sizes="(max-width: 1500px) 92vw, 1380px" priority />
        <div className={layout.text}>
          <p className={layout.opening}>{opening}</p>
          {project.notes.map(({ title, body }, i) => (
            <section key={title}>
              <h2><span className={styles.meta} aria-hidden>{String(i + 1).padStart(2, "0")}</span>{title}</h2>
              <p>{body}</p>
              {i === 0 && <Illustration slug={article.slug} />}
              {i === 1 && quote && (
                <figure className={`${layout.figure} ${layout.quote}`}>
                  <blockquote lang={quote.language}>“{quote.text}”</blockquote>
                  <figcaption>{quote.credit}</figcaption>
                </figure>
              )}
              {i === 1 && <MobileScreens article={article} />}
            </section>
          ))}
          <Link href={`/work/${article.slug}`} data-title={article.name} className={layout.related}>
            <span className={styles.cover} data-project-preview>
              <Image src={article.img} alt="" fill sizes="(max-width: 700px) 26vw, 160px" />
            </span>
            <span><span className={styles.meta}>Related project</span>{article.name}</span>
            <FiArrowUpRight aria-hidden />
          </Link>
        </div>
      </article>
      <nav className={layout.more} aria-label="More notes">
        <Link href={`/notes/${next.slug}`} data-title={next.title} className={layout.next}>
          <span className={styles.meta}>Next note</span>
          <h2>{next.title}</h2>
          <span className={styles.cover}>
            <Image src={next.img} alt="" fill sizes="(max-width: 700px) 30vw, 19vw" />
          </span>
          <FiArrowRight aria-hidden />
        </Link>
      </nav>
    </main>
  );
}
