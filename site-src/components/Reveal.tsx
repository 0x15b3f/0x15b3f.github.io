'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    );

    items.forEach((el) => io.observe(el));

    const revealInView = () => {
      items.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in');
      });
    };

    const a = window.setTimeout(revealInView, 60);
    const b = window.setTimeout(revealInView, 1200);
    window.addEventListener('load', revealInView);

    return () => {
      io.disconnect();
      window.clearTimeout(a);
      window.clearTimeout(b);
      window.removeEventListener('load', revealInView);
    };
  }, [pathname]);

  return null;
}
