import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { AboutPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('ar', {
  path: '/about/',
  title: `${copy.ar.nav.about} — ${copy.ar.footer.name}`,
  description: copy.ar.description,
});
export default function Page() {
  return <AboutPage lang="ar" />;
}
