import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { ServicesPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('en', {
  path: '/services/',
  title: copy.en.pageMeta.services.title,
  description: copy.en.pageMeta.services.description,
  keywords: copy.en.pageMeta.services.keywords,
});
export default function Page() {
  return <ServicesPage lang="en" />;
}
