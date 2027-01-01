import type { Metadata } from 'next';
import Document from '@/components/Document';
import SiteShell, { metadataFor, viewport } from '@/components/SiteShell';

export const metadata: Metadata = metadataFor('en');
export { viewport };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Document lang="en">
      <SiteShell lang="en">{children}</SiteShell>
    </Document>
  );
}
