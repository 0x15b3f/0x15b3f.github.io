import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { ContactPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('en', {
  path: '/contact/',
  title: `${copy.en.nav.contact} — ${copy.en.footer.name}`,
  description: copy.en.description,
});
export default function Page() {
  return <ContactPage lang="en" />;
}
