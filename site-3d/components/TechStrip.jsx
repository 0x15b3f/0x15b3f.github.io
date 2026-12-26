import { TECH } from './tech-icons.js';

export default function TechStrip() {
  return (
    <ul className="pv-techstrip" aria-label="Stack">
      {TECH.map((t) => (
        <li key={t.name} title={t.name}>
          <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
            {t.d.map((d, i) => <path key={i} d={d} fill="currentColor" />)}
          </svg>
        </li>
      ))}
    </ul>
  );
}
