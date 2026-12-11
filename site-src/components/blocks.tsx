import { copy, base, type Locale } from '../data/copy';
import { projects, projectCopy } from '../data/projects';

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
        return (
          <a
            className="card reveal"
            key={project.slug}
            href={`${base(lang)}/projects/${project.slug}/`}
            aria-label={`${t.work.cardLabel} ${c.title}`}
            style={{ '--d': `${i * 70}ms` } as React.CSSProperties}
          >
            <span className="card-media">
              <img src={project.card} alt={c.cardAlt} width={1400} height={875} decoding="async" />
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
        <div className="contact-links reveal" style={{ '--d': '80ms' } as React.CSSProperties}>
          {c.rows.map((row) => (
            <a
              className={`contact-link${row.download ? ' contact-link-cv' : ''}`}
              key={row.label}
              href={row.href}
              {...(row.external ? { rel: 'noopener' } : {})}
              {...(row.download ? { download: 'Ismail-Mohamed-CV.pdf' } : {})}
            >
              <span className="contact-label">{row.label}</span>
              <span className="contact-value">{row.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
