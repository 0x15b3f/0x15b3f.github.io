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

    // Every section gets a small "agent" cursor that moves in when the section
    // appears, places something, clicks and leaves. Decorative only.
    const NAMES = ['agent-1', 'agent-2', 'agent-3'];
    const ARROW = '<svg viewBox="0 0 24 24"><path d="M4 2.5 20 11l-6.6 1.9L10.6 20z"/></svg>';
    const hosts = Array.from(
      document.querySelectorAll<HTMLElement>('main section, main footer, body > footer'),
    );
    const injected: HTMLElement[] = [];
    const hostIO =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  (entry.target as HTMLElement).classList.add('is-in');
                  hostIO!.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.1 },
          )
        : null;

    hosts.forEach((host, i) => {
      if (host.querySelector('.agent-cursor')) return;
      host.classList.add('agent-host');
      const cursor = document.createElement('span');
      cursor.className = `agent-cursor agent-${(i % 3) + 1}`;
      cursor.setAttribute('aria-hidden', 'true');
      cursor.innerHTML =
        ARROW +
        `<span class="agent-tag">${NAMES[i % 3]}</span>` +
        '<span class="agent-ghost"></span>' +
        '<span class="agent-ring"></span>';
      host.appendChild(cursor);
      injected.push(cursor);
      if (hostIO) hostIO.observe(host);
      else host.classList.add('is-in');
    });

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
      hostIO?.disconnect();
      injected.forEach((el) => el.remove());
      window.clearTimeout(a);
      window.clearTimeout(b);
      window.removeEventListener('load', revealInView);
    };
  }, [pathname]);

  return null;
}
