import { copy } from '../../data/copy';
import { projects } from '../../data/projects';
import { img } from '../../lib/cdn';
import Orbits from '../../components/Orbits';
import EyeMark from '../../components/EyeMark';
import Loader from '../../components/Loader';
import StatCards from '../../components/StatCards';
import Stage from '../../components/Stage';
import { START_YEAR } from '../../lib/site';
import { IconExternal, IconGithub } from '../../components/icons';

const EMAIL = '0x15b3f@gmail.com';
const WHATSAPP =
  'https://wa.me/201016283173?text=Hi+Ismail%2C+I+found+your+site+and+wanted+to+get+in+touch.';

const moreWork: { name: string; desc: string; href?: string }[] = [
  {
    name: 'Sakan Al-Amen',
    desc: 'Student housing platform: verified units, booking requests, owner and admin approval, then a contract signed by both sides. Laravel 12, Blade, MySQL.',
  },
  {
    name: 'CareHub',
    desc: 'A 36-page healthcare design rebuilt as a Laravel 12 app on a supplied database schema, with working authentication. Laravel 12, Blade, MySQL.',
  },
  {
    name: 'YouTube pipeline',
    desc: 'Topic to finished video: script, voice, stock images and an FFmpeg render, with Python doing the heavy steps and Laravel queues plus n8n running the sequence.',
  },
  {
    name: 'ICPC 2026 solver',
    desc: 'Toolkit for the Huawei-sponsored optimisation problem on Codeforces 2291: instance parser, scoring through the official checker, and a C++ solver that submitted 854.191.',
  },
  {
    name: 'Products CRUD',
    desc: 'A Livewire table with live search, pagination, modal create and edit forms and a dark mode toggle. Laravel 12, Livewire, Tailwind.',
    href: 'https://github.com/0x15b3f/livewire-crud-product',
  },
];

export default function Home() {
  return (
    <>
      <Loader />
      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow reveal" style={{ '--d': '60ms' } as React.CSSProperties}>
              Software engineer · Dakahlia, Egypt
            </p>
            <h1 className="reveal" style={{ '--d': '120ms' } as React.CSSProperties}>
              Ismail Mohamed
            </h1>
            <p className="lede reveal" style={{ '--d': '200ms' } as React.CSSProperties}>
              I build Laravel systems that businesses actually run on: invoicing, stock, orders
              and roles, with REST APIs for Flutter clients and the tests that keep the numbers
              right.
            </p>
            <p className="stackline reveal" style={{ '--d': '260ms' } as React.CSSProperties}>
              PHP · Laravel 12 · Livewire · MySQL · REST APIs · Flutter
            </p>
            <div className="cta reveal" style={{ '--d': '320ms' } as React.CSSProperties}>
              <a
                className="btn btn-primary"
                href="/assets/ismail-mohamed-cv.pdf"
                download="Ismail-Mohamed-CV.pdf"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3.5v11" />
                  <path d="M7.5 10.5 12 15l4.5-4.5" />
                  <path d="M4.5 19.5h15" />
                </svg>
                Download CV
              </a>
              <a className="btn" href="https://github.com/0x15b3f" rel="me">
                GitHub
              </a>
              <a className="btn" href={`mailto:${EMAIL}`}>
                Email
              </a>
            </div>
          </div>

          <figure className="portrait reveal" style={{ '--d': '260ms' } as React.CSSProperties}>
            <div className="portrait-stage">
            <div className="portrait-media">
            <svg className="portrait-gear" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
              <g className="portrait-gear-spin">
                <circle cx="200" cy="200" r="176" className="g-ring g-ring-1" />
                <circle cx="200" cy="200" r="138" className="g-ring g-ring-2" />
                <circle cx="200" cy="200" r="100" className="g-ring g-ring-3" />
                {Array.from({ length: 36 }).map((_, i) => (
                  <rect key={`t${i}`} x="194" y="0" width="13" height="34" rx="3" className="g-tooth" transform={`rotate(${(360 / 36) * i} 200 200)`} />
                ))}
                {Array.from({ length: 18 }).map((_, i) => (
                  <circle key={`d${i}`} cx="200" cy="58" r="3.4" className="g-dot" transform={`rotate(${(360 / 18) * i} 200 200)`} />
                ))}
              </g>
            </svg>
            <span className="portrait-mark" aria-hidden="true">
              <EyeMark />
            </span>
            <div className="portrait-frame">
              <img
                src={img('/assets/ismail-800.jpg')}
                srcSet={`${img('/assets/ismail-400.jpg')} 400w, ${img('/assets/ismail-800.jpg')} 800w`}
                sizes="(min-width: 1000px) 400px, (min-width: 760px) 34vw, (min-width: 420px) 70vw, 82vw"
                width={800}
                height={1000}
                fetchPriority="high"
                decoding="async"
                alt="Ismail Mohamed, black and white portrait with arms crossed"
              />
            </div>
            <Orbits />
            </div>
            <figcaption>
              <span className="dot" aria-hidden="true" />
              Open to backend work
            </figcaption>
          </div>
        </figure>
        </div>

        <StatCards lang="en" />
      </section>

      <Stage />

      <section className="section" id="work">
        <div className="wrap">
          <header className="section-head reveal">
            <h2>
              
              <span className="sec-icon sec-icon-work" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3.6 21 8.2 12 12.8 3 8.2Z" /><path d="M3 12.4 12 17l9-4.6" /><path d="M3 16.4 12 21l9-4.6" /></svg></span>
              <span className="section-index">01</span> Selected work
            </h2>
            <p className="section-note">
              Six systems I designed and built. Client work stays private, so the links are the
              ones that can be opened.
            </p>
          </header>

          <div className="cards">
            {projects.map((project, i) => {
              const c = project.copy.en;
              const action = project.cardLink;
              return (
                <div className="card-shell" key={project.slug}>
                  <a
                    className="card reveal"
                    href={`/projects/${project.slug}/`}
                    style={{ '--d': `${i * 70}ms` } as React.CSSProperties}
                  >
                    <span className="card-media">
                      <img
                        src={project.card}
                        alt={c.cardAlt}
                        width={1400}
                        height={875}
                        loading="lazy"
                        decoding="async"
                      />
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
                        aria-label={action.label.en}
                        title={action.label.en}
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

          <div className="more reveal">
            <h3 className="more-title">More work</h3>
            <ul className="more-list">
              {moreWork.map((item) => (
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
              Most of these are private repos. The public ones are on{' '}
              <a href="https://github.com/0x15b3f?tab=repositories" rel="noopener">
                github.com/0x15b3f
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="stack">
        <div className="wrap">
          <header className="section-head reveal">
            <h2>
              
              <span className="sec-icon sec-icon-stack" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3.4" y="3.4" width="7" height="7" rx="1.6" /><rect x="13.6" y="3.4" width="7" height="7" rx="1.6" /><rect x="3.4" y="13.6" width="7" height="7" rx="1.6" /><path d="M14 17h6M17 14v6" /></svg></span>
              <span className="section-index">02</span> Stack
            </h2>
            <p className="section-note">What I reach for, in the order I reach for it.</p>
          </header>

          <div className="stack-grid">
            {copy.en.stack.groups.map((group) => (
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

      <section className="section" id="about">
        <div className="wrap about-grid">
          <header className="section-head section-head-inline">
            <h2>
              
              <span className="sec-icon sec-icon-about" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8.4" r="3.6" /><path d="M4.8 20.2c.6-3.6 3.6-5.6 7.2-5.6s6.6 2 7.2 5.6" /></svg></span>
              <span className="section-index">03</span> About
            </h2>
          </header>
          <div className="about-copy reveal">
            <p>
              I work in PHP and Laravel, mostly on business software where the rules matter:
              invoices that have to add up, stock that has to balance, roles that must not leak.
              Since {START_YEAR} I&apos;ve taken projects from schema to deployment: database design, API,
              admin panel, tests, security review. When the job needs a phone app, I build the
              Flutter client too.
            </p>
            <p>
              I also teach programming and artificial intelligence to preparatory and secondary
              students at iWeb, which is the fastest way to find out whether you really understand
              something. When there&apos;s a contest worth entering, I enter it.
            </p>
            <dl className="facts">
              <div>
                <dt>Based in</dt>
                <dd>Dakahlia, Egypt</dd>
              </div>
              <div>
                <dt>Working since</dt>
                <dd>{START_YEAR}, freelance and client projects</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>
                  MET Academy, Information Systems (2020–2024) · ITI software engineering courses
                  (2022–2024)
                </dd>
              </div>
              <div>
                <dt>Teaching</dt>
                <dd>Programming and AI instructor at iWeb, 2026 to now</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section section-contact" id="contact">
        <div className="wrap contact-inner">
          <div className="reveal">
            <h2>
              
              <span className="sec-icon sec-icon-contact" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2.8" y="5.2" width="18.4" height="13.6" rx="2.4" /><path d="m3.6 7.4 8.4 6 8.4-6" /></svg></span>
              <span className="section-index">04</span> Get in touch
            </h2>
            <p className="contact-lede">
              Open to backend work: a Laravel build from scratch, an API for a mobile app, or
              taking an existing system the rest of the way. Email or WhatsApp is the fastest way
              to reach me.
            </p>
            <div className="cta">
              <a className="btn btn-primary" href={`mailto:${EMAIL}`}>
                Email me
              </a>
              <a
                className="btn"
                href="/assets/ismail-mohamed-cv.pdf"
                download="Ismail-Mohamed-CV.pdf"
              >
                Download CV
              </a>
              <a className="btn" href={WHATSAPP} rel="noopener">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
