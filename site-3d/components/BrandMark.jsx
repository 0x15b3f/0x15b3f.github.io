'use client';
export default function BrandMark({ label = '0x15b3f' }) {
  return (
    <a className="pv-brand" href="/" aria-label="0x15b3f — home">
      <span className="pv-brand-tile">
        <svg viewBox="0 0 240 240" aria-hidden="true">
          <defs>
            <mask id="pv-brand-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="240">
              <rect x="0" y="0" width="240" height="240" fill="#fff" />
              <circle className="pv-pupil" cx="118" cy="110" r="20" fill="#000" />
            </mask>
          </defs>
          <g className="pv-eye" mask="url(#pv-brand-mask)" fill="#fff">
            <rect className="pv-brow" x="42" y="56" width="156" height="26" rx="13" />
            <path d="M26,120 C70,78 170,78 214,120 C170,144 70,144 26,120 Z" />
            <path d="M186,126 C186,158 172,186 146,202 L124,202 C152,186 164,158 164,126 Z" />
          </g>
        </svg>
      </span>
      <span className="pv-brand-word">{label}</span>
    </a>
  );
}
