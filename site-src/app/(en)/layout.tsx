import type { Metadata } from 'next';
import SiteShell, { metadataFor, viewport } from '@/components/SiteShell';

export const metadata: Metadata = metadataFor('en');
export { viewport };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
