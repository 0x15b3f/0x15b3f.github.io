type EyeMarkProps = {
  className?: string;
  /** Purple rounded tile behind the glyph, matching the brand lockup. */
  tile?: boolean;
};

export default function EyeMark({ className = '', tile = false }: EyeMarkProps) {
  return (
    <svg viewBox="0 0 240 240" role="img" aria-label="0x15b3f" className={`eye-mark${tile ? ' is-tiled' : ''} ${className}`.trim()}>
      <defs>
        <mask id="eye-pupil-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="240">
          <rect x="0" y="0" width="240" height="240" fill="#fff" />
          <circle className="pupil" cx="118" cy="110" r="20" fill="#000" />
        </mask>
      </defs>
      {tile ? <rect x="6" y="6" width="228" height="228" rx="62" fill="#7257FF" /> : null}
      <g mask="url(#eye-pupil-mask)" fill={tile ? '#FFFFFF' : 'currentColor'}>
        <rect x="42" y="56" width="156" height="26" rx="13" />
        <path className="eye" d="M26,120 C70,78 170,78 214,120 C170,144 70,144 26,120 Z" />
        <path d="M186,126 C186,158 172,186 146,202 L124,202 C152,186 164,158 164,126 Z" />
      </g>
    </svg>
  );
}
