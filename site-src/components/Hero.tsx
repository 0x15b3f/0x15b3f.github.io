import { copy, base, type Locale } from '../data/copy';
import EyeMark from './EyeMark';

export default function Hero({ lang }: { lang: Locale }) {
  const t = copy[lang];
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow reveal" style={{ '--d': '60ms' } as React.CSSProperties}>
            {t.eyebrow}
          </p>
          <h1 className="reveal" style={{ '--d': '120ms' } as React.CSSProperties}>
            {lang === 'ar' ? 'إسماعيل محمد' : 'Ismail Mohamed'}
          </h1>
          <p className="lede reveal" style={{ '--d': '200ms' } as React.CSSProperties}>
            {t.lede}
          </p>
          <p className="stackline reveal" style={{ '--d': '260ms' } as React.CSSProperties}>
            {t.stackline}
          </p>
          <div className="cta reveal" style={{ '--d': '320ms' } as React.CSSProperties}>
            <a className="btn btn-primary" href="/assets/ismail-mohamed-cv.pdf" download="Ismail-Mohamed-CV.pdf">
              <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3.5v11" />
                <path d="M7.5 10.5 12 15l4.5-4.5" />
                <path d="M4.5 19.5h15" />
              </svg>
              {t.heroCta.cv}
            </a>
            <a className="btn" href="https://github.com/0x15b3f" rel="me">
              {t.heroCta.github}
            </a>
            <a className="btn" href="mailto:0x15b3f@gmail.com">
              {t.heroCta.email}
            </a>
          </div>
        </div>

        <figure className="portrait reveal" style={{ '--d': '260ms' } as React.CSSProperties}>
          <div className="portrait-stage">
          <svg className="portrait-gear" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
            <g className="portrait-gear-spin">
              <circle cx="200" cy="200" r="176" className="g-ring g-ring-1" />
              <circle cx="200" cy="200" r="138" className="g-ring g-ring-2" />
              <circle cx="200" cy="200" r="100" className="g-ring g-ring-3" />
              {Array.from({ length: 36 }).map((_, i) => (
                <rect
                  key={`t${i}`}
                  x="194"
                  y="0"
                  width="13"
                  height="34"
                  rx="3"
                  className="g-tooth"
                  transform={`rotate(${(360 / 36) * i} 200 200)`}
                />
              ))}
              {Array.from({ length: 18 }).map((_, i) => (
                <circle
                  key={`d${i}`}
                  cx="200"
                  cy="58"
                  r="3.4"
                  className="g-dot"
                  transform={`rotate(${(360 / 18) * i} 200 200)`}
                />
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
              alt={t.portraitAlt}
            />
          </div>
          </div>
          <figcaption>
            <span className="dot" aria-hidden="true" />
            {t.portraitNote}
          </figcaption>
        </figure>
      </div>

      <div className="wrap">
        <div className="stats reveal" style={{ '--d': '420ms' } as React.CSSProperties}>
          {t.stats.map((stat) => (
            <div className="stat" key={stat.num}>
              <span className="stat-num">{stat.num}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
