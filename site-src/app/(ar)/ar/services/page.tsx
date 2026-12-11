import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { ServicesPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('ar', {
  path: '/services/',
  title: `${copy.ar.nav.services} — ${copy.ar.footer.name}`,
  description: copy.ar.description,
});
export default function Page() {
  return <ServicesPage lang="ar" />;
}
