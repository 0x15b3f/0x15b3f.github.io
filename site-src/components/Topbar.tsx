'use client';

import { useEffect, useState } from 'react';

export default function Topbar() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const current = root.getAttribute('data-theme') === 'light';
    setLight(current);
    const meta = document.getElementById('theme-color');
    if (meta) meta.setAttribute('content', current ? '#fbf9f5' : '#0a0d11');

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
    if (meta) meta.setAttribute('content', next === 'light' ? '#fbf9f5' : '#0a0d11');
    setLight(next === 'light');
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage can be blocked */
    }
  }

  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <a className="brand" href="/#top" aria-label="Ismail Mohamed, back to top">
          <span className="brand-mark" aria-hidden="true">
            IM
          </span>
          <span className="brand-text">Ismail Mohamed</span>
        </a>

        <nav className="nav" aria-label="Sections">
          <a href="/#work">Work</a>
          <a href="/#stack">Stack</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
        </nav>

        <div className="topbar-actions">
          <button
            className="icon-btn theme-toggle"
            type="button"
            aria-label="Switch theme"
            aria-pressed={light ? 'true' : 'false'}
            onClick={toggle}
          >
            <svg
              className="i-sun"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" />
            </svg>
            <svg
              className="i-moon"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z" />
            </svg>
          </button>
          <a
            className="btn btn-primary btn-sm"
            href="/assets/ismail-mohamed-cv.pdf"
            download="Ismail-Mohamed-CV.pdf"
          >
            <span className="btn-label">Download CV</span>
            <span className="btn-label-sm">CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}
