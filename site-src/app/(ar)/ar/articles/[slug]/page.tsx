import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articles, byArticleSlug, articleCopy } from '@/data/articles';
import { ArticlePageView } from '@/components/Articles';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const article = byArticleSlug(slug);
  if (!article) return {};
  const c = articleCopy(article, 'ar');
  return {
    title: `${c.title} — إسماعيل محمد`,
    description: c.metaDescription,
    keywords: article.keywords.ar,
    alternates: {
      canonical: `/ar/articles/${article.slug}/`,
      languages: {
        en: `/articles/${article.slug}/`,
        ar: `/ar/articles/${article.slug}/`,
        'x-default': `/articles/${article.slug}/`,
      },
    },
    openGraph: {
      type: 'article',
      title: c.metaTitle,
      description: c.metaDescription,
      publishedTime: article.date,
      locale: 'ar_EG',
      images: [{ url: 'https://0x15b3f.vercel.app/assets/og-articles.png' }],
    },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  if (!byArticleSlug(slug)) notFound();
  return <ArticlePageView lang="ar" slug={slug} />;
}
