import { copy, base, type Locale } from '../data/copy';
import { projects, projectCopy, bySlug } from '../data/projects';
import { IconExternal, IconGithub } from './icons';
import StackLogos from './StackLogos';

export function SectionHead({ index, title, note }: { index: string; title: string; note?: string }) {
  return (
    <header className="section-head reveal">
      <h2>
        <span className="section-index">{index}</span> {title}
      </h2>
      {note ? <p className="section-note">{note}</p> : null}
    </header>
  );
}

export function ProjectCards({ lang, from = 0, to = 99 }: { lang: Locale; from?: number; to?: number }) {
  const t = copy[lang];
  return (
    <div className="cards">
      {projects.slice(from, to).map((project, i) => {
        const c = projectCopy(project, lang);
        const action = project.cardLink;
        return (
          <div className="card-shell" key={project.slug}>
          <a
            className="card reveal"
            href={`${base(lang)}/projects/${project.slug}/`}
            aria-label={`${t.work.cardLabel} ${c.title}`}
            style={{ '--d': `${i * 70}ms` } as React.CSSProperties}
          >
            <span className="card-media">
              <img src={project.card} alt={c.cardAlt} width={1400} height={875} loading="lazy" decoding="async" />
            </span>
            <span className="card-body">
              <span className="card-meta">
                <span className="card-num">{project.num}</span>
                <span className="card-kind">{c.kicker}</span>
              </span>
              <span className="card-name">
                {c.title}
                {c.alt ? <span className="project-alt">{c.alt}</span> : null}
              </span>
              <span className="card-sub">{c.sub}</span>
            </span>
          </a>
          {action ? (
            <span className="card-actions">
              <a
                className="card-action"
                href={action.href}
                aria-label={action.label[lang]}
                title={action.label[lang]}
                target="_blank"
                rel="noopener noreferrer"
              >
                {/github\.com/.test(action.href) ? <IconGithub /> : <IconExternal />}
              </a>
            </span>
          ) : null}
          </div>
        );
      })}
    </div>
  );
}

export function MoreWork({ lang }: { lang: Locale }) {
  const m = copy[lang].moreWork;
  return (
    <div className="more reveal">
      <h3 className="more-title">{m.title}</h3>
      <ul className="more-list">
        {m.items.map((item) => (
          <li key={item.name}>
            {item.href ? (
              <a href={item.href} rel="noopener">
                {item.name}
              </a>
            ) : (
              <span className="more-name">{item.name}</span>
            )}
            <span className="more-desc">{item.desc}</span>
          </li>
        ))}
      </ul>
      <p className="more-note">
        {m.note}{' '}
        <a href="https://github.com/0x15b3f?tab=repositories" rel="noopener">
          {m.noteLink}
        </a>
        .
      </p>
    </div>
  );
}

export function StackBlock({ lang, index = '02' }: { lang: Locale; index?: string }) {
  const s = copy[lang].stack;
  return (
    <section className="section" id="stack">
      <div className="wrap">
        <SectionHead index={index} title={s.title} note={s.note} />
        <StackLogos />
        <div className="stack-grid">
          {s.groups.map((group) => (
            <div className="stack-group reveal" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutBlock({ lang, index = '03' }: { lang: Locale; index?: string }) {
  const a = copy[lang].about;
  return (
    <section className="section" id="about">
      <div className="wrap about-grid">
        <header className="section-head section-head-inline">
          <h2>
            <span className="section-index">{index}</span> {a.title}
          </h2>
        </header>
        <div className="about-copy reveal">
          {a.paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
          <dl className="facts">
            {a.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function ContactBlock({ lang, index = '04' }: { lang: Locale; index?: string }) {
  const c = copy[lang].contact;
  return (
    <section className="section section-contact" id="contact">
      <div className="wrap contact-inner">
        <div className="reveal">
          <h2>
            <span className="section-index">{index}</span> {c.title}
          </h2>
          <p className="contact-lede">{c.lede}</p>
          <div className="cta">
            <a className="btn btn-primary" href="mailto:0x15b3f@gmail.com">
              {c.emailBtn}
            </a>
            <a className="btn" href="/assets/ismail-mohamed-cv.pdf" download="Ismail-Mohamed-CV.pdf">
              {c.cvBtn}
            </a>
            <a className="btn" href={c.rows[1].href} rel="noopener">
              {c.whatsappBtn}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const ORIGIN = 'https://0x15b3f.vercel.app';

/** Structured data for a project page: the work itself, and where it sits in the site. */
export function ProjectJsonLd({ lang, slug }: { lang: Locale; slug: string }) {
  const project = bySlug(slug);
  if (!project) return null;
  const c = projectCopy(project, lang);
  const home = lang === 'ar' ? '/ar/' : '/';
  const url = `${ORIGIN}${base(lang)}/projects/${project.slug}/`;
  const otherUrl = `${ORIGIN}${lang === 'ar' ? '' : '/ar'}/projects/${project.slug}/`;
  const person = lang === 'ar' ? 'إسماعيل محمد' : 'Ismail Mohamed';
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        name: `${c.title} — ${c.sub}`,
        description: c.body[0],
        url,
        inLanguage: lang === 'ar' ? 'ar' : 'en',
        author: { '@type': 'Person', name: person, url: `${ORIGIN}${home}` },
        keywords: c.chips.join(', '),
        image: project.card,
        workTranslation: { '@type': 'CreativeWork', url: otherUrl, inLanguage: lang === 'ar' ? 'en' : 'ar' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: lang === 'ar' ? 'الرئيسية' : 'Home', item: `${ORIGIN}${home}` },
          { '@type': 'ListItem', position: 2, name: copy[lang].work.title, item: `${ORIGIN}${base(lang)}/work/` },
          { '@type': 'ListItem', position: 3, name: c.title, item: url },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** The work index as a list, so search engines can read the set rather than guess it. */
export function WorkJsonLd({ lang }: { lang: Locale }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: lang === 'ar' ? 'أنظمة ومشاريع Laravel' : 'Laravel projects and systems',
    numberOfItems: projects.length,
    itemListElement: projects.map((project, i) => {
      const c = projectCopy(project, lang);
      return {
        '@type': 'ListItem',
        position: i + 1,
        name: c.title,
        url: `${ORIGIN}${base(lang)}/projects/${project.slug}/`,
      };
    }),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
