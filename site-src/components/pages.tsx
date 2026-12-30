import { notFound } from 'next/navigation';
import { copy, base, type Locale } from '../data/copy';
import { bySlug, projects, projectCopy } from '../data/projects';
import { services } from '../data/services';
import Hero from './Hero';
import Stage from './Stage';
import { AboutBlock, ContactBlock, MoreWork, ProjectCards, ProjectJsonLd, SectionHead, StackBlock, WorkJsonLd } from './blocks';
import { RelatedArticles, RelatedProjects } from './Articles';

export function HomePage({ lang }: { lang: Locale }) {
  const t = copy[lang];
  return (
    <>
      <Hero lang={lang} />
      <Stage />
      <section className="section" id="work">
        <div className="wrap">
          <SectionHead index="01" title={t.work.title} note={t.work.note} />
          <ProjectCards lang={lang} />
          <div className="home-more">
            <a className="btn" href={`${base(lang)}/work/`}>
              {lang === 'ar' ? 'كل المشاريع' : 'All projects'} {lang === 'ar' ? '←' : '→'}
            </a>
          </div>
        </div>
      </section>
      <StackBlock lang={lang} index="02" />
      <ContactBlock lang={lang} index="03" />
    </>
  );
}

export function WorkPage({ lang }: { lang: Locale }) {
  const t = copy[lang];
  return (
    <>
      <WorkJsonLd lang={lang} />
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow reveal">{`01 · ${t.work.title}`}</p>
          <h1 className="reveal">{t.pageMeta.work.h1}</h1>
          <p className="lede reveal">{t.work.note}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <ProjectCards lang={lang} />
          <MoreWork lang={lang} />
        </div>
      </section>
    </>
  );
}

export function ServicesPage({ lang }: { lang: Locale }) {
  const s = services[lang];
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow reveal">{s.eyebrow}</p>
          <h1 className="reveal">{copy[lang].pageMeta.services.h1}</h1>
          <p className="lede reveal">{s.lede}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="service-list">
            {s.items.map((item, i) => (
              <article className="service reveal" key={item.title}>
                <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.body}</p>
                  <ul className="p-list">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="note service-closing reveal">
            <strong>{s.closing.title}.</strong> {s.closing.body}{' '}
            <a href={`${base(lang)}/contact/`}>{s.closing.cta} →</a>
          </div>
        </div>
      </section>
    </>
  );
}

export function AboutPage({ lang }: { lang: Locale }) {
  const t = copy[lang];
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow reveal">{t.nav.about}</p>
          <h1 className="reveal">{t.pageMeta.about.h1}</h1>
        </div>
      </section>
      <AboutBlock lang={lang} index="01" />
      <StackBlock lang={lang} index="02" />
    </>
  );
}

export function ContactPage({ lang }: { lang: Locale }) {
  const t = copy[lang];
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow reveal">{t.nav.contact}</p>
          <h1 className="reveal">{t.pageMeta.contact.h1}</h1>
        </div>
      </section>
      <ContactBlock lang={lang} index="01" />
    </>
  );
}

export function ProjectPageView({ lang, slug }: { lang: Locale; slug: string }) {
  const project = bySlug(slug);
  if (!project) notFound();
  const c = projectCopy(project, lang);
  const t = copy[lang];
  return (
    <article className="wrap">
      <ProjectJsonLd lang={lang} slug={project.slug} />
      <header className="p-hero">
        <a className="back" href={`${base(lang)}/work/`}>
          {t.projectPage.back}
        </a>
        <p className="eyebrow">
          {t.projectPage.project} {project.num} · {c.kicker}
        </p>
        <h1>
          {c.title}
          {c.alt ? <span className="project-alt"> {c.alt}</span> : null}
        </h1>
        <p className="lede">{c.sub}</p>
        <ul className="chips">
          {c.chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
        <div className="cta">
          {c.links.map((link) => (
            <a className="btn" key={link.href} href={link.href} {...(link.external ? { rel: 'noopener' } : {})}>
              {link.label}
            </a>
          ))}
        </div>
      </header>

      <div className="prose">
        {c.body.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}

        <h2>{t.projectPage.contents}</h2>
        <ul className="p-list">
          {c.contents.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {project.install ? (
          <>
            <h2>{t.projectPage.install}</h2>
            <code className="code">{project.install}</code>
          </>
        ) : null}

        {c.shots.length || c.screensLink ? (
        <>
        <h2 id="screens">{t.projectPage.screens}</h2>
        {c.screensLink ? (
          <p className="note">
            <a href={c.screensLink.href} target="_blank" rel="noopener noreferrer">
              {c.screensLink.label}
            </a>
          </p>
        ) : (
        <div className="gallery">
          {c.shots.map((shot, i) => (
            <figure
              key={shot.src}
              id={`shot-${i + 1}`}
              className={[shot.wide ? 'wide' : '', shot.tall ? 'tall' : ''].join(' ').trim() || undefined}
            >
              <img src={shot.src} alt={shot.alt} width={1400} height={875} loading="lazy" decoding="async" />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
        )}
        </>
        ) : null}

        {c.note ? <p className="note">{c.note}</p> : null}
      </div>

      <RelatedProjects lang={lang} slug={project.slug} />
      <RelatedArticles lang={lang} projectSlug={project.slug} />
    </article>
  );
}

export const projectParams = () => projects.map((p) => ({ slug: p.slug }));
