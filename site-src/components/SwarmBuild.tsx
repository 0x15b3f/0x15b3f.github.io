'use client';

/**
 * agent-swarm-build (MIT, agentic-build.lenvio.dev): a crew of agent cursors
 * frames and fills the real markup in front of you.
 *
 * Each section gets its own short build, started when that section comes into
 * view, so the page is built as you scroll instead of being swept in one go.
 * A section that has been built never rebuilds, the whole thing plays once per
 * browser session, and a small button replays it.
 */
import { useCallback, useEffect, useRef, useState } from 'react';

type SwarmApi = {
  start: (options: Record<string, unknown>) => unknown;
  replay?: (options: Record<string, unknown>) => unknown;
  skip?: () => void;
  destroy?: () => void;
};
declare global {
  interface Window {
    AgentSwarm?: SwarmApi;
  }
}

const KEY = 'swarm-build-played';
const COLORS = ['#7257ff', '#9a86ff', '#8b74ff', '#b9a9ff', '#c9bcff', '#6d5bd0'];

const BASE = {
  once: false,
  speed: 1.5,
  typing: true,
  drag: true,
  think: false,
  summary: false,
  rulers: true,
  labels: 'active',
  colors: COLORS,
  hud: false,
  touring: false,
  roam: false,
  returnToTop: false,
  prologue: 0,
  delay: 0,
};

const ICON = (
  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M2.6 8a5.4 5.4 0 1 0 1.7-3.9" />
    <path d="M2.6 2.6v3h3" />
  </svg>
);

export default function SwarmBuild() {
  const [showReplay, setShowReplay] = useState(false);
  const [arabic, setArabic] = useState(false);
  const started = useRef<Set<Element>>(new Set());
  const observer = useRef<IntersectionObserver | null>(null);
  const phone = useRef(false);

  const play = useCallback((el: HTMLElement) => {
    if (started.current.has(el)) return;
    started.current.add(el);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* private mode: just play */
    }
    setShowReplay(true);

    const run = () => {
      try {
        window.AgentSwarm?.start({
          ...BASE,
          root: el,
          agents: phone.current ? 4 : 6,
          join: 1,
          duration: 2600,
          mobileDuration: 2200,
        });
      } catch {
        /* decoration only: never break the page for it */
      }
    };

    if (window.AgentSwarm) {
      run();
      return;
    }

    const existing = document.getElementById('swarm-build-lib') as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', run, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.id = 'swarm-build-lib';
    script.src = '/vendor/agent-swarm-build.min.js';
    script.async = true;
    script.addEventListener('load', run, { once: true });
    document.body.appendChild(script);
  }, []);

  const observeAll = useCallback(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section'));
    if (!sections.length) return;
    observer.current?.disconnect();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          play(el);
        }
      },
      { rootMargin: '160px 0px 160px 0px', threshold: 0.01 },
    );
    sections.forEach((section) => io.observe(section));
    observer.current = io;
  }, [play]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // The intro belongs to the landing page; subpages stay quiet.
    const path = window.location.pathname.replace(/\/+$/, '');
    if (path !== '' && path !== '/ar') return;

    setArabic((document.documentElement.lang || '').toLowerCase().startsWith('ar'));
    phone.current = window.matchMedia('(max-width: 700px)').matches;

    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === '1';
    } catch {
      seen = false;
    }
    if (seen) {
      setShowReplay(true);
      return;
    }

    // The home page opens with its own loader; let it clear before the build.
    const delay = document.querySelector('.loader') ? 1650 : 0;
    const timer = window.setTimeout(observeAll, delay);
    return () => {
      window.clearTimeout(timer);
      observer.current?.disconnect();
    };
  }, [observeAll]);

  const replay = useCallback(() => {
    try {
      window.AgentSwarm?.skip?.();
    } catch {
      /* nothing running */
    }
    started.current = new Set();
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    observeAll();
  }, [observeAll]);

  if (!showReplay) return null;

  const label = arabic ? 'أعد تشغيل البناء' : 'Replay the build';

  return (
    <button type="button" className="swarm-replay" onClick={replay} aria-label={label} title={label}>
      {ICON}
    </button>
  );
}
