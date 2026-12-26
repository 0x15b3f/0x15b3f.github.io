import { projects } from '../../data/projects';
import Orbits from '../../components/Orbits';
import EyeMark from '../../components/EyeMark';
import Loader from '../../components/Loader';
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
                src="/assets/ismail-800.jpg"
                srcSet="/assets/ismail-400.jpg 400w, /assets/ismail-800.jpg 800w"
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

        <div className="wrap">
          <div className="stats reveal" style={{ '--d': '420ms' } as React.CSSProperties}>
            <div className="stat">
              <span className="stat-num">2022</span>
              <span className="stat-label">writing PHP and Laravel for real users, not demos</span>
            </div>
            <div className="stat">
              <span className="stat-num">109</span>
              <span className="stat-label">automated tests across the five systems below</span>
            </div>
            <div className="stat">
              <span className="stat-num">450+</span>
              <span className="stat-label">listings live on the Tera directory</span>
            </div>
          </div>
        </div>
      </section>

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
              const actions = c.links.filter((l) => l.external && /^https?:/.test(l.href));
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
                  {actions.length > 0 && (
                    <span className="card-actions">
                      {actions.map((l) => (
                        <a
                          key={l.href}
                          className="card-action"
                          href={l.href}
                          aria-label={l.label}
                          title={l.label}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {/github\.com/.test(l.href) ? <IconGithub /> : <IconExternal />}
                        </a>
                      ))}
                    </span>
                  )}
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

          <div className="core-stack reveal"><div className="core-stack-bar"><span className="core-stack-dot" aria-hidden="true"></span><span className="core-stack-dot" aria-hidden="true"></span><span className="core-stack-dot" aria-hidden="true"></span><span className="core-stack-file">core-stack.ts</span><span className="core-stack-state">READY</span></div><pre className="core-stack-code" dir="ltr"><code><span className="c">{'// what I build with'}</span>{'\n'}<span className="k">const</span> <span className="n">stack</span>{' = {'}{'\n'}{'  '}<span className="p">backend</span>{': '}<span className="s">{"'Laravel 12'"}</span>{','}{'\n'}{'  '}<span className="p">web</span>{': '}<span className="s">{"'Next.js'"}</span>{','}{'\n'}{'  '}<span className="p">systems</span>{': '}<span className="s">{"'Rust'"}</span>{','}{'\n'}{'  '}<span className="p">mobile</span>{': '}<span className="s">{"'Flutter'"}</span>{','}{'\n'}{'};'}{'\n'}<span className="c">{'// tested, shipped, documented'}</span></code></pre><ul className="core-stack-logos"><li className="core-stack-logo"><svg viewBox="0 0 24 24" role="img" aria-hidden="true" focusable="false"><path d="M23.642 5.43a.364.364 0 01.014.1v5.149c0 .135-.073.26-.189.326l-4.323 2.49v4.934a.378.378 0 01-.188.326L9.93 23.949a.316.316 0 01-.066.027c-.008.002-.016.008-.024.01a.348.348 0 01-.192 0c-.011-.002-.02-.008-.03-.012-.02-.008-.042-.014-.062-.025L.533 18.755a.376.376 0 01-.189-.326V2.974c0-.033.005-.066.014-.098.003-.012.01-.02.014-.032a.369.369 0 01.023-.058c.004-.013.015-.022.023-.033l.033-.045c.012-.01.025-.018.037-.027.014-.012.027-.024.041-.034H.53L5.043.05a.375.375 0 01.375 0L9.93 2.647h.002c.015.01.027.021.04.033l.038.027c.013.014.02.03.033.045.008.011.02.021.025.033.01.02.017.038.024.058.003.011.01.021.013.032.01.031.014.064.014.098v9.652l3.76-2.164V5.527c0-.033.004-.066.013-.098.003-.01.01-.02.013-.032a.487.487 0 01.024-.059c.007-.012.018-.02.025-.033.012-.015.021-.03.033-.043.012-.012.025-.02.037-.028.014-.01.026-.023.041-.032h.001l4.513-2.598a.375.375 0 01.375 0l4.513 2.598c.016.01.027.021.042.031.012.01.025.018.036.028.013.014.022.03.034.044.008.012.019.021.024.033.011.02.018.04.024.06.006.01.012.021.015.032zm-.74 5.032V6.179l-1.578.908-2.182 1.256v4.283zm-4.51 7.75v-4.287l-2.147 1.225-6.126 3.498v4.325zM1.093 3.624v14.588l8.273 4.761v-4.325l-4.322-2.445-.002-.003H5.04c-.014-.01-.025-.021-.04-.031-.011-.01-.024-.018-.035-.027l-.001-.002c-.013-.012-.021-.025-.031-.04-.01-.011-.021-.022-.028-.036h-.002c-.008-.014-.013-.031-.02-.047-.006-.016-.014-.027-.018-.043a.49.49 0 01-.008-.057c-.002-.014-.006-.027-.006-.041V5.789l-2.18-1.257zM5.23.81L1.47 2.974l3.76 2.164 3.758-2.164zm1.956 13.505l2.182-1.256V3.624l-1.58.91-2.182 1.255v9.435zm11.581-10.95l-3.76 2.163 3.76 2.163 3.759-2.164zm-.376 4.978L16.21 7.087 14.63 6.18v4.283l2.182 1.256 1.58.908zm-8.65 9.654l5.514-3.148 2.756-1.572-3.757-2.163-4.323 2.489-3.941 2.27z" fill="#FF2D20"  /></svg><span>Laravel</span></li><li className="core-stack-logo"><svg viewBox="0 0 24 24" role="img" aria-hidden="true" focusable="false"><path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z" fill="currentColor"  /></svg><span>Next.js</span></li><li className="core-stack-logo"><svg viewBox="0 0 24 24" role="img" aria-hidden="true" focusable="false"><path d="M23.8346 11.7033l-1.0073-.6236a13.7268 13.7268 0 00-.0283-.2936l.8656-.8069a.3483.3483 0 00-.1154-.578l-1.1066-.414a8.4958 8.4958 0 00-.087-.2856l.6904-.9587a.3462.3462 0 00-.2257-.5446l-1.1663-.1894a9.3574 9.3574 0 00-.1407-.2622l.49-1.0761a.3437.3437 0 00-.0274-.3361.3486.3486 0 00-.3006-.154l-1.1845.0416a6.7444 6.7444 0 00-.1873-.2268l.2723-1.153a.3472.3472 0 00-.417-.4172l-1.1532.2724a14.0183 14.0183 0 00-.2278-.1873l.0415-1.1845a.3442.3442 0 00-.49-.328l-1.076.491c-.0872-.0476-.1742-.0952-.2623-.1407l-.1903-1.1673A.3483.3483 0 0016.256.955l-.9597.6905a8.4867 8.4867 0 00-.2855-.086l-.414-1.1066a.3483.3483 0 00-.5781-.1154l-.8069.8666a9.2936 9.2936 0 00-.2936-.0284L12.2946.1683a.3462.3462 0 00-.5892 0l-.6236 1.0073a13.7383 13.7383 0 00-.2936.0284L9.9803.3374a.3462.3462 0 00-.578.1154l-.4141 1.1065c-.0962.0274-.1903.0567-.2855.086L7.744.955a.3483.3483 0 00-.5447.2258L7.009 2.348a9.3574 9.3574 0 00-.2622.1407l-1.0762-.491a.3462.3462 0 00-.49.328l.0416 1.1845a7.9826 7.9826 0 00-.2278.1873L3.8413 3.425a.3472.3472 0 00-.4171.4171l.2713 1.1531c-.0628.075-.1255.1509-.1863.2268l-1.1845-.0415a.3462.3462 0 00-.328.49l.491 1.0761a9.167 9.167 0 00-.1407.2622l-1.1662.1894a.3483.3483 0 00-.2258.5446l.6904.9587a13.303 13.303 0 00-.087.2855l-1.1065.414a.3483.3483 0 00-.1155.5781l.8656.807a9.2936 9.2936 0 00-.0283.2935l-1.0073.6236a.3442.3442 0 000 .5892l1.0073.6236c.008.0982.0182.1964.0283.2936l-.8656.8079a.3462.3462 0 00.1155.578l1.1065.4141c.0273.0962.0567.1914.087.2855l-.6904.9587a.3452.3452 0 00.2268.5447l1.1662.1893c.0456.088.0922.1751.1408.2622l-.491 1.0762a.3462.3462 0 00.328.49l1.1834-.0415c.0618.0769.1235.1528.1873.2277l-.2713 1.1541a.3462.3462 0 00.4171.4161l1.153-.2713c.075.0638.151.1255.2279.1863l-.0415 1.1845a.3442.3442 0 00.49.327l1.0761-.49c.087.0486.1741.0951.2622.1407l.1903 1.1662a.3483.3483 0 00.5447.2268l.9587-.6904a9.299 9.299 0 00.2855.087l.414 1.1066a.3452.3452 0 00.5781.1154l.8079-.8656c.0972.0111.1954.0203.2936.0294l.6236 1.0073a.3472.3472 0 00.5892 0l.6236-1.0073c.0982-.0091.1964-.0183.2936-.0294l.8069.8656a.3483.3483 0 00.578-.1154l.4141-1.1066a8.4626 8.4626 0 00.2855-.087l.9587.6904a.3452.3452 0 00.5447-.2268l.1903-1.1662c.088-.0456.1751-.0931.2622-.1407l1.0762.49a.3472.3472 0 00.49-.327l-.0415-1.1845a6.7267 6.7267 0 00.2267-.1863l1.1531.2713a.3472.3472 0 00.4171-.416l-.2713-1.1542c.0628-.0749.1255-.1508.1863-.2278l1.1845.0415a.3442.3442 0 00.328-.49l-.49-1.076c.0475-.0872.0951-.1742.1407-.2623l1.1662-.1893a.3483.3483 0 00.2258-.5447l-.6904-.9587.087-.2855 1.1066-.414a.3462.3462 0 00.1154-.5781l-.8656-.8079c.0101-.0972.0202-.1954.0283-.2936l1.0073-.6236a.3442.3442 0 000-.5892zm-6.7413 8.3551a.7138.7138 0 01.2986-1.396.714.714 0 11-.2997 1.396zm-.3422-2.3142a.649.649 0 00-.7715.5l-.3573 1.6685c-1.1035.501-2.3285.7795-3.6193.7795a8.7368 8.7368 0 01-3.6951-.814l-.3574-1.6684a.648.648 0 00-.7714-.499l-1.473.3158a8.7216 8.7216 0 01-.7613-.898h7.1676c.081 0 .1356-.0141.1356-.088v-2.536c0-.074-.0536-.0881-.1356-.0881h-2.0966v-1.6077h2.2677c.2065 0 1.1065.0587 1.394 1.2088.0901.3533.2875 1.5044.4232 1.8729.1346.413.6833 1.2381 1.2685 1.2381h3.5716a.7492.7492 0 00.1296-.0131 8.7874 8.7874 0 01-.8119.9526zM6.8369 20.024a.714.714 0 11-.2997-1.396.714.714 0 01.2997 1.396zM4.1177 8.9972a.7137.7137 0 11-1.304.5791.7137.7137 0 011.304-.579zm-.8352 1.9813l1.5347-.6824a.65.65 0 00.33-.8585l-.3158-.7147h1.2432v5.6025H3.5669a8.7753 8.7753 0 01-.2834-3.348zm6.7343-.5437V8.7836h2.9601c.153 0 1.0792.1772 1.0792.8697 0 .575-.7107.7815-1.2948.7815zm10.7574 1.4862c0 .2187-.008.4363-.0243.651h-.9c-.09 0-.1265.0586-.1265.1477v.413c0 .973-.5487 1.1846-1.0296 1.2382-.4576.0517-.9648-.1913-1.0275-.4717-.2704-1.5186-.7198-1.8436-1.4305-2.4034.8817-.5599 1.799-1.386 1.799-2.4915 0-1.1936-.819-1.9458-1.3769-2.3153-.7825-.5163-1.6491-.6195-1.883-.6195H5.4682a8.7651 8.7651 0 014.907-2.7699l1.0974 1.151a.648.648 0 00.9182.0213l1.227-1.1743a8.7753 8.7753 0 016.0044 4.2762l-.8403 1.8982a.652.652 0 00.33.8585l1.6178.7188c.0283.2875.0425.577.0425.8717zm-9.3006-9.5993a.7128.7128 0 11.984 1.0316.7137.7137 0 01-.984-1.0316zm8.3389 6.71a.7107.7107 0 01.9395-.3625.7137.7137 0 11-.9405.3635z" fill="#DEA584"  /></svg><span>Rust</span></li><li className="core-stack-logo"><svg viewBox="0 0 24 24" role="img" aria-hidden="true" focusable="false"><path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z" fill="#4FC3F7"  /></svg><span>Flutter</span></li></ul></div>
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
              Since 2022 I&apos;ve taken projects from schema to deployment: database design, API,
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
                <dd>2022, freelance and client projects</dd>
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
          <div className="contact-links reveal" style={{ '--d': '80ms' } as React.CSSProperties}>
            <a className="contact-link" href={`mailto:${EMAIL}`}>
              <span className="contact-label">Email</span>
              <span className="contact-value">{EMAIL}</span>
            </a>
            <a className="contact-link" href={WHATSAPP} rel="noopener">
              <span className="contact-label">WhatsApp</span>
              <span className="contact-value">+20 101 628 3173</span>
            </a>
            <a className="contact-link" href="https://github.com/0x15b3f" rel="me noopener">
              <span className="contact-label">GitHub</span>
              <span className="contact-value">github.com/0x15b3f</span>
            </a>
            <a className="contact-link" href="https://facebook.com/0x15b3f" rel="me noopener">
              <span className="contact-label">Facebook</span>
              <span className="contact-value">facebook.com/0x15b3f</span>
            </a>
            <a
              className="contact-link contact-link-cv"
              href="/assets/ismail-mohamed-cv.pdf"
              download="Ismail-Mohamed-CV.pdf"
            >
              <span className="contact-label">CV</span>
              <span className="contact-value">Download the PDF</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
