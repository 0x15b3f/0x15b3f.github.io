import EyeMark from './EyeMark';

/**
 * Opening screen: the eye mark inside a thin spinning ring.
 * Pure CSS timing, so it clears itself even if JavaScript never runs.
 */
export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <span className="loader-badge">
        <span className="loader-ring" />
        <span className="loader-mark">
          <EyeMark />
        </span>
      </span>
      <span className="loader-word">0x15b3f</span>
    </div>
  );
}
