/**
 * Many agents working on the page at once: a fixed layer of small named
 * cursors that keep drifting, dropping placeholders and clicking while you
 * scroll. Decorative (aria-hidden), transform/opacity animations only, no JS
 * loop and no scroll listeners. Hidden under prefers-reduced-motion, thinned
 * out on small screens.
 */
const COUNT = 24;
const NAMES = [
  'planner',
  'builder',
  'fixer',
  'tester',
  'designer',
  'writer',
  'router',
  'scout',
  'ops',
  'checker',
  'linter',
  'deployer',
];

function seeded(i: number, k: number) {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export default function AgentSwarm() {
  return (
    <div className="swarm" aria-hidden="true">
      {Array.from({ length: COUNT }).map((_, i) => {
        const x = 2 + seeded(i, 1) * 94;
        const y = 3 + seeded(i, 2) * 90;
        const t = 9 + seeded(i, 3) * 9;
        const d = -(seeded(i, 4) * t);
        const ax = 5 + seeded(i, 5) * 16;
        const ay = 4 + seeded(i, 6) * 13;
        return (
          <span
            key={i}
            className={`swarm-cursor tone-${(i % 3) + 1}`}
            style={
              {
                '--x': `${x.toFixed(2)}vw`,
                '--y': `${y.toFixed(2)}vh`,
                '--t': `${t.toFixed(2)}s`,
                '--d': `${d.toFixed(2)}s`,
                '--ax': `${ax.toFixed(1)}vw`,
                '--ay': `${ay.toFixed(1)}vh`,
                '--bx': `${(-ax * 0.62).toFixed(1)}vw`,
                '--by': `${(ay * 0.7).toFixed(1)}vh`,
              } as React.CSSProperties
            }
          >
            <svg viewBox="0 0 24 24">
              <path d="M4 2.5 20 11l-6.6 1.9L10.6 20z" />
            </svg>
            <span className="swarm-tag">
              {NAMES[i % NAMES.length]}-{String(i + 1).padStart(2, '0')}
            </span>
            <span className="swarm-ghost" />
            <span className="swarm-ring" />
          </span>
        );
      })}
    </div>
  );
}
