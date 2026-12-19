import Link from "next/link";
import { Arrow } from "./arrow";
import type { Post } from "@/lib/posts";
import { formatDate } from "@/lib/posts";
import type { Project } from "@/lib/projects";
import { statusLabel } from "@/lib/projects";
import type { Achievement, CvItem } from "@/lib/resume";

export function SectionHead({
  title,
  more,
}: {
  title: string;
  more?: { href: string; label: string };
}) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {more && <Link href={more.href}>{more.label}</Link>}
    </div>
  );
}

// Anchor id for an entry, so compact home lists can link to it on its own page.
const anchor = (...parts: string[]) =>
  parts
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Posts, newest first. compact: title and date only, for the home page.
export function PostList({ posts, compact = false }: { posts: Post[]; compact?: boolean }) {
  if (posts.length === 0) {
    return (
      <p className="empty">No posts yet. The first write-up is on its way.</p>
    );
  }
  return (
    <ol>
      {posts.map((p) => (
        <li key={p.slug} className="item">
          <h3 className="item-title">
            <Link href={`/blogs/${p.slug}`}>{p.title}</Link>
          </h3>
          <time className="item-meta" dateTime={p.date}>
            {formatDate(p.date)}
          </time>
          {!compact && <p className="item-body">{p.summary}</p>}
        </li>
      ))}
    </ol>
  );
}

// Projects as the specimen's sample lines: each name set large on the shared
// weight axis, with status and year as a readout beside it. compact: the
// tagline only, for the home page; otherwise the summary, source links and any
// decision note, and each entry is an anchor target.
export function ProjectSchedule({ projects, compact = false }: { projects: Project[]; compact?: boolean }) {
  return (
    <ol className="samples">
      {projects.map((p) => (
        <li key={p.slug} id={compact ? undefined : p.slug} className="sample">
          <h3 className="sample-name">
            <Link href={`/projects/${p.slug}`}>{p.name}</Link>
          </h3>
          <p className="sample-meta">
            <span className={`status status-${p.status}`}>{statusLabel[p.status]}</span>
            <span>{p.year}</span>
          </p>
          <p className="sample-desc">{compact ? p.tagline : p.summary}</p>
          {!compact && (p.repo || p.live) && (
            <p className="sample-links">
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
            </p>
          )}
          {!compact && p.decision && (
            <dl className="note">
              <dt>Decision</dt>
              <dd>{p.decision.choice}</dd>
              <dt>Trade-off</dt>
              <dd>{p.decision.tradeoff}</dd>
            </dl>
          )}
          <p className="sample-stack">{p.stack.join(" · ")}</p>
        </li>
      ))}
    </ol>
  );
}

// Awards and other recognition: a title with its year or figure, then one line of detail.
export function AchievementList({ items }: { items: Achievement[] }) {
  return (
    <ol>
      {items.map((a) => (
        <li key={a.title} className="item">
          <h3 className="item-title">
            {a.title}
          </h3>
          {a.mark && <span className="item-meta">{a.mark}</span>}
          <p className="item-body">{a.detail}</p>
        </li>
      ))}
    </ol>
  );
}

// Three lines: organisation and tenure, role and location, then the summary (or the tagline when compact).
export function CvList({
  items,
  compact = false,
  href,
}: {
  items: CvItem[];
  compact?: boolean;
  // When set (compact lists), each organisation links to its entry on this page.
  href?: string;
}) {
  return (
    <ol>
      {items.map((x) => (
        <li key={`${x.org}-${x.title}`} id={compact ? undefined : anchor(x.org, x.title)} className="item">
          <h3 className="item-title">
            {href ? <Link href={`${href}#${anchor(x.org, x.title)}`}>{x.org}</Link> : x.org}
          </h3>
          <span className="item-meta">{x.when}</span>
          <p className="item-sub">
            <span>{x.title}</span>
            {x.place && <span className="item-place">{x.place}</span>}
          </p>
          {compact
            ? x.tagline && <p className="item-body">{x.tagline}</p>
            : x.summary && <p className="item-body">{x.summary}</p>}
        </li>
      ))}
    </ol>
  );
}
