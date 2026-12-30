import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { bySlug, projects } from '../../../../data/projects';
import { RelatedArticles, RelatedProjects } from '../../../../components/Articles';
import { keywordsFor } from '../../../../data/keywords';
import { ProjectJsonLd } from '../../../../components/blocks';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = bySlug(slug);
  if (!project) return {};
  const c = project.copy.en;
  const description = `${c.title} — ${c.sub}. ${c.body[0]}`.slice(0, 300);
  return {
    title: `${c.title} — ${c.sub}`,
    description,
    keywords: keywordsFor(project.slug, 'en', [c.title, c.sub, ...c.chips]),
    alternates: {
      canonical: `/projects/${project.slug}/`,
      languages: {
        en: `/projects/${project.slug}/`,
        ar: `/ar/projects/${project.slug}/`,
        'x-default': `/projects/${project.slug}/`,
      },
    },
    openGraph: {
      type: 'article',
      title: `${c.title} — ${c.sub}`,
      description,
      images: [{ url: project.card }],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = bySlug(slug);
  if (!project) notFound();
  const p = { ...project, ...project.copy.en };

  return (
    <article className="wrap">
      <ProjectJsonLd lang="en" slug={project.slug} />
      <header className="p-hero">
        <a className="back" href="/work/">
          ← All work
        </a>
        <p className="eyebrow">
          Project {p.num} · {p.kicker}
        </p>
        <h1>
          {p.title}
          {p.alt ? <span className="project-alt"> {p.alt}</span> : null}
        </h1>
        <p className="lede">{p.sub}</p>
        <ul className="chips">
          {p.chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
        <div className="cta">
          {p.links.map((link) => (
            <a
              className="btn"
              key={link.href}
              href={link.href}
              {...(link.external ? { rel: 'noopener' } : {})}
            >
              {link.label}
            </a>
          ))}
        </div>
      </header>

      <div className="prose">
        {p.body.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}

        <h2>What is in it</h2>
        <ul className="p-list">
          {p.contents.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {p.install ? (
          <>
            <h2>Install</h2>
            <code className="code">{p.install}</code>
          </>
        ) : null}

        {p.shots.length || p.screensLink ? (
        <>
        <h2 id="screens">Screens</h2>
        {p.screensLink ? (
          <p className="note">
            <a href={p.screensLink.href} target="_blank" rel="noopener noreferrer">
              {p.screensLink.label}
            </a>
          </p>
        ) : (
        <div className="gallery">
          {p.shots.map((shot, i) => (
            <figure
              key={shot.src}
              id={`shot-${i + 1}`}
              className={[shot.wide ? 'wide' : '', shot.tall ? 'tall' : ''].join(' ').trim() || undefined}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                width={1400}
                height={875}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
        )}
        </>
        ) : null}

        {p.note ? <p className="note">{p.note}</p> : null}
      </div>

      <RelatedProjects lang="en" slug={p.slug} />
      <RelatedArticles lang="en" projectSlug={p.slug} />
    </article>
  );
}
