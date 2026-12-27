/**
 * Site-wide cursor layer: a few cursors drifting and clicking over whatever
 * section is in view. One fixed layer for the whole page, decorative
 * (aria-hidden), CSS transforms only, no JS and no scroll listeners.
 * Hidden under prefers-reduced-motion.
 */
const ARROW = 'M4 2.5 20 11l-6.6 1.9L10.6 20z';

export default function CursorField() {
  return (
    <div className="cursor-field" aria-hidden="true">
      <svg className="cf-cursor cf-a" viewBox="0 0 24 24">
        <path d={ARROW} />
      </svg>
      <svg className="cf-cursor cf-b" viewBox="0 0 24 24">
        <path d={ARROW} />
      </svg>
      <svg className="cf-cursor cf-c" viewBox="0 0 24 24">
        <path d={ARROW} />
      </svg>
      <span className="cf-ring cf-ring-a" />
      <span className="cf-ring cf-ring-b" />
    </div>
  );
}
