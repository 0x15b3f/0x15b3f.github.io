import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { ServicesPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('ar', {
  path: '/services/',
  title: copy.ar.pageMeta.services.title,
  description: copy.ar.pageMeta.services.description,
  keywords: copy.ar.pageMeta.services.keywords,
});
export default function Page() {
  return <ServicesPage lang="ar" />;
}
