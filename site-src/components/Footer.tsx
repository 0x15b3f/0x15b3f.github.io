import { copy, base, type Locale } from '../data/copy';

export default function Footer({ lang = 'en' }: { lang?: Locale }) {
  const t = copy[lang];
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>{t.footer.name}</span>
        <span className="footer-note">{t.footer.note}</span>
        <a className="to-top" href={`${base(lang)}/#top`}>
          {t.footer.top}
        </a>
      </div>
    </footer>
  );
}
