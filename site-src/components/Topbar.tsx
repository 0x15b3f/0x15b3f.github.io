'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { copy, base, type Locale } from '../data/copy';
import EyeMark from './EyeMark';

const stripLang = (p: string) => (p.startsWith('/ar/') ? p.slice(3) : p === '/ar' ? '/' : p);

export default function Topbar({ lang = 'en' }: { lang?: Locale }) {
  const t = copy[lang];
  const other: Locale = lang === 'ar' ? 'en' : 'ar';
  const pathname = usePathname() || '/';
  const [light, setLight] = useState(false);
  const [menu, setMenu] = useState(false);

  const clean = stripLang(pathname);
  const href = (p: string) => `${base(lang)}${p}` || '/';
  const otherHref = `${base(other)}${clean === '/' ? '/' : clean}` || '/';

  const items = [
    { path: '/services/', label: t.nav.services },
    { path: '/work/', label: t.nav.work },
    { path: '/articles/', label: t.nav.articles },
    { path: '/about/', label: t.nav.about },
    { path: '/contact/', label: t.nav.contact },
  ];

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [menu]);

  useEffect(() => {
    const root = document.documentElement;
    setLight(root.getAttribute('data-theme') === 'light');
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const follow = (event: MediaQueryListEvent) => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem('theme');
      } catch {
        /* storage can be blocked */
      }
      if (!saved) {
        const next = event.matches ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        setLight(next === 'light');
      }
    };
    media.addEventListener('change', follow);
    return () => media.removeEventListener('change', follow);
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    const meta = document.getElementById('theme-color');
    if (meta) meta.setAttribute('content', next === 'light' ? '#f9f7ff' : '#0b0a12');
    setLight(next === 'light');
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage can be blocked */
    }
  }

  const isActive = (p: string) => clean === p || (p !== '/' && clean.startsWith(p));

  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <a className="brand" href={href('/')} aria-label={t.footer.name}>
          <span className="brand-mark is-logo" aria-hidden="true">
            <EyeMark tile />
          </span>
          <span className="brand-text">{t.footer.name.split('·')[0].trim()}</span>
        </a>

        <nav className="nav" aria-label={t.navLabel}>
          {items.map((item) => (
            <a
              key={item.path}
              href={href(item.path)}
              className={isActive(item.path) ? 'is-current' : undefined}
              aria-current={isActive(item.path) ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar-actions">
          <button
            className="icon-btn theme-toggle"
            type="button"
            aria-label={t.themeLabel}
            aria-pressed={light ? 'true' : 'false'}
            onClick={toggle}
          >
            <svg className="i-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" />
            </svg>
            <svg className="i-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z" />
            </svg>
          </button>
          <a className="icon-btn lang-toggle" href={otherHref} aria-label={t.langLabel} hrefLang={other} title={t.langLabel}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="8.6" />
              <path d="M3.4 12h17.2" />
              <path d="M12 3.4c2.5 2.5 2.5 14.7 0 17.2" />
              <path d="M12 3.4c-2.5 2.5-2.5 14.7 0 17.2" />
            </svg>
          </a>
          <button
            className="icon-btn menu-btn"
            type="button"
            aria-label={menu ? t.closeMenu : t.openMenu}
            aria-expanded={menu ? 'true' : 'false'}
            aria-controls="site-menu"
            onClick={() => setMenu((v) => !v)}
          >
            <svg className="i-grid" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <rect x="3.6" y="3.6" width="6.4" height="6.4" rx="1.6" />
              <rect x="14" y="3.6" width="6.4" height="6.4" rx="1.6" />
              <rect x="3.6" y="14" width="6.4" height="6.4" rx="1.6" />
              <rect x="14" y="14" width="6.4" height="6.4" rx="1.6" />
            </svg>
            <svg className="i-close" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
            </svg>
          </button>
        </div>
      </div>

      <div className={`menu-sheet${menu ? ' is-open' : ''}`} id="site-menu" hidden={!menu}>
        <div className="menu-panel" role="dialog" aria-modal="true" aria-label={t.navLabel}>
          <ul>
            {items.map((item, i) => (
              <li key={item.path}>
                <a
                  className={isActive(item.path) ? 'menu-link is-current' : 'menu-link'}
                  href={href(item.path)}
                  aria-current={isActive(item.path) ? 'page' : undefined}
                  onClick={() => setMenu(false)}
                >
                  <span className="menu-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="menu-label">{item.label}</span>
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 5.5l6.5 6.5L9 18.5" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <button className="menu-backdrop" type="button" aria-label={t.closeMenu} onClick={() => setMenu(false)} />
      </div>
    </header>
  );
}
