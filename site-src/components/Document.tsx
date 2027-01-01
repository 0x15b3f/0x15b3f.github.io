import type { Locale } from '../data/copy';

const themeBoot = `(function(){var r=document.documentElement;r.classList.add('js');try{var s=localStorage.getItem('theme');var p=window.matchMedia('(prefers-color-scheme: light)').matches;r.setAttribute('data-theme',s||(p?'light':'dark'));}catch(e){}})();`;

const SITE = 'https://0x15b3f.vercel.app';

/**
 * The document element for each language root layout. lang and dir are written
 * into the HTML by the server, so the first paint is already Arabic and
 * right-to-left instead of waiting for a script to set them.
 */
export default function Document({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: lang === 'ar' ? 'إسماعيل محمد' : 'Ismail Mohamed',
    jobTitle: lang === 'ar' ? 'مهندس برمجيات' : 'Software Engineer',
    url: `${SITE}${lang === 'ar' ? '/ar/' : '/'}`,
    email: 'mailto:0x15b3f@gmail.com',
    sameAs: [
      'https://github.com/0x15b3f',
      'https://facebook.com/0x15b3f',
      'https://codeforces.com/profile/xrazerz',
    ],
    knowsAbout: ['PHP', 'Laravel', 'Livewire', 'MySQL', 'REST APIs', 'Flutter', 'Dart'],
  };

  return (
    <html lang={lang} dir={dir} data-theme="dark">
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
