import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { WorkPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('en', {
  path: '/work/',
  title: copy.en.pageMeta.work.title,
  description: copy.en.pageMeta.work.description,
  keywords: copy.en.pageMeta.work.keywords,
});
export default function Page() {
  return <WorkPage lang="en" />;
}
