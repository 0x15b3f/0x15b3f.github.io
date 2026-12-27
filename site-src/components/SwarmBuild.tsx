'use client';

/**
 * agent-swarm-build (MIT, agentic-build.lenvio.dev): the page is wiped to a
 * blank canvas in its own colours and a crew of agent cursors rebuilds it in
 * reading order, the way the reference reel does it.
 *
 * Plays on every load of the home page (no session gate), skips itself for
 * reduced motion, and leaves a small replay button once it is done.
 */
import { useCallback, useEffect, useState } from 'react';

type SwarmApi = {
  start: (options: Record<string, unknown>) => unknown;
  replay?: (options: Record<string, unknown>) => unknown;
  stop?: () => void;
};
declare global {
  interface Window {
    AgentSwarm?: SwarmApi;
  }
}

const COLORS = ['#7257ff', '#9a86ff', '#8b74ff', '#b9a9ff', '#c9bcff', '#6d5bd0'];

/**
 * Tuned for speed and calm: the whole show is capped at a few seconds
 * (duration is the swarm clock; wall time is duration / speed), a smaller crew
 * does bigger steps, and only the working cursor carries a name.
 */
const OPTIONS = {
  once: false,
  agents: 10,
  mobileAgents: 6,
  join: 2,
  speed: 3,
  duration: 6000,
  mobileDuration: 5000,
  delay: 80,
  prologue: 120,
  typing: true,
  drag: true,
  think: false,
  summary: true,
  rulers: true,
  labels: 'active',
  colors: COLORS,
};

const ICON = (
  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M2.6 8a5.4 5.4 0 1 0 1.7-3.9" />
    <path d="M2.6 2.6v3h3" />
  </svg>
);

export default function SwarmBuild() {
  const [done, setDone] = useState(false);
  const [arabic, setArabic] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // The intro belongs to the landing page; subpages stay quiet.
    const path = window.location.pathname.replace(/\/+$/, '');
    if (path !== '' && path !== '/ar') return;

    setArabic((document.documentElement.lang || '').toLowerCase().startsWith('ar'));

    const onComplete = () => setDone(true);
    window.addEventListener('agentswarm:complete', onComplete);

    const run = () => {
      try {
        window.AgentSwarm?.start(OPTIONS);
      } catch {
        /* decoration only: never break the page for it */
      }
    };

    if (window.AgentSwarm) {
      run();
      return () => window.removeEventListener('agentswarm:complete', onComplete);
    }

    const existing = document.getElementById('swarm-build-lib') as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', run);
      return () => {
        existing.removeEventListener('load', run);
        window.removeEventListener('agentswarm:complete', onComplete);
      };
    }

    const script = document.createElement('script');
    script.id = 'swarm-build-lib';
    script.src = '/vendor/agent-swarm-build.min.js';
    script.async = true;
    script.addEventListener('load', run);
    document.body.appendChild(script);
    return () => {
      script.removeEventListener('load', run);
      window.removeEventListener('agentswarm:complete', onComplete);
    };
  }, []);

  const replay = useCallback(() => {
    setDone(false);
    try {
      if (window.AgentSwarm?.replay) window.AgentSwarm.replay(OPTIONS);
      else window.AgentSwarm?.start(OPTIONS);
    } catch {
      /* decoration only */
    }
  }, []);

  if (!done) return null;

  const label = arabic ? 'أعد تشغيل البناء' : 'Replay the build';

  return (
    <button type="button" className="swarm-replay" onClick={replay} aria-label={label} title={label}>
      {ICON}
    </button>
  );
}
