import type { Metadata, Viewport } from 'next';
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Topbar from '../components/Topbar';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-display-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const SITE = 'https://0x15b3f.github.io';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'Ismail Mohamed — Software Engineer, PHP & Laravel',
    template: '%s — Ismail Mohamed',
  },
  description:
    'Software engineer working in PHP and Laravel. Business systems for invoicing, inventory and orders, REST APIs for Flutter clients, and the tests behind them.',
  authors: [{ name: 'Ismail Mohamed' }],
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/assets/favicon.svg', type: 'image/svg+xml' },
      { url: '/assets/apple-touch-icon-180.png', sizes: '180x180', type: 'image/png' },
    ],
    apple: '/assets/apple-touch-icon-180.png',
  },
  openGraph: {
    type: 'website',
    url: SITE,
    title: 'Ismail Mohamed — Software Engineer',
    description:
      'Laravel systems for invoicing, inventory and orders. REST APIs, admin panels, tests and Flutter clients.',
    images: [{ url: '/me.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ismail Mohamed — Software Engineer',
    description:
      'Laravel systems for invoicing, inventory and orders. REST APIs, admin panels, tests and Flutter clients.',
    images: ['/me.png'],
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

const themeBoot = `(function(){var r=document.documentElement;r.classList.add('js');try{var s=localStorage.getItem('theme');var p=window.matchMedia('(prefers-color-scheme: light)').matches;r.setAttribute('data-theme',s||(p?'light':'dark'));}catch(e){}})();`;

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ismail Mohamed',
  jobTitle: 'Software Engineer',
  url: `${SITE}/`,
  email: 'mailto:0x15b3f@gmail.com',
  sameAs: ['https://github.com/0x15b3f', 'https://facebook.com/0x15b3f'],
  knowsAbout: ['PHP', 'Laravel', 'Livewire', 'MySQL', 'REST APIs', 'Flutter', 'Dart'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Topbar />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
