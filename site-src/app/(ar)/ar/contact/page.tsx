import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { ContactPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('ar', {
  path: '/contact/',
  title: `${copy.ar.nav.contact} — ${copy.ar.footer.name}`,
  description: copy.ar.description,
});
export default function Page() {
  return <ContactPage lang="ar" />;
}
