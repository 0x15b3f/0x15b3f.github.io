import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { WorkPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('ar', {
  path: '/work/',
  title: copy.ar.pageMeta.work.title,
  description: copy.ar.pageMeta.work.description,
  keywords: copy.ar.pageMeta.work.keywords,
});
export default function Page() {
  return <WorkPage lang="ar" />;
}
