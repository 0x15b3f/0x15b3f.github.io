import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { bySlug, projects } from '../../../data/projects';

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
  const description = `${project.title} — ${project.sub}. ${project.body[0]}`.slice(0, 300);
  return {
    title: `${project.title} — ${project.sub}`,
    description,
    alternates: { canonical: `/projects/${project.slug}/` },
    openGraph: {
      type: 'article',
      title: `${project.title} — ${project.sub}`,
      description,
      images: [{ url: project.card }],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = bySlug(slug);
  if (!project) notFound();

  return (
    <article className="wrap">
      <header className="p-hero">
        <a className="back" href="/#work">
          ← All work
        </a>
        <p className="eyebrow">
          Project {project.num} · {project.kicker}
        </p>
        <h1>
          {project.title}
          {project.alt ? <span className="project-alt"> {project.alt}</span> : null}
        </h1>
        <p className="lede">{project.sub}</p>
        <ul className="chips">
          {project.chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
        <div className="cta">
          {project.links.map((link) => (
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
        {project.body.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}

        <h2>What is in it</h2>
        <ul className="p-list">
          {project.contents.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {project.install ? (
          <>
            <h2>Install</h2>
            <code className="code">{project.install}</code>
          </>
        ) : null}

        <h2 id="screens">Screens</h2>
        <div className="gallery">
          {project.shots.map((shot, i) => (
            <figure
              key={shot.src}
              id={`shot-${i + 1}`}
              className={shot.wide ? 'wide' : undefined}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                width={1400}
                height={875}
                decoding="async"
              />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>

        <p className="note">{project.note}</p>
      </div>
    </article>
  );
}
