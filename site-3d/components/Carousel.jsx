'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

export default function Carousel({ items, startOpen = false }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const touch = useRef(null);
  const n = items.length;
  const go = useCallback((d) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    if (startOpen) setOpen(true);
  }, [startOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (!open) return;
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  const swipe = (setter) => ({
    onTouchStart: (e) => { touch.current = e.touches[0].clientX; },
    onTouchEnd: (e) => {
      if (touch.current == null) return;
      const dx = e.changedTouches[0].clientX - touch.current;
      if (Math.abs(dx) > 40) { setter(dx < 0 ? 1 : -1); }
      touch.current = null;
    }
  });

  return (
    <div className="pv-carousel">
      <div className="pv-carousel-viewport" {...swipe(go)}>
        <button className="pv-arrow pv-arrow-l" onClick={() => go(-1)} aria-label="Previous">‹</button>
        <div className="pv-slides" style={{ transform: `translateX(${-i * 100}%)` }}>
          {items.map((it, k) => (
            <figure className="pv-slide" key={it.src}>
              <button className="pv-shot" onClick={() => { setI(k); setOpen(true); }} aria-label={`Open ${it.title}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.src} alt={it.title} loading="lazy" />
              </button>
              <figcaption><b>{it.title}</b><span>{it.label}</span></figcaption>
            </figure>
          ))}
        </div>
        <button className="pv-arrow pv-arrow-r" onClick={() => go(1)} aria-label="Next">›</button>
      </div>
      <div className="pv-dots">
        {items.map((it, k) => (
          <button key={it.src} className={k === i ? 'is-on' : ''} onClick={() => setI(k)} aria-label={`Go to ${it.title}`} />
        ))}
      </div>

      {open && (
        <div className="pv-lightbox" role="dialog" aria-modal="true" {...swipe(go)}>
          <button className="pv-lb-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
          <button className="pv-lb-nav pv-lb-prev" onClick={() => go(-1)} aria-label="Previous">‹</button>
          <div className="pv-lb-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={items[i].src} alt={items[i].title} />
            <div className="pv-lb-meta"><b>{items[i].title}</b><span>{items[i].label}</span><em>{i + 1} / {n}</em></div>
          </div>
          <button className="pv-lb-nav pv-lb-next" onClick={() => go(1)} aria-label="Next">›</button>
        </div>
      )}
    </div>
  );
}
