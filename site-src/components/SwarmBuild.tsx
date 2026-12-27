'use client';

/**
 * agent-swarm-build (MIT, agentic-build.lenvio.dev): the page is wiped to a
 * blank canvas in its own colours and a crew of agent cursors rebuilds it in
 * reading order, the way the reference reel does it.
 *
 * Loaded after hydration so it never blocks first paint, plays once per
 * browser session, and skips itself for reduced motion, bots and small
 * screens with a lighter crew.
 */
import { useEffect } from 'react';

type SwarmApi = { start: (options: Record<string, unknown>) => unknown; stop?: () => void };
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
  once: true,
  agents: 10,
  mobileAgents: 6,
  join: 2,
  speed: 3,
  duration: 9000,
  mobileDuration: 7000,
  delay: 80,
  prologue: 120,
  typing: true,
  drag: true,
  think: false,
  summary: false,
  rulers: true,
  labels: 'active',
  colors: COLORS,
};

export default function SwarmBuild() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (sessionStorage.getItem('swarm-build-played') === '1') return;

    const options = { ...OPTIONS };

    const run = () => {
      try {
        window.AgentSwarm?.start(options);
        sessionStorage.setItem('swarm-build-played', '1');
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
      existing.addEventListener('load', run);
      return () => existing.removeEventListener('load', run);
    }

    const script = document.createElement('script');
    script.id = 'swarm-build-lib';
    script.src = '/vendor/agent-swarm-build.min.js';
    script.async = true;
    script.addEventListener('load', run);
    document.body.appendChild(script);
    return () => script.removeEventListener('load', run);
  }, []);

  return null;
}
