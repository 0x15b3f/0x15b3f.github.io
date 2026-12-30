import type { Metadata, Viewport } from 'next';
import { img } from '../lib/cdn';
import { Cairo, Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import '../app/globals.css';
import Topbar from './Topbar';
import Loader from './Loader';
import Footer from './Footer';
import Reveal from './Reveal';
import SwarmBuild from './SwarmBuild';
import { copy, dir, type Locale } from '../data/copy';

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

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const SITE = 'https://0x15b3f.vercel.app';

/**
 * The domain the site is served from. Local files under /assets are only served
 * by this build, not by the github.io copy, so anything that has to be fetched
 * by another server (the Open Graph image) is made absolute against it.
 */
export const LIVE_ORIGIN = 'https://0x15b3f.vercel.app';

export function metadataFor(
  lang: Locale,
  page?: { path: string; title: string; description?: string; image?: string; keywords?: string[] },
): Metadata {
  const t = copy[lang];
  const other: Locale = lang === 'ar' ? 'en' : 'ar';
  const self = lang === 'ar' ? (page ? `/ar${page.path}` : '/ar/') : page ? page.path : '/';
  const alt = lang === 'ar' ? (page ? page.path : '/') : page ? `/ar${page.path}` : '/ar/';

  const languages: Record<string, string> = {
    'en': lang === 'ar' ? alt : self,
    'ar': lang === 'ar' ? self : alt,
    'x-default': lang === 'ar' ? alt : self,
  };

  const ogImage = page?.image ? `${LIVE_ORIGIN}${page.image}` : img('/assets/ismail-800.jpg');

  return {
    metadataBase: new URL(SITE),
    title: page ? page.title : { default: t.title, template: t.titleTemplate },
    description: page?.description ?? t.description,
    keywords: page?.keywords,
    authors: [{ name: 'Ismail Mohamed' }],
    alternates: { canonical: self, languages },
    icons: { icon: '/assets/favicon.svg' },
    openGraph: {
      type: 'website',
      url: `${SITE}${self}`,
      title: page ? page.title : t.ogTitle,
      description: page?.description ?? t.ogDescription,
      locale: lang === 'ar' ? 'ar_EG' : 'en_US',
      images: [{ url: ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page ? page.title : t.ogTitle,
      description: page?.description ?? t.ogDescription,
      images: [ogImage],
    },
  };
}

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

export default function SiteShell({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  const t = copy[lang];
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: lang === 'ar' ? 'إسماعيل محمد' : 'Ismail Mohamed',
    jobTitle: lang === 'ar' ? 'مهندس برمجيات' : 'Software Engineer',
    url: `${SITE}${lang === 'ar' ? '/ar/' : '/'}`,
    email: 'mailto:0x15b3f@gmail.com',
    sameAs: ['https://github.com/0x15b3f', 'https://facebook.com/0x15b3f', 'https://codeforces.com/profile/xrazerz'],
    knowsAbout: ['PHP', 'Laravel', 'Livewire', 'MySQL', 'REST APIs', 'Flutter', 'Dart'],
  };

  const siteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: lang === 'ar' ? 'إسماعيل محمد' : 'Ismail Mohamed',
    url: `${SITE}${lang === 'ar' ? '/ar/' : '/'}`,
    inLanguage: lang === 'ar' ? 'ar' : 'en',
    author: { '@type': 'Person', name: lang === 'ar' ? 'إسماعيل محمد' : 'Ismail Mohamed', url: `${SITE}/` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
      <Loader />
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <Topbar lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
      <SwarmBuild />
      <Reveal />
    </>
  );
}
