import type { Metadata } from 'next';
import { copy } from '@/data/copy';
import { metadataFor } from '@/components/SiteShell';
import { AboutPage } from '@/components/pages';

export const metadata: Metadata = metadataFor('en', {
  path: '/about/',
  title: `${copy.en.nav.about} — ${copy.en.footer.name}`,
  description: copy.en.description,
});
export default function Page() {
  return <AboutPage lang="en" />;
}
