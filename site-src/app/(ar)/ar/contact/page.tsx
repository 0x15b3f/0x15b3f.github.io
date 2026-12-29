import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { ContactPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('ar', {
  path: '/contact/',
  title: copy.ar.pageMeta.contact.title,
  description: copy.ar.pageMeta.contact.description,
  keywords: copy.ar.pageMeta.contact.keywords,
});
export default function Page() {
  return <ContactPage lang="ar" />;
}
