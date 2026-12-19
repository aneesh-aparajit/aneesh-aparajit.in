import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/arrow";
import { ProjectFigure } from "@/components/figures";
import { SectionHead } from "@/components/lists";
import { projects, statusLabel, statusNote } from "@/lib/projects";
import { pad } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.name, description: p.tagline };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug); // newest first
  if (i < 0) notFound();
  const p = projects[i];
  const newer = projects[i - 1];
  const older = projects[i + 1];
  // Plates are numbered in the order the Projects page lists them.
  const n = pad(i + 1);

  return (
    <article>
      <header className="post-head">
        <Link href="/projects" className="backlink">
          <Arrow /> Projects
        </Link>
        <h1 className="title">{p.name}</h1>
        <p className="post-meta">
          <span className={`status status-${p.status}`}>{statusLabel[p.status]}</span>
          {p.year && <span>{p.year}</span>}
          <span>Pl. {n}</span>
        </p>
        <p className="lede">{p.tagline}</p>
      </header>

      <ProjectFigure slug={p.slug} n={n} />

      <div className="prose project-prose">
        <p>{p.summary}</p>
      </div>

      <section className="section" aria-label="Specification">
        <SectionHead title="Specification" />
        <dl className="skills">
          <dt>Status</dt>
          <dd>
            {statusLabel[p.status]}: {statusNote[p.status]}.
          </dd>
          <dt>Stack</dt>
          <dd>{p.stack.join(" · ")}</dd>
          {(p.repo || p.live) && (
            <>
              <dt>Source</dt>
              <dd className="spec-links">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer">
                    Repository <Arrow />
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer">
                    Live <Arrow />
                  </a>
                )}
              </dd>
            </>
          )}
        </dl>
        {p.decision && (
          <dl className="note">
            <dt>Decision</dt>
            <dd>{p.decision.choice}</dd>
            <dt>Trade-off</dt>
            <dd>{p.decision.tradeoff}</dd>
          </dl>
        )}
      </section>

      <nav className="turn" aria-label="More projects">
        {older && (
          <Link href={`/projects/${older.slug}`}>
            <span className="turn-dir">Previous</span>
            <span>{older.name}</span>
          </Link>
        )}
        {newer && (
          <Link href={`/projects/${newer.slug}`} className="next">
            <span className="turn-dir">Next</span>
            <span>{newer.name}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
