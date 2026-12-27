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

const COLORS = ['#7257ff', '#9a86ff', '#4cc9f0', '#3ddc97', '#ffd166', '#ff7a6b', '#f15bb5', '#4d8dff'];

export default function SwarmBuild() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (sessionStorage.getItem('swarm-build-played') === '1') return;

    const phone = window.matchMedia('(max-width: 700px)').matches;
    const options = {
      once: true,
      agents: phone ? 10 : 24,
      speed: phone ? 1.6 : 1.15,
      prologue: 900,
      colors: COLORS,
      labels: 'always',
    };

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
