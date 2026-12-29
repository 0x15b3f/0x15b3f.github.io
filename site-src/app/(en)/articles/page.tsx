import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { ArticlesPage } from '@/components/Articles';

const t = copy.en.articlesPage;

export const metadata: Metadata = metadataFor('en', {
  path: '/articles/',
  title: 'Articles — notes from building Laravel systems',
  description: t.lede,
  image: '/assets/og-articles.png',
  keywords: ['articles', 'laravel', 'php', 'livewire', 'mysql', 'invoicing system', 'inventory system', 'payment gateway', 'egypt', 'backend development', 'ismail mohamed'],
});

export default function Page() {
  return <ArticlesPage lang="en" />;
}
