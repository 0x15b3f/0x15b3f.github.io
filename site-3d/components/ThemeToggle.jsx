'use client';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('theme');
    const saved = window.localStorage.getItem('pv-theme');
    const next = q === 'light' || q === 'dark' ? q : (saved === 'light' ? 'light' : 'dark');
    document.documentElement.dataset.pvTheme = next;
    setTheme(next);
    window.dispatchEvent(new CustomEvent('pvtheme', { detail: next }));
  }, []);

  const flip = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.pvTheme = next;
    window.localStorage.setItem('pv-theme', next);
    setTheme(next);
    window.dispatchEvent(new CustomEvent('pvtheme', { detail: next }));
  };

  return (
    <button type="button" className="pv-theme" onClick={flip} aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {theme === 'light'
          ? <><circle cx="12" cy="12" r="4.2" /><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" /></>
          : <path d="M20.5 14.3A8.6 8.6 0 0 1 9.7 3.5 8.7 8.7 0 1 0 20.5 14.3Z" />}
      </svg>
      <span>{theme === 'light' ? 'Light' : 'Dark'}</span>
    </button>
  );
}
