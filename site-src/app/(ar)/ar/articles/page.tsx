import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { ArticlesPage } from '@/components/Articles';

const t = copy.ar.articlesPage;

export const metadata: Metadata = metadataFor('ar', {
  path: '/articles/',
  title: 'مقالات — ملاحظات من بناء أنظمة Laravel',
  description: t.lede,
  image: '/assets/og-articles.png',
  keywords: ['مقالات', 'لارافيل', 'php', 'livewire', 'mysql', 'نظام فواتير', 'إدارة المخزون', 'بوابات الدفع', 'برمجة', 'مطور برمجيات'],
});

export default function Page() {
  return <ArticlesPage lang="ar" />;
}
