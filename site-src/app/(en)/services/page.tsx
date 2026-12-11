import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { ServicesPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('en', {
  path: '/services/',
  title: `${copy.en.nav.services} — ${copy.en.footer.name}`,
  description: copy.en.description,
});
export default function Page() {
  return <ServicesPage lang="en" />;
}
