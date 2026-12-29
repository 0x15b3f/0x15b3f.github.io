import type { MetadataRoute } from 'next';
import { articles } from '../data/articles';
import { projects } from '../data/projects';
import { SITE } from '../components/SiteShell';

// A static export builds the sitemap once, at build time.
export const dynamic = 'force-static';

/**
 * Every page the site serves, in both languages, so a crawler finds the project
 * and article pages without following the nav. Generated at build time: a new
 * project or article is in the sitemap as soon as the data file has it.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/work/', '/services/', '/about/', '/contact/', '/articles/'];
  const projectPages = projects.map((p) => `/projects/${p.slug}/`);
  const articlePages = articles.map((a) => `/articles/${a.slug}/`);
  const all = [...pages, ...projectPages, ...articlePages];

  const lastModified = new Date();

  return all.flatMap((path) => {
    const en = `${SITE}${path}`;
    const ar = `${SITE}/ar${path === '/' ? '/' : path}`;
    const languages = { en, ar };
    return [
      {
        url: en,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: path === '/' ? 1 : 0.7,
        alternates: { languages },
      },
      {
        url: ar,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: path === '/' ? 1 : 0.7,
        alternates: { languages },
      },
    ];
  });
}
