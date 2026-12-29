import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { ContactPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('en', {
  path: '/contact/',
  title: copy.en.pageMeta.contact.title,
  description: copy.en.pageMeta.contact.description,
  keywords: copy.en.pageMeta.contact.keywords,
});
export default function Page() {
  return <ContactPage lang="en" />;
}
