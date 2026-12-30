import { copy, base, type Locale } from '../data/copy';

const EMAIL = '0x15b3f@gmail.com';
const WHATSAPP = 'https://wa.me/201016283173';

export default function Footer({ lang = 'en' }: { lang?: Locale }) {
  const t = copy[lang];
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>{t.footer.name}</span>
        <ul className="footer-social" aria-label={lang === 'ar' ? 'تواصل' : 'Contact'}>
          <li>
            <a href={`mailto:${EMAIL}`} aria-label={lang === 'ar' ? 'البريد الإلكتروني' : 'Email'} title="Email">
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5.4" width="18" height="13.2" rx="2.6" />
                <path d="m4.2 7.2 7.8 5.6 7.8-5.6" />
              </svg>
            </a>
          </li>
          <li>
            <a href={WHATSAPP} rel="noopener" aria-label="WhatsApp" title="WhatsApp">
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
                <path d="M12.04 2.5a9.4 9.4 0 0 0-8 14.3L2.5 21.5l4.85-1.5a9.4 9.4 0 1 0 4.69-17.5Zm0 1.72a7.68 7.68 0 0 1 0 15.36 7.6 7.6 0 0 1-3.9-1.07l-.28-.17-2.87.89.9-2.8-.18-.29a7.68 7.68 0 0 1 6.33-11.92Zm-3.1 3.5c-.18 0-.46.07-.7.33-.24.26-.92.9-.92 2.19 0 1.29.94 2.53 1.07 2.7.13.18 1.82 2.9 4.47 3.95 2.2.87 2.65.7 3.13.65.48-.04 1.55-.63 1.77-1.25.22-.62.22-1.15.15-1.26-.06-.11-.24-.18-.5-.31-.27-.13-1.55-.77-1.79-.86-.24-.09-.42-.13-.6.13-.17.26-.68.87-.83 1.05-.15.17-.31.2-.57.07a6.9 6.9 0 0 1-2.03-1.25 7.6 7.6 0 0 1-1.4-1.75c-.15-.26-.02-.4.11-.53.11-.11.26-.31.39-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.06-.13-.6-1.45-.82-1.98-.2-.5-.4-.44-.55-.45l-.45-.02Z" />
              </svg>
            </a>
          </li>
          <li>
            <a href="https://github.com/0x15b3f" rel="me noopener" aria-label="GitHub" title="GitHub">
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
                <path d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.68-.21.68-.47v-1.7c-2.72.6-3.3-1.3-3.3-1.3-.45-1.14-1.1-1.45-1.1-1.45-.9-.6.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.88 1.5 2.3 1.07 2.86.82.09-.64.35-1.07.63-1.32-2.17-.25-4.45-1.08-4.45-4.82 0-1.06.38-1.93 1-2.6-.1-.25-.43-1.25.1-2.6 0 0 .82-.26 2.68 1a9.3 9.3 0 0 1 4.88 0c1.86-1.26 2.68-1 2.68-1 .53 1.35.2 2.35.1 2.6.63.67 1 1.54 1 2.6 0 3.75-2.28 4.57-4.46 4.81.36.31.67.92.67 1.86v2.75c0 .26.18.58.69.47A9.8 9.8 0 0 0 12 2.2Z" />
              </svg>
            </a>
          </li>
          <li>
            <a href="https://codeforces.com/profile/xrazerz" rel="me noopener" target="_blank" aria-label="Codeforces" title="Codeforces">
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
                <path d="M4.5 7.5C5.328 7.5 6 8.172 6 9v10.5c0 .828-.672 1.5-1.5 1.5h-3C.673 21 0 20.328 0 19.5V9c0-.828.673-1.5 1.5-1.5h3zm9-4.5c.828 0 1.5.672 1.5 1.5v15c0 .828-.672 1.5-1.5 1.5h-3c-.827 0-1.5-.672-1.5-1.5v-15c0-.828.673-1.5 1.5-1.5h3zm9 7.5c.828 0 1.5.672 1.5 1.5v7.5c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5V12c0-.828.672-1.5 1.5-1.5h3z" />
              </svg>
            </a>
          </li>
          <li>
            <a href="https://facebook.com/0x15b3f" rel="me noopener" aria-label="Facebook" title="Facebook">
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
                <path d="M13.6 21.5v-8h2.7l.4-3.1h-3.1V8.4c0-.9.25-1.5 1.55-1.5h1.65V4.1a22 22 0 0 0-2.4-.12c-2.4 0-4.05 1.46-4.05 4.15v2.26H7.6V13.5h2.75v8h3.25Z" />
              </svg>
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/0x15b3f" rel="me noopener" aria-label="LinkedIn" title="LinkedIn">
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">
                <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9.4h4v11.1H3V9.4Zm6.3 0h3.83v1.52h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75v5.78h-4v-5.12c0-1.22-.02-2.79-1.75-2.79-1.75 0-2.02 1.33-2.02 2.7v5.21h-3.9V9.4Z" />
              </svg>
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/0x15b3f" rel="me noopener" target="_blank" aria-label="Instagram" title="Instagram">
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
                <circle cx="12" cy="12" r="4.1" />
                <circle cx="17.1" cy="6.9" r="1.15" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </li>
        </ul>
        <a className="to-top" href={`${base(lang)}/#top`}>
          {t.footer.top}
        </a>
      </div>
    </footer>
  );
}
