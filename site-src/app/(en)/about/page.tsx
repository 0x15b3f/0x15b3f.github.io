import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { AboutPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('en', {
  path: '/about/',
  title: copy.en.pageMeta.about.title,
  description: copy.en.pageMeta.about.description,
  keywords: copy.en.pageMeta.about.keywords,
});
export default function Page() {
  return <AboutPage lang="en" />;
}
