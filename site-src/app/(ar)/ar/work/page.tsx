import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { WorkPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('ar', {
  path: '/work/',
  title: `${copy.ar.nav.work} — ${copy.ar.footer.name}`,
  description: copy.ar.description,
});
export default function Page() {
  return <WorkPage lang="ar" />;
}
