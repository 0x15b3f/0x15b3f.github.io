/**
 * The desk scene: a laptop screen with the site on it, a keyboard deck under
 * it and cursors moving across the screen. Decorative (aria-hidden), CSS
 * transforms only, and still under prefers-reduced-motion.
 */
const KEYS = 14 * 3;

export default function Stage() {
  return (
    <div className="wrap">
      <div className="stage" aria-hidden="true">
        <div className="stage-glow" />
        <div className="stage-scene">
          <div className="stage-screen">
            <div className="stage-bar">
              <span className="stage-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="stage-url">0x15b3f</span>
            </div>
            <div className="stage-body">
              <p className="stage-eyebrow">SOFTWARE ENGINEER</p>
              <p className="stage-name">Ismail Mohamed</p>
              <p className="stage-sub">Laravel systems for invoicing, stock and orders.</p>
              <ul className="stage-chips">
                <li>PHP</li>
                <li>Laravel</li>
                <li>Livewire</li>
                <li>MySQL</li>
              </ul>
            </div>
            <svg className="stage-cursor c1" viewBox="0 0 24 24">
              <path d="M4 2.5 20 11l-6.6 1.9L10.6 20z" />
            </svg>
            <svg className="stage-cursor c2" viewBox="0 0 24 24">
              <path d="M4 2.5 20 11l-6.6 1.9L10.6 20z" />
            </svg>
            <svg className="stage-cursor c3" viewBox="0 0 24 24">
              <path d="M4 2.5 20 11l-6.6 1.9L10.6 20z" />
            </svg>
            <span className="stage-click" />
          </div>
          <div className="stage-deck">
            <div className="stage-keys">
              {Array.from({ length: KEYS }).map((_, i) => (
                <span key={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
