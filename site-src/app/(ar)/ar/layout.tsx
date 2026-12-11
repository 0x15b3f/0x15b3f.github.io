import type { Metadata } from 'next';
import SiteShell, { metadataFor, viewport } from '@/components/SiteShell';

export const metadata: Metadata = metadataFor('ar');
export { viewport };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="ar">{children}</SiteShell>;
}
