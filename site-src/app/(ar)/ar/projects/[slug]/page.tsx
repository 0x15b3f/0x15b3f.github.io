import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { bySlug, projectCopy } from '@/data/projects';
import { ProjectPageView, projectParams } from '@/components/pages';
import { keywordsFor } from '@/data/keywords';

type Params = { slug: string };

export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  return projectParams();
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = bySlug(slug);
  if (!project) return {};
  const c = projectCopy(project, 'ar');
  const t = copy.ar;
  return {
    title: `${c.title} — ${c.sub}`,
    description: `${c.title} — ${c.sub}. ${c.body[0]}`.slice(0, 300),
    keywords: keywordsFor(project.slug, 'ar', [c.title, c.sub, ...c.chips]),
    alternates: {
      canonical: '/ar/projects/' + project.slug + '/',
      languages: {
        en: '/projects/' + project.slug + '/',
        ar: '/ar/projects/' + project.slug + '/',
        'x-default': '/projects/' + project.slug + '/',
      },
    },
    openGraph: { type: 'article', title: c.title, description: c.sub, images: [{ url: project.card }] },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  return <ProjectPageView lang="ar" slug={slug} />;
}
