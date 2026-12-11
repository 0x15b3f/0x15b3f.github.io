import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { WorkPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('en', {
  path: '/work/',
  title: `${copy.en.nav.work} — ${copy.en.footer.name}`,
  description: copy.en.description,
});
export default function Page() {
  return <WorkPage lang="en" />;
}
