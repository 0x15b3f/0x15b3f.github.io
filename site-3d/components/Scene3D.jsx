'use client';
import { useEffect, useRef, useState } from 'react';

export default function Scene3D({ shot = 'hero', rtl = false, className = '' }) {
  const ref = useRef(null);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const read = () => (document.documentElement.dataset.pvTheme === 'light' ? 'light' : 'dark');
    setTheme(read());
    const onTheme = (e) => setTheme(e.detail === 'light' ? 'light' : 'dark');
    window.addEventListener('pvtheme', onTheme);
    return () => window.removeEventListener('pvtheme', onTheme);
  }, []);

  useEffect(() => {
    let api;
    let io;
    let cancelled = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    import('./scene3d.js').then(({ initScene }) => {
      if (cancelled || !ref.current) return;
      api = initScene(ref.current, { shot, rtl, reduced, theme });
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(([e]) => api && api.setVisible(e.isIntersecting), { rootMargin: '120px' });
        io.observe(ref.current);
      }
    });
    return () => { cancelled = true; if (io) io.disconnect(); if (api) api.dispose(); };
  }, [shot, rtl, theme]);

  return <canvas ref={ref} className={`pv-gl ${className}`} aria-hidden="true" />;
}
