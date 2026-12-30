import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, IBM_Plex_Sans_Arabic, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { CDN, img } from '../lib/cdn';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const displayFace = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display-serif',
  display: 'swap',
});

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const SITE = 'https://0x15b3f.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'Ismail Mohamed — Software Engineer, PHP & Laravel',
  description:
    'Software engineer working in PHP and Laravel. Business systems for invoicing, inventory and orders, REST APIs for Flutter clients, and the tests behind them.',
  authors: [{ name: 'Ismail Mohamed' }],
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/assets/favicon.svg', type: 'image/svg+xml' },
      { url: img('/assets/apple-touch-icon-180.png'), sizes: '180x180', type: 'image/png' },
    ],
    apple: img('/assets/apple-touch-icon-180.png'),
  },
  openGraph: {
    type: 'website',
    url: SITE,
    title: 'Ismail Mohamed — Software Engineer',
    description:
      'Laravel systems for invoicing, inventory and orders. REST APIs, admin panels, tests and Flutter clients.',
    images: [{ url: '/og-image-v2.jpg', width: 1200, height: 630, alt: 'Ismail Mohamed, software engineer, PHP and Laravel' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ismail Mohamed — Software Engineer',
    description:
      'Laravel systems for invoicing, inventory and orders. REST APIs, admin panels, tests and Flutter clients.',
    images: ['/og-image-v2.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0a12' },
    { media: '(prefers-color-scheme: light)', color: '#f9f7ff' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const langBoot = `(function(){try{var ar=location.pathname==='/ar'||location.pathname.indexOf('/ar/')===0;var r=document.documentElement;if(ar){r.setAttribute('lang','ar');r.setAttribute('dir','rtl');}else{r.setAttribute('lang','en');r.setAttribute('dir','ltr');}}catch(e){}})();`;

const themeBoot = `(function(){var r=document.documentElement;r.classList.add('js');try{var s=localStorage.getItem('theme');var p=window.matchMedia('(prefers-color-scheme: light)').matches;r.setAttribute('data-theme',s||(p?'light':'dark'));}catch(e){}})();`;

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ismail Mohamed',
  jobTitle: 'Software Engineer',
  url: `${SITE}/`,
  email: 'mailto:0x15b3f@gmail.com',
  sameAs: ['https://github.com/0x15b3f', 'https://facebook.com/0x15b3f', 'https://codeforces.com/profile/xrazerz'],
  knowsAbout: ['PHP', 'Laravel', 'Livewire', 'MySQL', 'REST APIs', 'Flutter', 'Dart'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${displayFace.variable} ${jetbrainsMono.variable} ${arabic.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: langBoot }} />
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
