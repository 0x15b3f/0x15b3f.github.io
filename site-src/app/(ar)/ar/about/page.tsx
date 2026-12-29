import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { AboutPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('ar', {
  path: '/about/',
  title: copy.ar.pageMeta.about.title,
  description: copy.ar.pageMeta.about.description,
  keywords: copy.ar.pageMeta.about.keywords,
});
export default function Page() {
  return <AboutPage lang="ar" />;
}
